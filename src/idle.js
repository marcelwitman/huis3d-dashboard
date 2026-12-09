// Wandscherm-modus: na een tijdje niet aanraken wordt het dashboard gedimd, en 's nachts
// verschijnt een zwart slaapscherm met alleen een zachte klok. Een tik maakt het scherm weer wakker
// (die tik wordt opgevangen, zodat je niet per ongeluk iets aan- of uitzet).
//
// Config in dashboard.json (alles optioneel):
// "idle": {
//   "users": ["ipad"],        // alleen actief voor deze HA-gebruikers (of met ?wall in de URL)
//   "dim_after": 120,         // seconden tot dimmen overdag
//   "dim_level": 0.75,        // 0 = niet donkerder, 1 = helemaal zwart
//   "deep_after": 600,        // seconden tot de tweede, donkerdere stand (0 = uit)
//   "deep_level": 0.93,
//   "night_start": "23:00", "night_end": "06:30",
//   "night_after": 30,        // seconden tot het slaapscherm 's nachts
//   "night_entity": null,     // bv. input_boolean.slapen: 'on' = nacht, los van de tijden
//   "home_after": 300         // seconden tot terug naar het Huis-tabblad (0 = uit)
// }

const DEF = { users: ['ipad'], dim_after: 120, dim_level: 0.75, deep_after: 600, deep_level: 0.93, night_start: '23:00', night_end: '06:30', night_after: 30, night_entity: null, home_after: 300 };
const EVENTS = ['pointerdown', 'touchstart', 'keydown', 'wheel'];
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
    this.el.innerHTML = '<div class="h3-iclock"><div class="h3-it"></div><div class="h3-id"></div></div>';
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
  }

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

  _set(mode, init) {
    const prev = this.mode; this.mode = mode;
    if (!this.el) return;
    this.el.dataset.mode = mode;
    const lv = (v) => String(Math.min(1, Math.max(0, Number(v) || 0)));
    this.el.style.setProperty('--dim', lv(this.cfg.dim_level)); this.el.style.setProperty('--deep', lv(this.cfg.deep_level));
    if (mode === 'night') this._clock();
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
`;
