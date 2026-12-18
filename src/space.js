// Ruimte: gegevens ophalen (NOAA SWPC, The Space Devs, CelesTrak, Open-Meteo) en de berekeningen erachter.
// Alles wordt per apparaat bewaard (localStorage), zodat de bronnen niet te vaak gevraagd worden.
// alleen de JS-delen van satellite.js (zonder de wasm-bundel)
import { twoline2satrec } from '../node_modules/satellite.js/dist/io.js';
import { propagate, gstime } from '../node_modules/satellite.js/dist/propagation.js';
import { eciToEcf, ecfToLookAngles, eciToGeodetic } from '../node_modules/satellite.js/dist/transforms.js';
import { sunPos as satSun } from '../node_modules/satellite.js/dist/sun.js';
import { jday } from '../node_modules/satellite.js/dist/ext.js';
import { shadowFraction } from '../node_modules/satellite.js/dist/shadow.js';
import { sunPos, moonPos } from './solar.js';

const MIN = 60e3, HOUR = 3600e3;
export const smooth = (a, b, x) => { let k = (x - a) / (b - a); k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); };

// ---------- ophalen met bewaren ----------
const MEM = {}, BUSY = {};
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem('huis3d-sp-' + k) || 'null'); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem('huis3d-sp-' + k, JSON.stringify(v)); } catch (e) { /* vol of geen opslag */ } };
// ttl: zo lang geldig; retry: na een fout pas weer proberen na zoveel ms (de oude gegevens blijven dan staan)
export async function cached(key, ttl, fn, { store = true, retry = 15 * MIN } = {}) {
  const now = Date.now();
  let e = MEM[key]; if (!e && store) { e = lsGet(key); if (e) MEM[key] = e; }
  if (e && now - e.t < ttl) return e.v;
  if (e && e.fail && now - e.fail < retry) return e.v;
  if (BUSY[key]) return BUSY[key];
  BUSY[key] = (async () => {
    try {
      const v = await fn(); const n = { t: Date.now(), v }; MEM[key] = n; if (store) lsSet(key, n); return v;
    } catch (err) {
      const old = MEM[key]; if (old) { old.fail = Date.now(); old.err = String(err.message || err); if (store) lsSet(key, old); return old.v; }
      MEM[key] = { t: 0, v: null, fail: Date.now(), err: String(err.message || err) }; return null;
    } finally { delete BUSY[key]; }
  })();
  return BUSY[key];
}
export const cacheInfo = (key) => MEM[key] || lsGet(key);
const getJSON = async (u) => { const r = await fetch(u, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
const getText = async (u) => { const r = await fetch(u, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); };
// NOAA levert soms een array met kopregel, soms objecten
const rows = (j) => (Array.isArray(j) && Array.isArray(j[0]) ? j.slice(1).map((r) => Object.fromEntries(j[0].map((k, i) => [k, r[i]]))) : Array.isArray(j) ? j : []);
const utc = (s) => Date.parse(/Z|[+-]\d\d:?\d\d$/.test(s) ? s : String(s).replace(' ', 'T') + 'Z');

const SWPC = 'https://services.swpc.noaa.gov';
export const kpForecast = () => cached('kp', 30 * MIN, async () => rows(await getJSON(`${SWPC}/products/noaa-planetary-k-index-forecast.json`))
  .map((r) => ({ t: utc(r.time_tag), kp: Number(r.kp), kind: r.observed })).filter((r) => !isNaN(r.t) && !isNaN(r.kp)));
export const kpNow = () => cached('kpnow', 5 * MIN, async () => {
  const r = rows(await getJSON(`${SWPC}/json/planetary_k_index_1m.json`)); const l = r[r.length - 1];
  return l ? { t: utc(l.time_tag), kp: Number(l.estimated_kp ?? l.kp_index) } : null;
});
export const solarWind = () => cached('wind', 3 * MIN, async () => {
  const [m, w] = await Promise.all([getJSON(`${SWPC}/products/summary/solar-wind-mag-field.json`), getJSON(`${SWPC}/products/summary/solar-wind-speed.json`)]);
  const a = rows(m)[0] || m, b = rows(w)[0] || w;
  return { bz: Number(a?.bz_gsm ?? a?.Bz), bt: Number(a?.bt ?? a?.Bt), speed: Number(b?.proton_speed ?? b?.WindSpeed), t: utc(a?.time_tag || b?.time_tag) };
});
// Bz van de laatste uren (1-minuutwaarden, alleen de actieve satelliet); groot bestand, dus niet bewaren
export const bzSeries = () => cached('bz', 10 * MIN, async () => {
  const r = rows(await getJSON(`${SWPC}/json/rtsw/rtsw_mag_1m.json`)).filter((x) => x.active && x.bz_gsm != null);
  const since = Date.now() - 3 * HOUR;
  return r.map((x) => [utc(x.time_tag), Number(x.bz_gsm)]).filter((p) => p[0] >= since && !isNaN(p[1])).sort((a, b) => a[0] - b[0]);
}, { store: false });
// OVATION: kans op noorderlicht per graad; wij willen de band die je vanaf Egmond boven de noordhorizon ziet
export const ovation = (lat = 52.6, lon = 4.6) => cached('ov', 15 * MIN, async () => {
  const j = await getJSON(`${SWPC}/json/ovation_aurora_latest.json`);
  let band = 0, over = 0;
  const l0 = ((Math.round(lon) % 360) + 360) % 360;
  for (const [x, y, v] of j.coordinates || []) {
    const dl = Math.min(Math.abs(x - l0), 360 - Math.abs(x - l0));
    if (dl <= 10 && y >= lat + 3 && y <= lat + 11) band = Math.max(band, v);
    if (dl <= 2 && Math.abs(y - lat) <= 1) over = Math.max(over, v);
  }
  return { band, over, t: utc(j['Forecast Time'] || j['Observation Time']) };
});
export const flares = () => cached('flares', 30 * MIN, async () => rows(await getJSON(`${SWPC}/json/goes/primary/xray-flares-7-day.json`))
  .map((f) => ({ t: utc(f.max_time || f.begin_time), cls: f.max_class || '' })).filter((f) => f.cls && !isNaN(f.t)));
export const flareRank = (c) => ({ A: 0, B: 1, C: 2, M: 3, X: 4 }[String(c)[0]] ?? -1) * 100 + (parseFloat(String(c).slice(1)) || 0);

// ---------- lanceringen ----------
export const launches = () => cached('launches', 30 * MIN, async () => {
  const j = await getJSON('https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=8&mode=normal');
  return (j.results || []).map((l) => ({
    id: l.id, name: l.name, net: Date.parse(l.net), ws: Date.parse(l.window_start), we: Date.parse(l.window_end), prec: l.net_precision?.abbrev || '',
    status: l.status?.abbrev || '', statusName: l.status?.name || '', prob: l.probability, provider: l.launch_service_provider?.name || '', abbrev: l.launch_service_provider?.abbrev || '',
    rocket: l.rocket?.configuration?.full_name || l.rocket?.configuration?.name || '', mission: l.mission?.name || '', mtype: l.mission?.type || '', orbit: l.mission?.orbit?.abbrev || '',
    desc: (l.mission?.description || '').slice(0, 260), pad: l.pad?.name || '', place: l.pad?.location?.name || '', country: l.pad?.country?.alpha_2_code || l.pad?.location?.country?.alpha_2_code || '',
    img: l.image?.thumbnail_url || l.image?.image_url || '', vid: (l.mission?.vid_urls || [])[0]?.url || '', live: !!l.webcast_live,
  })).filter((l) => !isNaN(l.net));
}, { retry: 20 * MIN });

// ---------- golven (Open-Meteo Marine) ----------
export const marine = (lat, lon) => cached('marine', 30 * MIN, async () => {
  const j = await getJSON(`https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&hourly=wave_height,wave_period,wave_direction,swell_wave_height,swell_wave_period&forecast_days=3&past_days=1&timezone=UTC`);
  const H = j.hourly || {}, t = (H.time || []).map((s) => utc(s));
  return t.map((x, i) => ({ t: x, h: H.wave_height?.[i], p: H.wave_period?.[i], d: H.wave_direction?.[i], sh: H.swell_wave_height?.[i], sp: H.swell_wave_period?.[i] })).filter((r) => r.h != null);
});

// ---------- noorderlicht: kans voor Egmond ----------
// Vuistregel voor ~52,6°N: vanaf Kp 5 soms op de camera laag in het noorden, Kp 6 redelijk, Kp 7+ ook met het blote oog.
export function auroraAt({ kp, ov, bz, speed, sunAlt, cloud, moonIllum = 0, moonAlt = -10 }) {
  let act = Math.max(smooth(4.3, 7.3, kp ?? 0), ov != null ? smooth(4, 35, ov) : 0);
  if (bz != null && !isNaN(bz) && bz < -6) act = Math.min(1, act + smooth(-6, -15, bz) * (speed > 450 ? 0.22 : 0.12) * (act > 0.05 ? 1 : 0.5));
  const dark = smooth(-3, -12, sunAlt);
  const clear = cloud == null ? 0.7 : 1 - 0.95 * Math.pow(Math.min(100, Math.max(0, cloud)) / 100, 1.4);
  const moon = 1 - 0.3 * moonIllum * smooth(0, 30, moonAlt);
  const score = Math.round(100 * act * dark * clear * moon);
  const lim = [[act, 'activity'], [dark, 'light'], [clear, 'clouds']].sort((a, b) => a[0] - b[0])[0][1];
  return { score, act, dark, clear, moon, limit: lim };
}
export function auroraLabel(s) {
  if (s >= 65) return { t: 'Goede kans', s: 'Naar buiten, kijk laag naar het noorden', c: '#5ee6a0' };
  if (s >= 40) return { t: 'Redelijke kans', s: 'Camera richting noorden, lange sluitertijd', c: '#8fe3b8' };
  if (s >= 20) return { t: 'Kleine kans', s: 'Hooguit zwak op een foto, laag in het noorden', c: '#b9c9a8' };
  if (s >= 5) return { t: 'Heel kleine kans', s: 'Alleen bij een onverwachte opleving', c: '#9aa5b5' };
  return { t: 'Geen noorderlicht', s: '', c: '#7c8696' };
}
export const kpColor = (kp) => (kp >= 7 ? '#c77dff' : kp >= 6 ? '#ff6b9a' : kp >= 5 ? '#ffb347' : kp >= 4 ? '#e8d36a' : '#5fae8c');
export const moonIllum = (p) => (1 - Math.cos(2 * Math.PI * p)) / 2;
const kpAt = (kp, t) => { let v = null; for (const r of kp || []) { if (r.t <= t) v = r.kp; else break; } return v; };

// Uur voor uur tot morgenochtend 08:00
export function auroraTonight({ kp, ov, wind, clouds, lat, lon, now }) {
  const h0 = new Date(now); h0.setMinutes(0, 0, 0);
  const end = new Date(now); if (end.getHours() >= 8) end.setDate(end.getDate() + 1); end.setHours(8, 0, 0, 0);
  let start = +h0; if (h0.getHours() >= 8 && h0.getHours() < 15) { const s = new Date(now); s.setHours(16, 0, 0, 0); start = +s; }
  const out = [];
  for (let t = start; t <= +end; t += HOUR) {
    const mid = t + 30 * MIN, sp = sunPos(new Date(mid), lat, lon), mp = moonPos(new Date(mid), lat, lon);
    const first = t <= now && now < t + HOUR;
    const r = auroraAt({ kp: kpAt(kp, mid), ov: first ? ov : null, bz: first ? wind?.bz : null, speed: wind?.speed, sunAlt: sp.alt, cloud: cloudAt(clouds, mid), moonIllum: moonIllum(mp.phase), moonAlt: mp.alt });
    out.push({ t, ...r, cloud: cloudAt(clouds, mid), kp: kpAt(kp, mid) });
  }
  return out;
}
export const cloudAt = (rows, t) => { if (!rows?.length) return null; let v = null; for (const r of rows) { if (r[0] <= t) v = r[1]; else break; } return v ?? rows[0][1]; };

// ---------- satellieten ----------
const CT = 'https://celestrak.org/NORAD/elements/gp.php';
// CelesTrak geeft 403 als je dezelfde set binnen 2 uur opnieuw haalt; dan houden we de oude en wachten we 2 uur
const tleText = (group, ttl) => cached('tle-' + group, ttl, async () => {
  const txt = await getText(`${CT}?GROUP=${group}&FORMAT=tle`);
  const L = txt.split(/\r?\n/).map((s) => s.trimEnd()), out = [];
  for (let i = 0; i + 2 < L.length + 1; i++) if (L[i]?.startsWith('1 ') && L[i + 1]?.startsWith('2 ')) { out.push([group === 'starlink' ? '' : (L[i - 1] || '').trim(), L[i], L[i + 1]]); i++; }
  if (!out.length) throw new Error('leeg');
  return out;
}, { retry: 2 * HOUR });

const R2D = 180 / Math.PI;
export class SatSky {
  constructor(lat, lon) { this.obs = { latitude: lat / R2D, longitude: lon / R2D, height: 0.005 }; this.lat = lat; this.lon = lon; this.ready = false; this.sl = []; this.st = []; }
  async load() {
    const [st, sl] = await Promise.all([tleText('stations', 8 * HOUR), tleText('starlink', 10 * HOUR)]);
    const key = (st?.length || 0) + '|' + (sl?.length || 0) + '|' + (sl?.[0]?.[1] || '');
    if (key === this._key) return this; this._key = key;
    const mk = (r) => { try { const s = twoline2satrec(r[1], r[2]); return s && !s.error ? s : null; } catch (e) { return null; } };
    this.st = [];
    for (const r of st || []) {
      const id = r[1].slice(2, 7).trim();
      if (id === '25544' || id === '48274') { const s = mk(r); if (s) this.st.push({ id, name: id === '25544' ? 'ISS' : 'Tiangong', kind: id === '25544' ? 'iss' : 'css', s }); }
    }
    this.sl = [];
    const groups = {};
    for (const r of sl || []) {
      const s = mk(r); if (!s) continue;
      const des = r[1].slice(9, 14).trim(), n = parseFloat(r[2].slice(52, 63));
      const o = { s, des, n }; this.sl.push(o);
      (groups[des] = groups[des] || []).push(o);
    }
    // verse treinen: een lancering waarvan de satellieten nog laag hangen (hoge omloopfrequentie)
    this.trains = Object.entries(groups).map(([des, a]) => {
      const ns = a.map((x) => x.n).sort((x, y) => x - y), med = ns[Math.floor(ns.length / 2)];
      return { des, count: a.length, med, rep: a[Math.floor(a.length / 2)], members: a };
    }).filter((g) => g.count >= 8 && g.med >= 15.45).sort((a, b) => b.des.localeCompare(a.des)).slice(0, 6);
    this.trains.forEach((g) => { g.members.forEach((m) => { m.train = true; }); g.altKm = Math.round(Math.pow(398600.4418 / Math.pow((g.med * 2 * Math.PI) / 86400, 2), 1 / 3) - 6378); g.label = `20${g.des.slice(0, 2)}-${g.des.slice(2)}`; });
    this.ready = true; this._passAt = 0;
    return this;
  }
  look(s, d, gm, sun) {
    const pv = propagate(s, d); if (!pv || !pv.position || typeof pv.position === 'boolean') return null;
    const la = ecfToLookAngles(this.obs, eciToEcf(pv.position, gm));
    return { az: ((la.azimuth * R2D) % 360 + 360) % 360, el: la.elevation * R2D, km: la.rangeSat, lit: sun ? shadowFraction(sun, pv.position) < 0.5 : null, pos: pv.position };
  }
  // posities nu: alle Starlinks boven de horizon + ISS/Tiangong
  now(d = new Date()) {
    const gm = gstime(d), sun = satSun(jday(d)).rsun, dark = sunPos(d, this.lat, this.lon).alt < -6;
    const sl = []; let lit = 0;
    for (const o of this.sl) { const l = this.look(o.s, d, gm, null); if (l && l.el > 0) { l.lit = shadowFraction(sun, l.pos) < 0.5; if (l.lit) lit++; l.train = !!o.train; sl.push(l); } }
    const st = this.st.map((x) => { const l = this.look(x.s, d, gm, sun); if (!l) return null; const g = eciToGeodetic(l.pos, gm); return { ...x, ...l, altKm: g.height }; }).filter(Boolean);
    return { sl, lit, dark, st, total: this.sl.length };
  }
  // zichtbare overkomsten: jij in het donker (zon < -6°), satelliet in de zon en > 10° boven de horizon
  passes(from = Date.now(), hours = 36, step = 20e3) {
    if (this._passAt && Math.abs(from - this._passAt) < 20 * MIN && this._passes) return this._passes;
    const cand = [...this.st.map((x) => ({ name: x.name, kind: x.kind, s: x.s })), ...(this.trains || []).map((g) => ({ name: 'Starlink-trein', kind: 'train', s: g.rep.s, g }))];
    const out = [];
    const darkMin = new Map();
    const isDark = (t) => { const k = Math.floor(t / 300e3); if (!darkMin.has(k)) darkMin.set(k, sunPos(new Date(k * 300e3 + 150e3), this.lat, this.lon).alt < -6); return darkMin.get(k); };
    for (const c of cand) {
      let cur = null;
      for (let t = from; t <= from + hours * HOUR; t += step) {
        let vis = false, l = null;
        if (isDark(t)) {
          const d = new Date(t); l = this.look(c.s, d, gstime(d), satSun(jday(d)).rsun);
          vis = !!l && l.el >= 10 && l.lit;
        }
        if (vis) {
          if (!cur) cur = { name: c.name, kind: c.kind, g: c.g, t0: t, az0: l.az, el0: l.el, max: l.el, tmax: t, azmax: l.az, track: [] };
          cur.t1 = t; cur.az1 = l.az; cur.el1 = l.el; if (l.el > cur.max) { cur.max = l.el; cur.tmax = t; cur.azmax = l.az; }
          if (cur.track.length < 120) cur.track.push([l.az, l.el]);
        } else if (cur) {
          // reden van verdwijnen: nog hoog genoeg = aardschaduw
          cur.shadow = !!l && l.el >= 10 && !l.lit; if (cur.t1 - cur.t0 >= 40e3) out.push(cur); cur = null;
        }
      }
      if (cur && cur.t1 - cur.t0 >= 40e3) out.push(cur);
    }
    this._passAt = from; this._passes = out.sort((a, b) => a.t0 - b.t0);
    return this._passes;
  }
}

// ---------- maan ----------
export function moonTimes(day, lat, lon) {
  const d0 = new Date(day); d0.setHours(0, 0, 0, 0);
  let rise = null, set = null, prev = moonPos(d0, lat, lon).alt;
  for (let m = 5; m <= 1440; m += 5) { const t = new Date(+d0 + m * MIN), a = moonPos(t, lat, lon).alt; if (prev < 0.125 && a >= 0.125 && rise == null) rise = +t; if (prev >= 0.125 && a < 0.125 && set == null) set = +t; prev = a; }
  return { rise, set };
}
export function nextPhase(now, target) { // target 0 = nieuw, 0.5 = vol
  for (let h = 1; h < 24 * 31; h += 1) { const t = +now + h * HOUR, p = moonPos(new Date(t), 0, 0).phase, q = moonPos(new Date(t - HOUR), 0, 0).phase; const a = ((q - target + 1.5) % 1) - 0.5, b = ((p - target + 1.5) % 1) - 0.5; if (a < 0 && b >= 0) return t; }
  return null;
}

// ---------- meteorenzwermen (piekdatum per jaar ongeveer gelijk) ----------
export const SHOWERS = [
  { n: 'Quadrantiden', m: 1, d: 4, zhr: 110, tip: 'na middernacht, richting noordoost' },
  { n: 'Lyriden', m: 4, d: 22, zhr: 18, tip: 'tweede helft van de nacht' },
  { n: 'Eta Aquariden', m: 5, d: 6, zhr: 50, tip: 'vlak voor zonsopkomst, laag in het oosten' },
  { n: 'Perseïden', m: 8, d: 12, zhr: 100, tip: 'na middernacht, overal aan de hemel' },
  { n: 'Draconiden', m: 10, d: 8, zhr: 10, tip: 'vroeg in de avond' },
  { n: 'Orioniden', m: 10, d: 21, zhr: 20, tip: 'na middernacht' },
  { n: 'Leoniden', m: 11, d: 17, zhr: 15, tip: 'na middernacht' },
  { n: 'Geminiden', m: 12, d: 14, zhr: 150, tip: 'de hele nacht, het mooist rond 02:00' },
  { n: 'Ursiden', m: 12, d: 22, zhr: 10, tip: 'de hele nacht, richting noord' },
];
export function nextShowers(now, n = 3) {
  const y = new Date(now).getFullYear(), all = [];
  for (const yy of [y, y + 1]) for (const s of SHOWERS) { const t = +new Date(yy, s.m - 1, s.d, 2, 0); if (t > +now - 30 * HOUR) all.push({ ...s, t, illum: moonIllum(moonPos(new Date(t), 0, 0).phase) }); }
  return all.sort((a, b) => a.t - b.t).slice(0, n);
}
