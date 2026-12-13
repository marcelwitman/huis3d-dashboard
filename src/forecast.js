// Zonverwachting (Forecast.Solar) + het beste moment om te wassen of te drogen.
// Forecast.Solar geeft dagtotalen; de vorm over de dag komt uit de zonnestand (westdak) × de bewolking
// uit de uurverwachting van het weer, en wordt dan geschaald naar het totaal van Forecast.Solar.
import { clearSkyPower } from './solar.js';
import { cloudFactor } from './solarstats.js';

const H = 3600e3, DAY = 864e5;
const sod = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };

export const FC_DEFAULT = {
  today: 'sensor.solar_production_forecast_geschatte_energieproductie_vandaag',
  remaining: 'sensor.solar_production_forecast_geschatte_energieproductie_resterend_vandaag',
  tomorrow: 'sensor.solar_production_forecast_geschatte_energieproductie_morgen',
  peak_tomorrow: 'sensor.solar_production_forecast_tijdstip_hoogste_vermogenspiek_morgen',
  peak_today: 'sensor.solar_production_forecast_tijdstip_hoogste_vermogenspiek_vandaag',
  window_hours: 2, earliest: 7, latest: 21, min_kwh: 0.3,
};

// uurverwachting van het weer (bewolking), 30 min bewaard
async function cloudHours(card, wid) {
  const c = card._fcClouds;
  if (c && Date.now() - c.ts < 30 * 60e3) return c.rows;
  let rows = [];
  try {
    const hass = card._hass;
    let fc = null;
    if (hass?.demoForecast) fc = hass.demoForecast('hourly');
    else if (hass?.callWS) {
      const r = await hass.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type: 'hourly' }, target: { entity_id: wid }, return_response: true });
      fc = r?.response?.[wid]?.forecast;
    }
    rows = (fc || []).map((f) => [Date.parse(f.datetime), f.cloud_coverage]).filter((r) => !isNaN(r[0]) && r[1] != null).sort((a, b) => a[0] - b[0]);
  } catch (e) { rows = []; }
  card._fcClouds = { ts: Date.now(), rows };
  return rows;
}
const cloudAt = (rows, t) => { let v = null; for (const r of rows) { if (r[0] <= t + 30 * 60e3) v = r[1]; else break; } return v ?? rows[0]?.[1] ?? null; };

// vorm (W per 10 min) van één dag; met bewolking als die er is
function shape(d0, o, rows) {
  const pts = [];
  for (let m = 0; m <= 1440; m += 10) { const t = d0 + m * 6e4, c = clearSkyPower(new Date(t), o); pts.push([t, rows.length ? c * cloudFactor(cloudAt(rows, t)) : c]); }
  return pts;
}
const wh = (pts, a, b) => { let s = 0; for (let i = 1; i < pts.length; i++) { const t0 = pts[i - 1][0], t1 = pts[i][0]; if (t1 <= a || t0 >= b) continue; const f = (Math.min(t1, b) - Math.max(t0, a)) / (t1 - t0); s += ((pts[i - 1][1] + pts[i][1]) / 2) * ((t1 - t0) / H) * f; } return s; };

// Per dag (vandaag en morgen): de reeks geschaald naar Forecast.Solar, en het beste blok van 'window_hours'
export async function loadForecast(card, cfg) {
  const f = { ...FC_DEFAULT, ...(cfg || {}) }, o = card._solarCfg(); if (!o) return null;
  const num = (id) => { const s = card._st(id); const n = Number(s?.state); return s && s.state !== '' && !isNaN(n) ? n : null; };
  const wid = f.weather || o.weather || 'weather.thuis', rows = await cloudHours(card, wid);
  const now = +card._now(), d0 = sod(now), days = [];
  for (const [k, day, totId] of [[0, d0, f.today], [1, d0 + DAY, f.tomorrow]]) {
    const pts = shape(day, o, rows), raw = wh(pts, day, day + DAY) / 1000, tot = num(totId);
    const scale = tot != null && raw > 0.001 ? tot / raw : 1;
    const sp = pts.map(([t, w]) => [t, w * scale]);
    days.push({ k, d0: day, total: tot ?? raw, measured: tot != null, pts: sp });
  }
  // kandidaten: elk heel uur vanaf nu (vandaag) en morgen, binnen earliest..latest
  const L = f.window_hours * H; let best = null;
  for (const d of days) {
    for (let h = f.earliest; h + f.window_hours <= f.latest; h++) {
      const a = d.d0 + h * H; if (a < now - 15 * 60e3) continue;
      const e = wh(d.pts, a, a + L) / 1000;
      if (!best || e > best.kwh + 0.005) best = { a, b: a + L, kwh: e, day: d.k };
    }
  }
  const out = { ts: Date.now(), days, best, cfg: f, clouds: rows.length > 0 };
  card._fc = out;
  return out;
}

export function fcLabel(fc) {
  const b = fc?.best; if (!b) return null;
  const hh = (t) => new Date(t).getHours();
  return { when: b.day === 0 ? 'vandaag' : 'morgen', span: `${hh(b.a)}–${hh(b.b)} u`, kwh: b.kwh, little: b.kwh < (fc.cfg.min_kwh ?? 0.3) };
}
