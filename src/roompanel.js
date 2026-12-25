// Zijpaneel in het 3D-huis: een kamer (klimaat, verwarming, lampen, media) of alle mediaspelers.
import { si, PRESETS } from './thermo.js';
import { LightsPage, ico } from './pages.js';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d) => Number(v).toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });
const num = (st) => (st && st.state !== '' && st.state != null && !isNaN(Number(st.state)) ? Number(st.state) : null);

// ---------- kleurschalen van de warmtekaart ----------
const SCALES = {
  temp: { unit: '°', stops: [[14, '#4b8dff'], [17, '#4cc3d9'], [19, '#6fdc9a'], [21, '#ffc857'], [24, '#ff6a45']] },
  hum: { unit: '%', stops: [[30, '#ffb347'], [45, '#6fdc9a'], [60, '#4cc3d9'], [70, '#4b8dff'], [85, '#8a5cff']] },
};
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function heatColor(kind, v) {
  const S = SCALES[kind]?.stops; if (!S || v == null || isNaN(v)) return null;
  if (v <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (v <= S[i][0]) {
    const k = (v - S[i - 1][0]) / (S[i][0] - S[i - 1][0]), a = rgb(S[i - 1][1]), b = rgb(S[i][1]);
    return '#' + a.map((x, j) => Math.round(x + (b[j] - x) * k).toString(16).padStart(2, '0')).join('');
  }
  return S[S.length - 1][1];
}
export function heatLegend(kind) {
  const S = SCALES[kind]; if (!S) return '';
  const a = S.stops[0][0], b = S.stops[S.stops.length - 1][0];
  return `<span>${a}${S.unit}</span><i style="background:linear-gradient(90deg,${S.stops.map(([v, c]) => `${c} ${Math.round(((v - a) / (b - a)) * 100)}%`).join(',')})"></i><span>${b}${S.unit}</span>`;
}

// ---------- mediaspelers ----------
const F = { PAUSE: 1, VOL: 4, PREV: 16, NEXT: 32, ON: 128, OFF: 256, STEP: 1024, PLAY: 16384 };
const MI = { prev: 'M18 6v12l-9-6z M6 6v12', next: 'M6 6v12l9-6z M18 6v12', play: 'M8 5v14l11-7z', pause: 'M9 5v14 M15 5v14' };
const mi = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${MI[k]}"/></svg>`;
const MST = { off: 'Uit', idle: 'Klaar om af te spelen', standby: 'Stand-by', on: 'Aan', playing: 'Speelt', paused: 'Gepauzeerd', buffering: 'Laden…', unavailable: 'Niet bereikbaar', unknown: 'Onbekend' };
export const mediaActive = (st) => !!st && ['playing', 'paused', 'buffering'].includes(st.state);
export const mediaTitle = (st) => { const a = st?.attributes || {}; return a.media_title || a.app_name || a.source || MST[st?.state] || st?.state || 'Niet gevonden'; };

class Tiles extends LightsPage {
  render() { this.el.querySelectorAll('.lt').forEach((t) => this.bindTile(t)); }
  update() { this.el.querySelectorAll('.lt').forEach((t) => this.paint(t)); }
}

export class SidePanel {
  constructor(card, el) {
    this.card = card; this.el = el; this.hist = {}; this.pend = {}; this.vol = {};
    // vegen in het paneel mag niet van slide wisselen
    ['touchstart', 'touchend'].forEach((t) => el.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
  }
  get isOpen() { return !!this.what; }
  // what: { room: 'keuken' } of { media: true }
  open(what) {
    this.what = what; this.pend = {};
    const c = this.card._config, rc = what.room ? this.card._roomCfg()[what.room] || {} : {};
    this.rc = rc;
    this.players = what.media ? c.media || [] : (c.media || []).filter((m) => m.room === what.room);
    const L = [].concat(rc.lights || []).map((l) => (typeof l === 'string' ? { entity: l } : l));
    const sensors = [['temp', rc.temperature, 'Temperatuur'], ['hum', rc.humidity, 'Vocht']].filter((x) => x[1]);
    const empty = !rc.door && !sensors.length && !L.length && !rc.climate && !this.players.length;
    this.el.classList.remove('full'); this.el.style.height = '';
    this.el.innerHTML = `
      <button class="sig" aria-label="Paneel groter of kleiner"></button>
      <div class="sih"><b>${esc(what.media ? 'Muziek en tv' : rc.name || what.room)}</b><button class="six" aria-label="Sluiten">×</button></div>
      <div class="sib">
        ${sensors.map(([k, id, n]) => `<button class="sis${sensors.length === 1 ? ' solo' : ''}" data-k="${k}" data-e="${esc(id)}"><span class="sin">${n}<small>24 uur</small></span><span class="siv">—</span><svg viewBox="0 0 240 44" preserveAspectRatio="none"><path class="sia"/><path class="sil"/></svg><span class="sir"></span></button>`).join('')}
        ${rc.door ? `<button class="sit sdr" data-e="${esc(rc.door)}"><span>Deur</span><b></b></button>` : ''}
        ${rc.climate ? `<div class="sic"><div class="sit"><span>Verwarming</span><span class="sact"></span><button class="thpw" aria-label="Verwarming aan of uit">${si('power')}</button></div>
          <div class="sid"><button data-d="-1" aria-label="Lager">${si('minus')}</button><b>—</b><button data-d="1" aria-label="Hoger">${si('plus')}</button></div><div class="thp"></div></div>` : ''}
        ${L.length ? `<div class="sit"><span>Lampen</span></div><div class="lgrid">${L.map((e) => `<button class="lt" data-e="${esc(e.entity)}"><span class="lf"></span><span class="lti">${ico(/^switch\./.test(e.entity) ? 'string' : 'bulb')}</span><span class="ltt"><b>${esc(e.name || this.card._st(e.entity)?.attributes.friendly_name || e.entity)}</b><small></small></span></button>`).join('')}</div>` : ''}
        ${this.players.map((m, i) => `<div class="sim" data-i="${i}"><div class="sit"><span>${esc(what.media ? m.name || m.entity : 'Muziek en tv')}</span><button class="thpw" data-a="power" aria-label="${esc(m.name || '')} aan of uit">${si('power')}</button></div>
          <div class="smt"><b></b><small></small></div>
          <div class="smb"><button data-a="prev" aria-label="Vorige">${mi('prev')}</button><button data-a="play" aria-label="Afspelen of pauzeren"></button><button data-a="next" aria-label="Volgende">${mi('next')}</button></div>
          <label class="smv"><span>Volume</span><input type="range" min="0" max="100" step="1" aria-label="Volume ${esc(m.name || '')}"><span class="smp"></span></label></div>`).join('')}
        ${empty ? '<div class="empty">Nog geen sensor, lamp of verwarming in deze kamer.</div>' : ''}
      </div>`;
    this.el.hidden = false; this.bindSheet();
    this.el.querySelector('.six').addEventListener('click', () => this.close());
    this.el.querySelectorAll('.sis').forEach((b) => { b.addEventListener('click', () => this.card._moreInfo(b.dataset.e)); this.load(b.dataset.e); });
    this.tiles = L.length ? new Tiles(this.card, {}, this.el) : null; this.tiles?.render();
    this.el.querySelector('.sdr')?.addEventListener('click', () => this.card._moreInfo(rc.door));
    this.bindClimate(); this.bindMedia(); this.update();
    this.card._panelChanged?.();
  }
  close() {
    if (!this.what) return;
    clearTimeout(this.deb); this.what = null; this.tiles = null; this.el.hidden = true; this.el.innerHTML = ''; this.card._panelChanged?.();
  }
  // telefoon: aan de bovenrand omhoog vegen = groter, omlaag = kleiner en daarna dicht
  bindSheet() {
    const el = this.el, grip = el.querySelector('.sig'), head = el.querySelector('.sih'); let d = null, moved = false;
    const size = (full) => { el.style.height = ''; el.classList.toggle('full', full); this.card._panelChanged?.(); };
    const mobile = () => window.matchMedia('(max-width: 900px)').matches;
    for (const h of [grip, head]) {
      h.addEventListener('pointerdown', (e) => { moved = false; if (!mobile() || e.target.closest('.six')) return; d = { y: e.clientY, h: el.offsetHeight }; h.setPointerCapture(e.pointerId); });
      h.addEventListener('pointermove', (e) => { if (!d) return; const dy = d.y - e.clientY; if (Math.abs(dy) > 6) moved = true; if (moved) { el.classList.add('drag'); el.style.height = `${Math.max(60, Math.min(window.innerHeight * 0.85, d.h + dy))}px`; } });
      const end = (e) => {
        if (!d) return; const dy = d.y - e.clientY, full = el.classList.contains('full'); d = null; el.classList.remove('drag');
        if (!moved) return;
        if (e.type === 'pointercancel') return size(full);
        if (dy < -50 && !full) return this.close();
        size(dy > 40 ? true : dy < -50 ? false : full);
      };
      h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
    }
    grip.addEventListener('click', () => { if (!moved) size(!el.classList.contains('full')); });
  }
  call(dom, srv, data) { this.card._hass?.callService(dom, srv, data); }

  // ---------- verwarming ----------
  bindClimate() {
    const id = this.rc.climate, box = this.el.querySelector('.sic'); if (!id || !box) return;
    box.querySelectorAll('.sid button').forEach((b) => b.addEventListener('click', () => {
      const a = this.card._st(id)?.attributes; if (!a || this.card._st(id).state === 'unavailable') return;
      const step = a.target_temp_step || 0.5, cur = this.pend.temp ?? Number(a.temperature ?? a.min_temp ?? 15);
      const temp = Math.min(a.max_temp ?? 28, Math.max(a.min_temp ?? 5, Math.round((cur + b.dataset.d * step) / step) * step));
      this.pend = { temp, until: Date.now() + 6000 }; this.update();
      clearTimeout(this.deb); this.deb = setTimeout(() => this.call('climate', 'set_temperature', { entity_id: id, temperature: temp }), 700);
    }));
    box.querySelector('.thpw').addEventListener('click', () => this.call('climate', 'set_hvac_mode', { entity_id: id, hvac_mode: this.card._st(id)?.state === 'off' ? 'heat' : 'off' }));
    box.querySelector('.thp').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { clearTimeout(this.deb); this.pend = {}; this.call('climate', 'set_preset_mode', { entity_id: id, preset_mode: b.dataset.p }); } });
  }
  updClimate() {
    const id = this.rc.climate, box = this.el.querySelector('.sic'); if (!id || !box) return;
    const st = this.card._st(id), a = st?.attributes || {}, un = !st || st.state === 'unavailable', off = st?.state === 'off';
    if (this.pend.until && (this.pend.until < Date.now() || Number(a.temperature) === this.pend.temp)) this.pend = {};
    const t = this.pend.temp ?? a.temperature;
    box.querySelector('.sid b').textContent = un ? '—' : off ? 'Uit' : t != null ? `${nf(t, 1)}°` : '—';
    box.querySelector('.sact').textContent = un ? 'Niet bereikbaar' : off ? '' : a.hvac_action === 'heating' ? 'Verwarmt' : a.hvac_action === 'idle' ? 'Op temperatuur' : '';
    box.querySelector('.thpw').classList.toggle('on', !un && !off);
    box.querySelectorAll('.sid button').forEach((b) => { b.disabled = un || off; });
    const list = ['comfort', 'eco', 'sleep'].filter((k) => (a.preset_modes || []).includes(k)), key = list.join(), p = box.querySelector('.thp');
    if (p.dataset.k !== key) { p.dataset.k = key; p.innerHTML = list.map((k) => `<button data-p="${k}" style="--pc:${PRESETS[k].color}">${si(PRESETS[k].icon)}<span>${PRESETS[k].label}</span></button>`).join(''); }
    p.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.p === a.preset_mode));
  }

  // ---------- media ----------
  bindMedia() {
    this.el.querySelectorAll('.sim').forEach((box) => {
      const id = this.players[+box.dataset.i].entity, inp = box.querySelector('input');
      box.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-a]'); if (!b) return; const st = this.card._st(id); if (!st) return;
        const srv = { prev: 'media_previous_track', next: 'media_next_track', play: 'media_play_pause', power: st.state === 'off' || st.state === 'standby' ? 'turn_on' : 'turn_off' }[b.dataset.a];
        this.call('media_player', srv, { entity_id: id });
      });
      inp.addEventListener('input', () => { this.vol[id] = { v: +inp.value, until: Date.now() + 4000 }; box.querySelector('.smp').textContent = `${inp.value}%`; });
      inp.addEventListener('change', () => { this.vol[id] = { v: +inp.value, until: Date.now() + 4000 }; this.call('media_player', 'volume_set', { entity_id: id, volume_level: inp.value / 100 }); });
    });
  }
  updMedia() {
    this.el.querySelectorAll('.sim').forEach((box) => {
      const id = this.players[+box.dataset.i].entity, st = this.card._st(id), a = st?.attributes || {}, f = a.supported_features || 0;
      const un = !st || st.state === 'unavailable', off = un || ['off', 'standby', 'unknown'].includes(st.state), act = mediaActive(st), q = (s) => box.querySelector(s);
      q('.smt b').textContent = un ? 'Niet bereikbaar' : mediaTitle(st);
      q('.smt small').textContent = off ? '' : [a.media_artist || a.media_series_title, a.media_title && a.app_name].filter(Boolean).join(' · ') || (act ? MST[st.state] : '');
      const pw = q('[data-a="power"]'); pw.classList.toggle('on', !off); pw.style.visibility = !un && f & (off ? F.ON : F.OFF) ? '' : 'hidden';
      q('.smb').style.display = act ? '' : 'none';
      q('[data-a="prev"]').style.visibility = f & F.PREV ? '' : 'hidden'; q('[data-a="next"]').style.visibility = f & F.NEXT ? '' : 'hidden';
      const pl = q('[data-a="play"]'), k = st?.state === 'paused' ? 'play' : 'pause'; pl.style.visibility = f & (F.PLAY | F.PAUSE) ? '' : 'hidden';
      if (pl.dataset.k !== k) { pl.dataset.k = k; pl.innerHTML = mi(k); }
      const o = this.vol[id], v = o && o.until > Date.now() ? o.v : a.volume_level != null ? Math.round(a.volume_level * 100) : null;
      q('.smv').style.display = !off && v != null && f & F.VOL ? '' : 'none';
      if (v != null) { if (!(o && o.until > Date.now())) q('input').value = v; q('.smp').textContent = `${v}%`; }
    });
  }

  // ---------- verloop van 24 uur ----------
  async load(id) {
    const h = this.hist[id]; if (h && Date.now() - h.ts < 5 * 60e3) { this.draw(id); return; }
    const from = Date.now() - 864e5; let pts = [];
    try {
      const res = await this.card._hass.callApi('GET', `history/period/${new Date(from).toISOString()}?filter_entity_id=${encodeURIComponent(id)}&end_time=${encodeURIComponent(new Date().toISOString())}&minimal_response&no_attributes`);
      pts = ((res && res[0]) || []).filter((p) => p.state !== '' && p.state != null && !isNaN(Number(p.state))).map((p) => [Math.max(from, Date.parse(p.last_changed || p.last_updated)), Number(p.state)]);
    } catch (e) { /* recorder niet bereikbaar */ }
    if (pts.length) this.hist[id] = { ts: Date.now(), from, pts };
    this.draw(id);
  }
  draw(id) {
    const b = [...this.el.querySelectorAll('.sis')].find((x) => x.dataset.e === id); if (!b) return;
    const h = this.hist[id], r = b.querySelector('.sir'), k = b.dataset.k;
    if (!h) { r.textContent = 'Geen verloop beschikbaar'; return; }
    const cur = num(this.card._st(id)), P = cur != null ? [...h.pts, [Date.now(), cur]] : h.pts, vs = P.map((p) => p[1]), lo = Math.min(...vs), hi = Math.max(...vs);
    const span = Math.max(hi - lo, k === 'temp' ? 1 : 5), mid = (hi + lo) / 2, t1 = Date.now();
    const d = P.map((p, i) => `${i ? 'L' : 'M'}${(((p[0] - h.from) / (t1 - h.from)) * 240).toFixed(1)} ${(22 - ((p[1] - mid) / span) * 36).toFixed(1)}`).join('');
    const x0 = (((P[0][0] - h.from) / (t1 - h.from)) * 240).toFixed(1);
    b.querySelector('.sil').setAttribute('d', d); b.querySelector('.sia').setAttribute('d', `${d}L240 44L${x0} 44Z`);
    const u = k === 'temp' ? '°' : '%', dg = k === 'temp' ? 1 : 0;
    r.textContent = `laagst ${nf(lo, dg)}${u} · hoogst ${nf(hi, dg)}${u}`;
  }

  update() {
    if (!this.what || !this.card._hass) return;
    this.el.querySelectorAll('.sis').forEach((b) => {
      const v = num(this.card._st(b.dataset.e)), t = b.dataset.k === 'temp';
      b.querySelector('.siv').textContent = v == null ? '—' : `${nf(v, t ? 1 : 0)}${t ? '°' : '%'}`;
      b.style.setProperty('--sc', heatColor(b.dataset.k, v) || '#9aa4b5');
      const h = this.hist[b.dataset.e]; if (h && Date.now() - h.ts > 5 * 60e3 && !h.busy) { h.busy = true; this.load(b.dataset.e); }
    });
    { const b = this.el.querySelector('.sdr'); if (b) { const s = this.card._st(this.rc.door)?.state; b.classList.toggle('open', s === 'on'); b.querySelector('b').textContent = s === 'on' ? 'Open' : s === 'off' ? 'Dicht' : 'Onbekend'; } }
    this.tiles?.update(); this.updClimate(); this.updMedia();
  }
}

export const PANEL_STYLE = `
.side { position:absolute; z-index:4; right:18px; top:92px; bottom:84px; width:292px; height:fit-content; max-height:calc(100% - 176px); display:flex; flex-direction:column; box-sizing:border-box; padding:14px; background: rgba(20,22,26,.86); color:#e6ebf3; }
.side[hidden] { display:none; } .sig { display:none; }
.panel-open .col.right { visibility:hidden; }
@media (min-width: 901px) { .panel-open nav.fl, .panel-open .heatleg { left:calc(50% - 155px); } }
.sih { display:flex; align-items:center; justify-content:space-between; padding-bottom:10px; } .sih b { font-size:16px; font-weight:600; }
.six { all:unset; cursor:pointer; width:36px; height:36px; margin:-6px -6px -6px 0; border-radius:10px; display:grid; place-items:center; font-size:20px; background: rgba(255,255,255,.07); }
.sib { overflow-y:auto; display:flex; flex-direction:column; gap:12px; scrollbar-width:none; } .sib::-webkit-scrollbar { display:none; } .sib > * { flex:none; }
.sdr { all:unset; cursor:pointer; display:flex; align-items:center; justify-content:space-between; font-size:13px; } .sdr b { font-weight:600; } .sdr.open b { color:#ffc857; }
.sis { all:unset; cursor:pointer; display:grid; grid-template-columns:1fr auto; gap:4px 8px; align-items:baseline; --sc:#9aa4b5; }
.sin { font-size:12.5px; opacity:.8; } .sin small { margin-left:6px; opacity:.6; } .siv { font-size:19px; font-weight:600; color:var(--sc); font-variant-numeric:tabular-nums; }
.sis svg { grid-column:1/-1; width:100%; height:44px; } .sil { fill:none; stroke:var(--sc); stroke-width:1.8; vector-effect:non-scaling-stroke; } .sia { fill:var(--sc); opacity:.13; }
.sir { grid-column:1/-1; font-size:11px; opacity:.55; }
.sic, .sim { display:flex; flex-direction:column; gap:9px; padding-top:11px; border-top:1px solid rgba(255,255,255,.08); }
.sit { display:flex; align-items:center; gap:8px; font-size:12.5px; } .sit > span:first-child { opacity:.75; flex:1; } .sact { font-size:11px; opacity:.6; }
.side .thpw { width:34px; height:34px; }
.sid { display:flex; align-items:center; justify-content:space-between; } .sid b { font-size:28px; font-weight:300; font-variant-numeric:tabular-nums; }
.sid button, .smb button { all:unset; cursor:pointer; width:42px; height:42px; border-radius:50%; display:grid; place-items:center; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.1); box-sizing:border-box; } .sid button:disabled { opacity:.3; cursor:default; }
.sid svg, .smb svg { width:18px; height:18px; }
.side .lgrid { grid-template-columns:1fr 1fr; } .side .lt { padding:9px; gap:8px; }
.smt { display:flex; flex-direction:column; min-width:0; } .smt b { font-size:14px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .smt small { font-size:11.5px; opacity:.6; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.smb { display:flex; justify-content:center; gap:14px; }
.smv { display:flex; align-items:center; gap:10px; font-size:12px; } .smv input { flex:1; min-width:0; accent-color:#ffc857; height:28px; } .smp { min-width:34px; text-align:right; font-variant-numeric:tabular-nums; }
.side button:focus-visible, .rl:focus-visible { outline:2px solid #ffc857; outline-offset:2px; }
.heatleg { display:none; position:absolute; z-index:2; top:134px; left:50%; transform:translateX(-50%); align-items:center; gap:8px; font-size:11.5px; padding:5px 12px; border-radius:999px; background: rgba(20,22,26,.72); color:#e6ebf3; pointer-events:none; }
.inside .heatleg.on { display:flex; } .heatleg i { width:130px; height:6px; border-radius:3px; }
nav.fl .fsep { width:1px; margin:6px 2px; background: rgba(255,255,255,.16); }
@media (max-width: 900px) {
  .side { position:fixed; left:10px; right:10px; bottom:calc(10px + env(safe-area-inset-bottom, 0px)); top:auto; width:auto; max-height:40vh; z-index:20; padding-top:0; background: rgba(20,22,26,.96); }
  .side.full { max-height:82vh; } .side.drag { max-height:none; }
  .sig { all:unset; display:block; flex:none; height:24px; cursor:grab; touch-action:none; position:relative; } .sig::before { content:''; position:absolute; left:50%; top:9px; width:40px; height:4px; margin-left:-20px; border-radius:2px; background: rgba(255,255,255,.28); }
  .sih { flex:none; touch-action:none; } .six { width:44px; height:44px; margin:-10px -6px -8px 0; }
  .sib { display:grid; grid-template-columns:1fr 1fr; gap:12px 16px; min-height:0; overscroll-behavior:contain; } .sib > * { grid-column:1/-1; min-width:0; } .sib > .sis:not(.solo) { grid-column:auto; }
  .sis svg { height:32px; } .sin small { display:none; } .sid button, .smb button { width:44px; height:44px; }
  .heatleg { top:122px; } .panel-open .col.right { visibility:visible; }
}
`;
