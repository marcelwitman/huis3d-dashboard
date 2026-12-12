// Opbrengst per dag + de rekensom van vandaag (verbruikt − opgewekt = van het net, en wat dat scheelt in euro's).
// Zonder omvormer-sensor wordt de opwek geschat: zonnestand × bewolking (weather-historie), nooit minder dan
// wat de P1-meter als teruggeleverd heeft gemeten. Verbruik, teruglevering en tarieven zijn echte meterdata.
import { clearSkyPower } from './solar.js';

export const cloudFactor = (cc) => (cc == null || isNaN(cc) ? 1 : 1 - 0.85 * Math.pow(Math.min(100, Math.max(0, cc)) / 100, 3.4));

const DAY = 864e5;
const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };

// bewolking op tijdstip t uit de historie (laatste bekende waarde ervoor)
function cloudAt(rows, t, fallback) {
  let lo = 0, hi = rows.length - 1, best = -1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (rows[m][0] <= t) { best = m; lo = m + 1; } else hi = m - 1; }
  return best >= 0 ? rows[best][1] : rows.length ? rows[0][1] : fallback;
}

// geschatte opwek (kWh) + reeks (W per 10 min) voor één dag, tot 'until'
function estDay(d0, o, rows, until, ccNow) {
  let wh = 0, clr = 0, prev = null;
  const pts = [];
  for (let m = 0; m <= 1440; m += 10) {
    const t = d0 + m * 6e4; if (t > until) break;
    const c = clearSkyPower(new Date(t), o), w = c * cloudFactor(cloudAt(rows, t, ccNow));
    pts.push([t, w, c]);
    if (prev) { wh += ((w + prev[1]) / 2) / 6; clr += ((c + prev[2]) / 2) / 6; }
    prev = [t, w, c];
  }
  return { kwh: wh / 1000, clear: clr / 1000, pts };
}

function changeOf(raw, id) {
  const out = {};
  for (const r of raw?.[id] || []) { const t = typeof r.start === 'number' ? r.start : Date.parse(r.start); out[startOfDay(t)] = (out[startOfDay(t)] || 0) + (Number(r.change) || 0); }
  return out;
}

// tarieven uit de Energie-instellingen van HA (vast per kWh), per tarief 1/2
export async function loadPrices(hass, sc) {
  const p = { imp: { 1: sc.price_import ?? 0.31, 2: sc.price_import ?? 0.31 }, exp: { 1: sc.price_export ?? 0.18, 2: sc.price_export ?? 0.18 } };
  try {
    const pr = hass?.callWS ? await hass.callWS({ type: 'energy/get_prefs' }) : null;
    for (const s of pr?.energy_sources || []) {
      if (s.type !== 'grid') continue;
      const k = /tarief_?1|t1\b/.test(s.stat_energy_from || '') ? 1 : /tarief_?2|t2\b/.test(s.stat_energy_from || '') ? 2 : 0;
      for (const kk of k ? [k] : [1, 2]) {
        if (s.number_energy_price != null) p.imp[kk] = s.number_energy_price;
        if (s.number_energy_price_export != null) p.exp[kk] = s.number_energy_price_export;
      }
    }
  } catch (e) { /* vaste waarden */ }
  return p;
}

export async function loadSolarDays(card, sc, o, ndays = 10) {
  const hass = card._hass, now = +card._now(), t0 = startOfDay(now) - (ndays - 1) * DAY;
  const wid = sc.weather || card._wxCfg?.().weather || 'weather.thuis';
  const ccNow = Number(card._st(wid)?.attributes.cloud_coverage);
  // bewolking
  let rows = [];
  try {
    const msg = { type: 'history/history_during_period', start_time: new Date(t0 - 3 * 3600e3).toISOString(), entity_ids: [wid], minimal_response: false, no_attributes: false, significant_changes_only: false };
    const res = hass?.demoWS ? hass.demoWS(msg) : hass?.callWS ? await hass.callWS(msg) : {};
    let cc = null;
    for (const r of res?.[wid] || []) {
      const a = r.a || r.attributes; if (a && a.cloud_coverage != null) cc = Number(a.cloud_coverage);
      const t = r.lu != null ? r.lu * 1000 : Date.parse(r.last_updated || r.last_changed);
      if (cc != null && !isNaN(t)) rows.push([t, cc]);
    }
  } catch (e) { rows = []; }
  // meterstanden per dag (afgerond op hele dagen, vandaag via de 'vandaag'-sensoren)
  const ids = [sc.export_stat || 'sensor.hal_p1_meter_energie_export', sc.import_stat || 'sensor.hal_p1_meter_energie_import'];
  if (sc.energy_stat) ids.push(sc.energy_stat);
  let raw = {};
  try {
    const msg = { type: 'recorder/statistics_during_period', start_time: new Date(t0).toISOString(), end_time: new Date(now).toISOString(), statistic_ids: ids, period: 'day', types: ['change'] };
    raw = hass?.demoWS ? hass.demoWS(msg) : hass?.callWS ? await hass.callWS(msg) : {};
  } catch (e) { raw = {}; }
  const ex = changeOf(raw, ids[0]), im = changeOf(raw, ids[1]), gen = sc.energy_stat ? changeOf(raw, sc.energy_stat) : null;
  const days = [];
  let today = null;
  for (let i = 0; i < ndays; i++) {
    const d0 = t0 + i * DAY, isToday = i === ndays - 1;
    const e = estDay(d0, o, rows, isToday ? now : d0 + DAY - 1, ccNow);
    if (isToday) today = e;
    days.push({ d0, est: e.kwh, clear: e.clear, exp: ex[d0] ?? null, imp: im[d0] ?? null, gen: gen ? gen[d0] ?? null : null, today: isToday });
  }
  return { ts: Date.now(), days, today, rows, ccNow };
}

// rekensom voor vandaag (synchroon, uit live sensoren + de geladen bewolkingsschatting)
export function todayBalance(card, sc, o, data, prices) {
  const num = (id) => { const v = Number(card._st(id)?.state); return id && card._st(id) && !isNaN(v) ? v : null; };
  const now = +card._now();
  const exp = num(sc.export_today || 'sensor.hal_p1_meter_stroom_teruggeleverd_vandaag');
  const imp = num(sc.import_today || 'sensor.hal_p1_meter_stroom_afgenomen_vandaag');
  let est, clear;
  if (data?.today && startOfDay(now) === startOfDay(data.today.pts[0]?.[0] ?? 0)) {
    const e = estDay(startOfDay(now), o, data.rows, now, data.ccNow); est = e.kwh; clear = e.clear;
  } else {
    const cc = Number(card._st(sc.weather || card._wxCfg?.().weather)?.attributes.cloud_coverage);
    const e = estDay(startOfDay(now), o, cc >= 0 ? [[0, cc]] : [], now, cc); est = e.kwh; clear = e.clear;
  }
  const measured = num(sc.energy_today);
  const gen = measured ?? Math.max(est, exp || 0);
  const self = Math.max(0, gen - (exp || 0));
  const use = imp != null ? imp + self : null;
  const net = imp != null ? imp - (exp || 0) : null;
  const tar = String(card._st(sc.tariff || 'sensor.hal_p1_meter_tarief')?.state || '2') === '1' ? 1 : 2;
  const pI = prices?.imp?.[tar] ?? 0.31, pE = prices?.exp?.[tar] ?? 0.18;
  const saved = self * pI + (exp || 0) * pE;
  return { gen, est, clear, measured: measured != null, self, exp, imp, use, net, saved, pI, pE };
}

export function daySaved(d, prices) {
  const pI = ((prices?.imp?.[1] ?? 0.31) + (prices?.imp?.[2] ?? 0.31)) / 2, pE = ((prices?.exp?.[1] ?? 0.18) + (prices?.exp?.[2] ?? 0.18)) / 2;
  const gen = d.gen ?? Math.max(d.est, d.exp || 0), self = Math.max(0, gen - (d.exp || 0));
  return { gen, self, exp: d.exp || 0, eur: self * pI + (d.exp || 0) * pE };
}
