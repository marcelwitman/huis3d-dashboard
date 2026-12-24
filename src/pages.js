// Extra dashboards naast het 3D-huis: Energie, Weer en Zee, in dezelfde glazen stijl.
import { sunPos, daySeries, energy } from './solar.js';
import { airlineColor } from './plane.js';
import { marine } from './space.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d) => Number(v).toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });
const num = (st) => (st && st.state !== '' && !isNaN(Number(st.state)) ? Number(st.state) : null);
const hm = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
const DIRS = ['N', 'NNO', 'NO', 'ONO', 'O', 'OZO', 'ZO', 'ZZO', 'Z', 'ZZW', 'ZW', 'WZW', 'W', 'WNW', 'NW', 'NNW'];
const DIRS_EN = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
const BFT = ['Windstil', 'Zwak', 'Zwak', 'Matig', 'Matig', 'Vrij krachtig', 'Krachtig', 'Hard', 'Stormachtig', 'Storm', 'Zware storm', 'Zeer zware storm', 'Orkaan'];
const BFT_KMH = [0, 3, 9, 15, 24, 34, 44, 56, 68, 82, 96, 110, 125];
const WX_NL = {
  'clear-night': 'Helder', cloudy: 'Bewolkt', fog: 'Mist', hail: 'Hagel', lightning: 'Onweer', 'lightning-rainy': 'Onweersbuien',
  partlycloudy: 'Half bewolkt', pouring: 'Stortregen', rainy: 'Regen', snowy: 'Sneeuw', 'snowy-rainy': 'Natte sneeuw', sunny: 'Zonnig', windy: 'Winderig', 'windy-variant': 'Winderig', exceptional: 'Uitzonderlijk',
};

export function dirDeg(v) {
  if (v == null) return null;
  const n = Number(v); if (v !== '' && !isNaN(n)) return n;
  const s = String(v).trim().toUpperCase();
  let i = DIRS.indexOf(s); if (i < 0) i = DIRS_EN.indexOf(s);
  return i < 0 ? null : i * 22.5;
}
const dirName = (deg) => DIRS[Math.round(deg / 22.5) % 16];

// ---------- iconen ----------
const P = {
  siren: 'M7 18v-6a5 5 0 0 1 10 0v6 M5 21h14v-3H5z M12 2v2 M4.2 5.2l1.4 1.4 M19.8 5.2l-1.4 1.4 M2 11h2 M20 11h2',
  boat: 'M3 16l2 4h14l2-4z M6 16V11h12v5 M9 11V7h6v4 M12 3v4 M2 22c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', flame: 'M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z',
  plug: 'M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5', sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z', gauge: 'M4 18a9 9 0 1 1 16 0 M12 13l4-4', wind: 'M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8',
  wave: 'M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', temp: 'M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7',
  down: 'M12 5v14 M5 12l7 7 7-7', up: 'M12 19V5 M5 12l7-7 7 7', solar: 'M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  sofa: 'M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3 M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z M5 18v2 M19 18v2',
  pan: 'M3 11h13a0 0 0 0 1 0 0 5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M16 12h5 M7 7c0-1 1-1 1-2 M11 7c0-1 1-1 1-2',
  door: 'M6 21V3h12v18 M3 21h18 M14 12h.01', home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  tree: 'M12 3l6 8h-3l4 6H5l4-6H6z M12 17v4', power: 'M12 3v9 M6.3 7a8 8 0 1 0 11.4 0',
  string: 'M2 6c5 5 15 5 20 0 M6 9v2 M12 10.5v2 M18 9v2 M5.2 11h1.6v3H5.2z M11.2 12.5h1.6v3h-1.6z M17.2 11h1.6v3h-1.6z',
  plane: 'M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z',
  fin: 'M2 17c3 2 7 2 10 0s7-2 10 0 M5 15c1-5 4-9 9-10-1 3-1 6 1 9', moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z', water: 'M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z',
};
export function ico(name) {
  const p = P[name] || P.sun;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p.split(' M').map((d, i) => `<path d="${i ? 'M' + d : d}"/>`).join('')}</svg>`;
}

// Gekleurd weericoon (48x48)
export function wx(cond, night) {
  const cloud = (fill = '#e4eaf3', t = '') => `<path transform="${t}" d="M14 37h21a8 8 0 0 0 1.2-15.9A10.5 10.5 0 0 0 16.2 19.4 9 9 0 0 0 14 37z" fill="${fill}"/>`;
  const sun = (cx = 24, cy = 24, r = 8.5) => `<g stroke="#ffc857" stroke-width="2.6" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const s = Math.sin(a * Math.PI / 180), c = Math.cos(a * Math.PI / 180); return `<line x1="${cx + s * (r + 4)}" y1="${cy - c * (r + 4)}" x2="${cx + s * (r + 7.5)}" y2="${cy - c * (r + 7.5)}"/>`; }).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffc857"/>`;
  const moon = (t = '') => `<path transform="${t}" d="M31 30.5A12 12 0 1 1 20.5 13a10 10 0 0 0 10.5 17.5z" fill="#efe6c4"/>`;
  const drops = (n, col = '#6fb2ff') => `<g stroke="${col}" stroke-width="2.4" stroke-linecap="round">${Array.from({ length: n }, (_, i) => { const x = 17 + i * (14 / Math.max(1, n - 1)); return `<line x1="${x}" y1="40" x2="${x - 2}" y2="45"/>`; }).join('')}</g>`;
  let b;
  switch (cond) {
    case 'sunny': b = night ? moon('translate(4 2)') : sun(); break;
    case 'clear-night': b = moon('translate(4 2)'); break;
    case 'partlycloudy': b = (night ? moon('translate(-3 -6) scale(.8)') : sun(18, 17, 7)) + cloud('#e4eaf3', 'translate(4 3)'); break;
    case 'cloudy': b = cloud('#9aa7bb', 'translate(-6 -6) scale(.85)') + cloud(); break;
    case 'rainy': b = cloud('#c9d3e1', 'translate(0 -4)') + drops(3); break;
    case 'pouring': b = cloud('#9aa7bb', 'translate(0 -4)') + drops(5); break;
    case 'lightning': case 'lightning-rainy': b = cloud('#9aa7bb', 'translate(0 -4)') + '<path d="M25 33l-5 8h5l-2 6 7-9h-5l2-5z" fill="#ffc857"/>'; break;
    case 'snowy': case 'snowy-rainy': case 'hail': b = cloud('#e4eaf3', 'translate(0 -4)') + '<g fill="#fff">' + [16, 23, 30].map((x) => `<circle cx="${x}" cy="42" r="2"/>`).join('') + '</g>'; break;
    case 'fog': b = '<g stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><line x1="8" y1="18" x2="40" y2="18"/><line x1="12" y1="25" x2="36" y2="25"/><line x1="8" y1="32" x2="40" y2="32"/><line x1="14" y1="39" x2="34" y2="39"/></g>'; break;
    case 'windy': case 'windy-variant': b = '<g fill="none" stroke="#c9d3e1" stroke-width="3" stroke-linecap="round"><path d="M6 18h22a5 5 0 1 0-5-5"/><path d="M6 26h30a5 5 0 1 1-5 5"/><path d="M6 34h14"/></g>'; break;
    default: b = cloud();
  }
  return `<svg viewBox="0 0 48 48" class="wx">${b}</svg>`;
}

// ---------- grafieken (SVG op echte pixelmaat, zodat tekst scherp blijft) ----------
function niceMax(v) {
  if (!(v > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}
function axisY(w, h, pad, max, fmt) {
  const f = max / Math.pow(10, Math.floor(Math.log10(max))), ticks = f === 2 || f === 4 ? 4 : 5, step = max / ticks;
  // zo weinig decimalen als nodig, zodat elke streep een ander getal krijgt (0,25 i.p.v. 0,3 · 0,3)
  let dec = 0; while (dec < 3 && Math.abs(Math.round(step * 10 ** dec) - step * 10 ** dec) > 1e-6) dec++;
  let s = '';
  for (let i = 0; i <= ticks; i++) {
    const v = step * i, y = h - pad.b - ((h - pad.t - pad.b) * i) / ticks;
    s += `<line class="gl" x1="${pad.l}" x2="${w - pad.r}" y1="${y}" y2="${y}"/><text class="yt" x="${pad.l - 6}" y="${y + 3.5}" text-anchor="end">${fmt(v, dec)}</text>`;
  }
  return s;
}
// Tijdreeks-grafiek: series = [{pts:[[t,v]], color, fill, dash, step}]
export function timeChart(w, h, { x0, x1, series, fmt = (v, d) => nf(v, d ?? 0), xticks = [], now, max, floor = 1 }) {
  const pad = { l: 40, r: 10, t: 10, b: 22 };
  const vmax = niceMax(max ?? Math.max(floor, ...series.flatMap((s) => s.pts.map((p) => p[1]))));
  const X = (t) => pad.l + ((t - x0) / (x1 - x0)) * (w - pad.l - pad.r), Y = (v) => h - pad.b - (v / vmax) * (h - pad.t - pad.b);
  let s = `<svg width="${w}" height="${h}" class="chart">` + axisY(w, h, pad, vmax, fmt);
  s += xticks.map(([t, l]) => `<text class="xt" x="${X(t)}" y="${h - 6}" text-anchor="middle">${l}</text>`).join('');
  series.forEach((se, k) => {
    const ps = se.pts.filter((p) => p[0] >= x0 && p[0] <= x1 && p[1] != null);
    if (ps.length < 2) return;
    let d = '';
    ps.forEach((p, i) => { const x = X(p[0]).toFixed(1), y = Y(Math.max(0, p[1])).toFixed(1); d += i ? (se.step ? `H${x}V${y}` : `L${x} ${y}`) : `M${x} ${y}`; });
    if (se.fill) s += `<defs><linearGradient id="g${k}${se.color.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${se.color}" stop-opacity="${se.fill}"/><stop offset="1" stop-color="${se.color}" stop-opacity="0"/></linearGradient></defs><path d="${d} L${X(ps[ps.length - 1][0]).toFixed(1)} ${Y(0)} L${X(ps[0][0]).toFixed(1)} ${Y(0)} Z" fill="url(#g${k}${se.color.slice(1)})"/>`;
    s += `<path d="${d}" fill="none" stroke="${se.color}" stroke-width="${se.width || 2}" ${se.dash ? 'stroke-dasharray="4 4"' : ''} stroke-linejoin="round"/>`;
  });
  if (now != null && now > x0 && now < x1) s += `<line class="nowl" x1="${X(now)}" x2="${X(now)}" y1="${pad.t}" y2="${h - pad.b}"/>`;
  return s + '</svg>';
}
// Staafgrafiek per dag: items = [{label, v, hi}]
export function barChart(w, h, items, { color = '#6fb2ff', fmt = (v, d) => nf(v, d ?? 0), avg = true, top, dim = 0.55, floor = 0.001 } = {}) {
  const pad = { l: 40, r: 10, t: 16, b: 22 };
  const vmax = niceMax(Math.max(floor, ...items.map((i) => (i.v || 0) * 1.08)));
  const n = items.length, bw = (w - pad.l - pad.r) / n, Y = (v) => h - pad.b - (v / vmax) * (h - pad.t - pad.b);
  let s = `<svg width="${w}" height="${h}" class="chart">` + axisY(w, h, pad, vmax, fmt);
  const every = Math.ceil(n / Math.max(1, Math.floor((w - 50) / 34)));
  items.forEach((it, i) => {
    const x = pad.l + i * bw + bw * 0.18, bwi = bw * 0.64, v = it.v || 0, y = Y(v);
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bwi.toFixed(1)}" height="${Math.max(0, Y(0) - y).toFixed(1)}" rx="${Math.min(4, bwi / 3)}" fill="${color}" opacity="${it.hi ? 1 : dim}"><title>${esc(it.title || it.label)}: ${fmt(v)}</title></rect>`;
    if (it.hi && top) s += `<text class="bt" x="${x + bwi / 2}" y="${y - 5}" text-anchor="middle">${top(v)}</text>`;
    if ((n - 1 - i) % every === 0) s += `<text class="xt" x="${x + bwi / 2}" y="${h - 6}" text-anchor="middle">${esc(it.label)}</text>`;
  });
  const vals = items.filter((i) => i.v != null && !i.hi).map((i) => i.v);
  if (avg && vals.length) { const a = vals.reduce((x, y) => x + y, 0) / vals.length; s += `<line class="avg" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(a)}" y2="${Y(a)}"/>`; }
  return s + '</svg>';
}

// Gegroepeerde staven: cats = maanden, series = [{name, color, vals}]
export function groupChart(w, h, cats, series, { dec = 0, minLabel = 0 } = {}) {
  const pad = { l: 44, r: 10, t: 12, b: 22 };
  const vmax = niceMax(Math.max(1, ...series.flatMap((s) => s.vals.map((v) => v || 0))) * 1.05);
  const n = cats.length, gw = (w - pad.l - pad.r) / n, k = Math.max(1, series.length), bw = Math.min(46, (gw * 0.86) / k), Y = (v) => h - pad.b - (v / vmax) * (h - pad.t - pad.b);
  let s = `<svg width="${w}" height="${h}" class="chart">` + axisY(w, h, pad, vmax, (v, d) => nf(v, d));
  cats.forEach((cat, i) => {
    const gx = pad.l + i * gw + (gw - bw * k) / 2;
    series.forEach((se, j) => {
      const v = se.vals[i]; if (v == null) return;
      const x = gx + j * bw + 1, y = Y(v), hh = Math.max(0, Y(0) - y);
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${hh.toFixed(1)}" rx="3" fill="${se.color}"><title>${esc(se.name)} ${cat}: ${nf(v, dec)}</title></rect>`;
      if (v >= minLabel && bw >= 15 && hh > 34) s += `<text class="vl" fill="${se.lc || '#fff'}" transform="translate(${x + bw / 2 + 3.5} ${y + hh / 2}) rotate(-90)" text-anchor="middle">${nf(v, dec)}</text>`;
    });
    s += `<text class="xt" x="${pad.l + i * gw + gw / 2}" y="${h - 6}" text-anchor="middle">${cat}</text>`;
  });
  return s + '</svg>';
}

// ---------- maan ----------
const SYN = 29.530588853, NEW0 = Date.UTC(2000, 0, 6, 18, 14);
export function moonPhase(d) { const p = (((+d - NEW0) / 864e5) % SYN) / SYN; return p < 0 ? p + 1 : p; }
export function moonName(p) {
  const i = Math.floor(((p * 8) + 0.5)) % 8;
  return ['Nieuwe maan', 'Wassende sikkel', 'Eerste kwartier', 'Wassende maan', 'Volle maan', 'Afnemende maan', 'Laatste kwartier', 'Afnemende sikkel'][i];
}
export function moonSvg(p, r = 34) {
  const c = r + 2, k = Math.cos(2 * Math.PI * p), wax = p < 0.5;
  const d = `M${c} ${c - r} A${r} ${r} 0 0 ${wax ? 1 : 0} ${c} ${c + r} A${Math.abs(k) * r} ${r} 0 0 ${wax ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0)} ${c} ${c - r}Z`;
  return `<svg viewBox="0 0 ${2 * c} ${2 * c}" class="moon"><defs><radialGradient id="mg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fbf6e2"/><stop offset="1" stop-color="#d8cfae"/></radialGradient></defs><circle cx="${c}" cy="${c}" r="${r}" fill="#2a3244"/><path d="${d}" fill="url(#mg)"/></svg>`;
}

// ---------- zon op/onder uit de zonnestand ----------
export function sunTimes(day, lat, lon) {
  const d0 = new Date(day); d0.setHours(0, 0, 0, 0);
  let rise = null, set = null, prev = sunPos(d0, lat, lon).alt, peak = [0, -90];
  for (let m = 2; m <= 1440; m += 2) {
    const t = new Date(+d0 + m * 6e4), a = sunPos(t, lat, lon).alt;
    if (prev < -0.833 && a >= -0.833 && !rise) rise = +t; if (prev >= -0.833 && a < -0.833) set = +t;
    if (a > peak[1]) peak = [+t, a]; prev = a;
  }
  return { rise, set, noon: peak[0], maxAlt: peak[1] };
}

// ---------- basis voor een pagina ----------
export class Page {
  constructor(card, cfg, el) { this.card = card; this.cfg = cfg; this.el = el; this.cache = {}; }
  get hass() { return this.card._hass; }
  st(id) { return this.card._st(id); }
  now() { return this.card._now(); }
  head(title, sub, extra = '') {
    return `<header class="ph"><div><div class="title">${esc(title)}</div><div class="sub">${esc(sub || '')}</div></div>${extra}<div class="clock"><div class="time ptime"></div><div class="date pdate"></div></div></header>`;
  }
  panel(cls, title, body, extra = '') { return `<section class="glass pn ${cls}">${title ? `<div class="pt"><span>${title}</span>${extra}</div>` : ''}${body}</section>`; }
  tile(key, iconName, name, color) {
    return `<div class="glass tile" data-k="${key}" tabindex="0"><div class="ic" style="color:${color}">${ico(iconName)}</div><div class="txt"><div class="name">${esc(name)}</div><div class="val"><span class="v">—</span><span class="u"></span></div><div class="sec"></div></div></div>`;
  }
  setTile(key, v, u, sec, tip) {
    const t = this.el.querySelector(`.tile[data-k="${key}"]`); if (!t) return;
    t.querySelector('.v').textContent = v; t.querySelector('.u').textContent = u || ''; const se = t.querySelector('.sec'); se.textContent = sec || ''; se.title = tip || sec || '';
  }
  fmtEnt(id, d) {
    const st = this.st(id), n = num(st);
    if (n == null) return { v: st ? st.state : '—', u: '', n: null };
    let u = st.attributes.unit_of_measurement || '', v = n;
    if (u === 'W' && Math.abs(n) >= 1000) { v = n / 1000; u = 'kW'; }
    return { v: nf(v, d ?? (Math.abs(v) >= 100 ? 0 : Math.abs(v) < 10 ? 2 : 1)), u, n };
  }
  w(sel) { const e = this.el.querySelector(sel); return e ? Math.max(200, e.clientWidth) : 600; }
  onClickMore(sel, id) { const e = this.el.querySelector(sel); if (e && id) e.addEventListener('click', () => this.card._moreInfo(id)); }
  async history(id, startMs) {
    const key = 'h' + id, c = this.cache[key];
    if (c && Date.now() - c.ts < 5 * 60e3) return c.pts;
    let pts = [];
    try {
      if (this.hass?.demoHistory) pts = this.hass.demoHistory(id, startMs);
      else if (this.hass?.callApi) {
        const res = await this.hass.callApi('GET', `history/period/${new Date(startMs).toISOString()}?filter_entity_id=${encodeURIComponent(id)}&minimal_response&no_attributes`);
        const kw = this.st(id)?.attributes.unit_of_measurement === 'kW';
        pts = ((res && res[0]) || []).map((p) => [new Date(p.last_changed || p.lu * 1000).getTime(), Number(p.state ?? p.s) * (kw ? 1000 : 1)]).filter((p) => !isNaN(p[1]));
      }
    } catch (e) { pts = []; }
    this.cache[key] = { ts: Date.now(), pts };
    return pts;
  }
  // Dagtotalen uit de statistieken van HA (werkt voor sensoren met state_class)
  async daily(ids, days) {
    const key = 'd' + ids.join() + days, c = this.cache[key];
    if (c && Date.now() - c.ts < 15 * 60e3) return c.res;
    const end = new Date(this.now()); end.setHours(0, 0, 0, 0);
    const start = new Date(+end - days * 864e5);
    let res = {};
    try {
      const msg = { type: 'recorder/statistics_during_period', start_time: start.toISOString(), end_time: end.toISOString(), statistic_ids: ids, period: 'day', types: ['change', 'max'] };
      const raw = this.hass?.demoWS ? this.hass.demoWS(msg) : this.hass?.callWS ? await this.hass.callWS(msg) : {};
      for (const id of ids) res[id] = (raw[id] || []).map((r) => ({ t: typeof r.start === 'number' ? r.start : Date.parse(r.start), v: r.change ?? r.max }));
    } catch (e) { res = {}; }
    this.cache[key] = { ts: Date.now(), res };
    return res;
  }
  // ---------- wind (gedeeld door Weer en Zee) ----------
  _wind() {
    const c = this.cfg, w = this.st(c.weather)?.attributes || {};
    let deg = c.wind_direction ? dirDeg(this.st(c.wind_direction)?.state) : null;
    if (deg == null) { const be = this.st(c.wind_bearing || c.weather); deg = dirDeg(be?.attributes?.wind_bearing ?? (be && be.state !== '' && !isNaN(Number(be.state)) ? be.state : null)); }
    const toB = (k) => { const i = BFT_KMH.findIndex((x, j) => k < (x + (BFT_KMH[j + 1] ?? 999)) / 2); return i < 0 ? 12 : i; };
    let b = num(this.st(c.wind_speed)), kmh = num(this.st(c.wind_kmh)), gust = num(this.st(c.wind_gust));
    const unit = this.st(c.wind_speed)?.attributes.unit_of_measurement;
    if (b != null && unit && /km|m\/s|kn/.test(unit)) { kmh = kmh ?? (unit === 'm/s' ? b * 3.6 : unit === 'kn' ? b * 1.852 : b); b = null; }
    if (kmh == null && w.wind_speed != null) kmh = Number(w.wind_speed) * (w.wind_speed_unit === 'm/s' ? 3.6 : 1);
    if (b == null && kmh != null) b = toB(kmh);
    if (kmh == null && b != null) kmh = BFT_KMH[Math.min(12, Math.round(b))];
    if (gust == null && w.wind_gust_speed != null) gust = Number(w.wind_gust_speed);
    const ang = num(this.st(c.wind_sea_angle));
    const band = ang == null ? null : [[135, '#d4a24c', 'aflandig'], [105, '#e0c48a', 'schuin aflandig'], [75, '#bdbdbd', 'langs de kust'], [45, '#81d4fa', 'schuin aanlandig'], [0, '#29b6f6', 'aanlandig']].find((x) => ang >= x[0]);
    const tst = this.st(c.wind_type);
    const type = tst && !['unknown', 'unavailable', ''].includes(tst.state) ? tst.state : band?.[2];
    return { b: b != null ? Math.round(b) : null, deg, kmh, gust, ang, color: band?.[1] || '#7fd1ff', type };
  }
  compass() {
    const box = this.el.querySelector('.compass'); if (!box) return;
    const { b, deg, kmh, gust, color, type } = this._wind();
    const R = 58, C = 70;
    const ticks = Array.from({ length: 16 }, (_, i) => { const a = i * 22.5 * Math.PI / 180, r1 = i % 4 === 0 ? R - 9 : R - 5; return `<line x1="${C + Math.sin(a) * r1}" y1="${C - Math.cos(a) * r1}" x2="${C + Math.sin(a) * (R - 1)}" y2="${C - Math.cos(a) * (R - 1)}"/>`; }).join('');
    const lab = [['N', 0, '#e57373'], ['O', 90, 'rgba(255,255,255,.6)'], ['Z', 180, 'rgba(255,255,255,.6)'], ['W', 270, '#4fc3f7']].map(([l, d, col]) => { const a = d * Math.PI / 180; return `<text x="${C + Math.sin(a) * (R - 18)}" y="${C + 4 - Math.cos(a) * (R - 18)}" text-anchor="middle" fill="${col}">${l}</text>`; }).join('');
    const img = this.cfg.compass_image ? `<clipPath id="cc"><circle cx="${C}" cy="${C}" r="${R}"/></clipPath><image href="${esc(this.cfg.compass_image)}" x="${C - R}" y="${C - R}" width="${2 * R}" height="${2 * R}" clip-path="url(#cc)" preserveAspectRatio="xMidYMid slice" opacity=".55" onerror="this.remove()"/>` : '';
    // pijl aan de buitenrand, aan de kant waar de wind vandaan komt, wijzend naar binnen
    const arrow = deg != null ? `<g transform="rotate(${deg} ${C} ${C})"><path d="M${C} ${C - R + 26} L${C - 9} ${C - R - 2} L${C} ${C - R + 4} L${C + 9} ${C - R - 2} Z" fill="${color}" style="filter:drop-shadow(0 0 6px ${color})"/><line x1="${C}" y1="${C - R + 26}" x2="${C}" y2="${C - 22}" stroke="${color}" stroke-width="2" stroke-dasharray="2 3" opacity=".7"/></g>` : '';
    box.innerHTML = `<svg viewBox="0 0 140 140" class="cmp">${img}<circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="${color}" stroke-width="3" opacity=".85"/><g class="tk">${ticks}</g>${lab}${arrow}<circle cx="${C}" cy="${C}" r="20" fill="#1b2232" stroke="rgba(255,255,255,.15)"/><text x="${C}" y="${C + 6}" text-anchor="middle" class="bf">${b != null ? b : '—'}</text></svg>
      <div class="wtxt"><div class="big2">${b != null ? `${b} Bft` : '—'}</div><div class="sec">${b != null ? BFT[Math.min(12, b)] : ''}${deg != null ? ` · uit het ${dirName(deg)}` : ''}</div>
      <div class="sec">${kmh != null ? `${nf(kmh, 0)} km/u` : ''}${gust != null ? ` · stoten ${nf(gust, 0)} km/u` : ''}</div>${type ? `<div class="wtype" style="color:${color};border-color:${color}">${esc(type)}</div>` : ''}</div>`;
  }
  destroy() { this._ro?.disconnect(); }
  watchSize() { this._ro = new ResizeObserver(() => { clearTimeout(this._rt); this._rt = setTimeout(() => this.draw?.(), 120); }); this._ro.observe(this.el); }
}

// ---------- Energie ----------
// Stroom links, gas rechts. Vermogen vandaag uit de 5-minutengemiddelden van HA, opgesplitst per meetstekker.
// stroom = geel, gas = oranje; verbruikers in tinten geel zodat ze bij elkaar blijven horen
const EL = '#ffd27a', GAS = '#ff9f6b';
const DEV_COLORS = ['#ffd27a', '#e0a63c', '#fff0c2', '#b8862f', '#f5c35c', '#8f6b2c', '#ffe39a', '#cf9a45'];
const DAY = 864e5, B5 = 300e3;
const kw = (w) => (Math.abs(w) >= 1000 ? `${nf(w / 1000, Math.abs(w) >= 10000 ? 1 : 2)} kW` : `${nf(w, 0)} W`);
const dshort = (t) => new Date(t).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }).replace('.', '');

// Gestapelde vermogensgrafiek: lagen = [{name, color, vals}], total = netto afname (negatief = teruglevering)
export function powerChart(w, h, { x0, total, layers, solar, now }) {
  const pad = { l: 46, r: 10, t: 10, b: 22 }, n = total.length;
  const pos = total.map((v) => (v == null ? null : Math.max(0, v))), neg = total.map((v) => (v == null ? null : Math.min(0, v)));
  const sMax = Math.max(0, ...(solar || []).map((p) => p[1]));
  const top = Math.max(400, ...pos.filter((v) => v != null), sMax) * 1.06, unit = top <= 2000 ? 500 : top <= 6000 ? 1000 : 2000;
  const vmax = Math.ceil(top / unit) * unit;
  const nMin = Math.min(0, ...neg.filter((v) => v != null)), vmin = nMin < -30 ? -Math.ceil((-nMin * 1.1) / (unit / 2)) * (unit / 2) : 0;
  const X = (t) => pad.l + ((t - x0) / DAY) * (w - pad.l - pad.r), Y = (v) => pad.t + ((vmax - v) / (vmax - vmin)) * (h - pad.t - pad.b);
  const Xi = (i) => X(x0 + (i + 0.5) * B5);
  let s = `<svg width="${w}" height="${h}" class="chart pchart">`;
  const ticks = [vmin, ...Array.from({ length: vmax / unit + 1 }, (_, i) => i * unit)].filter((v, i, a) => a.indexOf(v) === i);
  for (const v of ticks) s += `<line class="gl${v === 0 ? ' zl' : ''}" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="yt" x="${pad.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${Math.abs(v) >= 1000 ? nf(v / 1000, Math.abs(v) % 1000 ? 1 : 0) + ' kW' : nf(v, 0) + ' W'}</text>`;
  for (let hh = 0; hh <= 24; hh += 3) s += `<text class="xt" x="${X(x0 + hh * 3600e3)}" y="${h - 6}" text-anchor="middle">${String(hh).padStart(2, '0')}</text>`;
  // aaneengesloten stukken met data
  const runs = []; let cur = null;
  for (let i = 0; i < n; i++) { if (total[i] == null) { cur = null; continue; } if (!cur) runs.push(cur = []); cur.push(i); }
  const band = (lo, hi, run) => { let d = ''; run.forEach((i, k) => { d += `${k ? 'L' : 'M'}${Xi(i).toFixed(1)} ${Y(hi[i]).toFixed(1)}`; }); for (let k = run.length - 1; k >= 0; k--) d += `L${Xi(run[k]).toFixed(1)} ${Y(lo[run[k]]).toFixed(1)}`; return d + 'Z'; };
  const line = (vals, run) => run.map((i, k) => `${k ? 'L' : 'M'}${Xi(i).toFixed(1)} ${Y(vals[i]).toFixed(1)}`).join('');
  let base = Array(n).fill(0);
  layers.forEach((L) => {
    const top = base.map((b, i) => b + (L.vals[i] || 0));
    for (const r of runs) s += `<path d="${band(base, top, r)}" fill="${L.color}" opacity="${L.op ?? 0.82}"/>`;
    base = top;
  });
  for (const r of runs) {
    s += `<path d="${line(pos, r)}" fill="none" stroke="#fff4d6" stroke-width="1.5" stroke-linejoin="round" opacity=".9"/>`;
    if (vmin < 0) s += `<path d="${band(Array(n).fill(0), neg, r)}" fill="#6fdc9a" opacity=".55"/>`;
  }
  if (solar?.length > 1) s += `<path d="${solar.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('')}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="4 4" opacity=".55"/>`;
  if (now != null) s += `<line class="nowl" x1="${X(now)}" x2="${X(now)}" y1="${pad.t}" y2="${h - pad.b}"/>`;
  s += `<line class="cur" x1="0" x2="0" y1="${pad.t}" y2="${h - pad.b}" style="display:none"/>`;
  return { svg: s + '</svg>', X, pad, w };
}

class EnergyPage extends Page {
  render() {
    const c = this.cfg, st = this.hasStats();
    this.range = this.range || 14; this.hidden = this.hidden || { el: new Set(), gas: new Set() };
    const ut = `<div class="seg useg" title="Toon verbruik in kWh/m³ of in euro's">${[['kwh', 'kWh'], ['eur', '€']].map(([v, l]) => `<button data-u="${v}" class="${(this.card._eunit || 'kwh') === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    this.el.innerHTML = this.head(c.name || 'Energie', 'Stroom, gas en zonnepanelen', ut) + `
      <div class="esplit">
        <div class="ecol">
          <div class="eh" style="--ec:#ffd27a">${ico('bolt')}<span>Stroom</span></div>
          <div class="grid etl3">
            ${this.tile('power', 'plug', 'Vermogen nu', EL)}
            ${this.tile('el', 'bolt', 'Vandaag', EL)}
            ${this.tile('sol', 'solar', c.solar_today ? 'Zon vandaag' : 'Zon (schatting)', EL)}
          </div>
          ${st ? this.panel('pcmp', 'Stroom t.o.v. vorig jaar', '<div class="yoy" data-k="el"></div>') : ''}
          ${this.panel('pday', 'Vermogen vandaag', '<div class="ch pc" data-ch="day"></div><div class="plg"></div><div class="psum"></div>')}
          ${this.panel('pdev', 'Verbruikers nu', '<div class="devs"></div>')}
          ${(c.devices || []).some((d) => d.energy) ? this.panel('pcost', 'Per verbruiker', '<div class="dcost"></div>') : ''}
          ${this.panel('pel', 'Stroom per dag', '<div class="ch" data-ch="el"></div><div class="lg sum" data-s="el"></div>', this.seg())}
          ${st ? this.panel('pyears', 'Stroom per stookseizoen (okt t/m apr)', '<div class="ylg" data-y="el"></div><div class="ch" data-ch="y-el"></div><div class="ytot" data-y="el"></div>') : ''}
        </div>
        <div class="ecol">
          <div class="eh" style="--ec:#ff9f6b">${ico('flame')}<span>Gas</span></div>
          <div class="grid etl2">
            ${this.tile('gas', 'flame', 'Vandaag', GAS)}
            ${this.tile('gasm', 'flame', 'Deze maand', GAS)}
          </div>
          ${st ? this.panel('pcmp', 'Gas t.o.v. vorig jaar', '<div class="yoy" data-k="gas"></div>') : ''}
          ${c.gas_stats ? this.panel('pgh', 'Gas vandaag per uur', '<div class="ch" data-ch="gh"></div><div class="lg sum" data-s="gh"></div>') : ''}
          ${this.panel('pgas', 'Gas per dag', '<div class="ch" data-ch="gas"></div><div class="lg sum" data-s="gas"></div>', this.seg())}
          ${c.fireplace ? this.panel('pfire', 'Houtkachel deze winter', '<div class="fire"></div>') : ''}
          ${st ? this.panel('pyears', 'Gas per maand, per jaar', '<div class="ylg" data-y="gas"></div><div class="ch" data-ch="y-gas"></div><div class="ytot" data-y="gas"></div>') : ''}
        </div>
      </div>
      ${c.standby ? `<div class="grid g4" style="margin-top:14px">${this.panel('s4 psb', `${ico('power')} Sluimerverbruik`, '<div class="sb"></div>', '<span class="sbnow"></span>')}</div>` : ''}
      ${c.notes ? `<div class="grid g4" style="margin-top:14px">${this.panel('s4 pnotes', 'Wat veranderde er', this.notes(c.notes))}</div>` : ''}`;
    const map = { power: c.power, el: c.electricity_today, gas: c.gas_today, sol: c.solar_today };
    for (const [k, id] of Object.entries(map)) this.onClickMore(`.tile[data-k="${k}"]`, id);
    this.el.querySelectorAll('.seg:not(.useg) button').forEach((b) => b.addEventListener('click', () => {
      const y = this.el.closest('.dash')?.scrollTop ?? this.el.scrollTop;
      this.range = +b.dataset.v; this.render(); this.update(); this.el.scrollTop = y;
    }));
    this.el.querySelectorAll('.useg button').forEach((b) => b.addEventListener('click', () => {
      this.card._eunit = b.dataset.u; try { localStorage.setItem('huis3d-eunit', b.dataset.u); } catch (e) { /* geen opslag */ }
      this.el.querySelectorAll('.useg button').forEach((x) => x.classList.toggle('on', x === b));
      this.draw(); this.update();
    }));
    this.watchSize();
    this.load();
  }
  // ---------- kWh of euro ----------
  get eur() { return this.card._eunit === 'eur' && !!this.price; }
  pf(kind) { return this.eur ? (kind === 'gas' ? this.price.gas : kind === 'exp' ? this.price.exp : this.price.el) : 1; }
  fq(kind, v, dec = 1) {
    if (v == null || isNaN(v)) return '—';
    if (this.eur) { const e = v * this.pf(kind); return '€ ' + nf(e, Math.abs(e) >= 100 ? 0 : 2); }
    return `${nf(v, dec)} ${kind === 'gas' ? 'm³' : 'kWh'}`;
  }
  // tegel: [waarde, eenheid]
  tq(kind, v, dec) { if (v == null) return ['—', '']; if (this.eur) { const e = v * this.pf(kind); return ['€ ' + nf(e, Math.abs(e) >= 100 ? 0 : 2), '']; } return [nf(v, dec), kind === 'gas' ? 'm³' : 'kWh']; }
  // vaste tarieven uit de Energie-instellingen van HA
  async loadPrice() {
    if (this.price && Date.now() - this.price.ts < 6 * 3600e3) return;
    const c = this.cfg, pr = { el: c.price_electricity ?? null, exp: c.price_export ?? null, gas: c.price_gas ?? null };
    try {
      const r = await this.ws({ type: 'energy/get_prefs' }), imp = [], ex = [];
      for (const src of r?.energy_sources || []) {
        if (src.type === 'grid') {
          const ep = src.entity_energy_price ? num(this.st(src.entity_energy_price)) : src.number_energy_price;
          const xp = src.entity_energy_price_export ? num(this.st(src.entity_energy_price_export)) : src.number_energy_price_export;
          if (ep != null) imp.push(ep); if (xp != null) ex.push(xp);
        } else if (src.type === 'gas') { const gp = src.entity_energy_price ? num(this.st(src.entity_energy_price)) : src.number_energy_price; if (gp != null && pr.gas == null) pr.gas = gp; }
      }
      const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
      if (pr.el == null) pr.el = avg(imp); if (pr.exp == null) pr.exp = avg(ex);
    } catch (e) { /* geen tarieven */ }
    this.price = pr.el != null ? { el: pr.el, exp: pr.exp ?? pr.el, gas: pr.gas ?? 0, ts: Date.now() } : null;
    const seg = this.el.querySelector('.useg'); if (seg) seg.style.display = this.price ? '' : 'none';
  }
  seg(g = 'range', opts = [[7, '7 d'], [14, '14 d'], [30, '30 d']], cur = this.range) { return `<div class="seg">${opts.map(([v, l]) => `<button data-g="${g}" data-v="${v}" class="${cur === v ? 'on' : ''}">${l}</button>`).join('')}</div>`; }
  hasStats() { const c = this.cfg; return !!(c.electricity_stats || c.gas_stats || c.history_before); }
  notes(n) {
    const tbl = (head, rows) => `<table class="nt"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${[].concat(r.when ?? r[0], r.what ?? r[1], r.effect ?? r[2] ?? []).slice(0, head.length).map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return `<div class="notes">${n.changes ? `<div>${tbl(['Wanneer', 'Wijziging', 'Effect'], n.changes)}</div>` : ''}${n.away ? `<div><div class="nsub">Afwezig (lager verbruik in die periode)</div>${tbl(['Wanneer', 'Reis'], n.away)}</div>` : ''}</div>`;
  }
  ws(msg) { return this.hass?.demoWS ? this.hass.demoWS(msg) : this.hass?.callWS ? this.hass.callWS(msg) : {}; }
  // Dagwaarden uit de statistieken; voor de overstapdatum uit de oude bron (bv. Greenchoice)
  async dayMap(kind, start, end) {
    const c = this.cfg, ids = [].concat(c[(kind === 'el' ? 'electricity' : 'gas') + '_stats'] || []), hb = c.history_before || {}, old = hb[kind === 'el' ? 'electricity' : 'gas'];
    if (!ids.length && !old) return null;
    const key = `m${kind}${start}-${end}`; if (this.cache[key] && Date.now() - this.cache[key].ts < 30 * 60e3) return this.cache[key].m;
    const cut = hb.date ? new Date(hb.date + 'T00:00:00').getTime() : -Infinity;
    const msg = { type: 'recorder/statistics_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), statistic_ids: [...ids, ...(old ? [old] : [])], period: 'day', types: ['change'] };
    const m = new Map();
    try {
      const r = await this.ws(msg);
      const add = (id, before) => (r[id] || []).forEach((p) => { const t = typeof p.start === 'number' ? p.start : Date.parse(p.start); if ((t < cut) === before && p.change != null) { const d = new Date(t); d.setHours(0, 0, 0, 0); m.set(+d, (m.get(+d) || 0) + p.change); } });
      ids.forEach((id) => add(id, false)); if (old) add(old, true);
    } catch (e) { /* geen statistieken */ }
    this.cache[key] = { ts: Date.now(), m };
    return m;
  }
  // Alle dagwaarden vanaf ruim twee jaar terug (voor seizoenen, jaren en de vergelijking)
  async longMap(kind) {
    const now = new Date(this.now()), d0 = new Date(now); d0.setHours(0, 0, 0, 0);
    const cs = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
    const start = Math.min(+new Date(cs - 2, 9, 1), +new Date(now.getFullYear() - 2, 0, 1));
    return this.dayMap(kind, start, +d0 + DAY);
  }
  // ---------- t.o.v. vorig jaar ----------
  compare(kind, m) {
    const box = this.el.querySelector(`.yoy[data-k="${kind}"]`); if (!box) return;
    if (!m || !m.size) { box.innerHTML = '<div class="empty">Nog geen statistieken beschikbaar.</div>'; return; }
    const unit = kind === 'el' ? 'kWh' : 'm³', d0 = new Date(this.now()); d0.setHours(0, 0, 0, 0);
    const first = Math.min(...m.keys()), ly = (t) => { const d = new Date(t); d.setFullYear(d.getFullYear() - 1); return +d; };
    const sum = (a, b) => { let s = 0; for (const [t, v] of m) if (t >= a && t < b) s += v; return s; };
    const y = d0.getFullYear(), cs = d0.getMonth() >= 6 ? y : y - 1;
    const back = kind === 'el' ? 7 : 30;
    const periods = [
      [`Laatste ${back} dagen`, +d0 - back * DAY],
      ['Deze maand', +new Date(y, d0.getMonth(), 1)],
      ['Stookseizoen', +new Date(cs, 9, 1)],
      ['Dit jaar', +new Date(y, 0, 1)],
    ];
    const rows = periods.map(([name, a]) => {
      const b = +d0, days = Math.round((b - a) / DAY);
      if (days < 1) return `<div class="yr"><div class="yl"><b>${name}</b><small>nog geen hele dag</small></div><div class="yv"></div><div class="yb"></div></div>`;
      const now = sum(a, b), la = ly(a), lb = ly(b), prev = sum(la, lb), ok = first <= la + 3 * DAY && prev > 0;
      const pct = ok ? Math.round(((now - prev) / prev) * 100) : null, dec = kind === 'gas' || now < 100 ? 1 : 0;
      const span = `${dshort(a)} – ${dshort(b - DAY)}`;
      const bw = ok ? Math.max(now, prev) : 1;
      return `<div class="yr" title="${esc(span)} vergeleken met dezelfde dagen in ${new Date(la).getFullYear()}${new Date(lb - DAY).getFullYear() !== new Date(la).getFullYear() ? '/' + String(new Date(lb - DAY).getFullYear()).slice(2) : ''}">
        <div class="yl"><b>${name}</b><small>${span} · ${days} ${days === 1 ? 'dag' : 'dagen'}</small></div>
        <div class="yv"><div class="ybar"><i style="width:${(now / bw) * 100}%;background:var(--cc)"></i></div><div class="ybar ly"><i style="width:${ok ? (prev / bw) * 100 : 0}%"></i></div>
          <div class="yn"><span><b>${this.fq(kind, now, dec)}</b></span><span>${ok ? `vorig jaar ${this.fq(kind, prev, dec)}` : 'geen data vorig jaar'}</span></div></div>
        <div class="yb">${pct == null ? '' : `<span class="badge ${pct > 0 ? 'more' : pct < 0 ? 'less' : ''}">${pct > 0 ? '▲' : pct < 0 ? '▼' : '='} ${pct > 0 ? '+' : ''}${pct}%</span><small>${pct > 0 ? 'meer' : pct < 0 ? 'minder' : 'gelijk'}</small>`}</div></div>`;
    }).join('');
    box.style.setProperty('--cc', kind === 'el' ? EL : GAS);
    box.innerHTML = rows + `<div class="yfoot">T/m gisteren, vergeleken met dezelfde kalenderdagen een jaar eerder. Het weer telt mee: een koudere periode geeft vanzelf meer verbruik.${this.eur ? ' In euro’s gerekend met de huidige tarieven.' : ''}</div>`;
  }
  // ---------- seizoenen / jaren ----------
  years(mode, m) {
    const now = new Date(this.now());
    let series, cats;
    if (mode === 'el') {
      const cs = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
      cats = ['okt', 'nov', 'dec', 'jan', 'feb', 'mrt', 'apr'];
      series = [2, 1, 0].map((k) => ({ y: cs - k, s0: +new Date(cs - k, 9, 1), e0: +new Date(cs - k + 1, 4, 1), name: `${String(cs - k).slice(2)}/${String(cs - k + 1).slice(2)}`, vals: Array(7).fill(null) }));
      for (const [t, v] of m) { const d = new Date(t), S = series.find((x) => t >= x.s0 && t < x.e0); if (!S) continue; const i = (d.getFullYear() - S.y) * 12 + d.getMonth() - 9; S.vals[i] = (S.vals[i] || 0) + v; }
    } else {
      const y = now.getFullYear();
      cats = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
      series = [2, 1, 0].map((k) => ({ y: y - k, s0: +new Date(y - k, 0, 1), e0: +new Date(y - k + 1, 0, 1), name: String(y - k), vals: Array(12).fill(null) }));
      for (const [t, v] of m) { const d = new Date(t), S = series.find((x) => x.y === d.getFullYear()); if (S) S.vals[d.getMonth()] = (S.vals[d.getMonth()] || 0) + v; }
    }
    (mode === 'el' ? ['#6e5c36', '#b08f4c', EL] : ['#6e4634', '#b06e4e', GAS]).forEach((col, i) => { series[i].color = col; series[i].lc = i === 2 ? '#2a2112' : '#fff'; });
    const cur = series[series.length - 1], dayN = Math.floor((+now - cur.s0) / DAY);
    for (const S of series) {
      const until = new Date(S.s0); until.setDate(until.getDate() + dayN);
      let tot = 0, same = 0, first = Infinity;
      for (const [t, v] of m) { if (t < S.s0 || t >= S.e0) continue; tot += v; if (t < +until) same += v; first = Math.min(first, t); }
      Object.assign(S, { tot, same, complete: first - S.s0 < 3 * DAY });
    }
    this.yr = this.yr || {};
    this.yr[mode] = { mode, cats, series, unit: mode === 'el' ? 'kWh' : 'm³', until: new Date(cur.s0 + dayN * DAY) };
    this.drawYears(mode);
  }
  drawYears(mode) {
    const Y = this.yr?.[mode], box = this.el.querySelector(`[data-ch="y-${mode}"]`); if (!box || !Y) return;
    const hid = this.hidden[mode], lg = this.el.querySelector(`.ylg[data-y="${mode}"]`);
    lg.innerHTML = Y.series.map((s, i) => `<button data-i="${i}" class="${hid.has(i) ? 'off' : ''}"><i style="background:${s.color}"></i>${esc(s.name)}</button>`).join('');
    lg.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.i; hid.has(i) ? hid.delete(i) : hid.add(i); this.drawYears(mode); }));
    const f = this.pf(mode), vis = Y.series.filter((_, i) => !hid.has(i)).map((x) => ({ ...x, vals: x.vals.map((v) => (v == null ? null : v * f)) }));
    box.innerHTML = groupChart(this.w(`[data-ch="y-${mode}"]`), 240, Y.cats, vis, { dec: 0, minLabel: (mode === 'el' ? 150 : 999) * f });
    const cur = Y.series[Y.series.length - 1], lbl = Y.until.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });
    const rows = Y.series.map((s, i) => { const isCur = i === Y.series.length - 1; const diff = !isCur && s.complete && s.same > 0 ? Math.round(((cur.same - s.same) / s.same) * 100) : null; return `<tr><td><i style="background:${s.color}"></i>${esc(s.name)}</td><td>${s.tot ? this.fq(mode, s.tot, 0) : '—'}${s.tot && !s.complete ? ' <span class="nowtag">onvolledig</span>' : ''}</td><td>${s.same ? this.fq(mode, s.same, 0) : '—'}</td><td>${isCur ? '<span class="nowtag">lopend</span>' : diff != null ? `<span class="${diff > 0 ? 'more' : 'less'}">nu ${diff > 0 ? '+' : ''}${diff}%</span>` : ''}</td></tr>`; }).join('');
    this.el.querySelector(`.ytot[data-y="${mode}"]`).innerHTML = `<table class="tt"><thead><tr><th>${mode === 'el' ? 'Seizoen' : 'Jaar'}</th><th>Totaal</th><th>T/m ${lbl}</th><th></th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  // ---------- vermogen vandaag ----------
  async loadPower(d0) {
    const c = this.cfg, devs = (c.devices || []).map((d, i) => ({ ...d, color: d.color || DEV_COLORS[i % DEV_COLORS.length] }));
    this.devCols = Object.fromEntries(devs.map((d) => [d.entity, d.color]));
    const ids = [c.power, ...devs.map((d) => d.entity)].filter(Boolean), n = 288;
    const grid = Object.fromEntries(ids.map((id) => [id, Array(n).fill(null)]));
    let any = false;
    try {
      const r = await this.ws({ type: 'recorder/statistics_during_period', start_time: new Date(d0).toISOString(), end_time: new Date(+this.now()).toISOString(), statistic_ids: ids, period: '5minute', types: ['mean'] });
      for (const id of ids) for (const p of r?.[id] || []) { const t = typeof p.start === 'number' ? p.start : Date.parse(p.start), i = Math.round((t - d0) / B5); if (i >= 0 && i < n && p.mean != null) { grid[id][i] = p.mean * (this.st(id)?.attributes.unit_of_measurement === 'kW' ? 1000 : 1); if (id === c.power) any = true; } }
    } catch (e) { /* geen korte statistieken */ }
    if (!any && c.power) { // terugval: ruwe geschiedenis, tijdgewogen per 5 minuten
      const pts = await this.history(c.power, d0), acc = Array(n).fill(0), dur = Array(n).fill(0), end = +this.now();
      pts.forEach((p, k) => { let a = Math.max(p[0], d0); const b = Math.min(pts[k + 1]?.[0] ?? end, end); while (a < b) { const i = Math.floor((a - d0) / B5), e = Math.min(b, d0 + (i + 1) * B5); if (i >= 0 && i < n) { acc[i] += p[1] * (e - a); dur[i] += e - a; } a = e; } });
      grid[c.power] = acc.map((v, i) => (dur[i] ? v / dur[i] : null));
    }
    this.pdata = { d0, grid, devs };
  }
  drawPower() {
    const ch = this.el.querySelector('[data-ch="day"]'), P = this.pdata; if (!ch || !P) return;
    const c = this.cfg, now = +this.now(), o = this.card._solarCfg(), n = 288;
    const total = P.grid[c.power].slice(), ci = Math.floor((now - P.d0) / B5);
    // laatste (lopende) 5 minuten: actuele standen
    if (ci >= 0 && ci < n && total[ci] == null) { const v = num(this.st(c.power)); if (v != null) { total[ci] = v; P.devs.forEach((d) => { P.grid[d.entity][ci] = num(this.st(d.entity)) ?? 0; }); } }
    const kwh = (arr) => arr.reduce((a, v) => a + (v > 0 ? v : 0), 0) * (5 / 60) / 1000;
    // per stekker: alleen tonen als er vandaag iets van betekenis gebruikt is
    let rem = total.map((v) => (v == null ? null : Math.max(0, v)));
    const layers = [];
    P.devs.map((d) => ({ ...d, vals: P.grid[d.entity], e: kwh(P.grid[d.entity]) })).filter((d) => d.e >= 0.05).sort((a, b) => b.e - a.e).forEach((d) => {
      const vals = rem.map((r, i) => (r == null ? null : Math.min(r, Math.max(0, d.vals[i] || 0))));
      rem = rem.map((r, i) => (r == null ? null : r - (vals[i] || 0)));
      layers.push({ name: d.name, color: d.color, vals, e: d.e, entity: d.entity });
    });
    const imp = kwh(total), exp = total.reduce((a, v) => a + (v < 0 ? -v : 0), 0) * (5 / 60) / 1000;
    const rest = Math.max(0, imp - layers.reduce((a, l) => a + l.e, 0));
    layers.push({ name: 'Overig', color: EL, op: 0.22, vals: rem, e: rest });
    const solar = o ? daySeries(now, o, 15).filter((p) => p[1] > 1) : null;
    const W = this.w('[data-ch="day"]'), H = 230;
    const pc = powerChart(W, H, { x0: P.d0, total, layers, solar, now });
    ch.innerHTML = pc.svg + '<div class="ptip"></div>';
    // legenda met kWh vandaag
    const lg = this.el.querySelector('.plg');
    lg.innerHTML = layers.map((l) => `<span${l.entity ? ` data-e="${esc(l.entity)}"` : ''}><i style="background:${l.color};opacity:${l.op ? 0.6 : 1}"></i>${esc(l.name)} <b>${this.eur ? '€ ' + nf(l.e * this.pf('el'), 2) : nf(l.e, 1)}</b></span>`).join('') + (solar ? '<span class="sdash"><i></i>Zon, heldere lucht</span>' : '') + (exp > 0.05 ? '<span><i style="background:#6fdc9a"></i>Teruglevering</span>' : '');
    lg.querySelectorAll('span[data-e]').forEach((x) => x.addEventListener('click', () => this.card._moreInfo(x.dataset.e)));
    // samenvatting
    const pos = total.map((v, i) => [v, i]).filter(([v]) => v != null);
    const pk = pos.reduce((a, b) => (b[0] > a[0] ? b : a), [-Infinity, 0]);
    const night = pos.filter(([, i]) => i < 60).map(([v]) => v).filter((v) => v > 0);
    const baseW = night.length ? night.sort((a, b) => a - b)[Math.floor(night.length * 0.1)] : null;
    const hmI = (i) => hm(P.d0 + i * B5);
    this.el.querySelector('.psum').innerHTML = pos.length ? [`Afgenomen <b>${this.fq('el', imp, 1)}</b>`, `piek <b>${kw(pk[0])}</b> om ${hmI(pk[1])}`, baseW != null ? `sluipverbruik ’s nachts <b>${kw(baseW)}</b>` : '', exp > 0.05 ? `teruggeleverd <b>${this.eur ? '€ ' + nf(exp * this.pf('exp'), 2) : nf(exp, 1) + ' kWh'}</b>` : ''].filter(Boolean).join(' · ') : 'Nog geen vermogensdata van vandaag';
    // aanraken / bewegen: waarden op dat moment
    const svg = ch.querySelector('svg'), cur = svg.querySelector('.cur'), tip = ch.querySelector('.ptip');
    const show = (ev) => {
      const r = svg.getBoundingClientRect(), x = ev.clientX - r.left, i = Math.floor(((x - pc.pad.l) / (W - pc.pad.l - pc.pad.r)) * n);
      if (i < 0 || i >= n || total[i] == null) { hide(); return; }
      const cx = pc.X(P.d0 + (i + 0.5) * B5);
      cur.setAttribute('x1', cx); cur.setAttribute('x2', cx); cur.style.display = '';
      const parts = layers.filter((l) => (l.vals[i] || 0) >= 15).map((l) => `<div><i style="background:${l.color}"></i>${esc(l.name)}<b>${kw(l.vals[i])}</b></div>`).join('');
      tip.innerHTML = `<div class="tt0">${hmI(i)} – ${hmI(i + 1)}</div><div class="tt1">${total[i] < 0 ? 'Teruglevering' : 'Afname'} <b>${kw(Math.abs(total[i]))}</b></div>${parts}`;
      tip.style.display = 'block';
      const tw = tip.offsetWidth; tip.style.left = `${cx + 12 + tw > W ? cx - tw - 12 : cx + 12}px`;
    };
    const hide = () => { cur.style.display = 'none'; tip.style.display = 'none'; };
    svg.addEventListener('pointermove', show); svg.addEventListener('pointerdown', show); svg.addEventListener('pointerleave', hide);
  }
  async loadGasHours(d0) {
    const ids = [].concat(this.cfg.gas_stats || []); if (!ids.length) return;
    const vals = Array(24).fill(null);
    try {
      const r = await this.ws({ type: 'recorder/statistics_during_period', start_time: new Date(d0).toISOString(), end_time: new Date(+this.now()).toISOString(), statistic_ids: ids, period: 'hour', types: ['change'] });
      for (const id of ids) for (const p of r?.[id] || []) { const t = typeof p.start === 'number' ? p.start : Date.parse(p.start), i = new Date(t).getHours(); if (p.change != null && t >= d0) vals[i] = (vals[i] || 0) + p.change; }
    } catch (e) { /* */ }
    this.gh = vals;
  }
  drawGasHours() {
    const box = this.el.querySelector('[data-ch="gh"]'); if (!box || !this.gh) return;
    const hNow = new Date(this.now()).getHours();
    const f = this.pf('gas'), items = this.gh.map((v, i) => ({ label: String(i).padStart(2, '0'), title: `${String(i).padStart(2, '0')}:00 – ${String(i + 1).padStart(2, '0')}:00`, v: i <= hNow ? (v ?? 0) * f : null, hi: i === hNow }));
    box.innerHTML = barChart(this.w('[data-ch="gh"]'), 150, items, { color: GAS, avg: false, dim: 0.8, floor: this.eur ? 0.1 : 0.05, fmt: (v, d) => (this.eur ? '€' : '') + nf(v, d ?? (v < 1 ? 2 : 1)) });
    const tot = this.gh.reduce((a, v) => a + (v || 0), 0), busy = this.gh.map((v, i) => [v || 0, i]).sort((a, b) => b[0] - a[0])[0];
    const s = this.el.querySelector('.sum[data-s="gh"]');
    if (s) s.innerHTML = tot > 0 ? `Vandaag <b>${this.fq('gas', tot, 2)}</b> · meeste gas tussen <b>${String(busy[1]).padStart(2, '0')}:00 en ${String(busy[1] + 1).padStart(2, '0')}:00</b>` : 'Vandaag nog geen gas gebruikt';
  }
  async load() {
    const c = this.cfg, d0 = new Date(this.now()); d0.setHours(0, 0, 0, 0);
    await this.loadPrice();
    await this.loadPower(+d0);
    await this.loadDevStats(+d0);
    await this.loadFire(+d0);
    await this.loadStandby(+d0);
    const ids = [c.electricity_today, c.gas_today].filter(Boolean);
    this.days = ids.length ? await this.daily(ids, this.range) : {};
    this.long = {};
    for (const [k, id] of [['el', c.electricity_today], ['gas', c.gas_today]]) {
      const m = this.hasStats() ? await this.longMap(k) : await this.dayMap(k, +d0 - this.range * DAY, +d0);
      if (m && m.size) { this.long[k] = m; this.days[id] = [...m].filter(([t]) => t >= +d0 - this.range * DAY && t < +d0).map(([t, v]) => ({ t, v })); }
    }
    await this.loadGasHours(+d0);
    this._lt = Date.now();
    this.draw(); this.update();
  }
  update() {
    const c = this.cfg, o = this.card._solarCfg();
    if (this._lt && Date.now() - this._lt > 5 * 60e3) { this._lt = Date.now(); this.load(); }
    const p = this.fmtEnt(c.power, 0); this.setTile('power', p.v, p.u, p.n != null && p.n < 0 ? 'teruglevering' : 'van het net');
    const e = this.fmtEnt(c.electricity_today, 2); this.setTile('el', ...(e.n != null ? this.tq('el', e.n, 2) : [e.v, e.u]), this._cmp('el', e.n));
    const g = this.fmtEnt(c.gas_today, 2); this.setTile('gas', ...(g.n != null ? this.tq('gas', g.n, 2) : [g.v, g.u]), this._cmp('gas', g.n));
    const gm = this.long?.gas;
    if (gm) { const d0 = new Date(this.now()); d0.setHours(0, 0, 0, 0); const m0 = +new Date(d0.getFullYear(), d0.getMonth(), 1); let s = 0; for (const [t, v] of gm) if (t >= m0 && t < +d0) s += v; s += g.n || 0; this.setTile('gasm', ...this.tq('gas', s, 1), `${d0.getDate()} ${d0.getDate() === 1 ? 'dag' : 'dagen'} · ${this.fq('gas', s / d0.getDate(), 2)} per dag`); }
    if (c.solar_today) { const s = this.fmtEnt(c.solar_today, 2); this.setTile('sol', s.v, s.u, ''); }
    else if (o) { const pts = daySeries(this.now(), o); this.setTile('sol', nf(energy(pts, +this.now()), 2), 'kWh', `max ${nf(energy(pts), 1)} kWh`, `zonder wolken zou het vandaag max ${nf(energy(pts), 1)} kWh zijn`); }
    this.liveStandby();
    // verbruikers
    const P = this.pdata, kwhDev = (id) => (P?.grid[id] || []).reduce((a, v) => a + (v > 0 ? v : 0), 0) * (5 / 60) / 1000;
    const devs = (c.devices || []).map((d, i) => ({ ...d, color: d.color || DEV_COLORS[i % DEV_COLORS.length], n: num(this.st(d.entity)) ?? 0, e: kwhDev(d.entity) })).sort((a, b) => b.n - a.n || b.e - a.e);
    const max = Math.max(50, ...devs.map((d) => d.n));
    const box = this.el.querySelector('.devs');
    if (box) {
      box.innerHTML = devs.map((d) => `<div class="dev${d.n < 1 ? ' idle' : ''}" data-e="${esc(d.entity)}"><div class="dn"><span><i style="background:${d.color}"></i>${esc(d.name)}</span><b>${kw(d.n)}</b></div><div class="db"><i style="width:${Math.min(100, (d.n / max) * 100)}%;background:${d.color}"></i></div><small>vandaag ${this.fq('el', d.e, d.e < 10 ? 2 : 1)}</small></div>`).join('') || '<div class="empty">Voeg <code>devices</code> toe in de configuratie.</div>';
      box.querySelectorAll('.dev').forEach((x) => x.addEventListener('click', () => this.card._moreInfo(x.dataset.e)));
    }
  }
  // ---------- per verbruiker (dag/maand, verwarming per kamer) ----------
  async statsRows(ids, start, end, period) {
    const out = Object.fromEntries(ids.map((id) => [id, []]));
    if (!ids.length) return out;
    try {
      const r = await this.ws({ type: 'recorder/statistics_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), statistic_ids: ids, period, types: ['change'] });
      for (const id of ids) out[id] = (r?.[id] || []).map((p) => [typeof p.start === 'number' ? p.start : Date.parse(p.start), p.change]).filter((x) => x[1] != null);
    } catch (e) { /* geen statistieken */ }
    return out;
  }
  async loadDevStats(d0) {
    const devs = (this.cfg.devices || []).filter((d) => d.energy); if (!devs.length) return;
    const now = new Date(this.now()), m0 = +new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const rows = await this.statsRows(devs.map((d) => d.energy), m0, +this.now(), 'day');
    this.dstat = Object.fromEntries(Object.entries(rows).map(([id, r]) => { const m = new Map(); r.forEach(([t, v]) => { const d = new Date(t); d.setHours(0, 0, 0, 0); m.set(+d, (m.get(+d) || 0) + v); }); return [id, m]; }));
  }
  drawDevCost() {
    const box = this.el.querySelector('.dcost'); if (!box) return;
    if (!this.dstat) { box.innerHTML = '<div class="empty">Nog geen statistieken.</div>'; return; }
    const now = new Date(this.now()), d0 = new Date(now); d0.setHours(0, 0, 0, 0);
    const m0 = +new Date(now.getFullYear(), now.getMonth(), 1), pm0 = +new Date(now.getFullYear(), now.getMonth() - 1, 1), yd = +d0 - DAY;
    const P = this.pdata, live = (id) => (P?.grid[id] ? P.grid[id].reduce((a, v) => a + (v > 0 ? v : 0), 0) * (5 / 60) / 1000 : null);
    const sum = (m, a, b) => { let x = 0; for (const [t, v] of m) if (t >= a && t < b) x += v; return x; };
    const all = (this.cfg.devices || []).map((d, i) => ({ ...d, color: d.color || DEV_COLORS[i % DEV_COLORS.length] })).filter((d) => d.energy);
    const rows = all.map((d) => {
      const m = this.dstat[d.energy] || new Map(), td = live(d.entity) ?? m.get(+d0) ?? 0;
      return { d, today: td, yest: m.get(yd) ?? 0, month: sum(m, m0, +d0) + td, prev: sum(m, pm0, m0) };
    });
    const heat = rows.filter((r) => r.d.room).sort((a, b) => b.month - a.month), other = rows.filter((r) => !r.d.room).sort((a, b) => b.month - a.month);
    const cell = (v) => `<td class="n">${v > 0.0049 ? this.fq('el', v, v >= 10 ? 1 : 2) : '<span class="nil">—</span>'}</td>`;
    const tr = (r) => `<tr data-e="${esc(r.d.entity)}"><td><i style="background:${r.d.color}"></i>${esc(r.d.room || r.d.name)}${r.d.room && r.d.name !== r.d.room ? `<small>${esc(r.d.name)}</small>` : ''}</td>${cell(r.today)}${cell(r.yest)}${cell(r.month)}${cell(r.prev)}</tr>`;
    const tot = (list) => list.reduce((a, r) => ({ today: a.today + r.today, yest: a.yest + r.yest, month: a.month + r.month, prev: a.prev + r.prev }), { today: 0, yest: 0, month: 0, prev: 0 });
    const H = tot(heat), head = `<thead><tr><th></th><th class="n">Vandaag</th><th class="n">Gisteren</th><th class="n">${now.toLocaleDateString('nl-NL', { month: 'long' })}</th><th class="n">${new Date(pm0).toLocaleDateString('nl-NL', { month: 'long' })}</th></tr></thead>`;
    let body = '';
    if (heat.length) body += `<tr class="grp"><td colspan="5">Verwarming per kamer</td></tr>${heat.map(tr).join('')}<tr class="sub"><td>Verwarming samen</td>${cell(H.today)}${cell(H.yest)}${cell(H.month)}${cell(H.prev)}</tr>`;
    if (other.length) body += `<tr class="grp"><td colspan="5">Overige verbruikers</td></tr>${other.map(tr).join('')}`;
    // aandeel van alle stroom deze maand
    let share = '';
    const lm = this.long?.el, elToday = num(this.st(this.cfg.electricity_today));
    if (lm && heat.length) { const totM = sum(lm, m0, +d0) + (elToday || 0); if (totM > 0.5) share = `Verwarming is deze maand <b>${Math.round((H.month / totM) * 100)}%</b> van al je stroom (${this.fq('el', H.month, 0)} van ${this.fq('el', totM, 0)}).`; }
    const pr = this.price ? `Tarief ${this.eur ? `€ ${nf(this.pf('el'), 3)} per kWh (gemiddelde van normaal en dal, uit de Energie-instellingen)` : 'wisselen met de knop €/kWh bovenaan'}.` : '';
    box.innerHTML = `<table class="tt dct">${head}<tbody>${body}</tbody></table><div class="yfoot">${share} ${pr}</div>`;
    box.querySelectorAll('tr[data-e]').forEach((x) => x.addEventListener('click', () => this.card._moreInfo(x.dataset.e)));
  }
  // ---------- houtkachel ----------
  async loadFire(d0) {
    const F = this.cfg.fireplace; if (!F?.hours) return;
    const now = +this.now(), n = new Date(now), cs = n.getMonth() >= 6 ? n.getFullYear() : n.getFullYear() - 1;
    const [mm, dd] = String(F.season_start || '10-01').split('-').map(Number), s0 = +new Date(cs, (mm || 10) - 1, dd || 1);
    const bdays = F.baseline_days ?? 28, start = Math.min(s0, +d0 - bdays * DAY), heaters = [].concat(F.heaters || []);
    const r = await this.statsRows([F.hours, ...heaters], start, now, 'hour');
    const hours = new Map(), heat = new Map();
    for (const [t, v] of r[F.hours] || []) hours.set(t, Math.max(0, Math.min(1, v)));
    for (const id of heaters) for (const [t, v] of r[id] || []) heat.set(t, (heat.get(t) || 0) + Math.max(0, v));
    // lopend uur: wat de sensor vandaag al telt minus de afgesloten uren
    const curH = Math.floor(now / 3600e3) * 3600e3, todayDone = [...hours].filter(([t]) => t >= d0 && t < curH).reduce((a, [, v]) => a + v, 0);
    const live = num(this.st(F.hours)); if (live != null && live - todayDone > 0.01) hours.set(curH, Math.min(1, live - todayDone));
    // basislijn: gemiddeld verbruik van de kachel(s) per uur van de dag, op uren zonder vuur
    const acc = Array.from({ length: 24 }, () => [0, 0]);
    for (const [t, e] of heat) { if (t < +d0 - bdays * DAY || (hours.get(t) || 0) > 0) continue; const h = new Date(t).getHours(); acc[h][0] += e; acc[h][1]++; }
    const base = acc.map(([e, k]) => (k >= 3 ? e / k : null));
    // per avond (uren na middernacht tot 05:00 tellen bij de avond ervoor)
    const ev = new Map(); let saved = 0, burnt = 0;
    for (const [t, f] of hours) {
      if (t < s0 || f <= 0) continue;
      const d = new Date(t), h = d.getHours(); if (h < 5) d.setDate(d.getDate() - 1); d.setHours(0, 0, 0, 0);
      const e = heat.get(t), b = base[h], sv = t < curH && b != null && e != null ? Math.max(0, b - e) * f : 0;
      const E = ev.get(+d) || { t: +d, h: 0, saved: 0 }; E.h += f; E.saved += sv; ev.set(+d, E); saved += sv; burnt += f;
    }
    const min = F.min_hours ?? 0.5, list = [...ev.values()].filter((x) => x.h >= min).sort((a, b) => b.t - a.t);
    const first = (r[F.hours] || [])[0]?.[0] ?? null;
    this.fire = { list, saved: list.reduce((a, x) => a + x.saved, 0), hours: list.reduce((a, x) => a + x.h, 0), s0, first, base: base.some((b) => b != null), on: this.st(this.cfg.fireplace.entity)?.state === 'on' };
  }
  drawFire() {
    const box = this.el.querySelector('.fire'), F = this.fire; if (!box) return;
    if (!F) { box.innerHTML = '<div class="empty">Nog geen gegevens.</div>'; return; }
    const ds = (t) => new Date(t).toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '');
    const since = F.first == null ? 'Teller loopt sinds vandaag' : F.first > F.s0 + DAY ? `Teller loopt sinds ${new Date(F.first).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' })}` : `Sinds ${new Date(F.s0).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' })}`;
    const alt = this.eur ? `${nf(F.saved, 1)} kWh` : this.price ? `≈ € ${nf(F.saved * this.price.el, 2)}` : '';
    const max = Math.max(1, ...F.list.slice(0, 12).map((x) => x.h));
    box.innerHTML = `<div class="fst">
        <div><span>Avonden gestookt</span><b>${F.list.length}</b><small>${since.toLowerCase().replace(/^teller loopt /, '')}</small></div>
        <div><span>Uren gebrand</span><b>${nf(F.hours, F.hours >= 10 ? 0 : 1)}</b><small>${F.list.length ? `gemiddeld ${nf(F.hours / F.list.length, 1)} uur per avond` : '&nbsp;'}</small></div>
        <div><span>Elektrische kachel bespaard</span><b>~${this.fq('el', F.saved, 1)}</b><small>${alt}</small></div>
      </div>
      ${F.list.length ? `<div class="fev">${F.list.slice(0, 12).map((x) => `<div class="fe"><span>${ds(x.t)}</span><div class="fbar"><i style="width:${(x.h / max) * 100}%"></i></div><b>${nf(x.h, 1)} u</b><small>${x.saved > 0.05 ? '−' + this.fq('el', x.saved, 1) : ''}</small></div>`).join('')}</div>` : `<div class="empty">${F.on ? 'De kachel brandt nu: deze avond telt mee zodra er een half uur op staat.' : 'Nog geen avond met de houtkachel aan. Zet de knop Houtkachel op het huis aan als je stookt, dan telt hij hier mee.'}</div>`}
      <div class="yfoot">${since}. Schatting van de besparing: per uur dat het vuur brandt, wat de kachel in de woonkamer op dat uur van de dag gemiddeld verbruikt zonder vuur (laatste ${this.cfg.fireplace.baseline_days ?? 28} dagen), min wat hij toen echt verbruikte. De warmte die na het stoken blijft hangen telt niet mee, dus de echte besparing is eerder hoger.${F.base ? '' : ' Er is nog te weinig verbruiksdata voor een goede vergelijking.'}</div>`;
  }
  // ---------- sluimerverbruik ----------
  // Basislast per nacht = laagste uurgemiddelde van de P1 tussen night[0] en night[1] uur.
  async loadStandby(d0) {
    const S = this.cfg.standby; if (!S) return;
    const id = S.power || this.cfg.power, days = S.days ?? 30, [h0, h1] = S.night || [0, 6], now = +this.now();
    let rows = [];
    try {
      const r = await this.ws({ type: 'recorder/statistics_during_period', start_time: new Date(d0 - days * DAY).toISOString(), end_time: new Date(now).toISOString(), statistic_ids: [id], period: 'hour', types: ['mean'] });
      rows = (r?.[id] || []).map((p) => [typeof p.start === 'number' ? p.start : Date.parse(p.start), p.mean]).filter((x) => x[1] != null);
    } catch (e) { rows = []; }
    const kw = this.st(id)?.attributes.unit_of_measurement === 'kW' ? 1000 : 1, nights = new Map();
    for (const [t, v0] of rows) {
      const d = new Date(t), h = d.getHours(), v = v0 * kw; if (h < h0 || h >= h1) continue;
      d.setHours(0, 0, 0, 0); const n = nights.get(+d) || { t: +d, min: Infinity, at: null, k: 0 };
      if (v < n.min) { n.min = v; n.at = t; } n.k++; nights.set(+d, n);
    }
    this.sb = [...nights.values()].filter((n) => n.k >= Math.max(1, h1 - h0 - 1)).sort((a, b) => a.t - b.t);
  }
  drawStandby() {
    const box = this.el.querySelector('.sb'), S = this.cfg.standby; if (!box || !S) return;
    const N = this.sb || [], last = N[N.length - 1], base = last?.min ?? null, meas = S.measured || [];
    const yr = (w) => (w * 8760) / 1000, known = meas.reduce((a, m) => a + (m.base ?? m.watts ?? 0), 0), unk = base != null ? Math.max(0, base - known) : null;
    const ds = (t) => new Date(t).toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '');
    const hh = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    const per = (w) => `${this.fq('el', yr(w), 0)} per jaar`;
    const cols = meas.map((m, i) => m.color || DEV_COLORS[i % DEV_COLORS.length]);
    // gestapelde balk: wat er bij de laagste waarde aan stond
    const tot = Math.max(base || 0, known, 1);
    const segs = meas.map((m, i) => ({ n: m.name, w: m.base ?? m.watts ?? 0, c: cols[i] })).filter((x) => x.w > 0);
    if (unk) segs.push({ n: 'Nog onbekend', w: unk, c: 'unk' });
    const stack = `<div class="sbbar">${segs.map((x) => `<i class="${x.c === 'unk' ? 'unk' : ''}" style="width:${(x.w / tot) * 100}%;${x.c === 'unk' ? '' : `background:${x.c}`}" title="${esc(x.n)}: ${nf(x.w, 1)} W"></i>`).join('')}</div>
      <div class="plg sblg">${segs.map((x) => `<span><i class="${x.c === 'unk' ? 'unk' : ''}" style="${x.c === 'unk' ? '' : `background:${x.c}`}"></i>${esc(x.n)} <b class="w">${nf(x.w, x.w < 10 ? 1 : 0)} W</b></span>`).join('')}</div>`;
    const prev = N.slice(0, -1).map((n) => n.min), avg = prev.length ? prev.reduce((a, b) => a + b, 0) / prev.length : null;
    const stats = `<div class="fst sbst">
        <div><span>Basislast vannacht</span><b>${base != null ? nf(base, 0) + ' W' : '—'}</b><small>${last ? `laagste uur ${hh(last.at)}–${hh(last.at + 3600e3)}${avg != null ? ` · eerdere nachten ${nf(avg, 0)} W` : ''}` : 'nog geen nacht gemeten'}</small></div>
        <div><span>Verklaard</span><b>${nf(known, 0)} W</b><small>${meas.length} meting${meas.length === 1 ? '' : 'en'} met een meetstekker</small></div>
        <div><span>Nog onbekend</span><b>${unk != null ? nf(unk, 0) + ' W' : '—'}</b><small>${unk != null ? `≈ ${per(unk)}` : ''}</small></div>
      </div>`;
    const items = N.map((n) => ({ label: String(new Date(n.t).getDate()), title: `Nacht naar ${ds(n.t)}`, v: n.min, hi: n === last }));
    const chart = items.length ? barChart(this.w('[data-ch="sb"]'), 150, items, { color: EL, floor: 10, fmt: (v, d) => nf(v, d ?? 0), top: (v) => `${nf(v, 0)} W` }) : '<div class="empty">Nog geen nachten in de statistieken.</div>';
    const mrows = meas.map((m, i) => `<tr${m.entity ? ` data-e="${esc(m.entity)}"` : ''}><td><i style="background:${cols[i]}"></i>${esc(m.name)}${m.detail ? `<small>${esc(m.detail)}</small>` : ''}</td><td class="nw">${esc(m.when || '')}</td><td class="n"><b>${nf(m.watts, 1)} W</b>${m.note ? `<small>${esc(m.note)}</small>` : ''}</td><td class="n">${this.fq('el', yr(m.watts), 0)}</td></tr>`).join('');
    const mt = meas.length ? `<table class="tt dct sbt"><thead><tr><th>Apparaat</th><th>Gemeten</th><th class="n">Sluimer</th><th class="n">Per jaar</th></tr></thead><tbody>${mrows}<tr class="sub"><td>Samen</td><td></td><td class="n">${nf(meas.reduce((a, m) => a + (m.watts || 0), 0), 1)} W</td><td class="n">${this.fq('el', yr(meas.reduce((a, m) => a + (m.watts || 0), 0)), 0)}</td></tr></tbody></table>` : '<div class="empty">Nog niets gemeten.</div>';
    const todo = (S.todo || []).length ? `<div class="nsub sbh">Nog te meten</div><table class="nt sbtodo"><thead><tr><th>#</th><th>Wat</th><th>Waar</th><th>Verwachting</th><th>Hoe</th></tr></thead><tbody>${S.todo.map((t, i) => `<tr><td>${i + 1}</td><td>${esc(t.what)}</td><td>${esc(t.where || '')}</td><td class="nw">${esc(t.expect || '')}</td><td>${esc(t.how || '')}</td></tr>`).join('')}</tbody></table>` : '';
    box.innerHTML = `<div class="sbg">
        <div>${stats}${stack}<div class="nsub sbh">Basislast per nacht (laagste uurgemiddelde ${String((S.night || [0, 6])[0]).padStart(2, '0')}–${String((S.night || [0, 6])[1]).padStart(2, '0')} uur)</div><div class="ch" data-ch="sb">${chart}</div></div>
        <div><div class="nsub sbh">Gemeten</div>${mt}</div>
      </div>${todo}
      <div class="yfoot">Verklaard = wat de gemeten apparaten verbruiken op het rustigste moment van de nacht (een koelkast die dan stilstaat telt als 0). Per jaar = sluimer × 24 uur × 365 dagen${this.price ? `, tegen € ${nf(this.price.el, 3)} per kWh` : ''}.${S.footnote ? ' ' + esc(S.footnote) : ''} <b>P1-methode</b> voor wat niet aan een stekker kan: laat op de avond het vermogen aflezen, één apparaat uitzetten, een minuut wachten en opnieuw aflezen.</div>`;
    box.querySelectorAll('tr[data-e]').forEach((x) => x.addEventListener('click', () => this.card._moreInfo(x.dataset.e)));
    this.liveStandby();
  }
  liveStandby() {
    const box = this.el.querySelector('.sbnow'), plugs = this.cfg.standby?.plugs || []; if (!box) return;
    box.innerHTML = plugs.length ? `<span class="sbl">Nu aan het meten</span>${plugs.map((p) => { const n = num(this.st(p.entity)); return `<span class="sbp" data-e="${esc(p.entity)}">${esc(p.label)} <b>${n != null ? nf(n, n < 10 ? 1 : 0) + ' W' : '—'}</b></span>`; }).join('')}` : '';
    box.querySelectorAll('.sbp').forEach((x) => x.addEventListener('click', () => this.card._moreInfo(x.dataset.e)));
  }
  _cmp(k, today) {
    const id = k === 'el' ? this.cfg.electricity_today : this.cfg.gas_today, arr = (this.days?.[id] || []).map((x) => x.v).filter((v) => v != null);
    if (!arr.length || today == null) return '';
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    return `gemiddeld ${this.fq(k, avg, k === 'gas' ? 2 : 1)} per dag`;
  }
  draw() {
    const c = this.cfg, now = +this.now(), d0 = new Date(now); d0.setHours(0, 0, 0, 0);
    this.drawPower(); this.drawGasHours(); this.drawDevCost(); this.drawFire(); this.drawStandby();
    for (const k of ['el', 'gas']) if (this.long?.[k]) { this.compare(k, this.long[k]); this.years(k, this.long[k]); }
    for (const [k, id, col, unit, dec] of [['el', c.electricity_today, EL, 'kWh', 1], ['gas', c.gas_today, GAS, 'm³', 1]]) {
      const box = this.el.querySelector(`[data-ch="${k}"]`); if (!box) continue;
      const hist = this.days?.[id] || [], today = num(this.st(id));
      const items = [];
      for (let i = this.range - 1; i >= 0; i--) {
        const t = +d0 - (i + 1) * DAY, row = hist.find((r) => Math.abs(r.t - t) < 6 * 3600e3);
        items.push({ label: new Date(t).toLocaleDateString('nl-NL', { day: 'numeric', month: this.range > 14 ? 'numeric' : 'short' }).replace('.', ''), title: new Date(t).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }), v: row?.v ?? null });
      }
      items.push({ label: 'vandaag', v: today, hi: true });
      const vals = items.slice(0, -1).map((i) => i.v).filter((v) => v != null), tot = vals.reduce((a, b) => a + b, 0);
      const f = this.pf(k), sc = items.map((it) => ({ ...it, v: it.v == null ? null : it.v * f }));
      box.innerHTML = barChart(this.w(`[data-ch="${k}"]`), 170, sc, { color: col, dim: 0.78, fmt: (v, d) => (this.eur ? '€' : '') + nf(v, d ?? (Number.isInteger(Math.round(v * 1000) / 1000) ? 0 : this.eur ? 2 : 1)), top: (v) => (this.eur ? '€ ' + nf(v, 2) : nf(v, k === 'gas' || v < 10 ? 2 : 1)) });
      const s = this.el.querySelector(`.sum[data-s="${k}"]`);
      if (s) s.innerHTML = vals.length ? `${this.range} dagen: <b>${this.fq(k, tot, dec)}</b> · gemiddeld <b>${this.fq(k, tot / vals.length, k === 'gas' ? 2 : 1)}</b> per dag` : 'Nog geen statistieken beschikbaar';
    }
  }
}

// ---------- Weer ----------
class WeatherPage extends Page {
  render() {
    const c = this.cfg;
    this.el.innerHTML = this.head(c.name || 'Weer', c.subtitle || 'Egmond aan Zee') + `
      <div class="grid g4">
        ${this.panel('s3 wnow', '', '<div class="now"></div>')}
        ${this.panel('s1 wsun', 'Zon', '<div class="sunbox"></div>')}
        ${this.panel('s4 whour', 'Komende 24 uur', '<div class="hrs"></div><div class="ch" data-ch="hr"></div>')}
        ${this.panel('s4 wdays', 'Komende dagen', '<div class="days"></div>')}
        ${c.wind_kmh || c.wind_gust ? this.panel('s4 whist', 'Wind afgelopen 24 uur', '<div class="ch" data-ch="wh"></div><div class="lg"><i style="background:#7fd1ff"></i>Wind <i style="background:#ffa94d"></i>Stoten <span class="whs"></span></div>') : ''}
      </div>`;
    this.onClickMore('.wnow', c.weather);
    this.onClickMore('.wsun', c.sun || 'sun.sun');
    this.watchSize();
    this.subscribe();
    this.loadWind();
  }
  async loadWind() {
    const c = this.cfg, t0 = +this.now() - 24 * 3600e3;
    this.wh = { kmh: c.wind_kmh ? await this.history(c.wind_kmh, t0) : [], gust: c.wind_gust ? await this.history(c.wind_gust, t0) : [] };
    this._lt = Date.now(); this.drawWind();
  }
  drawWind() {
    const box = this.el.querySelector('[data-ch="wh"]'); if (!box || !this.wh) return;
    const now = +this.now(), x0 = now - 24 * 3600e3, h0 = new Date(x0); h0.setMinutes(0, 0, 0);
    const ticks = []; for (let t = +h0 + 3600e3; t <= now; t += 3600e3) if (new Date(t).getHours() % 3 === 0) ticks.push([t, String(new Date(t).getHours()).padStart(2, '0') + ':00']);
    box.innerHTML = timeChart(this.w('[data-ch="wh"]'), 170, { x0, x1: now, now, series: [{ pts: this.wh.kmh, color: '#7fd1ff', fill: 0.3 }, { pts: this.wh.gust, color: '#ffa94d', width: 1.6 }], floor: 20, fmt: (v, d) => nf(v, d ?? 0), xticks: ticks });
    const mx = Math.max(0, ...this.wh.gust.map((p) => p[1])), av = this.wh.kmh.length ? this.wh.kmh.reduce((a, p) => a + p[1], 0) / this.wh.kmh.length : null;
    const s = this.el.querySelector('.whs'); if (s) s.innerHTML = `${av != null ? `· gemiddeld <b>${nf(av, 0)} km/u</b>` : ''}${mx ? ` · hardste stoot <b>${nf(mx, 0)} km/u</b>` : ''}`;
  }
  async subscribe() {
    this.unsub();
    const id = this.cfg.weather; if (!id) return;
    const conn = this.hass?.connection;
    const sub = async (type) => {
      if (this.hass?.demoForecast) { this.fc = { ...this.fc, [type]: this.hass.demoForecast(type) }; this.draw(); return; }
      if (!conn?.subscribeMessage) return;
      try {
        const u = await conn.subscribeMessage((m) => { this.fc = { ...this.fc, [type]: m.forecast || [] }; this.draw(); }, { type: 'weather/subscribe_forecast', forecast_type: type, entity_id: id });
        this._unsubs.push(u);
      } catch (e) { /* type niet ondersteund */ }
    };
    this._unsubs = [];
    this.fc = { daily: this.st(id)?.attributes.forecast || [] };
    await sub('daily'); await sub('hourly');
  }
  unsub() { (this._unsubs || []).forEach((u) => { try { u(); } catch (e) { /* */ } }); this._unsubs = []; }
  destroy() { super.destroy(); this.unsub(); }
  update() {
    const c = this.cfg, st = this.st(c.weather), a = st?.attributes || {};
    const night = this.st(c.sun || 'sun.sun')?.state === 'below_horizon';
    const t = num(this.st(c.temperature)) ?? a.temperature;
    const now = this.el.querySelector('.now');
    if (now) {
      const fc0 = (this.fc?.daily || [])[0];
      now.innerHTML = `<div class="nowl">${wx(st?.state, night)}<div><div class="big">${t != null ? nf(t, 1) : '—'}<span>°C</span></div><div class="cond">${esc(WX_NL[st?.state] || st?.state || '')}${fc0 ? ` · max ${nf(fc0.temperature, 0)}° min ${nf(fc0.templow ?? fc0.temperature, 0)}°` : ''}</div></div></div>
        <div class="facts">
          ${(() => { const w = this._wind(); return w.b != null ? `<div class="fwind" data-e="${esc(c.wind_type || c.wind_speed || '')}">${ico('wind')}<span>Wind</span><b>${w.b} Bft${w.deg != null ? ' ' + dirName(w.deg) : ''}${w.kmh != null ? ` · ${nf(w.kmh, 0)} km/u` : ''}${w.gust != null ? ` · stoten ${nf(w.gust, 0)}` : ''}</b></div>` : ''; })()}
          ${a.humidity != null ? `<div>${ico('drop')}<span>Vocht</span><b>${nf(a.humidity, 0)} %</b></div>` : ''}
          ${a.pressure != null ? `<div>${ico('gauge')}<span>Luchtdruk</span><b>${nf(a.pressure, 0)} hPa</b></div>` : ''}
          ${fc0?.precipitation != null ? `<div>${ico('water')}<span>Neerslag vandaag</span><b>${nf(fc0.precipitation, 1)} mm</b></div>` : ''}
          ${a.uv_index != null ? `<div>${ico('sun')}<span>UV-index</span><b>${nf(a.uv_index, 0)}</b></div>` : ''}
          ${a.visibility != null ? `<div>${ico('wave')}<span>Zicht</span><b>${nf(a.visibility, 0)} km</b></div>` : ''}
        </div>`;
    }
    this.compass();
    if (this._lt && Date.now() - this._lt > 5 * 60e3) { this._lt = Date.now(); this.loadWind(); }
    this.sun();
    this.moon();
  }
  sun() {
    const box = this.el.querySelector('.sunbox'); if (!box) return;
    const cfg = this.hass?.config || {}, lat = cfg.latitude ?? 52.62, lon = cfg.longitude ?? 4.63, now = +this.now();
    const st = sunTimes(now, lat, lon), cur = sunPos(new Date(now), lat, lon);
    const W = 200, H = 92, f = st.rise && st.set ? Math.max(0, Math.min(1, (now - st.rise) / (st.set - st.rise))) : 0;
    const px = 16 + f * (W - 32), py = H - 14 - Math.sin(f * Math.PI) * (H - 30);
    const up = now > st.rise && now < st.set;
    const len = st.set - st.rise, hh = Math.floor(len / 3600e3), mm = Math.round((len % 3600e3) / 6e4);
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="sarc"><line x1="6" x2="${W - 6}" y1="${H - 14}" y2="${H - 14}" class="hz"/><path d="M16 ${H - 14} Q ${W / 2} ${-H + 42} ${W - 16} ${H - 14}" class="arc0"/>${up ? `<circle cx="${px}" cy="${py}" r="7" fill="#ffc857" class="sdot"/>` : ''}</svg>
      <div class="srow"><div><span>Op</span><b>${st.rise ? hm(st.rise) : '—'}</b></div><div><span>Onder</span><b>${st.set ? hm(st.set) : '—'}</b></div><div><span>Daglicht</span><b>${hh}u ${mm}m</b></div></div>
      <div class="sec c">${up ? `Nu ${nf(cur.alt, 0)}° boven de horizon` : `Hoogste stand vandaag ${nf(st.maxAlt, 0)}°`}</div>`;
  }
  moon() {
    const box = this.el.querySelector('.moonbox'); if (!box) return;
    const now = +this.now(), p = moonPhase(now), ill = (1 - Math.cos(2 * Math.PI * p)) / 2;
    const next = (target) => { let dd = ((target - p + 1) % 1) * SYN; if (dd < 0.5) dd += SYN; return new Date(now + dd * 864e5); };
    const ds = (d) => d.toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' });
    box.innerHTML = `<div class="mrow">${moonSvg(p)}<div><div class="big2">${esc(moonName(p))}</div><div class="sec">${nf(ill * 100, 0)}% verlicht</div></div></div>
      <div class="srow"><div><span>Volle maan</span><b>${ds(next(0.5))}</b></div><div><span>Nieuwe maan</span><b>${ds(next(0))}</b></div></div>`;
  }
  draw() {
    this.drawWind();
    if (this._lt && Date.now() - this._lt > 5 * 60e3) { this._lt = Date.now(); this.loadWind(); }
    const night = this.st(this.cfg.sun || 'sun.sun')?.state === 'below_horizon';
    const hrs = (this.fc?.hourly || []).filter((h) => Date.parse(h.datetime) >= +this.now() - 3600e3).slice(0, 25);
    const hbox = this.el.querySelector('.hrs'), ch = this.el.querySelector('[data-ch="hr"]');
    if (hbox && ch) {
      if (hrs.length > 1) {
        const w = this.w('[data-ch="hr"]'), t0 = Date.parse(hrs[0].datetime), t1 = Date.parse(hrs[hrs.length - 1].datetime);
        const step = w < 560 ? 4 : 3;
        hbox.innerHTML = hrs.filter((_, i) => i % step === 0).map((h) => { const t = Date.parse(h.datetime), hr = new Date(t).getHours(); return `<div style="left:${40 + ((t - t0) / (t1 - t0)) * (w - 50)}px"><div class="hh">${String(hr).padStart(2, '0')}</div>${wx(h.condition, hr < 8 || hr > 17)}<b>${nf(h.temperature, 0)}°</b></div>`; }).join('');
        const temps = hrs.map((h) => [Date.parse(h.datetime), h.temperature]), rain = hrs.map((h) => [Date.parse(h.datetime), h.precipitation || 0]);
        const lo0 = Math.min(...temps.map((x) => x[1])) - 1, hi0 = Math.max(...temps.map((x) => x[1])) + 1;
        const tstep = [1, 2, 5, 10].find((k) => (Math.ceil(hi0 / k) - Math.floor(lo0 / k)) <= 4) || 10, tmin = Math.floor(lo0 / tstep) * tstep, tmax = Math.ceil(hi0 / tstep) * tstep;
        const rmax = Math.max(2, ...rain.map((r) => r[1]));
        const pad = { l: 40, r: 10, t: 8, b: 20 }, H = 130, X = (t) => pad.l + ((t - t0) / (t1 - t0)) * (w - pad.l - pad.r);
        const Yt = (v) => pad.t + (1 - (v - tmin) / (tmax - tmin)) * (H - pad.t - pad.b), Yr = (v) => H - pad.b - (v / rmax) * (H - pad.t - pad.b) * 0.7;
        const bw = Math.max(3, (w - 50) / hrs.length * 0.6);
        let s = `<svg width="${w}" height="${H}" class="chart">`;
        for (let v = tmin; v <= tmax + 1e-9; v += tstep) { const y = Yt(v); s += `<line class="gl" x1="${pad.l}" x2="${w - pad.r}" y1="${y}" y2="${y}"/><text class="yt" x="${pad.l - 6}" y="${y + 3.5}" text-anchor="end">${nf(v, 0)}°</text>`; }
        s += rain.map(([t, v]) => (v > 0 ? `<rect x="${X(t) - bw / 2}" y="${Yr(v)}" width="${bw}" height="${H - pad.b - Yr(v)}" rx="2" fill="#6fb2ff" opacity=".75"><title>${nf(v, 1)} mm</title></rect>` : '')).join('');
        const d = temps.map(([t, v], i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Yt(v).toFixed(1)}`).join(' ');
        s += `<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b" stop-opacity=".35"/><stop offset="1" stop-color="#ffb26b" stop-opacity="0"/></linearGradient></defs><path d="${d} L${X(t1)} ${H - pad.b} L${X(t0)} ${H - pad.b}Z" fill="url(#tg)"/><path d="${d}" fill="none" stroke="#ffb26b" stroke-width="2.2"/>`;
        const rs = rain.reduce((a, r) => a + r[1], 0);
        s += `<text class="xt" x="${w - pad.r}" y="${H - 5}" text-anchor="end">${rs > 0 ? `${nf(rs, 1)} mm regen verwacht` : 'droog'}</text></svg>`;
        ch.innerHTML = s;
      } else { hbox.innerHTML = ''; ch.innerHTML = '<div class="empty">Uurverwachting nog niet binnen.</div>'; }
    }
    const days = (this.fc?.daily || []).slice(0, 7), dbox = this.el.querySelector('.days');
    if (dbox) {
      if (days.length) {
        const lo = Math.min(...days.map((d) => d.templow ?? d.temperature)), hi = Math.max(...days.map((d) => d.temperature)), span = Math.max(1, hi - lo);
        dbox.innerHTML = days.map((d, i) => {
          const t = new Date(d.datetime), l = d.templow ?? d.temperature;
          return `<div class="day"><div class="dname">${i === 0 ? 'Vandaag' : t.toLocaleDateString('nl-NL', { weekday: 'short' })}</div>${wx(d.condition, false)}<div class="tr"><span>${nf(l, 0)}°</span><div class="rgb"><i style="left:${((l - lo) / span) * 100}%;right:${100 - ((d.temperature - lo) / span) * 100}%"></i></div><b>${nf(d.temperature, 0)}°</b></div><div class="dmeta">${d.precipitation ? `${nf(d.precipitation, 1)} mm` : 'droog'}${d.wind_speed != null ? ` · ${dirName(dirDeg(d.wind_bearing) ?? 0)} ${nf(d.wind_speed, 0)}` : ''}</div></div>`;
        }).join('');
      } else dbox.innerHTML = '<div class="empty wide">Dagverwachting nog niet binnen.</div>';
    }
    void night;
  }
}

// ---------- Zee ----------
// ---------- Zee ----------
function tideChart(w, h, { x0, x1, fc, astro, past, now, events }) {
  const pad = { l: 44, r: 12, t: 26, b: 22 };
  const all = [...fc, ...astro, ...past].filter((p) => p[0] >= x0 && p[0] <= x1).map((p) => p[1]);
  const lo = Math.min(-100, Math.floor((Math.min(...all, 0) - 10) / 50) * 50), hi = Math.max(150, Math.ceil((Math.max(...all, 0) + 25) / 50) * 50);
  const X = (t) => pad.l + ((t - x0) / (x1 - x0)) * (w - pad.l - pad.r), Y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * (h - pad.t - pad.b);
  let s = `<svg width="${w}" height="${h}" class="chart">`;
  for (let v = lo; v <= hi; v += 50) s += `<line class="gl" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="yt" x="${pad.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${v}</text>`;
  s += `<text class="yt" x="4" y="${pad.t - 12}">cm NAP</text>`;
  s += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="#9e9e9e" stroke-dasharray="4 4" opacity=".7"/><text class="yt" x="${pad.l + 6}" y="${Y(0) - 4}">NAP</text>`;
  const step = w < 560 ? 6 : (x1 - x0) / 3600e3 > 20 ? 3 : 2;
  const h0 = new Date(x0); h0.setMinutes(0, 0, 0);
  for (let t = +h0; t <= x1; t += 3600e3) { const d = new Date(t); if (d.getHours() % step || t < x0) continue; s += `<text class="xt" x="${X(t)}" y="${h - 6}" text-anchor="middle">${d.getHours() === 0 ? d.toLocaleDateString('nl-NL', { weekday: 'short' }) : String(d.getHours()).padStart(2, '0') + ':00'}</text>`; }
  const path = (pts) => pts.filter((p) => p[0] >= x0 && p[0] <= x1).map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ');
  const area = (pts, id, op) => { const ps = pts.filter((p) => p[0] >= x0 && p[0] <= x1); if (ps.length < 2) return ''; const d = path(ps); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa3ff" stop-opacity="${op}"/><stop offset="1" stop-color="#4fa3ff" stop-opacity="0"/></linearGradient></defs><path d="${d} L${X(ps[ps.length - 1][0])} ${h - pad.b} L${X(ps[0][0])} ${h - pad.b}Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="#4fa3ff" stroke-width="2.2"/>`; };
  s += area(past, 'tp', 0.18);
  s += area(fc.filter((p) => p[0] >= now - 6e5), 'tf', 0.38);
  if (astro.length > 1) s += `<path d="${path(astro)}" fill="none" stroke="#b0b8c4" stroke-width="1.3" stroke-dasharray="4 4"/>`;
  for (const e of events) {
    if (e.t < x0 || e.t > x1) continue;
    const x = X(e.t), y = Y(e.v), up = e.hw;
    s += `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/><text class="ev" x="${x}" y="${up ? y - 9 : y + 17}" text-anchor="middle">${up ? 'HW' : 'LW'} ${hm(e.t)} · ${Math.round(e.v)}</text>`;
  }
  if (now > x0 && now < x1) s += `<line x1="${X(now)}" x2="${X(now)}" y1="${pad.t - 6}" y2="${h - pad.b}" stroke="#e53935" stroke-width="1.5"/><text x="${X(now)}" y="${pad.t - 10}" text-anchor="middle" class="nowt">Nu</text>`;
  return s + '</svg>';
}
export function extremes(pts) {
  const out = [], W = 90 * 6e4;
  for (let i = 1; i < pts.length - 1; i++) {
    const [t, v] = pts[i]; let mx = true, mn = true;
    for (let j = i - 1; j >= 0 && t - pts[j][0] <= W; j--) { if (pts[j][1] > v) mx = false; if (pts[j][1] < v) mn = false; }
    for (let j = i + 1; j < pts.length && pts[j][0] - t <= W; j++) { if (pts[j][1] >= v) mx = false; if (pts[j][1] <= v) mn = false; }
    if ((mx || mn) && !out.some((e) => Math.abs(e.t - t) < 3 * 3600e3)) out.push({ t, v, hw: mx });
  }
  return out;
}
export const fcPts = (st) => ((st?.attributes?.Forecast || st?.attributes?.forecast || [])).map((p) => [Date.parse(p.Time ?? p.time ?? p.datetime), Number(p.Value ?? p.value)]).filter((p) => !isNaN(p[0]) && !isNaN(p[1])).sort((a, b) => a[0] - b[0]);
const ytEmbed = (id, full) => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&controls=${full ? 1 : 0}&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${encodeURIComponent(id)}`;

// Zeezoogdieren uit de waarneming.nl-sensor (ha-waarneming): alleen zeesoorten, nieuwste eerst.
const MAM_KINDS = [
  ['dolfijn', /^(Tursiops|Lagenorhynchus|Leucopleurus|Delphinus|Stenella|Grampus|Globicephala|Orcinus|Pseudorca)\b/i, /dolfijn|tuimelaar|griend|orka|zwaardwalvis/i],
  ['walvis', /^(Megaptera|Balaenoptera|Physeter|Hyperoodon|Mesoplodon|Ziphius|Eubalaena|Delphinapterus|Monodon)\b/i, /walvis|bultrug|vinvis|potvis|butskop/i],
  ['bruinvis', /^Phocoena\b/i, /bruinvis/i],
  ['zeehond', /^(Phoca|Halichoerus|Pusa|Cystophora|Erignathus|Odobenus)\b/i, /zeehond|walrus/i],
];
export function seaMammals(st) {
  const rows = st?.attributes?.sightings;
  if (!Array.isArray(rows)) return [];
  return rows.map((r) => {
    const k = MAM_KINDS.find(([, sci, nl]) => sci.test(r.scientific || '') || nl.test(r.species || ''));
    const t = typeof r.ts === 'number' ? (r.ts < 1e12 ? r.ts * 1000 : r.ts) : Date.parse(r.observed_at || r.ts || '');
    return k ? { ...r, kind: k[0], t: isNaN(t) ? null : t } : null;
  }).filter(Boolean).sort((a, b) => (b.t || 0) - (a.t || 0));
}
const MAM_LABEL = { dolfijn: 'Dolfijnen', walvis: 'Walvissen', bruinvis: 'Bruinvissen', zeehond: 'Zeehonden' };
function ago(t, now) {
  if (!t) return '';
  const m = Math.round((now - t) / 6e4);
  if (m < 60) return `${Math.max(1, m)} min geleden`;
  if (m < 12 * 60) return `${Math.round(m / 60)} uur geleden`;
  const d = new Date(t), today = new Date(now); today.setHours(0, 0, 0, 0);
  const day = +d >= +today ? 'vandaag' : +d >= +today - 864e5 ? 'gisteren' : d.toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' });
  return `${day} ${hm(t)}`;
}

class SeaPage extends Page {
  render() {
    const c = this.cfg, cams = c.webcams || [];
    const groups = []; cams.forEach((cam, i) => { const g = cam.group || 'Webcams'; let G = groups.find((x) => x.name === g); if (!G) groups.push(G = { name: g, items: [] }); G.items.push(i); });
    this.el.innerHTML = this.head(c.name || 'Zee', c.subtitle || 'Strand Egmond aan Zee') + `
      <div class="grid g4">
        ${this.panel('s3 stide', `${ico('wave')} Eb en vloed`, '<div class="tsum"></div><div class="ch" data-ch="tide"></div><div class="lg"><i style="background:#4fa3ff"></i>Verwacht, incl. wind <i style="background:#b0b8c4"></i>Astronomisch getij <i style="background:#e53935"></i>Nu</div>')}
        ${this.panel('s1 swind', 'Wind op het strand', '<div class="compass vert"></div>')}
        ${c.waves !== false ? this.panel(`${c.sightings ? 's2' : 's4'} swav`, `${ico('wave')} Golven`, '<div class="wvs"></div><div class="ch" data-ch="wave"></div><div class="lg"><i style="background:#4fa3ff"></i>Golfhoogte <i style="background:#9fe0ff"></i>Deining (lange golven)</div>', '<span class="matt">verwachting: Open-Meteo</span>') : ''}
        ${c.sightings ? this.panel(`${c.waves !== false ? 's2' : 's4'} smam`, `${ico('fin')} Gespot voor de kust`, '<div class="mam"></div>', '<span class="matt">bron: waarneming.nl</span>') : ''}
        ${groups.map((G) => `<div class="gh s4">${esc(G.name)}</div>` + G.items.map((i) => this.panel('s2 cam', `${ico('camera')} ${esc(cams[i].name || 'Webcam')}`, `<div class="cbox" data-i="${i}"></div>`, `<button class="fs" data-i="${i}" title="Groot bekijken"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`)).join('')).join('') || this.panel('s4', 'Webcams', '<div class="empty">Nog geen webcams ingesteld. Zet ze onder <code>webcams</code> in de configuratie.</div>')}
      </div>`;
    this.el.querySelectorAll('.cbox').forEach((b) => {
      const cam = cams[+b.dataset.i];
      if (cam.youtube) { b.style.backgroundImage = `url(https://i.ytimg.com/vi/${encodeURIComponent(cam.youtube)}/hqdefault.jpg)`; b.innerHTML = `<iframe src="${ytEmbed(cam.youtube)}" allow="autoplay; encrypted-media; picture-in-picture" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="${esc(cam.name || 'Webcam')}"></iframe>`; }
      else if (cam.entity) { b.innerHTML = '<img alt="">'; b.addEventListener('click', () => this.card._moreInfo(cam.entity)); }
      else if (cam.iframe) b.innerHTML = `<iframe src="${esc(cam.iframe)}" allow="autoplay; fullscreen" loading="lazy" referrerpolicy="no-referrer"></iframe>`;
      else if (cam.url) b.innerHTML = `<img alt="" src="${esc(cam.url)}">`;
      else b.innerHTML = '<div class="camph">' + ico('camera') + '<span>Webcam</span></div>';
    });
    this.el.querySelectorAll('.fs').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.big(cams[+b.dataset.i]); }));
    this.onClickMore('.swind', c.wind_type || c.wind_speed);
    this.onClickMore('.tsum', c.tide_now);
    this._mk = null;
    this.watchSize();
    this.load();
  }
  big(cam) {
    const o = document.createElement('div'); o.className = 'ovl';
    const src = cam.youtube ? ytEmbed(cam.youtube, true) : esc(cam.iframe || cam.url || '');
    o.innerHTML = `<div class="ovw"><div class="ovh"><span>${esc(cam.name || 'Webcam')}</span><button class="x" title="Sluiten">✕</button></div><iframe src="${src}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
    const close = () => o.remove();
    o.addEventListener('click', (e) => { if (e.target === o || e.target.closest('.x')) close(); });
    this.el.getRootNode().querySelector('.root').appendChild(o);
    this._ovl = o;
  }
  destroy() { super.destroy(); this._ovl?.remove(); }
  async load() {
    if (this.cfg.tide_now) this.past = await this.history(this.cfg.tide_now, +this.now() - 7 * 3600e3);
    this._lt = Date.now(); this.draw();
    if (this.cfg.waves !== false) { try { this.wav = await marine(this.cfg.wave_latitude ?? 52.62, this.cfg.wave_longitude ?? 4.55); } catch (e) { this.wav = null; } this.drawWaves(); }
  }
  // golven voor de kust (modelverwachting), met deining apart: lange golven = surfweer
  drawWaves() {
    const box = this.el.querySelector('.wvs'), ch = this.el.querySelector('[data-ch="wave"]'); if (!box || !ch) return;
    const W = this.wav, now = +this.now();
    if (!W?.length) { box.innerHTML = '<div class="empty">Golfverwachting nog niet binnen.</div>'; ch.innerHTML = ''; return; }
    const cur = W.reduce((a, r) => (Math.abs(r.t - now) < Math.abs(a.t - now) ? r : a)), next = W.filter((r) => r.t > now && r.t <= now + 24 * 3600e3);
    const mx = next.reduce((a, r) => (r.h > (a?.h ?? -1) ? r : a), null);
    const feel = cur.h < 0.3 ? 'vlak' : cur.h < 0.8 ? 'kleine golfjes' : cur.h < 1.5 ? 'flinke golven' : cur.h < 2.5 ? 'woelig' : 'ruw, hoge golven';
    box.innerHTML = `<div class="chips"><div><span>Nu</span><b>${nf(cur.h, 1)} <small>m · ${esc(feel)}</small></b></div><div><span>Periode</span><b>${cur.p != null ? nf(cur.p, 0) : '—'} <small>s</small></b></div><div><span>Uit het</span><b>${cur.d != null ? dirName(cur.d) : '—'}</b></div>${cur.sh != null ? `<div><span>Deining</span><b>${nf(cur.sh, 1)} <small>m${cur.sp ? ' · ' + nf(cur.sp, 0) + ' s' : ''}</small></b></div>` : ''}${mx ? `<div><span>Hoogst komende 24 u</span><b>${nf(mx.h, 1)} <small>m · ${new Date(mx.t).getHours()}:00</small></b></div>` : ''}</div>`;
    const h0 = new Date(now); h0.setMinutes(0, 0, 0); const x0 = +h0 - 12 * 3600e3, x1 = +h0 + 48 * 3600e3, xt = [];
    for (let t = x0; t <= x1; t += 3600e3) { const d = new Date(t); if (d.getHours() % 12 === 0) xt.push([t, d.getHours() === 0 ? d.toLocaleDateString('nl-NL', { weekday: 'short' }) : '12:00']); }
    ch.innerHTML = timeChart(this.w('[data-ch="wave"]'), 170, { x0, x1, now, xticks: xt, fmt: (v, d) => nf(v, d ?? 1) + ' m', series: [
      { pts: W.map((r) => [r.t, r.h]), color: '#4fa3ff', fill: 0.35 },
      { pts: W.filter((r) => r.sh != null).map((r) => [r.t, r.sh]), color: '#9fe0ff', dash: true, width: 1.5 },
    ] });
  }
  update() {
    if (this._lt && Date.now() - this._lt > 5 * 60e3) { this._lt = Date.now(); this.load(); }
    this.compass();
    (this.cfg.webcams || []).forEach((cam, i) => {
      const img = this.el.querySelector(`.cbox[data-i="${i}"] img`);
      if (img && cam.entity) { const pic = this.st(cam.entity)?.attributes.entity_picture; if (pic && img.dataset.p !== pic) { img.dataset.p = pic; img.src = pic; } }
    });
    this.summary();
    this.mammals();
  }
  mammals() {
    const box = this.el.querySelector('.mam'); if (!box) return;
    const st = this.st(this.cfg.sightings), key = st ? st.last_updated + st.state : 'x', now = +this.now();
    const mk = key + '|' + Math.floor(now / 6e4); if (this._mk === mk) return; this._mk = mk;
    if (!st) { box.innerHTML = `<div class="empty" title="${esc(this.cfg.sightings)} niet gevonden (ha-waarneming, soortgroep zoogdieren)">Nog geen waarnemingen binnen.</div>`; return; }
    if (st.state === 'unavailable') { box.innerHTML = '<div class="empty">Waarnemingen even niet bereikbaar.</div>'; return; }
    const rows = seaMammals(st), days = st.attributes.days, km = st.attributes.radius_km;
    const span = `${days ? `afgelopen ${days === 1 ? '24 uur' : days + ' dagen'}` : 'recent'}${km ? ` · binnen ${nf(km, 0)} km` : ''}`;
    if (!rows.length) { box.innerHTML = `<div class="mnone">${ico('fin')}<span>Niets gespot ${esc(span)}. Blijf kijken!</span></div>`; return; }
    const cnt = {}; rows.forEach((r) => { cnt[r.kind] = (cnt[r.kind] || 0) + (Number(r.count) || 1); });
    const order = ['dolfijn', 'walvis', 'bruinvis', 'zeehond'];
    box.innerHTML = `<div class="chips mchips">${order.filter((k) => cnt[k]).map((k) => `<div class="${k === 'dolfijn' || k === 'walvis' ? 'hot' : ''}"><span>${MAM_LABEL[k]}</span><b>${cnt[k]}</b></div>`).join('')}<div class="mspan"><span>Periode</span><b><small>${esc(span)}</small></b></div></div>
      <div class="mlist">${rows.map((r) => `<a class="mrow ${r.kind}" ${r.url ? `href="${esc(r.url)}" target="_blank" rel="noopener"` : ''}><i></i><span class="mn"><b>${esc(r.species)}${Number(r.count) > 1 ? ` <small>× ${esc(r.count)}</small>` : ''}</b><small>${esc(r.place || '')}${r.distance_km != null ? ` · ${nf(r.distance_km, 1)} km` : ''}</small></span><span class="mt">${esc(ago(r.t, now))}</span></a>`).join('')}</div>`;
  }
  _tide() {
    const c = this.cfg, now = +this.now();
    const fc = fcPts(this.st(c.tide_forecast)), astro = fcPts(this.st(c.tide_astro_forecast));
    const cur = num(this.st(c.tide_now)) ?? (fc.length ? fc.reduce((a, p) => (Math.abs(p[0] - now) < Math.abs(a[0] - now) ? p : a))[1] : null);
    const ahead = fc.find((p) => p[0] >= now + 30 * 6e4);
    const rising = ahead && cur != null ? ahead[1] > cur : null;
    const astroNow = num(this.st(c.tide_astro_now));
    const evs = [];
    for (const [id, hw] of [[c.high_water, true], [c.low_water, false]]) { const st = this.st(id), t = Date.parse(st?.attributes?.Expected_Peak_Time || ''); if (st && !isNaN(t)) evs.push({ t, v: num(st), hw }); }
    const ext = extremes([...(this.past || []).filter((p) => p[0] < (fc[0]?.[0] ?? Infinity)), ...fc]);
    return { fc, astro, cur, rising, surge: cur != null && astroNow != null ? cur - astroNow : null, evs: evs.sort((a, b) => a.t - b.t), ext, now };
  }
  summary() {
    const box = this.el.querySelector('.tsum'); if (!box) return;
    const c = this.cfg, T = this._tide(), phase = this.st(c.tide_phase)?.state;
    const next = T.evs.length ? T.evs : T.ext.filter((e) => e.t > T.now).slice(0, 2);
    const sea = this.fmtEnt(c.sea_temperature, 1);
    box.innerHTML = `<div class="tstat ${T.rising ? 'up' : 'down'}"><div class="tico">${T.rising == null ? ico('wave') : T.rising ? ico('up') : ico('down')}</div><div><div class="big2">${T.rising == null ? esc(phase || '—') : T.rising ? 'Vloed' : 'Eb'}<span class="tsub">${T.rising == null ? '' : T.rising ? ' · opkomend' : ' · afgaand'}</span></div><div class="sec">${phase && T.rising != null ? esc(phase) + ' · ' : ''}${T.surge != null ? `wind-opzet ${T.surge > 0 ? '+' : ''}${nf(T.surge, 0)} cm t.o.v. astronomisch` : ''}</div></div></div>
      <div class="chips"><div><span>Waterstand nu</span><b>${T.cur != null ? nf(T.cur, 0) : '—'} <small>cm NAP</small></b></div>${next.map((e) => `<div><span>${e.hw ? 'Hoogwater' : 'Laagwater'}</span><b>${hm(e.t)} <small>${e.v != null ? nf(e.v, 0) + ' cm' : ''}</small></b></div>`).join('')}${c.sea_temperature ? `<div class="seat"><span>Zeewater</span><b>${sea.v} <small>${sea.u || '°C'}</small></b></div>` : ''}</div>`;
    const st = box.querySelector('.seat'); if (st) st.addEventListener('click', (e) => { e.stopPropagation(); this.card._moreInfo(c.sea_temperature); });
  }
  draw() {
    this.summary();
    if (this.wav) this.drawWaves();
    const box = this.el.querySelector('[data-ch="tide"]'); if (!box) return;
    const T = this._tide();
    if (!T.fc.length && !(this.past || []).length) { box.innerHTML = `<div class="empty" title="tide_forecast: ${esc(this.cfg.tide_forecast || '—')}">Getijverwachting nog niet binnen.</div>`; return; }
    const h0 = new Date(T.now); h0.setMinutes(0, 0, 0); const x0 = +h0 - 6 * 3600e3, x1 = x0 + 30 * 3600e3;
    const evs = T.ext.map((e) => { const m = T.evs.find((x) => Math.abs(x.t - e.t) < 2 * 3600e3 && x.hw === e.hw); return m && m.v != null ? m : e; });
    box.innerHTML = tideChart(this.w('[data-ch="tide"]'), 250, { x0, x1, fc: T.fc, astro: T.astro, past: (this.past || []).filter((p) => p[0] <= T.now), now: T.now, events: evs });
  }
}


// ---------- Alarmeringen (112hier + PieperMonitor) ----------
const DIENST = {
  brandweer: { l: 'Brandweer', c: '#ff6b5b', h: 'Brandweer uitgerukt' },
  ambulance: { l: 'Ambulance', c: '#ffc857', h: 'Ambulance uitgerukt' },
  politie: { l: 'Politie', c: '#5b9bff', h: 'Politie uitgerukt' },
  knrm: { l: 'KNRM', c: '#ff9a3c', h: 'KNRM-reddingboot uitgerukt' },
};
const dnst = (d) => DIENST[d] || { l: d || 'Melding', c: '#b0b8c4', h: 'Melding' };
// Stationscodes van het Kustwachtcentrum
const KNRM_ST = { EAZ: 'Egmond aan Zee', WAZ: 'Wijk aan Zee', IJM: 'IJmuiden', PET: 'Petten', CAL: 'Callantsoog', DHE: 'Den Helder', TXO: 'Texel', DCO: 'De Cocksdorp', ZVT: 'Zandvoort', ZAN: 'Zandvoort', BLD: 'Bloemendaal', HUI: 'Huizen', MKN: 'Marken', VOL: 'Volendam', AND: 'Andijk', MBK: 'Medemblik', ENK: 'Enkhuizen', HRN: 'Hoorn', DOE: 'Den Oever', NAZ: 'Noordwijk', KAZ: 'Katwijk', SCH: 'Scheveningen', LLS: 'Lelystad', URK: 'Urk', TEH: 'Terschelling', VLI: 'Vlieland', AME: 'Ameland', HAR: 'Harlingen', LWO: 'Lauwersoog', EEM: 'Eemshaven' };
const KNRM_PLACES = ['IJmuiden', 'Velsen-Noord', 'Velsen-Zuid', 'Wijk aan Zee', 'Beverwijk', 'Heemskerk', 'Castricum', 'Bakkum', 'Egmond aan Zee', 'Egmond-Binnen', 'Egmond aan den Hoef', 'Bergen aan Zee', 'Bergen', 'Schoorl', 'Groet', 'Hargen', 'Camperduin', 'Petten'];
const KNRM_NOISE = /contact kwc|graag contact|pager ?test|paging test|testbericht|proefalarm|testoproep|^prio\s*:/i;
const titleCase = (x) => String(x || '').replace(/^\s*\d{4}\s*[A-Z]{0,2}\s+/, '').toLowerCase().replace(/(^|[\s-])(\S)/g, (m, a, c) => a + c.toUpperCase()).replace(/^Ij/, 'IJ');
function knrmCodes(str) {
  const out = [];
  for (const tok of String(str || '').split(/[\s,]+/)) {
    const m = /^([A-Z]{3})(\d|khv|bi|bu|rba)?$/.exec(tok);
    if (m && KNRM_ST[m[1]] && !out.includes(m[1])) out.push(m[1]);
  }
  return out;
}
// Eén vorm voor meldingen uit beide bronnen
function normPM(m) {
  const pager = m.pager_text || m.melding || '', t = Date.parse(m.published);
  const dienst = /knrm/i.test(m.discipline || '') ? 'knrm' : /brand/i.test(m.discipline || '') ? 'brandweer' : /ambu/i.test(m.discipline || '') ? 'ambulance' : /polit/i.test(m.discipline || '') ? 'politie' : 'anders';
  const ing = /^alarm ingetrokken/i.test(pager);
  let desc = '', codes = [], prio = null;
  const kwc = /^prio\s*(\d)\s*:\s*(.*?)\s*\/\s*(.+)$/i.exec(pager);
  if (kwc) { prio = +kwc[1]; desc = kwc[2]; codes = knrmCodes(kwc[3]); }
  else if (ing) codes = knrmCodes(pager.replace(/^alarm ingetrokken/i, ''));
  else {
    const p = /^P\s?(\d)/.exec(pager); prio = p ? +p[1] : null;
    desc = pager.replace(/^P\s?\d\s+/, '').replace(/^\([^)]*\)\s*/, '').replace(/^[A-Z]{3}-\d{2}\s*(\(\d+\)\s*)?/, '').replace(/(\s\d{6})+\s*$/, '');
    const city = titleCase(m.city);
    desc = desc.replace(/\s+(WTR|Noordzee|Waddenzee|IJsselmeer|Markermeer)\b.*$/i, '').replace(/\s+\(A\d+\)\s*$/, '');
    if (city) desc = desc.replace(new RegExp(`\\s*${city}\\s*$`, 'i'), '');
  }
  return { id: 'pm' + (m.message_id || m.api_id || t), t, dienst, ing, codes, desc: desc.trim(), prio, spoed: prio === 1, city: titleCase(m.city), street: m.street || '', regio: m.regio_name || '', pager, src: 'pm' };
}
function norm112(m) {
  const t = Date.parse(m.tijd), codes = knrmCodes(m.plaats);
  return { id: '112' + m.id, t, dienst: m.dienst, ing: false, codes, desc: '', prio: null, spoed: !!m.spoed, uitleg: m.urgentie_uitleg, city: codes.length ? '' : m.plaats || '', street: m.straat || '', regio: m.regio || '', url: m.url, incident: m.incident?.samenvatting, tekst: m.tekst, src: '112' };
}
class AlarmPage extends Page {
  render() {
    const c = this.cfg;
    this.el.innerHTML = this.head(c.name || 'Alarm', c.subtitle || 'De KNRM langs de kust en hulpdiensten in Egmond') + `
      <div class="grid g4">
        <section class="glass pn s4 astat"></section>
        ${this.panel('s2 aknrm', `${ico('boat')} ${esc(c.knrm_name || 'KNRM IJmuiden – Petten')}`, '<div class="aboats"></div><div class="chips achips"></div><div class="alist"></div>', '<span class="matt">bron: P2000 + AIS</span>')}
        ${this.panel('s2 aloc', `${ico('siren')} ${esc(c.local_name || 'Egmond aan Zee')}`, '<div class="chips achips"></div><div class="alist"></div>', '<span class="matt">bron: 112hier.nl</span>')}
      </div>`;
    this._k = null;
  }
  _ids(v) { return [].concat(v || []).filter(Boolean); }
  _rx(id) { const a = this.st(id)?.attributes?.ontvanger; return { storing: !!a?.storing, sinds: a?.storing_sinds }; }
  // Alle KNRM-bronnen samengevoegd: dubbele oproepen en ingetrokken alarmen in één regel
  _knrm() {
    let raw = [], found = 0;
    for (const id of this._ids(this.cfg.knrm)) {
      const st = this.st(id); if (!st) continue; found++;
      const a = st.attributes || {};
      if (Array.isArray(a.meldingen) && a.meldingen.length && 'published' in a.meldingen[0]) raw.push(...a.meldingen.map(normPM));
      else if (Array.isArray(a.meldingen)) raw.push(...a.meldingen.map(norm112));
    }
    raw = raw.filter((m) => !isNaN(m.t) && m.dienst === 'knrm' && !KNRM_NOISE.test(m.pager || m.tekst || '')).sort((x, y) => x.t - y.t);
    const out = [];
    const near = (a, b) => Math.abs(a.t - b.t) < 30 * 6e4 && (a.codes.some((c) => b.codes.includes(c)) || (a.city && (a.city === b.city || b.codes.some((c) => KNRM_ST[c] === a.city))) || (b.city && a.codes.some((c) => KNRM_ST[c] === b.city)) || (a.src !== b.src && a.desc === '' && b.desc === '' && a.city === b.city));
    for (const m of raw) {
      if (m.ing) {
        const prev = [...out].reverse().find((o) => m.t - o.t < 90 * 6e4 && (!m.codes.length || o.codes.some((c) => m.codes.includes(c))));
        if (prev) { prev.ing = true; prev.tIng = m.t; continue; }
      }
      const dup = [...out].reverse().find((o) => near(o, m));
      if (dup) {
        for (const c of m.codes) if (!dup.codes.includes(c)) dup.codes.push(c);
        dup.desc = dup.desc || m.desc; dup.city = dup.city || m.city; dup.street = dup.street || m.street; dup.url = dup.url || m.url; dup.spoed = dup.spoed || m.spoed; dup.prio = dup.prio ?? m.prio; dup.uitleg = dup.uitleg || m.uitleg; dup.n = (dup.n || 1) + 1;
        continue;
      }
      out.push({ ...m, codes: [...m.codes] });
    }
    const ST = this._stations(), PL = (this.cfg.knrm_places || KNRM_PLACES).map((x) => x.toLowerCase());
    const inArea = (m) => m.codes.length ? m.codes.some((c) => ST.includes(c)) : PL.some((p) => (m.city || '').toLowerCase() === p || `${m.desc} ${m.street} ${m.tekst || ''}`.toLowerCase().includes(p));
    return { found, items: out.filter(inArea).map((m) => ({ ...m, codes: m.codes.filter((c) => ST.includes(c)).concat(m.codes.filter((c) => !ST.includes(c))) })).reverse() };
  }
  _stations() { return this.cfg.knrm_stations || ['IJM', 'WAZ', 'EAZ', 'PET']; }
  // ---- AIS: boten van de reddingstations (alarmeringenp2000.nl, open data) ----
  async _aisLoad(force) {
    const base = this.cfg.ais === false ? null : (this.cfg.ais?.url || 'https://alarmeringenp2000.nl/api/public/knrm');
    if (!base || this._aisBusy) return;
    const now = Date.now(), A = this.ais || (this.ais = { trips: {}, stations: null, tSt: 0 });
    if (!force && now - A.tSt < 60e3) return;
    this._aisBusy = true;
    const ST = this._stations(), get = async (u) => { const r = await fetch(base + u); if (!r.ok) throw new Error(r.status); return r.json(); };
    const day = (ms) => new Date(ms).toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' });
    try {
      const st = await get('/stations');
      A.stations = (st.data || []).filter((x) => ST.includes(x.station)); A.tSt = now; A.err = null;
      const days = Array.from({ length: 8 }, (_, i) => day(now - i * 864e5));
      for (const d of days) {
        const c = A.trips[d];
        if (c && (d !== days[0] || now - c.ts < 120e3) && (d !== days[1] || now - c.ts < 30 * 60e3)) continue;
        const j = await get(`/vaarten?dag=${d}`);
        A.trips[d] = { ts: now, data: (j.data || []).filter((v) => ST.includes(v.station) || ST.includes(v.naarStation)) };
      }
      for (const k of Object.keys(A.trips)) if (!days.includes(k)) delete A.trips[k];
    } catch (e) { A.err = String(e.message || e); A.tSt = now; }
    this._aisBusy = false; this._k = null; this.update();
  }
  _aisTrips() { return Object.values(this.ais?.trips || {}).flatMap((x) => x.data).map((v) => ({ ...v, t0: Date.parse(v.vertrokken), t1: v.terug ? Date.parse(v.terug) : null })).filter((v) => !isNaN(v.t0)).sort((a, b) => b.t0 - a.t0); }
  _atSea() {
    const out = [];
    for (const s of this.ais?.stations || []) for (const b of s.boten || []) {
      const sea = b.vertrokken || !['aan_de_kade', 'niet_in_beeld'].includes(b.status);
      if (sea) out.push({ station: s.station, plaats: s.naam, boot: b.naam, t0: b.vertrokken ? Date.parse(b.vertrokken) : null });
    }
    return out;
  }
  _tripFor(m, trips) { return trips.find((v) => (m.codes.includes(v.station) || KNRM_ST[v.station] === m.city) && v.t0 >= m.t - 15 * 6e4 && v.t0 <= m.t + 60 * 6e4); }
  _knrmWhere(m) { return m.codes.length ? m.codes.map((c) => KNRM_ST[c]).join(' + ') : m.city || m.regio || 'Onbekende plek'; }
  _local() {
    const id = this.cfg.local, st = this.st(id);
    if (!st) return { missing: true, items: [] };
    const items = (st.attributes?.meldingen || []).map((m) => ({ ...m, t: Date.parse(m.tijd) })).filter((m) => !isNaN(m.t)).sort((x, y) => y.t - x.t);
    return { items };
  }
  _short(m) {
    let t = m.tekst || dnst(m.dienst).l;
    if (m.plaats) t = t.replace(new RegExp(`\\s*·\\s*naar ${m.plaats}$`), '').replace(new RegExp(`,\\s*${m.plaats}$`), '');
    if (m.straat && !t.includes(m.straat)) t += ` · ${m.straat}`;
    return t;
  }
  _drawKnrm(K, now) {
    const box = this.el.querySelector('.aknrm'); if (!box) return;
    const chips = box.querySelector('.achips'), list = box.querySelector('.alist');
    if (!K.found) { chips.innerHTML = ''; list.innerHTML = '<div class="empty" title="knrm-sensoren niet gevonden">Nog geen KNRM-gegevens binnen.</div>'; return; }
    const m0 = new Date(now); m0.setDate(1); m0.setHours(0, 0, 0, 0);
    const real = K.items.filter((m) => !m.ing);
    const month = real.filter((m) => m.t >= +m0).length, d30 = real.filter((m) => now - m.t < 30 * 864e5).length;
    const home = this.cfg.home_station || 'EAZ', hm0 = real.find((m) => m.codes.includes(home));
    const trips = this._aisTrips(), wk = (this.ais?.stations || []).reduce((a, x) => a + (x.week?.vaarten || 0), 0);
    chips.innerHTML = `<div class="dchip" style="--dc:${DIENST.knrm.c}"><span>Alarmen deze maand</span><b>${month}</b></div><div><span>Afgelopen 30 dagen</span><b>${d30}</b></div>${this.ais?.stations ? `<div title="Alle vaarten volgens AIS, ook oefeningen"><span>Vaarten 7 dagen</span><b>${wk}</b></div>` : ''}<div class="dchip home" style="--dc:#4fc3f7"><span>${esc(KNRM_ST[home] || home)}</span><b><small>${hm0 ? esc(ago(hm0.t, now)) : 'niet in de lijst'}</small></b></div>`;
    this._drawBoats(now);
    list.innerHTML = K.items.length ? K.items.map((m) => {
      const v = this._tripFor(m, trips);
      const trip = v ? (v.t1 ? `uitgevaren ${hm(v.t0)}–${hm(v.t1)}${v.afstandKm ? ` · ${nf(v.afstandKm, 0)} km` : ''}` : `op zee sinds ${hm(v.t0)}`) : '';
      const sub = [m.desc || m.uitleg || '', m.street && !m.codes.length && !(m.desc || '').includes(m.street) ? m.street : '', m.ing ? 'alarm ingetrokken' : '', trip, m.incident || ''].filter(Boolean).join(' · ');
      const isHome = m.codes.includes(home);
      return `<a class="arow${m.ing ? ' ing' : ''}${isHome ? ' home' : ''}" style="--dc:${DIENST.knrm.c}" ${m.url ? `href="${esc(m.url)}" target="_blank" rel="noopener"` : ''}><i></i><span class="mn"><b>${esc(this._knrmWhere(m))}</b><small>${esc(sub)}</small></span><span class="mt">${m.spoed && !m.ing ? '<em>spoed</em>' : ''}${esc(ago(m.t, now))}</span></a>`;
    }).join('') : `<div class="mnone">${ico('boat')}<span>Nog geen KNRM-uitrukken bewaard.</span></div>`;
  }
  _drawBoats(now) {
    const box = this.el.querySelector('.aboats'); if (!box) return;
    if (this.cfg.ais === false) { box.innerHTML = ''; return; }
    const S = this.ais?.stations;
    if (!S) { box.innerHTML = `<div class="bnone">${this.ais?.err ? 'Bootstatus (AIS) nu niet bereikbaar' : 'Bootstatus laden…'}</div>`; return; }
    const order = this._stations();
    box.innerHTML = S.slice().sort((a, b) => order.indexOf(a.station) - order.indexOf(b.station)).map((s) => {
      const boats = (s.boten || []).filter((b) => b.status !== 'niet_in_beeld' || b.vertrokken);
      const list = boats.length ? boats : (s.boten || []).slice(0, 1);
      return `<div class="bst${s.station === (this.cfg.home_station || 'EAZ') ? ' home' : ''}"><span>${esc(s.naam)}</span>${list.map((b) => {
        const sea = b.vertrokken || !['aan_de_kade', 'niet_in_beeld'].includes(b.status), t0 = b.vertrokken ? Date.parse(b.vertrokken) : null;
        const lbl = sea ? `op zee${t0 ? ' · ' + Math.max(1, Math.round((now - t0) / 6e4)) + ' min' : ''}` : b.status === 'aan_de_kade' ? 'aan de kade' : 'niet in beeld';
        return `<b class="${sea ? 'sea' : b.status === 'aan_de_kade' ? 'kade' : 'nib'}"><i></i>${esc(b.naam)} <small>${esc(lbl)}</small></b>`;
      }).join('')}</div>`;
    }).join('');
  }
  _drawLocal(L, now) {
    const box = this.el.querySelector('.aloc'); if (!box) return;
    const chips = box.querySelector('.achips'), list = box.querySelector('.alist');
    if (L.missing) { chips.innerHTML = ''; list.innerHTML = `<div class="empty" title="${esc(this.cfg.local || '—')} niet gevonden (112hier)">Nog geen meldingen binnen.</div>`; return; }
    const cnt = {}; L.items.filter((m) => now - m.t < 30 * 864e5).forEach((m) => { cnt[m.dienst] = (cnt[m.dienst] || 0) + 1; });
    chips.innerHTML = Object.keys(DIENST).filter((k) => cnt[k]).map((k) => `<div style="--dc:${DIENST[k].c}" class="dchip"><span>${DIENST[k].l}</span><b>${cnt[k]}</b></div>`).join('') + `<div class="mspan"><span>Periode</span><b><small>afgelopen 30 dagen</small></b></div>`;
    list.innerHTML = L.items.length ? L.items.map((m) => {
      const d = dnst(m.dienst), sub = [m.urgentie_uitleg, m.incident?.samenvatting].filter(Boolean).join(' · ');
      return `<a class="arow" style="--dc:${d.c}" ${m.url ? `href="${esc(m.url)}" target="_blank" rel="noopener"` : ''}><i></i><span class="mn"><b>${esc(this._short(m))}</b><small>${esc(sub)}</small></span><span class="mt">${m.spoed ? '<em>spoed</em>' : ''}${esc(ago(m.t, now))}</span></a>`;
    }).join('') : `<div class="mnone">${ico('siren')}<span>Nog geen meldingen in Egmond bewaard.</span></div>`;
  }
  _status(K, L, now) {
    const box = this.el.querySelector('.astat'); if (!box) return;
    const win = (this.cfg.recent_minutes || 120) * 6e4;
    const rx = this._rx(this.cfg.local);
    const hot = [
      ...K.items.filter((m) => !m.ing && now - m.t < win).map((m) => ({ t: m.t, dienst: 'knrm', where: this._knrmWhere(m), spoed: m.spoed, info: m.desc || m.uitleg })),
      ...L.items.filter((m) => m.dienst !== 'knrm' && now - m.t < win).map((m) => ({ t: m.t, dienst: m.dienst, where: m.straat ? `${m.straat}, ${m.plaats}` : m.plaats, spoed: m.spoed, info: [m.urgentie_uitleg, m.incident?.samenvatting].filter(Boolean).join(' · ') })),
    ].sort((x, y) => y.t - x.t);
    const sea = this._atSea();
    if (sea.length && !(hot[0] && hot[0].dienst !== 'knrm' && now - hot[0].t < 15 * 6e4)) {
      const b = sea[0], d = DIENST.knrm, al = K.items.find((m) => !m.ing && m.codes.includes(b.station) && now - m.t < 3 * 3600e3);
      box.className = 'glass pn s4 astat on'; box.style.setProperty('--dc', d.c);
      box.innerHTML = `<div class="aico">${ico('boat')}</div><div class="atx"><div class="big2">Reddingboot ${esc(b.boot)} op zee</div><div class="sec">Vertrokken uit ${esc(b.plaats)}${b.t0 ? ` om ${hm(b.t0)} (${esc(ago(b.t0, now))})` : ''}${al ? ` · ${esc(al.desc || 'alarm ' + hm(al.t))}` : ' · geen alarm gezien, mogelijk een oefening'}</div></div>${sea.length > 1 ? `<div class="amore">+${sea.length - 1} andere boot${sea.length > 2 ? 'en' : ''} op zee</div>` : ''}`;
      return;
    }
    if (hot.length) {
      const m = hot[0], d = dnst(m.dienst);
      box.className = 'glass pn s4 astat on'; box.style.setProperty('--dc', d.c);
      box.innerHTML = `<div class="aico">${ico(m.dienst === 'knrm' ? 'boat' : 'siren')}</div><div class="atx"><div class="big2">${esc(d.h)}${m.spoed ? ' <em>spoed</em>' : ''}</div><div class="sec">${esc(m.where || '')} · ${hm(m.t)} (${esc(ago(m.t, now))})${m.info ? ' · ' + esc(m.info) : ''}</div></div>${hot.length > 1 ? `<div class="amore">+${hot.length - 1} andere melding${hot.length > 2 ? 'en' : ''}</div>` : ''}`;
      return;
    }
    const lastK = K.items.find((m) => !m.ing), lastL = L.items[0];
    box.style.removeProperty('--dc');
    box.className = `glass pn s4 astat ${rx.storing ? 'off' : 'ok'}`;
    box.innerHTML = `<div class="aico">${ico('siren')}</div><div><div class="big2">Rustig</div><div class="sec">Geen meldingen in de afgelopen ${Math.round(win / 36e5) || 1} uur${lastK ? ` · laatste KNRM-uitruk: ${esc(ago(lastK.t, now))} (${esc(this._knrmWhere(lastK))})` : ''}${lastL ? ` · laatste in Egmond: ${esc(ago(lastL.t, now))}` : ''}${rx.storing ? ' · let op: 112hier-ontvanger in storing' : ''}</div></div>`;
  }
  update() {
    const now = +this.now();
    const k = [...this._ids(this.cfg.knrm), this.cfg.local].map((id) => this.st(id)?.last_updated).join('|') + '|' + Math.floor(now / 6e4);
    if (k === this._k) return; this._k = k;
    this._aisLoad();
    const K = this._knrm(), L = this._local();
    this._status(K, L, now);
    this._drawKnrm(K, now);
    this._drawLocal(L, now);
  }
}

// ---------- Lichten ----------
export class LightsPage extends Page {
  constructor(...a) { super(...a); this.opt = {}; }
  ents() { return (this.cfg.rooms || []).flatMap((r) => (r.lights || []).map((l) => (typeof l === 'string' ? { entity: l } : l))); }
  // toestand, met een korte optimistische overschrijving na een tik
  ls(id) {
    const st = this.st(id), o = this.opt[id];
    if (o && o.until > Date.now()) return { on: o.on, pct: o.pct ?? (st?.attributes.brightness != null ? Math.round(st.attributes.brightness / 2.55) : null), st };
    delete this.opt[id];
    const b = st?.attributes.brightness;
    return { on: st?.state === 'on', pct: st?.state === 'on' && b != null ? Math.max(1, Math.round(b / 2.55)) : null, st };
  }
  dimmable(id) { const st = this.st(id), m = st?.attributes.supported_color_modes; return /^light\./.test(id) && !!st && (!m || m.some((x) => x !== 'onoff')); }
  render() {
    const rooms = this.cfg.rooms || [], ins = rooms.map((r, i) => [r, i]).filter(([r]) => !r.outside), outs = rooms.map((r, i) => [r, i]).filter(([r]) => r.outside);
    const room = ([r, i]) => `
      <section class="glass lroom" data-r="${i}">
        <div class="lrh"><span class="lri">${ico(r.icon || (r.outside ? 'tree' : 'bulb'))}</span><span class="lrn"><b>${esc(r.name)}</b><small></small></span>
          <button class="sw" aria-label="${esc(r.name)} aan of uit"><i></i></button></div>
        <div class="lgrid">${(r.lights || []).map((l) => { const e = typeof l === 'string' ? { entity: l } : l; return `
          <button class="lt" data-e="${esc(e.entity)}"><span class="lf"></span><span class="lti">${ico(e.icon || (/^switch\./.test(e.entity) ? 'string' : 'bulb'))}</span><span class="ltt"><b>${esc(e.name || e.entity)}</b><small></small></span></button>`; }).join('')}</div>
      </section>`;
    this.el.innerHTML = `${this.head(this.cfg.title || 'Lichten', '')}
      <div class="lbar"><div class="lsum"></div><button class="alloff">${ico('power')}<span>Alles uit</span></button></div>
      ${ins.length ? `<div class="gh">Binnen</div><div class="lrooms">${ins.map(room).join('')}</div>` : ''}
      ${outs.length ? `<div class="gh">Buiten</div><div class="lrooms">${outs.map(room).join('')}</div>` : ''}
      <div class="lhint">Tik om aan of uit te zetten · sleep opzij om te dimmen · houd vast voor meer</div>`;
    this.el.querySelector('.alloff').addEventListener('click', () => this.set(this.ents().map((e) => e.entity).filter((id) => this.ls(id).on), false));
    this.el.querySelectorAll('.lroom').forEach((sec) => {
      const r = rooms[+sec.dataset.r], ids = (r.lights || []).map((l) => (typeof l === 'string' ? l : l.entity));
      sec.querySelector('.sw').addEventListener('click', () => { const any = ids.some((id) => this.ls(id).on); this.set(ids, !any); });
    });
    this.el.querySelectorAll('.lt').forEach((t) => this.bindTile(t));
  }
  set(ids, on, pct) {
    if (!ids.length) return;
    const by = {};
    ids.forEach((id) => { (by[id.split('.')[0]] = by[id.split('.')[0]] || []).push(id); this.opt[id] = { on, pct: on ? pct : null, until: Date.now() + 4000 }; });
    for (const [dom, list] of Object.entries(by)) {
      const data = { entity_id: list }; if (on && pct != null && dom === 'light') data.brightness_pct = pct;
      this.hass?.callService(dom, on ? 'turn_on' : 'turn_off', data);
    }
    this.update();
  }
  bindTile(t) {
    const id = t.dataset.e;
    let x0 = null, p0 = 0, dim = false, lp = null, w = 1, moved = false;
    t.addEventListener('pointerdown', (e) => {
      x0 = e.clientX; const s = this.ls(id); p0 = s.on ? (s.pct ?? 100) : 0; dim = false; moved = false; w = t.clientWidth;
      lp = setTimeout(() => { lp = null; if (!moved) { x0 = null; this.card._moreInfo(id); } }, 550);
    });
    t.addEventListener('pointermove', (e) => {
      if (x0 == null) return;
      const dx = e.clientX - x0;
      if (!dim && Math.abs(dx) > 10 && this.dimmable(id)) { dim = true; t.setPointerCapture(e.pointerId); t.classList.add('dimming'); }
      if (Math.abs(dx) > 6) { moved = true; clearTimeout(lp); lp = null; }
      if (dim) { const pct = Math.max(1, Math.min(100, Math.round(p0 + (dx / w) * 100))); this.opt[id] = { on: true, pct, until: Date.now() + 4000 }; this.paint(t); }
    });
    const end = (e) => {
      clearTimeout(lp); lp = null;
      if (x0 == null) return; x0 = null; t.classList.remove('dimming');
      if (dim) { this.set([id], true, this.opt[id]?.pct ?? 100); return; }
      if (moved || e.type === 'pointercancel') return;
      const s = this.ls(id); if (s.st && s.st.state !== 'unavailable') this.set([id], !s.on);
    };
    t.addEventListener('pointerup', end); t.addEventListener('pointercancel', end);
    t.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  paint(t) {
    const id = t.dataset.e, s = this.ls(id), un = !s.st || s.st.state === 'unavailable';
    t.classList.toggle('on', s.on); t.classList.toggle('un', un);
    t.querySelector('.lf').style.width = s.on ? `${s.pct ?? 100}%` : '0%';
    t.querySelector('small').textContent = un ? (s.st ? 'Niet bereikbaar' : 'Niet gevonden') : s.on ? (s.pct != null ? `${s.pct}%` : 'Aan') : 'Uit';
  }
  update() {
    if (!this.hass) return;
    this.el.querySelectorAll('.lt').forEach((t) => this.paint(t));
    const rooms = this.cfg.rooms || [];
    let on = 0, n = 0, onIn = 0, onOut = 0;
    this.el.querySelectorAll('.lroom').forEach((sec) => {
      const r = rooms[+sec.dataset.r], ids = (r.lights || []).map((l) => (typeof l === 'string' ? l : l.entity));
      const k = ids.filter((id) => this.ls(id).on).length;
      on += k; n += ids.length; if (r.outside) onOut += k; else onIn += k;
      sec.classList.toggle('on', k > 0);
      sec.querySelector('.sw').classList.toggle('on', k > 0);
      sec.querySelector('.lrn small').textContent = k ? `${k} van ${ids.length} aan` : ids.length > 1 ? 'Alles uit' : 'Uit';
    });
    this.el.querySelector('.ph .sub').textContent = on ? `${on} van ${n} lampen aan` : 'Alle lampen zijn uit';
    this.el.querySelector('.lsum').innerHTML = `<span class="${onIn ? 'lit' : ''}"><i></i>Binnen <b>${onIn ? onIn + ' aan' : 'uit'}</b></span><span class="${onOut ? 'lit' : ''}"><i></i>Buiten <b>${onOut ? onOut + ' aan' : 'uit'}</b></span>`;
    this.el.querySelector('.alloff').disabled = !on;
  }
}

// ---------- Vliegtuigen (Flightradar24-integratie) ----------
const FT = 0.3048, KT = 1.852;
// Vluchtlogboek: staat in Home Assistant zelf (automatisering "Vliegtuigen vastleggen" schrijft elke passage
// naar input_text.vliegtuig_passage; de geschiedenis daarvan is het logboek). Daardoor ziet elk apparaat hetzelfde.
// x: 1 = hoorbaar (schuine afstand <= 5 km), 2 = hoog over (boven/naast het huis maar te hoog), 0 = verder weg.
export const FLOG = { ent: 'input_text.vliegtuig_passage', rows: new Map(), at: 0, busy: null, last: null, subs: new Set(), days: 9 };
function flogRow(state, t) {
  if (!state || state[0] !== '#') return null;
  let r; try { r = JSON.parse(state.slice(1)); } catch (e) { return null; }
  if (!r || !r.i) return null;
  return { id: r.i, t, n: r.n || '?', a: r.a || '', i: r.ai || '', m: r.m || '', o: r.o || r.oc || '', oc: r.oc || '', ds: r.ds || r.dc || '', dc: r.dc || '',
    x: r.x | 0, d: r.d != null ? r.d : 99, s: r.s != null ? r.s : 99, h: r.h != null ? r.h : null };
}
function flogPrune() { const cut = Date.now() - FLOG.days * 864e5; for (const [k, v] of FLOG.rows) if (v.t < cut) FLOG.rows.delete(k); }
// (her)laden uit de recorder; since = alleen het stuk na dat tijdstip
export async function loadFlightLog(hass, since) {
  if (!hass?.callWS || FLOG.busy) return FLOG.busy;
  const start = since ? new Date(since - 60e3) : new Date(Date.now() - FLOG.days * 864e5);
  FLOG.busy = (async () => {
    try {
      const res = await hass.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), entity_ids: [FLOG.ent], minimal_response: true, no_attributes: true, significant_changes_only: false });
      for (const h of res?.[FLOG.ent] || []) {
        const st = h.s ?? h.state, ts = h.lu != null ? h.lu * 1000 : Date.parse(h.last_changed || h.last_updated);
        const r = flogRow(st, ts); if (r && !FLOG.rows.has(r.id)) FLOG.rows.set(r.id, r);
      }
      flogPrune(); FLOG.at = Date.now();
      FLOG.subs.forEach((f) => { try { f(); } catch (e) { /* */ } });
    } catch (e) { /* recorder niet bereikbaar: volgende keer opnieuw */ }
    finally { FLOG.busy = null; }
  })();
  return FLOG.busy;
}
// bij elke hass-update: nieuwe passage direct toevoegen; volledig herladen bij start en elk kwartier
export function feedFlightLog(hass) {
  const st = hass?.states?.[FLOG.ent];
  if (!FLOG.at || Date.now() - FLOG.at > 15 * 60e3) { loadFlightLog(hass); }
  if (!st || st === FLOG.last) return;
  const prev = FLOG.last; FLOG.last = st;
  const r = flogRow(st.state, Date.parse(st.last_changed));
  if (r && !FLOG.rows.has(r.id)) { FLOG.rows.set(r.id, r); FLOG.subs.forEach((f) => { try { f(); } catch (e) { /* */ } }); }
  // twee passages vlak na elkaar kunnen tussen twee updates vallen: het stukje erna even nalezen
  if (prev && FLOG.at) setTimeout(() => loadFlightLog(hass, Date.parse(prev.last_changed)), 4000);
}
export const flightLog = () => [...FLOG.rows.values()];
try { localStorage.removeItem('huis3d-flights'); } catch (e) { /* oude lijst per apparaat opruimen */ }
// leesbare toestelnaam: 'Airbus A320-251N' -> 'Airbus A320neo', 'Boeing 777-3DZ(ER)' -> 'Boeing 777-300ER'
export function planeName(f) {
  let m = String((f && (f.aircraft_model || f.aircraft_code)) || '').trim();
  let r = m.match(/^(Airbus A3\d\d)-\d{2,3}(N)?/); if (r) return r[1] + (r[2] ? 'neo' : '');
  r = m.match(/^(Boeing 7\d7)-(\d)[0-9A-Z]{2}(\(ER\)|ER)?/); if (r) return `${r[1]}-${r[2]}00${r[3] ? 'ER' : ''}`;
  r = m.match(/^(Boeing 737 MAX \d+)/); if (r) return r[1];
  return m.replace(/STD$|LR$/, '');
}
// schuine afstand huis -> vliegtuig (km): bepaalt of je hem kunt horen
export function slantKm(f) { return f && f.distance != null ? Math.hypot(f.distance, (f.altitude || 0) * FT / 1000) : null; }
class FlightsPage extends Page {
  constructor(...a) { super(...a); this.range = 7; this.sel = null; this.only = true; }
  aud() { return this.cfg.audible_km || 5; }
  hears(f) { const k = slantKm(f); return !f.on_ground && k != null && k <= this.aud(); }
  ent() { return this.cfg.entity || 'sensor.flightradar24_current_in_area'; }
  flights() { return (this.st(this.ent())?.attributes.flights || []).filter((f) => f && f.latitude != null); }
  render() {
    const c = this.cfg;
    this.el.innerHTML = this.head(c.name || 'Vliegtuigen', '') + `
      <div class="grid g4">
        ${this.panel('s2 fnow', `${ico('plane')} Nu boven ons`, `<div class="fnw"><div class="fstage"></div><div class="finfo"></div></div>`, '<span class="fsrc"></span>')}
        ${this.panel('s2 fradar', `${ico('gauge')} Radar`, `<div class="frw"><svg class="frs" viewBox="-110 -110 220 220"><defs><clipPath id="frc"><circle r="100"/></clipPath><radialGradient id="frbg"><stop offset="0" stop-color="#1d3a2c" stop-opacity=".25"/><stop offset="1" stop-color="#0c1512" stop-opacity=".1"/></radialGradient></defs><g class="frmap"></g><g class="frsw" clip-path="url(#frc)"></g><g class="frdyn"></g><g class="frwind"></g></svg><div class="flist"></div></div>`, '<div class="seg frf"><button data-f="1" class="on">Hoorbaar</button><button data-f="0">Alles</button></div>')}
        ${this.tile('cnt', 'plane', 'Nu boven huis', '#ffc857')}
        ${this.tile('today', 'chart', 'Vandaag hoorbaar', '#ffc857')}
        ${this.tile('low', 'down', 'Laagste vandaag', '#ffc857')}
        ${this.tile('busy', 'sun', 'Drukste uur vandaag', '#ffc857')}
        ${this.panel('s2 ftop', `${ico('chart')} Vaakst overgekomen`, '<div class="ftl"></div>', '<div class="seg frng"><button data-r="1">24 u</button><button data-r="7" class="on">7 d</button></div>')}
        ${this.panel('s1 fair', `${ico('plane')} Maatschappijen`, '<div class="fal"></div>')}
        ${this.panel('s1 fams', `${ico('wind')} Schiphol`, '<div class="fap"></div>')}
        ${this.panel('s4 fmon', `${ico('chart')} Per maand`, '<div class="fmo"></div>', '<span class="fmt"></span>')}
      </div>
      <div class="lhint">Data: Flightradar24, bijgehouden door Home Assistant (op elk apparaat hetzelfde) · hoorbaar = binnen 5 km schuine afstand van het huis · hoog over = wel boven of naast het huis, maar hoger</div>`;
    this._flogSub = this._flogSub || (() => { if (this.el.isConnected) { this.updTop(); this.update(); } });
    FLOG.subs.add(this._flogSub);
    this._monAt = 0;
    this.el.querySelectorAll('.frf button').forEach((b) => b.addEventListener('click', () => { this.only = b.dataset.f === '1'; this.el.querySelectorAll('.frf button').forEach((x) => x.classList.toggle('on', x === b)); this.update(); }));
    this._mapKey = '';
    this.el.querySelectorAll('.frng button').forEach((b) => b.addEventListener('click', () => { this.range = +b.dataset.r; this.el.querySelectorAll('.frng button').forEach((x) => x.classList.toggle('on', x === b)); this.updTop(); }));
    this.el.querySelector('.flist').addEventListener('click', (e) => { const r = e.target.closest('[data-id]'); if (r) { this.sel = r.dataset.id === this.sel ? null : r.dataset.id; this.update(); } });
    this.el.querySelector('.frs').addEventListener('click', (e) => { const r = e.target.closest('[data-id]'); if (r) { this.sel = r.dataset.id; this.update(); } });
    this.el.querySelector('.fstage').addEventListener('click', () => this.card._moreInfo(this.ent()));
    this.updTop();
  }
  cur(fl) {
    if (this.sel) { const s = fl.find((f) => f.id === this.sel); if (s) return s; this.sel = null; }
    return fl.filter((f) => !f.on_ground).sort((a, b) => slantKm(a) - slantKm(b))[0] || null;
  }
  update() {
    if (!this.hass) return;
    const st = this.st(this.ent());
    if (!st) { this.el.querySelector('.finfo').innerHTML = `<div class="empty" title="${esc(this.ent())} niet gevonden (Flightradar24)">Vluchtgegevens nog niet binnen.</div>`; return; }
    const fl = this.flights(), air = fl.filter((f) => !f.on_ground), f = this.cur(fl);
    this.el.querySelector('.ph .sub').textContent = air.length ? `${air.filter((x) => this.hears(x)).length} boven het huis · ${air.length} in de buurt` : 'Even geen vliegtuigen in de buurt';
    this.stage(f);
    this.el.querySelector('.fsrc').textContent = f ? (this.sel ? 'gekozen' : 'dichtstbij') : '';
    const box = this.el.querySelector('.finfo');
    if (!f) box.innerHTML = '<div class="empty">Er vliegt nu niets binnen de straal. Zodra er een vliegtuig in de buurt is, verschijnt het hier.</div>';
    else {
      const col = airlineColor(f), alt = f.altitude != null ? Math.round(f.altitude * FT) : null, vs = f.vertical_speed || 0;
      const sp = f.ground_speed != null ? Math.round(f.ground_speed * KT) : null;
      box.innerHTML = `
        <div class="fhd"><span class="fal1" style="background:${col}"></span><div><div class="fcs">${esc(f.flight_number || f.callsign || '—')}</div><div class="sec">${esc(f.airline_short || f.airline || '')}${f.callsign && f.flight_number ? ' · ' + esc(f.callsign) : ''}</div></div></div>
        <div class="froute"><div><b>${esc(f.airport_origin_code_iata || '—')}</b><small>${esc(f.airport_origin_city || '')}</small></div><div class="fline">${ico('plane')}</div><div><b>${esc(f.airport_destination_code_iata || '—')}</b><small>${esc(f.airport_destination_city || '')}</small></div></div>
        <div class="fgrid">
          <div><span>Hoogte</span><b>${alt != null ? nf(alt, 0) + ' m' : '—'}</b><small>${vs > 300 ? '↗ stijgt' : vs < -300 ? '↘ daalt' : 'kruist'}</small></div>
          <div><span>Snelheid</span><b>${sp != null ? nf(sp, 0) + ' km/u' : '—'}</b><small>${f.heading != null ? 'koers ' + dirName(f.heading) : ''}</small></div>
          <div><span>Afstand</span><b>${f.distance != null ? nf(f.distance, 1) + ' km' : '—'}</b><small>${f.closest_distance != null ? 'dichtstbij ' + nf(f.closest_distance, 1) : ''}</small></div>
          <div><span>Toestel</span><b>${esc(f.aircraft_code || '—')}</b><small>${esc(f.aircraft_registration || '')}</small></div>
        </div>`;
    }
    this.radar(fl, f);
    // tegels
    const log = flightLog(), d0 = new Date(this.now()); d0.setHours(0, 0, 0, 0);
    const all = log.filter((e) => e.t >= +d0), today = all.filter((e) => e.x === 1), high = all.filter((e) => e.x === 2).length;
    const hr = air.filter((x) => this.hears(x));
    this.setTile('cnt', String(hr.length), '', `${air.length} in de buurt`);
    this.setTile('today', String(today.length), 'vluchten', FLOG.at || all.length ? `${high} hoog over · ${all.length - today.length - high} verder weg` : 'laden…');
    const low = all.filter((e) => e.x > 0 && e.h != null && e.h > 0).sort((a, b) => a.h - b.h)[0];
    this.setTile('low', low ? nf(low.h, 0) : '—', low ? 'm' : '', low ? `${low.n}${low.ds ? ' → ' + low.ds : ''}` : '');
    const hrs = new Array(24).fill(0); all.forEach((e) => hrs[new Date(e.t).getHours()]++);
    const bh = hrs.indexOf(Math.max(...hrs));
    this.setTile('busy', all.length ? `${String(bh).padStart(2, '0')}:00` : '—', '', all.length ? `${hrs[bh]} vluchten in de buurt` : '');
    this.updAirport();
    if (Date.now() - (this._topAt || 0) > 60e3) this.updTop();
    if (Date.now() - (this._monAt || 0) > 30 * 60e3) this.updMonth();
  }
  stage(f) {
    const el = this.el.querySelector('.fstage');
    const photo = f && (f.aircraft_photo_large || f.aircraft_photo_medium || f.aircraft_photo_small);
    const key = f ? f.id + '|' + (photo || '') : '';
    if (key === this._stageKey) return;
    this._stageKey = key;
    if (!f) { el.innerHTML = `<div class="fpic"><div class="fsil">${ico('plane')}</div></div>`; return; }
    const cap = `<div class="fcap"><div class="fty1">${esc(planeName(f) || 'Onbekend toestel')}</div><div class="sec">${esc([f.aircraft_model !== planeName(f) ? f.aircraft_model : '', f.aircraft_registration, f.airline_short].filter(Boolean).join(' · '))}</div></div>`;
    el.innerHTML = photo
      ? `${cap}<div class="fpic has"><img class="fbig" src="${esc(photo)}" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.classList.remove('has');this.remove()"><div class="fsil" style="color:${airlineColor(f)}">${ico('plane')}</div></div>`
      : `${cap}<div class="fpic"><div class="fsil" style="color:${airlineColor(f)}">${ico('plane')}</div></div>`;
  }
  // kaart: wortelschaal, zodat Egmond groot is en Schiphol er nog net onder past
  proj() {
    const R = this.cfg.radar_km || 55, home = this.hass.config || {}, lat0 = home.latitude ?? 52.62, lon0 = home.longitude ?? 4.63;
    const kx = 111.32 * Math.cos((lat0 * Math.PI) / 180), ky = 110.57;
    const km = (la, lo) => [(lo - lon0) * kx, -(la - lat0) * ky];
    const L = Math.log(1 + R / 3), rk = (d) => (100 * Math.log(1 + d / 3)) / L;
    const m = (la, lo) => { const [x, y] = km(la, lo), d = Math.hypot(x, y); if (d < 1e-6) return [0, 0]; const r = rk(d); return [(x / d) * r, (y / d) * r]; };
    return { R, lat0, lon0, km, m, rk };
  }
  drawMap(P) {
    const { m, rk, lat0, lon0 } = P, f1 = (p) => p.map((v) => v.toFixed(1)).join(',');
    const line = (pts, n = 6) => { const out = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n; out.push(m(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t)); } out.push(m(...pts[pts.length - 1])); return out.map(f1).join(' '); };
    const coast = [[53.3, 4.85], [52.96, 4.72], [52.77, 4.655], [52.70, 4.638], [52.62, 4.622], [52.54, 4.596], [52.46, 4.565], [52.37, 4.52], [52.24, 4.43], [52.0, 4.2]];
    { const d = lon0 - 0.004 - 4.622; if (Math.abs(lat0 - 52.62) < 0.08 && Math.abs(d) < 0.05) coast.forEach((c) => { c[1] += d; }); }
    const cl = line(coast, 10);
    let s = `<g clip-path="url(#frc)"><circle r="100" fill="url(#frbg)"/>
      <polygon points="${cl} -400,400 -400,-400" fill="rgba(60,130,210,.07)"/>
      <polyline points="${line([[52.468, 4.58], [52.47, 4.66], [52.43, 4.75], [52.415, 4.85], [52.38, 4.92]], 6)}" fill="none" stroke="rgba(60,130,210,.18)" stroke-width="1.4"/>`;
    // Schiphol: vergroot ingetekend rond het eigen punt
    const C = m(52.3086, 4.7639), k0 = P.km(52.3086, 4.7639), z = 1.5;
    const sp = (a, o) => { const q = P.km(a, o); return [C[0] + (q[0] - k0[0]) * z, C[1] + (q[1] - k0[1]) * z]; };
    const RWY = [[52.3629, 4.7119, 52.3286, 4.7089, 1], [52.3313, 4.7400, 52.2905, 4.7373, 1], [52.3211, 4.7802, 52.2907, 4.7778], [52.2880, 4.7342, 52.3043, 4.7777], [52.3166, 4.7463, 52.3184, 4.7972], [52.3001, 4.7832, 52.3135, 4.8028]];
    let rw = '', ap = '';
    for (const [a1, o1, a2, o2, ext] of RWY) {
      const p1 = sp(a1, o1), p2 = sp(a2, o2);
      rw += `<line class="frw1" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    }
    s += `${ap}<circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="${(5.2 * z).toFixed(1)}" fill="rgba(255,255,255,.07)"/>${rw}<text x="${(C[0] + 10).toFixed(1)}" y="${(C[1] - 3).toFixed(1)}" class="frap">Schiphol</text></g>`;
    // ringen + hoorbaar-zone
    const A = this.aud();
    s += `<circle r="${rk(A).toFixed(1)}" fill="rgba(255,200,87,.035)" stroke="rgba(255,200,87,.25)" stroke-dasharray="2 2"/>`;
    for (const d of [1, 10, 25]) s += `<circle r="${rk(d).toFixed(1)}" fill="none" stroke="rgba(255,255,255,.1)"/>${d === 1 ? '' : `<text x="${(rk(d) * 0.7071 + 1.5).toFixed(1)}" y="${(-rk(d) * 0.7071).toFixed(1)}" class="frk">${d} km</text>`}`;
    s += `<circle r="100" fill="none" stroke="rgba(120,255,170,.15)"/>
      ${Array.from({ length: 36 }, (_, i) => { const a = (i * 10 * Math.PI) / 180, l = i % 9 === 0 ? 6 : 3; return `<line x1="${(Math.sin(a) * 100).toFixed(1)}" y1="${(-Math.cos(a) * 100).toFixed(1)}" x2="${(Math.sin(a) * (100 - l)).toFixed(1)}" y2="${(-Math.cos(a) * (100 - l)).toFixed(1)}" stroke="rgba(120,255,170,.18)" stroke-width=".6"/>`; }).join('')}
      <text x="0" y="-103" class="frn">N</text>
      <g class="frhome"><circle r="2.6" fill="#ffc857"/><text x="4" y="-4" class="frt home">Thuis</text></g>`;
    this.el.querySelector('.frmap').innerHTML = s;
    // draaiende radarlijn met nagloeiende staart
    let w = '';
    for (let i = 0; i < 18; i++) { const a0 = (-(i + 1) * 2.2 * Math.PI) / 180, a1 = (-i * 2.2 * Math.PI) / 180; w += `<path d="M0 0 L${(Math.sin(a0) * 100).toFixed(2)} ${(-Math.cos(a0) * 100).toFixed(2)} A100 100 0 0 1 ${(Math.sin(a1) * 100).toFixed(2)} ${(-Math.cos(a1) * 100).toFixed(2)} Z" fill="rgba(120,255,170,${(0.09 * (1 - i / 18)).toFixed(3)})"/>`; }
    this.el.querySelector('.frsw').innerHTML = `<g>${w}<line x1="0" y1="0" x2="0" y2="-100" stroke="rgba(160,255,190,.35)" stroke-width=".7"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${this.cfg.sweep_s || 9}s" repeatCount="indefinite"/></g>`;
  }
  radar(fl, cur) {
    const P = this.proj(), key = [P.R, P.lat0, P.lon0, this.aud()].join('|');
    if (key !== this._mapKey) { this._mapKey = key; this.drawMap(P); }
    const xy = (f) => P.m(f.latitude, f.longitude);
    let s = '';
    const show = fl.filter((f) => !this.only || this.hears(f) || (cur && f.id === cur.id));
    for (const f of show) {
      const [x, y] = xy(f); if (Math.hypot(x, y) > 104) continue;
      const on = cur && f.id === cur.id, col = airlineColor(f), hr = this.hears(f);
      const trail = (f.coordinates || []).slice(-25).map((p) => P.m(p[0], p[1]));
      if (trail.length > 1) s += `<polyline points="${trail.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')} ${x.toFixed(1)},${y.toFixed(1)}" fill="none" stroke="${on ? col : 'rgba(255,255,255,.18)'}" stroke-width="${on ? 1.4 : 0.8}" clip-path="url(#frc)"/>`;
      if (hr) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="none" stroke="#ffc857" stroke-width=".8"><animate attributeName="r" values="5;13" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.6s" repeatCount="indefinite"/></circle>`;
      s += `<g data-id="${esc(f.id)}" class="frp${on ? ' on' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${f.heading || 0})" opacity="${hr || on ? 1 : 0.55}"><circle r="9" fill="transparent"/><path d="M0 -6 L1.2 -1.5 L6 1.5 L6 2.6 L1.2 1.4 L1 4.4 L2.6 5.6 L2.6 6.4 L0 5.6 L-2.6 6.4 L-2.6 5.6 L-1 4.4 L-1.2 1.4 L-6 2.6 L-6 1.5 L-1.2 -1.5 Z" fill="${on ? '#fff' : f.on_ground ? '#777' : col}" stroke="rgba(0,0,0,.5)" stroke-width=".5" transform="scale(${on ? 1.3 : 1})"/></g>`;
      if (on || hr) s += `<text x="${(x + 8).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="frl">${esc(f.flight_number || f.callsign || '')}</text>`;
    }
    this.el.querySelector('.frdyn').innerHTML = s;
    this.windMark();
    const air =fl.filter((f) => !f.on_ground && (!this.only || this.hears(f))).sort((a, b) => slantKm(a) - slantKm(b));
    this.el.querySelector('.flist').innerHTML = air.length ? air.slice(0, 8).map((f) => `
      <button data-id="${esc(f.id)}" class="${cur && f.id === cur.id ? 'on' : ''}"><i style="background:${airlineColor(f)}"></i><b>${esc(f.flight_number || f.callsign || '—')}${this.hears(f) ? ' <em>hoorbaar</em>' : ''}</b>
      <span>${esc(f.airport_origin_code_iata || '?')} → ${esc(f.airport_destination_code_iata || '?')}</span><small>${f.altitude != null ? nf(f.altitude * FT, 0) + ' m hoog' : ''} · ${nf(f.distance || 0, 1)} km</small>${planeName(f) ? `<small class="fty">${esc(planeName(f))}</small>` : ''}</button>`).join('')
      : `<div class="empty">${this.only ? 'Nu niets hoorbaar boven het huis.' : 'Geen vliegtuigen'}</div>`;
  }
  // windpijl op de buitenrand: staat aan de kant waar de wind vandaan komt en wijst naar binnen.
  // Windbron: eigen wind-opties van deze pagina, anders die van het Weer-tabblad, anders de wind op de luchthaven.
  windMark() {
    const box = this.el.querySelector('.frwind'); if (!box) return;
    const c = this.cfg.weather || this.cfg.wind_direction ? this.cfg : (this.card._wxCfg?.() || {});
    let { deg, b, color } = this._wind.call({ cfg: c, st: (id) => this.st(id) });
    if (deg == null) { const s = this.st((this.cfg.airport_prefix || 'sensor.flightradar24_') + 'airport_wind_direction'); const d = Number(s?.state); if (s && s.state !== '' && !isNaN(d)) deg = d; }
    const n = this.el.querySelector('.frn'); if (n) n.style.opacity = deg != null && (deg < 14 || deg > 346) ? 0 : '';   // pijl staat op de N: het label zegt het al
    const key = `${deg}|${b}|${color}`; if (key === this._windKey) return; this._windKey = key;
    if (deg == null) { box.innerHTML = ''; return; }
    const lbl = `${dirName(deg)}${b != null ? ` ${b}` : ''}`, flip = deg > 90 && deg < 270;
    box.innerHTML = `<g transform="rotate(${deg})"><path d="M0 -91 L-5 -106 L0 -102.5 L5 -106 Z" fill="${color}" stroke="rgba(0,0,0,.45)" stroke-width=".5" style="filter:drop-shadow(0 0 3px ${color})"/>
      <text y="${flip ? -82 : -84}" class="frwl" fill="${color}" transform="${flip ? 'rotate(180 0 -85)' : ''}">${esc(lbl)}</text></g><title>Wind uit het ${dirName(deg)}${b != null ? `, ${b} Bft` : ''}</title>`;
  }
  updTop() {
    this._topAt = Date.now();
    const cut = Date.now() - this.range * 864e5, log = flightLog().filter((e) => e.t >= cut && e.x === 1);
    const by = {};
    for (const e of log) { const k = e.n; const b = by[k] = by[k] || { n: e.n, a: e.a, i: e.i, o: e.o, ds: e.ds, m: e.m, k: 0, last: 0, d: 99 }; b.k++; b.last = Math.max(b.last, e.t); b.d = Math.min(b.d, e.d); if (e.m) b.m = e.m; }
    const top = Object.values(by).sort((a, b) => b.k - a.k || b.last - a.last).slice(0, 10);
    const ago = (t) => { const m = Math.round((Date.now() - t) / 6e4); return m < 60 ? `${m} min geleden` : m < 1440 ? `${Math.round(m / 60)} uur geleden` : `${Math.round(m / 1440)} d geleden`; };
    const mx = Math.max(1, ...top.map((b) => b.k));
    this.el.querySelector('.ftl').innerHTML = top.length ? `<table class="nt ftt"><tr><th>Vlucht</th><th>Route</th><th>Toestel</th><th>Keer</th><th>Laatst</th></tr>${top.map((b) => `
      <tr><td><i style="background:#ffc857"></i><b>${esc(b.n)}</b><small>${esc(b.a)}</small></td><td>${esc(b.o || '?')} → ${esc(b.ds || '?')}</td><td>${esc(b.m)}</td>
      <td><span class="fk"><i style="width:${(b.k / mx) * 100}%"></i></span>${b.k}×</td><td>${ago(b.last)}</td></tr>`).join('')}</table>`
      : `<div class="empty">${FLOG.at ? 'Nog niets hoorbaar overgekomen in deze periode. Home Assistant telt elke vlucht die dicht over het huis komt; na een paar dagen zie je hier de vaste gasten.' : 'Logboek laden…'}</div>`;
    const al = {}; log.forEach((e) => { const k = e.a || e.i || '?'; (al[k] = al[k] || { k: 0, i: e.i }).k++; });
    const at = Object.entries(al).sort((a, b) => b[1].k - a[1].k).slice(0, 6), am = Math.max(1, ...at.map((x) => x[1].k));
    this.el.querySelector('.fal').innerHTML = at.length ? `<div class="devs">${at.map(([n, v]) => `<div class="dev"><div class="dn"><span>${esc(n)}</span><b>${v.k}</b></div><div class="db"><i style="width:${(v.k / am) * 100}%;background:#ffc857"></i></div></div>`).join('')}</div>` : '<div class="empty">Nog geen data</div>';
  }
  // maandtotalen uit de lange-termijnstatistiek van HA (blijft bewaard, ook na de 10 dagen geschiedenis)
  async updMonth() {
    this._monAt = Date.now();
    const box = this.el.querySelector('.fmo'); if (!box || !this.hass?.callWS) return;
    const ids = { 1: 'sensor.vliegtuigen_hoorbaar_totaal', 2: 'sensor.vliegtuigen_hoog_over_totaal', 0: 'sensor.vliegtuigen_verder_weg_totaal' };
    const end = new Date(this.now()), start = new Date(end.getFullYear(), end.getMonth() - 11, 1);
    let raw = {};
    try { raw = await this.hass.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), end_time: end.toISOString(), statistic_ids: Object.values(ids), period: 'month', types: ['change', 'sum'] }); } catch (e) { /* */ }
    const months = [];
    for (let i = 0; i < 12; i++) { const d = new Date(start.getFullYear(), start.getMonth() + i, 1); months.push({ d, k: d.getFullYear() * 12 + d.getMonth(), v: { 0: 0, 1: 0, 2: 0 } }); }
    for (const [x, id] of Object.entries(ids)) {
      let lastSum = null;
      for (const r of raw?.[id] || []) {
        const d = new Date(r.start), m = months.find((q) => q.k === d.getFullYear() * 12 + d.getMonth());
        if (m) m.v[x] += Math.max(0, r.change || 0);
        if (r.sum != null) lastSum = r.sum;
      }
      // het lopende uur staat nog niet in de statistiek: het verschil met de teller er nu bij tellen
      const now = num(this.st(id)); const cur = months[months.length - 1];
      if (now != null) cur.v[x] += lastSum != null ? Math.max(0, now - lastSum) : (raw?.[id]?.length ? 0 : now);
    }
    const first = months.findIndex((m) => m.v[0] + m.v[1] + m.v[2] > 0), show = months.slice(first < 0 ? months.length - 1 : first);
    const mx = Math.max(1, ...show.map((m) => m.v[1] + m.v[2]));
    const tot = (x) => num(this.st(ids[x])) ?? 0;
    this.el.querySelector('.fmt').textContent = `totaal ${nf(tot(1), 0)} hoorbaar · ${nf(tot(2), 0)} hoog over · ${nf(tot(0), 0)} verder weg`;
    const mn = (d) => d.toLocaleDateString('nl-NL', { month: 'short' }).replace('.', '');
    box.innerHTML = `<div class="fmb">${show.map((m) => `<div class="fmc"><div class="fmv"><span>${nf(m.v[1], 0)}</span><small>${nf(m.v[2], 0)}</small></div>
      <div class="fms"><i class="h2" style="height:${(m.v[2] / mx) * 100}%"></i><i class="h1" style="height:${(m.v[1] / mx) * 100}%"></i></div><div class="fml">${mn(m.d)}${m.d.getMonth() === 0 || m === show[0] ? ` ${String(m.d.getFullYear()).slice(2)}` : ''}</div></div>`).join('')}</div>
      <div class="fmk"><span><i class="h1"></i>Hoorbaar boven het huis</span><span><i class="h2"></i>Hoog over</span>${show.length < 2 ? '<em>Telt sinds 12 december; elke maand komt er een staaf bij.</em>' : ''}</div>`;
  }
  updAirport() {
    const p = this.cfg.airport_prefix || 'sensor.flightradar24_', g = (k) => this.st(p + k), v = (k) => { const s = g(k); return s && !['unknown', 'unavailable'].includes(s.state) ? s.state : null; };
    const box = this.el.querySelector('.fap');
    if (v('airport_arrivals_on_time') == null) { box.innerHTML = '<div class="empty" title="Kies een luchthaven in de Flightradar24-integratie (bijv. AMS)">Geen luchthavengegevens.</div>'; return; }
    const pct = (a, b) => { const x = Number(a), y = Number(b); return x + y ? Math.round((x / (x + y)) * 100) : 0; };
    const ap = pct(v('airport_arrivals_on_time'), v('airport_arrivals_delayed')), dp = pct(v('departures_on_time'), v('departures_delayed'));
    const wd = Number(v('airport_wind_direction')), ws = v('airport_wind_speed');
    // Schiphol: bij zuidwestenwind meestal landen op de Polderbaan (boven Egmond/IJmuiden langs)
    box.innerHTML = `
      <div class="apr"><span>Aankomsten op tijd</span><b>${ap}%</b></div><div class="db"><i style="width:${ap}%;background:#ffc857"></i></div>
      <div class="apr"><span>Vertrek op tijd</span><b>${dp}%</b></div><div class="db"><i style="width:${dp}%;background:#ffc857"></i></div>
      <div class="apg"><div><span>Gem. vertraging</span><b>${v('departures_delay_average') ?? '—'} min</b></div><div><span>Geannuleerd</span><b>${(Number(v('arrivals_canceled')) || 0) + (Number(v('departures_canceled')) || 0)}</b></div>
      <div><span>Wind</span><b>${isNaN(wd) ? '—' : dirName(wd)} ${ws != null ? nf(ws, 0) : ''}</b></div><div><span>Zicht</span><b>${v('airport_visibility') != null ? nf(v('airport_visibility'), 1) + ' km' : '—'}</b></div></div>`;
  }
}

// ---------- Water ----------
// Warm water geschat uit het gasverbruik: de ketel stookt alleen voor tapwater.
// liters = m³ gas × 9,77 kWh × rendement ÷ (0,001163 kWh/L·K × (gebruikstemp − leidingtemp))
const WAT = '#6fb2ff';
class WaterPage extends Page {
  constructor(...a) { super(...a); this.range = 14; }
  val(id, d) { const n = num(this.st(id)); return n == null ? d : n; }
  factor() {
    const c = this.cfg, eta = this.val(c.efficiency, 88) / 100, dt = Math.max(1, this.val(c.use_temp, 40) - this.val(c.cold_temp, 10));
    return (9.77 * eta) / (0.001163 * dt);
  }
  pers() { return this.cfg.persons || 2; }
  lpm() { return this.cfg.shower_lpm || 8; }
  todayL() {
    const c = this.cfg, s = num(this.st(c.today)); if (s != null) return s;
    const g = num(this.st(c.gas_today)); return g == null ? null : g * this.factor();
  }
  render() {
    const c = this.cfg;
    this.el.innerHTML = this.head(c.name || 'Water', 'Warm water, geschat uit het gasverbruik van de ketel') + `
      <div class="grid g4">
        ${this.tile('today', 'drop', 'Warm water vandaag', WAT)}
        ${this.tile('pp', 'drop', 'Per persoon vandaag', WAT)}
        ${this.tile('avg', 'gauge', 'Gemiddeld per dag', WAT)}
        ${this.tile('shower', 'water', 'Douchetijd vandaag', WAT)}
        ${this.panel('s4 wday', `${ico('gauge')} Warm water per dag`, '<div class="wch"></div>', `<div class="seg">${[[7, '7 d'], [14, '14 d'], [30, '30 d']].map(([v, l]) => `<button data-g="range" data-v="${v}" class="${this.range === v ? 'on' : ''}">${l}</button>`).join('')}</div>`)}
        ${this.panel('s2 wweek', `${ico('drop')} Deze week tegen vorige week`, '<div class="mrows wwk"></div>')}
        ${this.panel('s2 wset', `${ico('temp')} Aannames`, '<div class="waset"></div><div class="wahint">Schatting: de ketel verwarmt alleen tapwater, dus elk kuub gas is warm water. Koud water (wc, wasmachine) telt niet mee. Zet in de zomer de leidingtemperatuur op 15–17 °C.</div>')}
      </div>`;
    this.el.querySelectorAll('.seg [data-g="range"]').forEach((b) => b.addEventListener('click', () => {
      this.range = +b.dataset.v; this.el.querySelectorAll('.seg [data-g="range"]').forEach((x) => x.classList.toggle('on', x === b)); this.draw();
    }));
    this.onClickMore('.tile[data-k="today"]', c.today || c.gas_today);
    this.onClickMore('.tile[data-k="pp"]', c.today || c.gas_today);
    this.el.querySelector('.waset').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-e]'); if (!b) return;
      const st = this.st(b.dataset.e); if (!st || !this.hass) return;
      const a = st.attributes, step = Number(a.step) || 1, v = Math.min(Number(a.max ?? 1e9), Math.max(Number(a.min ?? -1e9), Number(st.state) + step * Number(b.dataset.d)));
      this.hass.callService('input_number', 'set_value', { entity_id: b.dataset.e, value: Math.round(v * 100) / 100 });
    });
    this.watchSize();
    this.draw();
  }
  update() {
    if (!this.hass) return;
    const c = this.cfg, L = this.todayL(), P = this.pers();
    if (L == null) { this.setTile('today', '—', '', `Sensor ${c.today || c.gas_today} niet gevonden`); return; }
    this.setTile('today', nf(L, 0), 'L', `${nf(this.val(c.gas_today, 0), 2)} m³ gas`);
    this.setTile('pp', nf(L / P, 0), 'L', `${P} personen`);
    this.setTile('shower', nf(L / this.lpm(), 0), 'min', `bij ${nf(this.lpm(), 0)} L/min`);
    const rows = [[c.cold_temp, 'Leidingwater', '°C'], [c.use_temp, 'Gebruikstemperatuur', '°C'], [c.efficiency, 'Rendement ketel', '%']].filter((r) => r[0]);
    const box = this.el.querySelector('.waset');
    if (box) box.innerHTML = rows.map(([id, name, u]) => `<div class="war"><span>${name}</span><button data-e="${esc(id)}" data-d="-1">−</button><b>${this.st(id) ? nf(this.val(id, 0), u === '%' ? 0 : 1) : '—'} ${u}</b><button data-e="${esc(id)}" data-d="1">+</button></div>`).join('')
      + `<div class="waf">1 m³ gas ≈ <b>${nf(this.factor(), 0)} L</b> warm water</div>`;
    const key = this.factor().toFixed(1) + '|' + Math.round(L);
    if (key !== this._key) { this._key = key; this.draw(); }
  }
  async draw() {
    const box = this.el.querySelector('.wch'); if (!box || !this.hass) return;
    const c = this.cfg, ids = [].concat(c.gas_stats || []), f = this.factor(), P = this.pers();
    const r = ids.length ? await this.daily(ids, 30) : {};
    const m = new Map();
    for (const id of ids) for (const p of r[id] || []) { if (p.v == null) continue; const d = new Date(p.t); d.setHours(0, 0, 0, 0); m.set(+d, (m.get(+d) || 0) + p.v * f); }
    const d0 = new Date(this.now()); d0.setHours(0, 0, 0, 0);
    const day = (k) => m.get(+d0 - k * DAY);
    const items = [];
    for (let k = this.range - 1; k >= 1; k--) { const t = +d0 - k * DAY; items.push({ label: dshort(t), title: new Date(t).toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }), v: day(k) ?? null }); }
    items.push({ label: 'vandaag', title: 'Vandaag (tot nu)', v: this.todayL(), hi: true });
    box.innerHTML = barChart(this.w('.wch'), 230, items, { color: WAT, floor: 20, fmt: (v, d) => nf(v, d ?? 0), top: (v) => `${nf(v, 0)} L`, dim: 0.7 });
    const full = [...Array(30).keys()].slice(1).map(day).filter((v) => v != null);
    const avg = full.length ? full.reduce((a, b) => a + b, 0) / full.length : null;
    this.setTile('avg', avg == null ? '—' : nf(avg, 0), avg == null ? '' : 'L', avg == null ? 'nog geen statistieken' : `laatste ${full.length} dagen · ${nf(avg / P, 0)} L p.p.`);
    const sum = (a, b) => { let s = 0, n = 0; for (let k = a; k <= b; k++) { const v = day(k); if (v != null) { s += v; n++; } } return { s, n }; };
    const now = sum(1, 7), prev = sum(8, 14), wk = this.el.querySelector('.wwk');
    if (wk) {
      const pct = prev.s > 0 && now.n === 7 && prev.n === 7 ? Math.round(((now.s - prev.s) / prev.s) * 100) : null;
      const row = (name, o) => `<div><span>${name}</span><b>${o.n ? `${nf(o.s, 0)} L · ${nf(o.s / o.n / P, 0)} L p.p./dag` : '—'}</b></div>`;
      wk.innerHTML = row('Laatste 7 dagen', now) + row('7 dagen daarvoor', prev)
        + `<div><span>Verschil</span><b>${pct == null ? 'nog niet genoeg dagen' : `${pct > 0 ? '+' : ''}${pct}%`}</b></div>`
        + `<div><span>Gas laatste 7 dagen</span><b>${now.n ? `${nf(now.s / f, 1)} m³` : '—'}</b></div>`;
    }
  }
}

const TYPES = { water: WaterPage, alarm: AlarmPage, flights: FlightsPage, lights: LightsPage, energy: EnergyPage, weather: WeatherPage, sea: SeaPage };
// Voor het weerblok op het hoofddashboard
export function windInfo(card, cfg) { return Page.prototype._wind.call({ cfg, st: (id) => card._st(id) }); }
export { WX_NL, BFT, dirName, sunTimes as sunTimesFn };
export function registerPage(type, cls) { TYPES[type] = cls; }
export function makePage(card, cfg, el) { const T = TYPES[cfg.type]; return T ? new T(card, cfg, el) : null; }

export const PAGE_STYLE = `
.dash { position:absolute; inset:0; overflow:auto; padding:18px; box-sizing:border-box; display:none; scrollbar-width:thin; }
.dash.on { display:block; }
.ph { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
.grid { display:grid; gap:14px; }
.g4 { grid-template-columns: repeat(4, minmax(0,1fr)); }
.s1 { grid-column: span 1; } .s2 { grid-column: span 2; } .s3 { grid-column: span 3; } .s4 { grid-column: span 4; }
.pn { padding:14px 16px 12px; min-width:0; }
.pt { display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px; opacity:.85; margin-bottom:8px; letter-spacing:.02em; }
.pt > span { display:flex; align-items:center; gap:7px; } .pt svg { width:16px; height:16px; }
.tile { min-height:62px; display:flex; gap:12px; align-items:center; padding:14px 16px; cursor:pointer; transition: transform .2s, background .2s; }
.tile:hover { transform: translateY(-2px); background: rgba(255,255,255,.14); }
.tile .ic { flex:none; width:42px; height:42px; border-radius:13px; display:grid; place-items:center; background: rgba(255,255,255,.1); }
.tile .ic svg { width:22px; height:22px; }
.tile .name { font-size:12.5px; opacity:.75; } .tile .val { display:flex; align-items:baseline; gap:4px; margin-top:2px; }
.tile .v { font-size:26px; font-weight:600; font-variant-numeric: tabular-nums; } .tile .u { font-size:13px; opacity:.7; }
.tile .sec, .sec { font-size:12px; opacity:.6; } .tile > div:not(.ic) { min-width:0; } .tile .sec, .tile .name { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .sec.c { text-align:center; margin-top:4px; }
.chart { display:block; overflow:visible; }
.chart .gl { stroke: rgba(255,255,255,.08); } .chart .yt, .chart .xt { fill: rgba(255,255,255,.5); font-size:10.5px; font-family:inherit; }
.chart .bt { fill:#fff; font-size:11px; font-weight:600; } .chart .avg { stroke: rgba(255,255,255,.45); stroke-dasharray: 3 4; }
.chart .nowl { stroke: rgba(255,255,255,.4); stroke-dasharray: 3 3; }
.lg { display:flex; gap:8px; align-items:center; font-size:11.5px; opacity:.65; margin-top:6px; flex-wrap:wrap; }
.lg i { display:inline-block; width:10px; height:10px; border-radius:3px; margin-left:6px; } .lg i:first-child { margin-left:0; }
.lg b { opacity:1; color:#fff; font-weight:600; }
.seg { display:flex; gap:2px; background: rgba(255,255,255,.07); border-radius:10px; padding:2px; }
.seg button { all:unset; cursor:pointer; font-size:11.5px; padding:4px 9px; border-radius:8px; opacity:.75; }
.seg button.on { background: rgba(90,140,255,.35); opacity:1; }
.devs { display:flex; flex-direction:column; gap:10px; }
.dev { cursor:pointer; } .dn { display:flex; justify-content:space-between; font-size:12.5px; } .dn span { opacity:.8; } .dn b { font-weight:600; font-variant-numeric: tabular-nums; }
.db { height:5px; border-radius:3px; background: rgba(255,255,255,.1); margin-top:4px; overflow:hidden; } .db i { display:block; height:100%; border-radius:3px; background: linear-gradient(90deg,#7fd1ff,#5a8cff); transition: width .6s; }
.empty { font-size:13px; opacity:.45; padding:18px 4px; line-height:1.5; text-align:center; } .empty.wide { grid-column:1 / -1; width:100%; } code { font-size:12px; background: rgba(255,255,255,.1); padding:1px 5px; border-radius:5px; }
.wx { width:48px; height:48px; flex:none; }
.wnow { cursor:pointer; display:flex; flex-direction:column; justify-content:center; }
.nowl { display:flex; align-items:center; gap:16px; } .nowl .wx { width:92px; height:92px; }
.big { font-size:56px; font-weight:300; line-height:1; letter-spacing:-.02em; } .big span { font-size:22px; opacity:.6; margin-left:4px; }
.cond { font-size:15px; opacity:.8; margin-top:6px; }
.facts { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
.facts div { display:flex; align-items:center; gap:8px; padding:8px 12px; border-radius:12px; background: rgba(255,255,255,.07); font-size:12.5px; }
.facts svg { width:16px; height:16px; opacity:.7; } .facts span { opacity:.65; } .facts b { font-weight:600; }
.wwind, .swind, .wsun { cursor:pointer; }
.compass { display:flex; align-items:center; gap:14px; } .cmp { width:132px; height:132px; flex:none; }
.cmp .tk line { stroke: rgba(255,255,255,.28); stroke-width:1.2; } .cmp text { fill: rgba(255,255,255,.75); font-size:11px; font-weight:600; font-family:inherit; }
.cmp .bf { fill:#fff; font-size:17px; }
.big2 { font-size:22px; font-weight:600; } .wtxt .sec { margin-top:3px; }
.sarc { width:100%; max-width:300px; margin:0 auto; height:auto; display:block; } .sarc .hz { stroke: rgba(255,255,255,.2); } .sarc .arc0 { fill:none; stroke: rgba(255,200,87,.5); stroke-dasharray: 3 4; stroke-width:1.5; }
.sdot { filter: drop-shadow(0 0 8px #ffc857); }
.srow { display:flex; justify-content:space-between; gap:8px; margin-top:6px; } .srow div { display:flex; flex-direction:column; align-items:center; flex:1; }
.srow span { font-size:11.5px; opacity:.6; } .srow b { font-size:15px; font-weight:600; font-variant-numeric: tabular-nums; }
.mrow { display:flex; align-items:center; gap:14px; margin:4px 0 10px; } .moon { width:72px; height:72px; flex:none; filter: drop-shadow(0 0 14px rgba(250,240,200,.25)); }
.hrs { position:relative; height:84px; } .hrs > div { position:absolute; top:0; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; font-size:12px; }
.hrs .wx { width:34px; height:34px; } .hrs .hh { opacity:.6; font-size:11px; } .hrs b { font-weight:600; }
.days { display:grid; grid-template-columns: repeat(7, minmax(0,1fr)); gap:8px; }
.day { display:flex; flex-direction:column; align-items:center; gap:4px; padding:10px 6px; border-radius:14px; background: rgba(255,255,255,.05); }
.day:first-child { background: rgba(90,140,255,.16); } .dname { font-size:12.5px; text-transform:capitalize; opacity:.85; }
.day .wx { width:42px; height:42px; } .tr { display:flex; align-items:center; gap:6px; font-size:12.5px; width:100%; justify-content:center; } .tr span { opacity:.6; }
.rgb { position:relative; flex:1; max-width:60px; height:4px; border-radius:2px; background: rgba(255,255,255,.1); } .rgb i { position:absolute; top:0; bottom:0; border-radius:2px; background: linear-gradient(90deg,#7fd1ff,#ffb26b); }
.dmeta { font-size:11px; opacity:.55; text-align:center; }
.cbox { position:relative; aspect-ratio: 16/9; border-radius:12px; overflow:hidden; background: rgba(0,0,0,.3); cursor:pointer; }
.cbox img, .cbox iframe { width:100%; height:100%; object-fit:cover; border:0; display:block; }
.camph { position:absolute; inset:0; display:grid; place-content:center; justify-items:center; gap:6px; opacity:.45; font-size:12px; } .camph svg { width:30px; height:30px; }
.wtype { display:inline-block; margin-top:8px; font-size:11.5px; padding:3px 9px; border-radius:20px; border:1px solid; text-transform:capitalize; }
.compass.vert { flex-direction:column; text-align:center; } .compass.vert .cmp { width:150px; height:150px; }
.chart .ev { fill:#fff; font-size:10.5px; font-weight:600; paint-order:stroke; stroke:rgba(15,20,30,.7); stroke-width:3px; } .chart .nowt { fill:#ff6b66; font-size:10.5px; font-weight:600; }
.tsum { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:8px; cursor:pointer; }
.tstat { display:flex; align-items:center; gap:12px; } .tico { width:42px; height:42px; border-radius:13px; display:grid; place-items:center; background: rgba(79,163,255,.16); color:#7fc0ff; } .tico svg { width:22px; height:22px; }
.tstat.down .tico { background: rgba(224,196,138,.16); color:#e0c48a; } .tsub { font-size:14px; font-weight:400; opacity:.7; }
.chips { display:flex; gap:8px; flex-wrap:wrap; } .chips div { display:flex; flex-direction:column; padding:7px 12px; border-radius:12px; background: rgba(255,255,255,.07); }
.chips span { font-size:11px; opacity:.6; } .chips b { font-size:16px; font-weight:600; font-variant-numeric: tabular-nums; } .chips small { font-size:11px; opacity:.65; font-weight:400; }
.seat { cursor:pointer; }
.matt { font-size:11px; opacity:.5; font-weight:400; margin-left:auto; text-transform:none; letter-spacing:0; }
.mchips { margin-bottom:10px; } .mchips .hot { background: rgba(255,200,87,.16); } .mchips .hot b { color:#ffc857; } .mspan { margin-left:auto; }
.mlist { display:grid; grid-template-columns: repeat(auto-fill, minmax(260px,1fr)); gap:6px; max-height:236px; overflow-y:auto; }
.mrow { display:flex; align-items:center; gap:10px; padding:8px 12px; border-radius:12px; background: rgba(255,255,255,.05); color:inherit; text-decoration:none; min-width:0; }
.mrow i { flex:none; width:8px; height:8px; border-radius:50%; background:#6fb2ff; } .mrow.dolfijn i, .mrow.walvis i { background:#ffc857; box-shadow:0 0 8px #ffc857; } .mrow.zeehond i { background:#b0b8c4; }
.mrow .mn { display:flex; flex-direction:column; min-width:0; flex:1; } .mrow .mn b { font-size:14px; font-weight:600; } .mrow .mn b small { font-weight:400; opacity:.7; }
.mrow .mn > small { font-size:11.5px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .mrow .mt { font-size:11.5px; opacity:.6; white-space:nowrap; }
.mnone { display:flex; align-items:center; gap:10px; font-size:13px; opacity:.6; padding:10px 4px; } .mnone svg { width:22px; height:22px; flex:none; }
.astat { display:flex; align-items:center; gap:16px; padding:16px 20px; } .astat .aico { flex:none; width:48px; height:48px; border-radius:15px; display:grid; place-items:center; background: rgba(255,255,255,.08); } .astat .aico svg { width:26px; height:26px; }
.astat.ok .aico { color:#7ed99b; } .astat.off .aico { color:#b0b8c4; } .astat .atx { flex:1; min-width:0; }
.astat.on { background: linear-gradient(90deg, color-mix(in srgb, var(--dc) 30%, transparent), rgba(255,255,255,.06)); box-shadow: inset 4px 0 0 var(--dc); } .astat.on .aico { color:var(--dc); background: color-mix(in srgb, var(--dc) 22%, transparent); animation: apulse 1.6s ease-in-out infinite; }
@keyframes apulse { 50% { box-shadow: 0 0 0 8px color-mix(in srgb, var(--dc) 0%, transparent), 0 0 18px var(--dc); } }
.astat em, .arow em { font-style:normal; font-size:10.5px; font-weight:600; text-transform:uppercase; letter-spacing:.06em; padding:2px 6px; border-radius:6px; background: rgba(255,90,80,.25); color:#ff8a80; margin-right:6px; vertical-align:2px; }
.arow.ing { opacity:.55; } .arow.ing i { background:transparent; box-shadow:none; border:2px solid var(--dc); width:5px; height:5px; } .arow.home { background: rgba(79,195,247,.10); box-shadow: inset 3px 0 0 #4fc3f7; }
.aboats { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; } .bst { display:flex; flex-direction:column; gap:3px; padding:7px 11px; border-radius:12px; background: rgba(255,255,255,.05); min-width:0; } .bst > span { font-size:11px; opacity:.6; } .bst.home { box-shadow: inset 3px 0 0 #4fc3f7; }
.bst b { font-size:12.5px; font-weight:600; display:flex; align-items:center; gap:6px; white-space:nowrap; } .bst b small { font-weight:400; opacity:.6; font-size:11px; } .bst b i { width:7px; height:7px; border-radius:50%; flex:none; background:#7ed99b; }
.bst b.nib i { background:#6b7380; } .bst b.sea i { background:#ff9a3c; box-shadow:0 0 8px #ff9a3c; animation: apulse 1.6s infinite; --dc:#ff9a3c; } .bst b.sea small { color:#ffb874; opacity:1; } .bnone { font-size:12px; opacity:.5; padding:2px 2px 8px; }
.amore { font-size:12px; opacity:.7; white-space:nowrap; }
.achips { margin-bottom:10px; } .dchip { box-shadow: inset 3px 0 0 var(--dc); } .dchip b { color:var(--dc); }
.alist { display:flex; flex-direction:column; gap:6px; max-height:420px; overflow-y:auto; }
.arow { display:flex; align-items:center; gap:10px; padding:8px 12px; border-radius:12px; background: rgba(255,255,255,.05); color:inherit; text-decoration:none; min-width:0; }
.arow i { flex:none; width:9px; height:9px; border-radius:50%; background:var(--dc); box-shadow:0 0 8px var(--dc); }
.arow .mn { display:flex; flex-direction:column; min-width:0; flex:1; } .arow .mn b { font-size:13.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.arow .mn small { font-size:11.5px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .arow .mt { font-size:11.5px; opacity:.65; white-space:nowrap; text-align:right; }
.gh { font-size:13px; letter-spacing:.12em; text-transform:uppercase; opacity:.7; margin:6px 2px -4px; font-weight:600; }
.cbox { background-size:cover; background-position:center; }
.fs { all:unset; cursor:pointer; width:26px; height:26px; display:grid; place-items:center; border-radius:8px; opacity:.75; } .fs:hover { background: rgba(255,255,255,.1); opacity:1; } .fs svg { width:16px; height:16px; }
.ovl { position:fixed; inset:0; z-index:20; background: rgba(5,8,14,.72); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); display:grid; place-items:center; padding:16px; }
.ovw { width:min(1200px, 100%); } .ovh { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-size:15px; }
.ovh .x { all:unset; cursor:pointer; width:34px; height:34px; display:grid; place-items:center; border-radius:10px; background: rgba(255,255,255,.1); }
.ovw iframe { width:100%; aspect-ratio:16/9; border:0; border-radius:14px; background:#000; display:block; }
.ylg { display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:6px; } .ylg span { font-size:11.5px; opacity:.5; margin-left:6px; }
.ylg button { all:unset; cursor:pointer; display:flex; align-items:center; gap:6px; font-size:12.5px; padding:4px 10px; border-radius:20px; background: rgba(255,255,255,.08); }
.ylg button i { width:10px; height:10px; border-radius:3px; display:inline-block; } .ylg button.off { opacity:.35; text-decoration: line-through; }
.chart .vl { font-size:10.5px; font-weight:600; }
.tt, .nt { width:100%; border-collapse:collapse; font-size:12.5px; font-variant-numeric: tabular-nums; }
.tt th, .nt th { text-align:left; font-weight:500; opacity:.55; padding:6px 8px; border-bottom:1px solid rgba(255,255,255,.1); font-size:11.5px; }
.tt td, .nt td { padding:6px 8px; border-bottom:1px solid rgba(255,255,255,.05); } .tt td i { display:inline-block; width:9px; height:9px; border-radius:3px; margin-right:7px; }
.ytot { margin-top:6px; max-width:620px; } .more { color:#ff8a80; } .less { color:#6fdc9a; } .nowtag { font-size:11px; opacity:.6; }
.notes { display:grid; grid-template-columns: 1.4fr 1fr; gap:18px; } .nsub { font-size:12.5px; opacity:.8; margin:2px 0 4px 8px; font-weight:600; }

/* Energie: stroom links, gas rechts */
.ph .useg { margin-left:auto; margin-right:18px; align-self:center; } .ph .useg button { font-size:13px; padding:5px 14px; }
.dct th.n, .dct td.n { text-align:right; white-space:nowrap; } .dct td small { display:block; font-size:11px; opacity:.5; margin-left:16px; }
.dct tr[data-e] { cursor:pointer; } .dct tr.grp td { font-size:11px; letter-spacing:.1em; text-transform:uppercase; opacity:.55; padding-top:12px; border-bottom:0; }
.dct tr.sub td { font-weight:600; border-top:1px solid rgba(255,255,255,.12); } .dct .nil { opacity:.3; }
.fst { display:grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap:10px; margin-bottom:10px; }
.fst > div { background: rgba(255,255,255,.05); border-radius:12px; padding:10px 12px; display:flex; flex-direction:column; gap:2px; min-width:0; }
.fst span { font-size:11.5px; opacity:.6; } .fst b { font-size:24px; font-weight:600; color:#ff9f6b; font-variant-numeric: tabular-nums; } .fst small { font-size:11px; opacity:.55; }
.fev { display:flex; flex-direction:column; gap:5px; margin:4px 0 6px; }
.fe { display:grid; grid-template-columns: 96px 1fr 44px 70px; align-items:center; gap:8px; font-size:12px; font-variant-numeric: tabular-nums; }
.fe span { opacity:.7; } .fe b { text-align:right; font-weight:600; } .fe small { opacity:.6; text-align:right; }
.fbar { height:8px; border-radius:4px; background: rgba(255,255,255,.07); overflow:hidden; } .fbar i { display:block; height:100%; border-radius:4px; background: linear-gradient(90deg, #ff7a3d, #ffc36b); }
.esplit { display:grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap:14px; align-items:start; }
.ecol { display:flex; flex-direction:column; gap:14px; min-width:0; }
.eh { display:flex; align-items:center; gap:9px; font-size:13px; letter-spacing:.14em; text-transform:uppercase; font-weight:600; opacity:.9; margin:2px 2px -4px; color:var(--ec); }
.eh svg { width:18px; height:18px; } .eh::after { content:''; flex:1; height:1px; background: linear-gradient(90deg, var(--ec), transparent); opacity:.35; }
.etl3 { grid-template-columns: repeat(3, minmax(0,1fr)); } .etl2 { grid-template-columns: repeat(2, minmax(0,1fr)); }
.etl3 .tile, .etl2 .tile { padding:12px 14px; gap:10px; } .etl3 .tile .ic { width:36px; height:36px; } .etl3 .tile .v { font-size:22px; }
.yoy { display:flex; flex-direction:column; }
.yr { display:grid; grid-template-columns: minmax(96px,.9fr) minmax(0,1.6fr) 74px; gap:12px; align-items:center; padding:8px 2px; border-bottom:1px solid rgba(255,255,255,.06); }
.yl b { display:block; font-size:13px; font-weight:600; } .yl small, .yn span:last-child, .yb small { font-size:11px; opacity:.55; }
.ybar { height:6px; border-radius:3px; background: rgba(255,255,255,.06); overflow:hidden; } .ybar + .ybar { margin-top:3px; }
.ybar i { display:block; height:100%; border-radius:3px; transition: width .6s; } .ybar.ly i { background: rgba(255,255,255,.35); }
.yn { display:flex; justify-content:space-between; gap:8px; margin-top:4px; font-size:12px; font-variant-numeric: tabular-nums; } .yn b { font-weight:600; }
.yb { display:flex; flex-direction:column; align-items:flex-end; gap:2px; }
.badge { font-size:13px; font-weight:700; padding:3px 8px; border-radius:20px; background: rgba(255,255,255,.08); font-variant-numeric: tabular-nums; white-space:nowrap; }
.badge.more { background: rgba(255,138,128,.16); } .badge.less { background: rgba(111,220,154,.16); }
.yfoot { font-size:11px; opacity:.45; margin-top:8px; line-height:1.4; }
.pc { position:relative; } .pchart { touch-action: pan-y; } .chart .zl { stroke: rgba(255,255,255,.25); } .chart .cur { stroke: rgba(255,255,255,.7); stroke-width:1; }
.ptip { display:none; position:absolute; top:8px; pointer-events:none; background: rgba(18,24,36,.92); border:1px solid rgba(255,255,255,.12); border-radius:10px; padding:8px 10px; font-size:12px; min-width:150px; box-shadow: 0 6px 20px rgba(0,0,0,.35); z-index:2; }
.ptip .tt0 { opacity:.6; font-size:11px; margin-bottom:3px; } .ptip .tt1 { margin-bottom:4px; } .ptip b { float:right; margin-left:12px; font-variant-numeric: tabular-nums; }
.ptip div i { display:inline-block; width:8px; height:8px; border-radius:2px; margin-right:6px; }
.plg { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; } .plg span { display:flex; align-items:center; gap:6px; font-size:11.5px; padding:3px 9px; border-radius:20px; background: rgba(255,255,255,.06); cursor:default; } .plg span[data-e] { cursor:pointer; }
.plg i { width:9px; height:9px; border-radius:3px; display:inline-block; } .plg b { font-weight:600; font-variant-numeric: tabular-nums; } .plg b::after { content:' kWh'; font-weight:400; opacity:.6; }
.plg .sdash i { width:14px; height:0; border-top:2px dashed rgba(255,255,255,.6); border-radius:0; }
.psum { font-size:12px; opacity:.7; margin-top:8px; } .psum b { color:#fff; font-weight:600; }
.pdev .devs { display:grid; grid-template-columns: 1fr 1fr; gap:10px 18px; }
.dev.idle { opacity:.55; } .dev small { font-size:10.5px; opacity:.5; } .dn span i { display:inline-block; width:8px; height:8px; border-radius:2px; margin-right:7px; }
.pyears .ytot { max-width:none; }
.sbg { display:grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap:22px; align-items:start; }
.sbst b { color:#ffd27a; } .sbh { margin:12px 0 6px 2px; }
.sbbar { display:flex; height:14px; border-radius:7px; overflow:hidden; background: rgba(255,255,255,.05); }
.sbbar i { display:block; height:100%; } .sbbar i + i { box-shadow: inset 1px 0 0 rgba(0,0,0,.35); }
.unk { background: repeating-linear-gradient(135deg, rgba(255,255,255,.22) 0 4px, rgba(255,255,255,.08) 4px 8px) !important; }
.sblg b.w::after { content:''; } .sbt td small { display:block; font-size:11px; opacity:.5; margin-left:16px; } .sbt td.n small { margin-left:0; }
.sbtodo td:first-child { opacity:.5; width:18px; } .sbtodo .nw, .sbt .nw { white-space:nowrap; }
.sbnow { display:flex; gap:6px; align-items:center; flex-wrap:wrap; font-size:11.5px; } .sbnow .sbl { opacity:.5; }
.sbp { cursor:pointer; padding:3px 9px; border-radius:20px; background: rgba(255,210,122,.12); } .sbp b { font-weight:600; font-variant-numeric: tabular-nums; }
@media (max-width: 1100px) { .sbg { grid-template-columns: 1fr; } }
@media (max-width: 900px) { .esplit { grid-template-columns: 1fr; } }

.lbar { display:flex; justify-content:space-between; align-items:center; gap:12px; margin:-4px 0 14px; flex-wrap:wrap; }
.lsum { display:flex; gap:8px; } .lsum span { display:flex; align-items:center; gap:7px; font-size:12.5px; padding:6px 12px; border-radius:20px; background: rgba(255,255,255,.06); }
.lsum span b { font-weight:600; } .lsum i { width:7px; height:7px; border-radius:50%; background: rgba(255,255,255,.25); } .lsum .lit i { background:#ffc857; box-shadow:0 0 8px #ffc857; }
.alloff { all:unset; cursor:pointer; display:flex; align-items:center; gap:7px; font-size:13px; padding:8px 14px; border-radius:12px; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.14); transition: all .2s; }
.alloff svg { width:16px; height:16px; } .alloff:hover { background: rgba(255,255,255,.14); } .alloff:disabled { opacity:.35; cursor:default; }
.lrooms { display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); align-items:start; gap:14px; margin:12px 0 20px; }
.lroom { padding:14px; transition: box-shadow .4s, border-color .4s; }
.lroom.on { border-color: rgba(255,200,87,.28); box-shadow: 0 10px 30px rgba(0,0,0,.25), 0 0 30px rgba(255,190,80,.07), inset 0 1px 0 rgba(255,255,255,.12); }
.lrh { display:flex; align-items:center; gap:11px; margin-bottom:12px; }
.lri { width:36px; height:36px; border-radius:12px; display:grid; place-items:center; background: rgba(255,255,255,.08); color:#aab3c2; transition: all .3s; } .lri svg { width:19px; height:19px; }
.lroom.on .lri { color:#ffc857; background: rgba(255,200,87,.14); }
.lrn { flex:1; display:flex; flex-direction:column; line-height:1.2; } .lrn b { font-size:15px; font-weight:600; } .lrn small { font-size:11.5px; opacity:.6; }
.sw { all:unset; cursor:pointer; position:relative; width:44px; height:26px; border-radius:13px; background: rgba(255,255,255,.14); transition: background .25s; flex:none; }
.sw i { position:absolute; left:3px; top:3px; width:20px; height:20px; border-radius:50%; background:#dfe4ec; transition: transform .25s, background .25s; box-shadow: 0 1px 4px rgba(0,0,0,.4); }
.sw.on { background: linear-gradient(90deg, #ffb347, #ffc857); } .sw.on i { transform: translateX(18px); background:#fff; }
.lgrid { display:grid; grid-template-columns: repeat(auto-fill, minmax(124px, 1fr)); gap:8px; }
.lt { all:unset; cursor:pointer; position:relative; overflow:hidden; display:flex; align-items:center; gap:10px; padding:11px 12px; border-radius:14px; background: rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.07); touch-action: pan-y; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; transition: background .25s, border-color .25s, transform .15s; }
.lt:active { transform: scale(.98); }
.lf { position:absolute; left:0; top:0; bottom:0; width:0; background: linear-gradient(90deg, rgba(255,190,80,.26), rgba(255,210,120,.16)); transition: width .35s ease; pointer-events:none; }
.lt.dimming .lf { transition:none; }
.lt.on { border-color: rgba(255,200,87,.35); background: rgba(255,200,87,.06); }
.lti { position:relative; width:32px; height:32px; border-radius:50%; display:grid; place-items:center; background: rgba(255,255,255,.07); color:#8d97a8; flex:none; transition: all .3s; } .lti svg { width:17px; height:17px; }
.lt.on .lti { color:#2a2110; background:#ffc857; box-shadow: 0 0 14px rgba(255,200,87,.55); }
.ltt { position:relative; display:flex; flex-direction:column; min-width:0; line-height:1.2; } .ltt b { font-size:13px; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .ltt small { font-size:11.5px; opacity:.6; font-variant-numeric: tabular-nums; }
.lt.on .ltt small { color:#ffd88a; opacity:.95; }
.lt.un { opacity:.45; }
.war { display:flex; align-items:center; gap:8px; font-size:12.5px; padding:4px 0; } .war span { flex:1; opacity:.7; } .war b { min-width:62px; text-align:center; font-weight:600; color:#a9d1ff; font-variant-numeric:tabular-nums; } .war button { all:unset; cursor:pointer; width:30px; height:30px; border-radius:9px; display:grid; place-items:center; background:rgba(255,255,255,.08); font-size:16px; } .war button:active { background:rgba(111,178,255,.35); } .wwk b { color:#a9d1ff !important; } .waf { margin-top:8px; font-size:12px; opacity:.65; } .waf b { color:#a9d1ff; opacity:1; }
.wahint { font-size:11.5px; opacity:.4; line-height:1.45; margin-top:10px; }
.lhint { text-align:center; font-size:11.5px; opacity:.4; margin:4px 0 8px; }
@media (max-width: 900px) { .lrooms { grid-template-columns: 1fr; } .lgrid { grid-template-columns: 1fr 1fr; } }

.fnow .pt, .fradar .pt { margin-bottom:4px; } .fsrc { font-size:11px; opacity:.55; }
.fnw { display:grid; grid-template-columns: 1.1fr 1fr; gap:12px; align-items:start; }
.fstage { position:relative; display:flex; flex-direction:column; gap:10px; cursor:pointer; } .fpic { position:relative; aspect-ratio: 3 / 2; border-radius:12px; overflow:hidden; background: rgba(255,255,255,.04); } .fpic.has { aspect-ratio:auto; background:none; } .fpic.has .fsil { display:none; }
.fbig { width:100%; height:auto; max-height:260px; object-fit:contain; object-position:left top; display:block; border-radius:12px; }
.fsil { position:absolute; inset:0; display:grid; place-items:center; color:rgba(255,255,255,.25); } .fsil svg { width:42%; height:42%; transform: rotate(45deg); }
.fcap { display:flex; flex-direction:column; gap:2px; padding:0 2px; } .fty1 { font-size:22px; font-weight:650; letter-spacing:.01em; line-height:1.15; } .fcap .sec { font-size:12px; opacity:.6; } .fcap b { font-size:14px; font-weight:600; } .fcap span { opacity:.7; }
.frw1 { stroke:rgba(255,255,255,.85); stroke-width:1.5; stroke-linecap:round; } .frx { fill:none; stroke:rgba(255,200,87,.35); stroke-width:.7; stroke-dasharray:3 2.5; }
.frap { fill:rgba(255,255,255,.65); font-size:6.5px; font-weight:600; } .frt { fill:rgba(255,255,255,.5); font-size:5px; } .frt.big { font-size:6px; fill:rgba(255,255,255,.62); } .frt.home { fill:#ffc857; font-size:6px; font-weight:600; } .frk.mid { text-anchor:middle; fill:rgba(255,200,87,.7); } .flist em { font-style:normal; font-size:10px; font-weight:500; color:#ffc857; margin-left:4px; }
.finfo { display:flex; flex-direction:column; gap:10px; min-width:0; }
.fhd { display:flex; align-items:center; gap:10px; } .fal1 { width:6px; height:38px; border-radius:3px; flex:none; }
.fcs { font-size:24px; font-weight:650; letter-spacing:.01em; }
.froute { display:flex; align-items:center; gap:8px; padding:10px 12px; border-radius:12px; background: rgba(255,255,255,.05); }
.froute > div:not(.fline) { display:flex; flex-direction:column; min-width:0; } .froute b { font-size:18px; font-weight:650; } .froute small { font-size:11px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:110px; }
.fline { flex:1; display:flex; align-items:center; gap:8px; color:#ffc857; min-width:30px; } .fline::before, .fline::after { content:''; flex:1; height:1px; background: rgba(255,255,255,.22); } .fline svg { width:18px; height:18px; transform: rotate(90deg); flex:none; }
.fgrid { display:grid; grid-template-columns:1fr 1fr; gap:8px; } .fgrid div { display:flex; flex-direction:column; padding:8px 10px; border-radius:11px; background: rgba(255,255,255,.04); }
.fgrid span { font-size:11px; opacity:.55; } .fgrid b { font-size:16px; font-weight:600; font-variant-numeric: tabular-nums; } .fgrid small { font-size:11px; opacity:.6; }
.fmodel { font-size:12.5px; opacity:.7; } .fphoto { width:100%; max-height:120px; object-fit:cover; border-radius:12px; opacity:.92; }
.frw { display:grid; grid-template-columns: minmax(0,2.3fr) minmax(0,1fr); gap:10px; align-items:center; }
.frs { width:100%; max-height:500px; display:block; overflow:visible; } .frs text { font-family:inherit; } .frn { fill:rgba(255,255,255,.6); font-size:8px; text-anchor:middle; font-weight:600; } .frk { fill:rgba(255,255,255,.4); font-size:6.5px; } .frwl { font-size:6px; font-weight:600; text-anchor:middle; dominant-baseline:middle; paint-order:stroke; stroke:rgba(0,0,0,.55); stroke-width:1.6px; }
.frl { fill:#fff; font-size:7.5px; font-weight:600; paint-order:stroke; stroke:rgba(10,12,15,.8); stroke-width:2px; } .frp { cursor:pointer; transition: transform 1s linear; }
.flist { display:flex; flex-direction:column; gap:4px; max-height:300px; overflow:auto; scrollbar-width:none; }
.flist button { all:unset; cursor:pointer; display:grid; grid-template-columns: 6px auto 1fr; grid-template-rows:auto auto auto; column-gap:8px; padding:7px 9px; border-radius:10px; background: rgba(255,255,255,.04); transition: background .2s; }
.flist button:hover { background: rgba(255,255,255,.09); } .flist button.on { background: rgba(255,255,255,.12); box-shadow: 0 0 0 1px rgba(255,255,255,.2); }
.flist small.fty { opacity:.85; color:#cfe3ff; } .flist i { grid-row: span 3; width:6px; border-radius:3px; } .flist b { font-size:13px; } .flist span { font-size:12px; opacity:.75; text-align:right; } .flist small { grid-column: 2 / 4; font-size:11px; opacity:.55; }
.ftt td { vertical-align:middle; } .ftt td:first-child { display:flex; align-items:center; gap:7px; } .ftt td:first-child small { opacity:.55; font-size:11px; } .ftt i { width:4px !important; height:22px !important; border-radius:2px; margin:0 !important; }
.fmb { display:flex; gap:10px; align-items:flex-end; height:150px; padding-top:4px; } .fmc { flex:1; max-width:70px; display:flex; flex-direction:column; align-items:center; height:100%; }
.fmv { font-size:12px; text-align:center; line-height:1.15; font-variant-numeric: tabular-nums; } .fmv span { display:block; font-weight:600; color:#ffc857; } .fmv small { opacity:.55; font-size:10.5px; }
.fms { flex:1; width:22px; display:flex; flex-direction:column; justify-content:flex-end; gap:2px; margin:4px 0; } .fms i { display:block; width:100%; border-radius:3px; min-height:0; transition:height .6s; }
.fms i.h1, .fmk i.h1 { background:#ffc857; } .fms i.h2, .fmk i.h2 { background: rgba(255,255,255,.28); }
.fml { font-size:11px; opacity:.65; white-space:nowrap; } .fmt { font-size:11.5px; opacity:.6; font-weight:400; }
.fmk { display:flex; gap:16px; flex-wrap:wrap; font-size:11.5px; opacity:.75; margin-top:8px; align-items:center; } .fmk i { display:inline-block; width:9px; height:9px; border-radius:2px; margin-right:6px; vertical-align:-1px; } .fmk em { opacity:.7; }
.fk { display:inline-block; width:50px; height:4px; border-radius:2px; background: rgba(255,255,255,.1); margin-right:7px; vertical-align:middle; overflow:hidden; } .fk i { display:block; height:100% !important; width:0; background:#ffc857 !important; border-radius:2px; }
.apr { display:flex; justify-content:space-between; font-size:12.5px; margin-top:8px; } .apr span { opacity:.75; } .apr b { font-variant-numeric: tabular-nums; }
.apg { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:12px; } .apg div { display:flex; flex-direction:column; } .apg span { font-size:11px; opacity:.55; } .apg b { font-size:14px; font-weight:600; }
@media (max-width: 1100px) { .fnw, .frw { grid-template-columns: 1fr; } .fstage { min-height:220px; } }
@media (max-width: 1100px) { .notes { grid-template-columns: 1fr; } }
@media (max-width: 1100px) { .g4 { grid-template-columns: repeat(2, minmax(0,1fr)); } .s3, .s4 { grid-column: span 2; } .days { grid-template-columns: repeat(4, minmax(0,1fr)); } }
@media (max-width: 900px) {
  .dash { position:relative; inset:auto; padding:12px; overflow:visible; }
  .ph .clock { display:block; } .ph .sub { display:block; }
  .s1, .s2, .s3, .s4 { grid-column: span 2; } .tile { grid-column: span 1; }
  .tile { padding:12px; gap:10px; } .tile .v { font-size:20px; } .tile .ic { width:34px; height:34px; }
  .big { font-size:46px; } .nowl .wx { width:72px; height:72px; }
  .days { grid-template-columns: repeat(4, minmax(0,1fr)); }
}
`;
