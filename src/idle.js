// Wandscherm-modus: na een tijdje niet aanraken wordt het dashboard gedimd, en 's nachts
// verschijnt een zwart slaapscherm met alleen een zachte klok. Een tik maakt het scherm weer wakker
// (die tik wordt opgevangen, zodat je niet per ongeluk iets aan- of uitzet).
//
// Config in dashboard.json (alles optioneel):
// "idle": {
//   "users": ["ipad"],        // alleen actief voor deze HA-gebruikers (of met ?wall in de URL)
//   "style": "screensaver",   // "screensaver" (klok, weer, binnen, verbruik) of "dim" (alleen donkerder)
//   "dim_after": 120,         // seconden tot dimmen overdag
//   "dim_level": 0.75,        // 0 = niet donkerder, 1 = helemaal zwart
//   "deep_after": 600,        // seconden tot de tweede, donkerdere stand (0 = uit)
//   "deep_level": 0.93,
//   "night_start": "23:00", "night_end": "06:30",
//   "night_after": 30,        // seconden tot het slaapscherm 's nachts
//   "solar_min": 20,          // zonnepanelen pas tonen vanaf zoveel W
//   "appliances": [{ "name": "Wasmachine", "entity": "binary_sensor.wasmachine_draait", "running": ["on"] }],
//   "done_hours": 3,          // zo lang blijft "klaar" staan (of tot de machine weer start)
//   "quotes": [["tekst", "wie"]], // eigen quotes erbij ("quotes_replace": true = alleen die)
//   "quote_dates": { "2026-12-26": ["tekst", "wie"] }, // vaste quote op een bepaalde dag
//   "night_entity": null,     // bv. input_boolean.slapen: 'on' = nacht, los van de tijden
//   "home_after": 300         // seconden tot terug naar het Huis-tabblad (0 = uit)
// }

import { wx, WX_NL } from './pages.js';
import { si } from './thermo.js';
import { QUOTES, quoteOfDay } from './quotes.js';

const DEF = { users: ['ipad'], style: 'dim', dim_after: 120, dim_level: 0.75, deep_after: 600, deep_level: 0.93, night_start: '23:00', night_end: '06:30', night_after: 30, night_entity: null, home_after: 300, solar_min: 20, appliances: [], done_hours: 3 };
const EVENTS = ['pointerdown', 'touchstart', 'keydown', 'wheel'];
const nf = (v, d) => Number(v).toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });
const p2 = (n) => String(n).padStart(2, '0');
const mins = (s) => { const [h, m] = String(s || '0:0').split(':').map(Number); return (h || 0) * 60 + (m || 0); };

export class IdleScreen {
  constructor(card) {
    this.card = card;
    this.mode = 'awake';
    this.last = Date.now();
    this._onAct = () => { this.last = Date.now(); };
  }

  get cfg() { return { ...DEF, ...(this.card._config?.idle || {}) }; }

  // Alleen op het wandscherm: de juiste HA-gebruiker, of ?wall / ?kiosk in de URL.
  get enabled() {
    const c = this.card._config?.idle; if (c === false || c?.enabled === false) return false;
    if (/[?&](wall|kiosk)\b/.test(location.search)) return true;
    const name = String(this.card._hass?.user?.name || '').toLowerCase();
    return [].concat(this.cfg.users || []).some((u) => String(u).toLowerCase() === name);
  }

  attach(root) {
    this.el = document.createElement('div');
    this.el.className = 'h3-idle';
    this.el.innerHTML = `
      <div class="h3-ss">
        <div class="h3-aur"><i></i><i></i><i></i></div>
        <div class="h3-sc">
          <div class="h3-st"></div>
          <div class="h3-sd"></div>
          <div class="h3-si">
            <div class="h3-sw"><span class="h3-wi"></span><div><b></b><small></small></div></div>
            <div class="h3-sin"><span class="h3-ic">${si('temp')}</span><div><b></b><small>Binnen</small></div></div>
            <div class="h3-ssol"><span class="h3-dot"></span><span class="h3-ic">${si('sun')}</span><div><b></b><small></small></div></div>
            <div class="h3-spw"><span class="h3-ic">${si('bolt')}</span><div><b></b><small>Verbruik nu</small></div></div>
          </div>
          <div class="h3-done"></div>
          <figure class="h3-sq"><blockquote></blockquote><figcaption></figcaption></figure>
        </div>
      </div>
      <div class="h3-iclock"><div class="h3-it"></div><div class="h3-id"></div></div>`;
    const wake = (e) => { e.preventDefault(); e.stopPropagation(); this.wake(); };
    this.el.addEventListener('pointerdown', wake);
    this.el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); });
    root.appendChild(this.el);
    this._set(this.mode, true);
  }

  start() {
    EVENTS.forEach((ev) => window.addEventListener(ev, this._onAct, { capture: true, passive: true }));
    this.last = Date.now();
    clearInterval(this._t); this._t = setInterval(() => this.tick(), 5000);
  }
  stop() {
    EVENTS.forEach((ev) => window.removeEventListener(ev, this._onAct, { capture: true }));
    clearInterval(this._t);
  }

  isNight(now = new Date()) {
    const c = this.cfg;
    if (c.night_entity) { const s = this.card._hass?.states?.[c.night_entity]?.state; if (s === 'on') return true; if (s === 'off') return false; }
    const t = now.getHours() * 60 + now.getMinutes(), a = mins(c.night_start), b = mins(c.night_end);
    return a <= b ? t >= a && t < b : t >= a || t < b;
  }

  tick() {
    if (!this.el) return;
    if (!this.enabled) { if (this.mode !== 'awake') this._set('awake'); return; }
    const c = this.cfg, idle = (Date.now() - this.last) / 1000, night = this.isNight();
    if (c.home_after > 0 && idle >= c.home_after && this.card._page !== 0) this.card._goHome?.();
    let want = 'awake';
    if (night && idle >= c.night_after) want = 'night';
    else if (!night && c.deep_after > 0 && idle >= c.deep_after) want = 'deep';
    else if (!night && idle >= c.dim_after) want = 'dim';
    if (want !== this.mode) this._set(want);
    if (this.mode === 'night') this._clock();
    if (this._ss()) this._saver();
  }

  // Wasmachine/droger: zelf bijhouden wanneer een machine van 'draait' naar 'klaar' gaat
  // (bewaard in localStorage, zodat het een herlaad van de pagina overleeft).
  observe(hass) {
    const list = this.cfg.appliances || []; if (!list.length || !hass) return;
    if (!this._done) { try { this._done = JSON.parse(localStorage.getItem('huis3d-done') || '{}'); } catch (e) { this._done = {}; } }
    this._prev = this._prev || {};
    let changed = false;
    for (const a of list) {
      const st = hass.states?.[a.entity]?.state; if (st == null) continue;
      const run = [].concat(a.running || ['on']).includes(st), prev = this._prev[a.entity];
      if (run && this._done[a.entity]) { delete this._done[a.entity]; changed = true; }
      if (prev === true && !run && !['unavailable', 'unknown'].includes(st)) { this._done[a.entity] = Date.now(); changed = true; }
      if (!['unavailable', 'unknown'].includes(st)) this._prev[a.entity] = run;
    }
    if (changed) { try { localStorage.setItem('huis3d-done', JSON.stringify(this._done)); } catch (e) { /* */ } }
  }

  // Machines die klaar zijn (binnen done_hours): [{ a, t }]
  doneItems() {
    if (!this._done) { try { this._done = JSON.parse(localStorage.getItem('huis3d-done') || '{}'); } catch (e) { this._done = {}; } }
    const hrs = Number(this.cfg.done_hours) || 3, dn = this._done;
    return (this.cfg.appliances || []).filter((a) => dn[a.entity] && Date.now() - dn[a.entity] < hrs * 3600e3).map((a) => ({ a, t: new Date(dn[a.entity]) }));
  }
  solarNow() { return this._solar(); }

  wake() { this.last = Date.now(); this._set('awake'); }

  _clock() {
    const d = new Date(), p2 = (n) => String(n).padStart(2, '0');
    this.el.querySelector('.h3-it').textContent = `${p2(d.getHours())}:${p2(d.getMinutes())}`;
    this.el.querySelector('.h3-id').textContent = d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
    // klok iets laten verschuiven zodat er geen vast beeld blijft staan
    const k = Math.floor(d.getTime() / 600000);
    this.el.style.setProperty('--dx', `${((k * 37) % 31) - 15}%`);
    this.el.style.setProperty('--dy', `${((k * 53) % 25) - 12}%`);
  }

  _ss() { return this.cfg.style === 'screensaver' && (this.mode === 'dim' || this.mode === 'deep'); }

  // Screensaver: klok, datum, buiten, binnen en verbruik; schuift elke minuut een klein stukje op.
  _saver() {
    const card = this.card, el = this.el, d = new Date(), q = (s) => el.querySelector(s);
    const tk = `${p2(d.getHours())}${p2(d.getMinutes())}`;
    if (q('.h3-st').dataset.t !== tk) { q('.h3-st').dataset.t = tk; q('.h3-st').innerHTML = `<b>${p2(d.getHours())}</b><i>:</i><span>${p2(d.getMinutes())}</span>`; }
    q('.h3-sd').textContent = d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
    const num = (id) => { const v = Number(card._st(id)?.state); return id && card._st(id) && !isNaN(v) ? v : null; };
    // buiten
    const wc = card._wxCfg?.() || {}, ws = card._st(wc.weather), night = card._st(card._config?.sun_entity || 'sun.sun')?.state === 'below_horizon';
    const t = num(wc.temperature) ?? (ws?.attributes.temperature != null ? Number(ws.attributes.temperature) : null);
    const key = `${ws?.state}${night}`;
    if (q('.h3-wi').dataset.k !== key) { q('.h3-wi').dataset.k = key; q('.h3-wi').innerHTML = ws ? wx(ws.state, night) : ''; }
    const d0 = (card._wfc?.daily || [])[0];
    q('.h3-sw b').textContent = t != null ? `${nf(t, 0)}°` : '—';
    q('.h3-sw small').textContent = `${WX_NL[ws?.state] || ws?.state || 'Buiten'}${d0 ? ` · ${nf(d0.templow ?? d0.temperature, 0)}°/${nf(d0.temperature, 0)}°` : ''}`;
    // binnen: eerste ruimte van de binnenklimaat-kaart, anders de thermostaat
    const cards = (card._config?.slides || []).flatMap((x) => x.cards || []);
    const room = cards.find((x) => x.climate)?.climate?.[0];
    const th = cards.find((x) => x.thermostat)?.thermostat, thId = th?.zones?.[0]?.entities?.[0] || th?.entity;
    const ti = num(room?.temperature) ?? (card._st(thId)?.attributes.current_temperature ?? null);
    q('.h3-sin b').textContent = ti != null ? `${nf(ti, 1)}°` : '—';
    q('.h3-sin small').textContent = room?.name || 'Binnen';
    q('.h3-sin').style.display = ti != null ? '' : 'none';
    // verbruik
    const pw = num(card._config?.pages?.find((x) => x.type === 'energy')?.power);
    q('.h3-spw b').textContent = pw != null ? (Math.abs(pw) >= 1000 ? `${nf(pw / 1000, 1)} kW` : `${nf(pw, 0)} W`) : '—';
    q('.h3-spw').style.display = pw != null && pw >= 0 ? '' : 'none'; // bij teruglevering staat het al bij de zon
    // zonnepanelen: alleen als er iets wordt opgewekt
    const so = this._solar();
    q('.h3-ssol').style.display = so ? '' : 'none';
    if (so) { q('.h3-ssol b').textContent = so.w >= 1000 ? `${nf(so.w / 1000, 2)} kW` : `${nf(so.w, 0)} W`; q('.h3-ssol small').textContent = so.back > 0 ? `Zon · ${nf(so.back, 0)} W terug` : so.estimate ? 'Zon (geschat)' : 'Zonnepanelen'; }
    // klaar-meldingen
    const items = this.doneItems();
    const html = items.map(({ a, t }) => { return `<div class="h3-dn"><span class="h3-dot"></span><span class="h3-ic">${si(a.icon || 'wash')}</span><span><b>${a.name || a.entity} is klaar</b><small>sinds ${p2(t.getHours())}:${p2(t.getMinutes())}</small></span></div>`; }).join('');
    if (q('.h3-done').dataset.h !== html) { q('.h3-done').dataset.h = html; q('.h3-done').innerHTML = html; }
    // quote van de dag
    const ql = [...(this.cfg.quotes_replace ? [] : QUOTES), ...(this.cfg.quotes || [])], qd = this.cfg.quote_dates?.[`${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`] || quoteOfDay(ql, d), qk = qd ? qd.join('|') : '';
    if (q('.h3-sq').dataset.k !== qk) {
      q('.h3-sq').dataset.k = qk; q('.h3-sq').style.display = qd ? '' : 'none';
      if (qd) { q('.h3-sq blockquote').textContent = qd[0]; q('.h3-sq figcaption').textContent = qd[1] || ''; }
    }
    // langzaam verschuiven tegen inbranden
    const k = Math.floor(d.getTime() / 60000);
    el.style.setProperty('--sx', `${Math.sin(k / 7) * 6}%`); el.style.setProperty('--sy', `${Math.cos(k / 11) * 7}%`);
  }

  // Opwek nu: echte sensor als die er is, anders de schatting van het dashboard met bewolking verrekend.
  _solar() {
    const card = this.card, s = card._solarNow?.(); if (!s) return null;
    let w = s.w;
    if (s.estimate) {
      const cc = Number(card._st(card._wxCfg?.().weather)?.attributes.cloud_coverage);
      if (!isNaN(cc)) w *= 1 - 0.85 * Math.pow(Math.min(100, Math.max(0, cc)) / 100, 3.4);
    }
    const grid = Number(card._st(card._config?.pages?.find((x) => x.type === 'energy')?.power)?.state);
    const back = !isNaN(grid) && grid < 0 ? -grid : 0;
    w = Math.max(w, back);
    return w >= (Number(this.cfg.solar_min) || 15) ? { w, back, estimate: s.estimate } : null;
  }

  _set(mode, init) {
    const prev = this.mode; this.mode = mode;
    if (!this.el) return;
    this.el.dataset.mode = mode;
    this.el.dataset.style = this.cfg.style === 'screensaver' ? 'ss' : 'dim';
    const lv = (v) => String(Math.min(1, Math.max(0, Number(v) || 0)));
    this.el.style.setProperty('--dim', lv(this.cfg.dim_level)); this.el.style.setProperty('--deep', lv(this.cfg.deep_level));
    if (mode === 'night') this._clock();
    if (this._ss()) this._saver();
    if (init || prev === mode) return;
    // 3D-animatie stilzetten als het scherm gedimd of uit is: scheelt warmte en stroom
    const onHouse = this.card._config?.pages?.[this.card._page]?.type === 'house';
    if (mode === 'awake') { if (onHouse && this.card.isConnected) this.card._scene?.start(); }
    else this.card._scene?.stop();
  }
}

export const IDLE_STYLE = `
.h3-idle { position:absolute; inset:0; z-index:50; pointer-events:none; background: rgba(0,0,0,0); transition: background 1.2s ease; display:grid; place-items:center; }
.h3-idle[data-mode="dim"] { pointer-events:auto; background: rgba(0,0,0,var(--dim,.75)); }
.h3-idle[data-mode="deep"] { pointer-events:auto; background: rgba(0,0,0,var(--deep,.93)); transition: background 3s ease; }
.h3-idle[data-mode="night"] { pointer-events:auto; background:#000; transition: background 2s ease; }
.h3-idle .h3-iclock { opacity:0; transition: opacity 2s ease; text-align:center; transform: translate(var(--dx,0), var(--dy,0)); color:#8a6a2a; }
.h3-idle[data-mode="night"] .h3-iclock { opacity:.55; }
.h3-idle .h3-it { font-size:clamp(64px, 12vw, 150px); font-weight:200; letter-spacing:-.03em; font-variant-numeric: tabular-nums; line-height:1; }
.h3-idle .h3-id { margin-top:10px; font-size:clamp(14px, 1.8vw, 22px); font-weight:300; opacity:.7; }
/* screensaver */
.h3-ss { position:absolute; inset:0; opacity:0; transition: opacity 1.6s ease; overflow:hidden; background: radial-gradient(130% 100% at 50% 40%, #12141a 0%, #07080b 60%, #030304 100%); }
.h3-idle[data-style="ss"][data-mode="dim"], .h3-idle[data-style="ss"][data-mode="deep"] { background: rgba(0,0,0,0); }
.h3-idle[data-style="ss"][data-mode="dim"] .h3-ss { opacity:1; }
.h3-idle[data-style="ss"][data-mode="deep"] .h3-ss { opacity:1; }
.h3-idle[data-style="ss"][data-mode="deep"] .h3-sc, .h3-idle[data-style="ss"][data-mode="deep"] .h3-aur { opacity:.38; transition: opacity 4s ease; }
.h3-aur { position:absolute; inset:0; transition: opacity 4s ease; }
.h3-aur i { position:absolute; width:70vmax; height:70vmax; border-radius:50%; opacity:.5; will-change: transform; }
.h3-aur i:nth-child(1) { left:-20vmax; top:-25vmax; background: radial-gradient(circle, rgba(255,200,87,.20) 0%, rgba(255,200,87,0) 62%); animation: h3a 70s ease-in-out infinite alternate; }
.h3-aur i:nth-child(2) { right:-25vmax; bottom:-30vmax; background: radial-gradient(circle, rgba(90,140,255,.16) 0%, rgba(90,140,255,0) 62%); animation: h3b 90s ease-in-out infinite alternate; }
.h3-aur i:nth-child(3) { left:30vmax; top:20vmax; width:50vmax; height:50vmax; background: radial-gradient(circle, rgba(255,140,80,.11) 0%, rgba(255,140,80,0) 62%); animation: h3c 110s ease-in-out infinite alternate; }
@keyframes h3a { to { transform: translate(28vmax, 18vmax) scale(1.15); } }
@keyframes h3b { to { transform: translate(-30vmax, -14vmax) scale(.9); } }
@keyframes h3c { to { transform: translate(-26vmax, 10vmax) scale(1.2); } }
.h3-sc { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; transform: translate(var(--sx,0), var(--sy,0)); transition: transform 50s linear, opacity 4s ease; color:#eef1f6; }
.h3-st { display:flex; align-items:baseline; font-size:clamp(90px, 17vw, 210px); font-weight:200; letter-spacing:-.04em; line-height:.9; font-variant-numeric: tabular-nums; }
.h3-st b { font-weight:250; color:#ffc857; text-shadow: 0 0 40px rgba(255,200,87,.25); }
.h3-st i { font-style:normal; color:#ffc857; margin:0 .02em; transform: translateY(-.06em); animation: h3blink 2s steps(1) infinite; }
.h3-st span { color:#f2f4f7; }
@keyframes h3blink { 50% { opacity:.25; } }
.h3-sd { margin-top:14px; font-size:clamp(15px, 2vw, 24px); font-weight:300; letter-spacing:.18em; text-transform:uppercase; opacity:.55; }
.h3-si { display:flex; gap:clamp(18px, 4vw, 56px); margin-top:clamp(28px, 5vh, 56px); padding:16px 28px; border-radius:24px; background: rgba(255,255,255,.035); border:1px solid rgba(255,255,255,.06); }
.h3-si > div { display:flex; align-items:center; gap:12px; }
.h3-si > div + div { padding-left:clamp(18px, 4vw, 56px); border-left:1px solid rgba(255,255,255,.08); }
.h3-si b { display:block; font-size:clamp(20px, 2.6vw, 30px); font-weight:300; font-variant-numeric: tabular-nums; line-height:1.1; }
.h3-si small { display:block; font-size:clamp(11px, 1.2vw, 14px); opacity:.5; margin-top:2px; white-space:nowrap; }
.h3-wi svg { width:clamp(38px, 4.6vw, 52px); height:auto; display:block; }
.h3-ic { width:clamp(32px, 3.6vw, 42px); height:clamp(32px, 3.6vw, 42px); border-radius:50%; display:grid; place-items:center; color:#ffc857; background: rgba(255,200,87,.08); }
.h3-ic svg { width:55%; height:55%; }
.h3-done { display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:clamp(18px, 3vh, 28px); }
.h3-done:empty { display:none; }
.h3-dn { display:flex; align-items:center; gap:12px; padding:10px 20px 10px 12px; border-radius:999px; background: rgba(167,139,250,.10); border:1px solid rgba(167,139,250,.32); box-shadow: 0 0 28px rgba(167,139,250,.12); }
.h3-dn .h3-ic { color:#c4b5fd; background: rgba(167,139,250,.14); width:36px; height:36px; }
.h3-dn b { display:block; font-size:clamp(15px, 1.7vw, 19px); font-weight:500; }
.h3-dn small { display:block; font-size:12px; opacity:.55; margin-top:1px; }
.h3-ssol .h3-dot { background:#4ade80; box-shadow:0 0 12px #22c55e, 0 0 4px #4ade80; margin-right:-2px; }
.h3-ssol .h3-ic { color:#6fdc9a; background: rgba(74,222,128,.12); box-shadow: 0 0 18px rgba(74,222,128,.25); }
.h3-dot { flex:none; width:8px; height:8px; border-radius:50%; background:#c4b5fd; box-shadow:0 0 10px #a78bfa; animation: h3pulse 2.4s ease-in-out infinite; }
@keyframes h3pulse { 50% { opacity:.25; transform:scale(.7); } }
.h3-sq { margin:clamp(28px, 5vh, 52px) 0 0; max-width:min(760px, 74%); text-align:center; }
.h3-sq blockquote { margin:0; font-family: 'Inter', -apple-system, 'SF Pro Display', system-ui, 'Segoe UI', Roboto, sans-serif; font-style:normal; font-weight:300; font-size:clamp(18px, 2.2vw, 27px); line-height:1.45; letter-spacing:-.005em; color:#eef1f6; opacity:.78; text-wrap:balance; }
.h3-sq blockquote::before { content:'“'; color:#ffc857; opacity:.8; margin-right:.08em; }
.h3-sq blockquote::after { content:'”'; color:#ffc857; opacity:.8; margin-left:.04em; }
.h3-sq figcaption { margin-top:12px; font-size:clamp(11px, 1.2vw, 14px); letter-spacing:.16em; text-transform:uppercase; color:#ffc857; opacity:.6; }
.h3-sq figcaption::before { content:''; display:inline-block; width:22px; height:1px; background:currentColor; vertical-align:middle; margin-right:10px; opacity:.7; }
`;
