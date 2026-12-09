// <huis3d-card>: Home Assistant custom card met ons huis in 3D en info-kaartjes eromheen.
import { HouseScene } from './scene.js';
import { sunPos, moonPos, clearSkyPower, daySeries, energy } from './solar.js';
import { thermoHTML, bindThermo, updThermo, climateHTML, bindClimate, updClimate, chipHTML, chipVisible, si } from './thermo.js';
import { logFlights, slantKm, planeName, flightLog, logSlant, fcPts, extremes, moonPhase, moonName, moonSvg } from './pages.js';
import { makePage, PAGE_STYLE, ico, wx, windInfo, WX_NL as WXN, BFT, dirName, sunTimes } from './pages.js';

const VERSION = '4.4.0';

// Eenvoudige lijn-iconen (fallback als ha-icon niet beschikbaar is of geen mdi: is opgegeven)
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  temp: 'M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  plug: 'M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5',
  battery: 'M6 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M21 10v4 M8 10v4 M11 10v4',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  wind: 'M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8',
  lock: 'M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4',
  flame: 'M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z',
  leaf: 'M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  chart: 'M3 20h18 M6 16l4-5 4 3 5-7',
  solar: 'M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15 M12 2v3 M5 4l1.5 1.5 M19 4l-1.5 1.5',
  car: 'M5 16h14 M5 16v3h3v-3 M16 16v3h3v-3 M4 16l2-6h12l2 6 M7 13h.01 M17 13h.01',
  water: 'M7 14a5 5 0 0 0 10 0c0-3-5-9-5-9s-5 6-5 9z',
  door: 'M6 21V3h12v18 M3 21h18 M14 12h.01',
  wifi: 'M2 8.5a15 15 0 0 1 20 0 M5 12a10 10 0 0 1 14 0 M8.5 15.5a5 5 0 0 1 7 0 M12 19h.01',
  cloud: 'M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z',
  up: 'M12 19V5 M5 12l7-7 7 7',
  down: 'M12 5v14 M5 12l7 7 7-7',
  rotate: 'M20 12a8 8 0 1 1-2.3-5.6 M20 4v5h-5',
  pause: 'M9 5v14 M15 5v14',
  wave: 'M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0 M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5 0',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  plane: 'M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4.5l8 2.5z',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
};

const DEMO = {
  title: 'Thuis',
  subtitle: '',
  slides: [
    {
      name: 'Huis', view: 'house', icon: 'home',
      cards: [
        {
          name: 'Thermostaat', position: 'left',
          thermostat: {
            zones: [
              { name: 'Woon + keuken', entities: ['climate.verwarming_woonkamer', 'climate.verwarming_keuken'] },
              { name: 'Badkamer', entities: ['climate.thermostaat_badkamer'] },
            ],
            presets: ['comfort', 'eco', 'sleep'],
          },
        },
        {
          name: 'Binnenklimaat', position: 'left',
          climate: [
            { name: 'Woonkamer', temperature: 'sensor.woonkamer_temperatuur_kamer_temperatuur', humidity: 'sensor.woonkamer_temperatuur_kamer_luchtvochtigheid' },
            { name: 'Keuken', temperature: 'sensor.keuken_temperatuur_keuken_temperatuur', humidity: 'sensor.keuken_temperatuur_keuken_luchtvochtigheid' },
            { name: 'Badkamer', temperature: 'sensor.overloop_temperatuur_overloop_temperatuur_2', humidity: 'sensor.badkamer_luchtvochtigheid' },
          ],
        },
        { summary: 'weather', name: 'Weer', position: 'right' },   // samenvatting van het Weer-tabblad
        { persons: 'auto', name: 'Wie is er thuis', position: 'right' },   // auto = alle personen in HA
        // onderste rij: kleine chips, alleen wat er toe doet
        { entity: 'sensor.hal_p1_meter_vermogen', name: 'Verbruik nu', export_name: 'Teruglevering', warn_above: 3000, icon: 'bolt', position: 'bottom' },
        { entity: 'sensor.hal_p1_meter_stroom_afgenomen_vandaag', name: 'Stroom vandaag', icon: 'plug', tone: 'blue', position: 'bottom' },
        { entity: 'sensor.hal_gas_meter_gas_vandaag', name: 'Gas vandaag', icon: 'flame', tone: 'hot', position: 'bottom' },
        { source: 'lights_on', name: 'Lampen', icon: 'bulb', page: 'lights', position: 'bottom' },
        { entity: 'sensor.keuken_wasmachine_vermogen', name: 'Wasmachine draait', icon: 'wash', tone: 'violet', show_when: { above: 5 }, position: 'bottom' },
        { entity: 'sensor.keuken_droger_vermogen', name: 'Droger draait', icon: 'wash', tone: 'violet', show_when: { above: 5 }, position: 'bottom' },
        { entity: 'binary_sensor.schuurtje_deur_schuurtje_deur', name: 'Deur schuurtje', icon: 'door', show_when: { state: 'on' }, position: 'bottom' },
      ],
    },
    {
      name: 'Zonnepanelen', view: 'solar', icon: 'solar',
      // Geen omvormer-sensor? Dan schat de kaart de opbrengst bij heldere lucht uit de zonnestand.
      solar: { power_entity: '', peak_power: 1720, panels: 4, tilt: 48, azimuth: 270 },
      cards: [
        { source: 'solar_today', name: 'Geschat vandaag', icon: 'sun', position: 'left' },
        { source: 'solar_peak', name: 'Hoogste punt vandaag', icon: 'chart', position: 'left' },
        { source: 'sun', name: 'Zon', icon: 'sun', position: 'left' },
        { entity: 'sensor.hal_p1_meter_vermogen', name: 'Verbruik nu', icon: 'plug', position: 'right' },
        { entity: 'sensor.hal_p1_meter_stroom_afgenomen_vandaag', name: 'Afgenomen vandaag', icon: 'down', position: 'right' },
        { source: 'solar_info', name: 'Installatie', icon: 'solar', position: 'right' },
      ],
    },
  ],
  lights: {
    woonkamer: ['light.woonkamer_voor', 'light.woonkamer_achter_1', 'light.woonkamer_achter_2', 'light.staand_naast_bank'],
    entree: 'light.hal',
    keuken: 'light.keuken',
    berging: 'light.schuurtje_licht_schuurtje',
    tuin: 'switch.buitenlampjes_stopcontact',
    voordeur: 'light.buitenlamp_voordeur',
  },
  sun_entity: 'sun.sun',
  // Linkerbalk: het 3D-huis is altijd de eerste (standaard) pagina
  pages: [
    { type: 'house', name: 'Huis', icon: 'home' },
    {
      type: 'lights', name: 'Lichten', icon: 'bulb',
      rooms: [
        { name: 'Woonkamer', icon: 'sofa', lights: [
          { entity: 'light.woonkamer_voor', name: 'Voor' }, { entity: 'light.woonkamer_achter_1', name: 'Achter 1' },
          { entity: 'light.woonkamer_achter_2', name: 'Achter 2' }, { entity: 'light.staand_naast_bank', name: 'Staande lamp' }] },
        { name: 'Keuken', icon: 'pan', lights: [{ entity: 'light.keuken_1', name: 'Keuken 1' }, { entity: 'light.keuken_2', name: 'Keuken 2' }] },
        { name: 'Hal', icon: 'door', lights: [{ entity: 'light.hal', name: 'Hal' }] },
        { name: 'Voortuin', icon: 'home', outside: true, lights: [{ entity: 'light.buitenlamp_voordeur', name: 'Voordeur' }] },
        { name: 'Achtertuin', icon: 'tree', outside: true, lights: [{ entity: 'switch.buitenlampjes_stopcontact', name: 'Lichtsnoer' }, { entity: 'light.schuurtje_licht_schuurtje', name: 'Schuurtje' }] },
      ],
    },
    {
      type: 'energy', name: 'Energie', icon: 'bolt',
      power: 'sensor.hal_p1_meter_vermogen',
      electricity_today: 'sensor.hal_p1_meter_stroom_afgenomen_vandaag',
      gas_today: 'sensor.hal_gas_meter_gas_vandaag',
      // historie uit de HA-statistieken; voor de overstapdatum uit Greenchoice
      electricity_stats: ['sensor.hal_p1_meter_energie_import_tarief_1', 'sensor.hal_p1_meter_energie_import_tarief_2'],
      gas_stats: ['sensor.hal_gas_meter_gas'],
      history_before: { date: '2026-11-30', electricity: 'greenchoice:stroomverbruik', gas: 'greenchoice:gasverbruik' },
      devices: [
        { entity: 'sensor.keuken_wasmachine_vermogen', name: 'Wasmachine' },
        { entity: 'sensor.keuken_droger_vermogen', name: 'Droger' },
        { entity: 'sensor.ir_paneel_keuken_vermogen', name: 'IR-paneel keuken' },
        { entity: 'sensor.badkamer_badkamer_verwarming_plug_vermogen', name: 'Verwarming badkamer' },
        { entity: 'sensor.stekker_verwarming_vermogen', name: 'Verwarming stekker' },
        { entity: 'sensor.buitenlampjes_vermogen', name: 'Lichtsnoer tuin' },
        { entity: 'sensor.smart_switch_vermogen', name: 'Smart switch' },
      ],
      // notes: { changes: [...], away: [...] }   (persoonlijk; staat in de HA-config)
    },
    {
      type: 'weather', name: 'Weer', icon: 'cloud',
      weather: 'weather.thuis', temperature: 'sensor.buitentemperatuur',
      wind_speed: 'sensor.strand_windkracht', wind_kmh: 'sensor.strand_windsnelheid', wind_gust: 'sensor.strand_windstoten',
      wind_type: 'sensor.strand_windtype', wind_sea_angle: 'sensor.strand_windhoek_tov_zee', compass_image: '/local/egmond-kompas.png',
    },
    {
      type: 'sea', name: 'Zee', icon: 'wave',
      weather: 'weather.thuis',
      wind_speed: 'sensor.strand_windkracht', wind_kmh: 'sensor.strand_windsnelheid', wind_gust: 'sensor.strand_windstoten',
      wind_type: 'sensor.strand_windtype', wind_sea_angle: 'sensor.strand_windhoek_tov_zee', compass_image: '/local/egmond-kompas.png',
      tide_now: 'sensor.getij_waterstand_verwacht', tide_astro_now: 'sensor.getij_waterstand_astronomisch', tide_phase: 'sensor.getij_fase',
      tide_forecast: 'sensor.ijmuiden_buitenhaven_waterhoogte_verwacht', tide_astro_forecast: 'sensor.ijmuiden_buitenhaven_waterhoogte_berekend',
      high_water: 'sensor.ijmuiden_buitenhaven_verwacht_hoogwater', low_water: 'sensor.ijmuiden_buitenhaven_verwacht_laagwater',
      sea_temperature: 'sensor.ijmuiden_buitenhaven_temperatuur',
      webcams: [
        { name: 'Golfzang, boulevard', youtube: 'mI1Os7TFdGc', group: 'Zee' },
        { name: 'Bad Egmond', youtube: 'UVgQgjdHQzQ', group: 'Zee' },
        { name: 'Strandopgang', youtube: 'ZbosQLpsfRU', group: 'Drukte in het dorp' },
        { name: 'Pompplein', youtube: 'ITk70lBHSvI', group: 'Drukte in het dorp' },
      ],
    },
  ],
  // Kamers in de binnen-weergave: label met temperatuur en vocht
  rooms: {
    slaapkamer: { name: 'Slaapkamer' },
    kantoor: { name: 'Kantoor' },
    overloop: { name: 'Overloop', temperature: 'sensor.overloop_temperatuur_overloop_temperatuur', humidity: 'sensor.overloop_temperatuur_overloop_luchtvochtigheid' },
    woonkamer: { name: 'Woonkamer', temperature: 'sensor.woonkamer_temperatuur_kamer_temperatuur', humidity: 'sensor.woonkamer_temperatuur_kamer_luchtvochtigheid' },
    entree: { name: 'Hal', temperature: 'sensor.slaapkamer_temperatuur_slaapkamer_temperatuur' },
    keuken: { name: 'Keuken', temperature: 'sensor.keuken_temperatuur_keuken_temperatuur', humidity: 'sensor.keuken_temperatuur_keuken_luchtvochtigheid' },
    badkamer: { name: 'Badkamer', temperature: 'sensor.overloop_temperatuur_overloop_temperatuur_2', humidity: 'sensor.badkamer_luchtvochtigheid' },
  },
};

const WEATHER_NL = {
  'clear-night': 'Helder', cloudy: 'Bewolkt', fog: 'Mist', hail: 'Hagel', lightning: 'Onweer', 'lightning-rainy': 'Onweersbuien',
  partlycloudy: 'Half bewolkt', pouring: 'Stortregen', rainy: 'Regen', snowy: 'Sneeuw', 'snowy-rainy': 'Natte sneeuw', sunny: 'Zonnig', windy: 'Winderig', 'windy-variant': 'Winderig', exceptional: 'Uitzonderlijk',
};
const BIN_NL = { door: ['Dicht', 'Open'], window: ['Dicht', 'Open'], opening: ['Dicht', 'Open'], garage_door: ['Dicht', 'Open'], motion: ['Geen beweging', 'Beweging'], occupancy: ['Vrij', 'Bezet'], presence: ['Afwezig', 'Aanwezig'], moisture: ['Droog', 'Nat'] };
const STATE_NL = { on: 'Aan', off: 'Uit', locked: 'Op slot', unlocked: 'Open', open: 'Open', closed: 'Dicht', home: 'Thuis', not_home: 'Weg', unavailable: 'Niet beschikbaar', unknown: 'Onbekend', heat: 'Verwarmen', idle: 'Inactief', auto: 'Auto' };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d) => Number(v).toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: 0 });

class Huis3dCard extends HTMLElement {
  static getStubConfig() { return JSON.parse(JSON.stringify(DEMO)); }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._slide = 0;
    this._history = {};
  }

  setConfig(config) {
    if (config && config.remote && !config.__merged) {
      this._local = config;
      let cached = null; try { cached = JSON.parse(localStorage.getItem('huis3d-config') || 'null'); } catch (e) { /* */ }
      this._loadRemote();
      config = mergeCfg(cached || {}, config);
    }
    if (!config || !Array.isArray(config.slides) || !config.slides.length) {
      config = { ...DEMO, ...(config || {}), slides: (config && config.slides) || DEMO.slides };
    }
    if (!Array.isArray(config.pages)) config = { ...config, pages: config.pages === false ? [] : DEMO.pages };
    if (!config.pages.some((p) => p.type === 'house') && config.pages.length) config = { ...config, pages: [{ type: 'house', name: 'Huis', icon: 'home' }, ...config.pages] };
    this._config = config;
    this._page = 0;
    this._slide = Math.min(this._slide, config.slides.length - 1);
    this._built = false;
    if (this.isConnected) { this._build(); this._fit(); }
  }

  async _loadRemote() {
    const base = window.HUIS3D_BASE; if (!base) return;
    try {
      const r = await fetch(`${base}/dashboard.json`); if (!r.ok) return;
      const txt = await r.text(), remote = JSON.parse(txt);
      try { localStorage.setItem('huis3d-config', txt); } catch (e) { /* */ }
      this.setConfig({ ...mergeCfg(remote, this._local), __merged: true });
    } catch (e) { /* offline: bewaarde config blijft staan */ }
  }

  _personIds(cd) {
    if (cd.persons !== 'auto') return [].concat(cd.persons);
    const S = this._hass?.states || {};
    // alleen echte personen: met een tracker en een bekende status
    return Object.keys(S).filter((k) => k.startsWith('person.') && !['unknown', 'unavailable'].includes(S[k].state) && (S[k].attributes.device_trackers || []).length).sort();
  }

  set hass(hass) {
    this._hass = hass;
    const fid = this._config?.pages?.find((p) => p.type === 'flights')?.entity || 'sensor.flightradar24_current_in_area', fst = hass?.states?.[fid];
    if (fst && fst !== this._fst) { this._fst = fst; logFlights(fst.attributes.flights); }
    if (!this._built) { this._build(); this._fit(); }
    this._update();
    this._pageObj?.update();
    if (!this._fcSubbed) this._subForecast();
  }

  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 12 }; }

  connectedCallback() {
    if (!this._built && this._config) this._build();
    if (this._built && this._page) this._goPage(this._page, true);
    else this._scene?.start();
    this._clock = setInterval(() => this._tickClock(), 15000);
    if (!this._onFit) this._onFit = () => this._fit();
    window.addEventListener('resize', this._onFit); window.visualViewport?.addEventListener('resize', this._onFit);
    this._fit(); setTimeout(this._onFit, 300); setTimeout(this._onFit, 1500);
  }
  disconnectedCallback() {
    (this._fcUnsub || []).forEach((u) => { try { u(); } catch (e) { /* */ } }); this._fcUnsub = []; this._fcSubbed = false;
    this._scene?.stop();
    this._pageObj?.destroy(); this._pageObj = null;
    clearInterval(this._clock);
    if (this._onFit) { window.removeEventListener('resize', this._onFit); window.visualViewport?.removeEventListener('resize', this._onFit); }
  }

  // Kaart precies tot de onderrand van het scherm laten lopen (ook met kiosk-mode zonder header,
  // en op iPad waar 100vh niet klopt). Een vaste 'height' in de config gaat altijd voor.
  _fit() {
    if (!this._built || this._config?.height) return;
    const root = this.shadowRoot?.querySelector('.root'); if (!root) return;
    requestAnimationFrame(() => {
      const top = Math.max(0, root.getBoundingClientRect().top + (window.scrollY || 0));
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (vh > 0) root.style.setProperty('--h', Math.round(vh - top) + 'px');
    });
  }

  // ---------- opbouw ----------
  _build() {
    const c = this._config; if (!c) return;
    this._built = true;
    const h = c.height || 'calc(100dvh - var(--header-height, 56px))';
    this.shadowRoot.innerHTML = `
      <style>${STYLE}</style>
      <ha-card class="root" style="--h:${esc(h)}">
        <div class="bg"></div>
        ${c.pages.length > 1 ? `<div class="rail glass"><button class="rlogo${c.pages[0]?.type === 'house' ? ' active' : ''}" data-p="${c.pages.findIndex((p) => p.type === 'house')}" title="Home">${svg('home')}</button>${c.pages.map((p, i) => p.type === 'house' ? '' : `<button class="rb${i === 0 ? ' active' : ''}" data-p="${i}" title="${esc(p.name || '')}">${p.icon && String(p.icon).startsWith('mdi:') ? `<ha-icon icon="${esc(p.icon)}"></ha-icon>` : svg(p.icon || ({ house: 'home', lights: 'bulb', flights: 'plane', energy: 'bolt', weather: 'cloud', sea: 'wave' })[p.type] || 'grid')}<span>${esc(p.name || p.type)}</span></button>`).join('')}</div>` : ''}
        <div class="main${c.pages.length > 1 ? ' hasrail' : ''}">
        <div class="page house on">
        <div class="stage"></div>
        <div class="labels"><svg class="lines"></svg></div>
        <div class="ui">
          <header>
            <div class="brand">
              <div class="logo">${svg('home')}</div>
              <div><div class="title">${esc(c.title || 'Ons huis')}</div><div class="sub">${esc(c.subtitle || '')}</div></div>
            </div>
            <div class="navs"><nav>${c.slides.map((s, i) => `<button data-i="${i}">${s.icon && !String(s.icon).startsWith('mdi:') ? svg(s.icon) : (s.icon ? `<ha-icon icon="${esc(s.icon)}"></ha-icon>` : '')}<span>${esc(s.name || 'Slide ' + (i + 1))}</span></button>`).join('')}</nav>
            <nav class="io"><button data-io="0" class="active">${svg('home')}<span>Buiten</span></button><button data-io="1">${svg('door')}<span>Binnen</span></button></nav>
            <nav class="rot"><button class="rotb" title="Huis laten draaien of stilzetten"><span class="orb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="9.5" ry="4" opacity=".45"/><path d="M12 4.5l5 2.7v5.6l-5 2.7-5-2.7V7.2z"/><path d="M7 7.2l5 2.7 5-2.7 M12 9.9v5.6"/></svg><i class="dot"></i></span><span class="rtx"><b class="rl2">Draait</b><small>360°</small></span></button></nav></div>
            <div class="clock"><div class="time"></div><div class="date"></div></div>
          </header>
          <aside class="col left"></aside>
          <aside class="col right"></aside>
          <section class="hero"></section>
          <footer class="row bottom"></footer>
          
        </div>
        </div>
        <div class="page dash"></div>
        </div>
      </ha-card>`;
    const root = this.shadowRoot;
    root.querySelectorAll('nav button[data-i]').forEach((b) => b.addEventListener('click', () => this._go(+b.dataset.i)));
    root.querySelectorAll('nav.io button').forEach((b) => b.addEventListener('click', () => this._setInside(b.dataset.io === '1')));
    root.querySelectorAll('.rail .rb, .rail .rlogo').forEach((b) => b.addEventListener('click', () => this._goPage(+b.dataset.p)));
    root.querySelector('.rotb').addEventListener('click', () => this._setRotate(!this._rotate));
    this._buildLabels();
    // swipe tussen slides op de kaartjes-laag
    let sx = null;
    root.querySelector('.ui').addEventListener('touchstart', (e) => { if (e.target.closest('.glass') && !e.target.closest('.thermo, .row')) sx = e.touches[0].clientX; }, { passive: true });
    root.querySelector('.ui').addEventListener('touchend', (e) => {
      if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 60) this._go(this._slide + (dx < 0 ? 1 : -1));
    });

    try { this._thZone = +(localStorage.getItem('huis3d-thzone') || 0) || 0; } catch (e) { this._thZone = 0; }
    this._scene?.dispose();
    try {
      this._scene = new HouseScene(root.querySelector('.stage'));
      let saved = null; try { saved = localStorage.getItem('huis3d-rotate'); } catch (e) { /* geen opslag */ }
      this._setRotate(saved != null ? saved === '1' : c.auto_rotate !== false, true);
      this._scene.setView(this._viewOf(this._slide), true);
      if (this.isConnected) this._scene.start();
    } catch (err) {
      root.querySelector('.stage').innerHTML = `<div class="err">3D kon niet starten: ${esc(err.message)}</div>`;
    }
    this._renderSlide();
    this._tickClock();
  }

  // ---------- weerblok (samenvatting van het Weer-tabblad) ----------
  _wxCfg() { return this._config.pages.find((p) => p.type === 'weather') || { weather: 'weather.thuis' }; }
  async _subForecast() {
    if (this._fcSubbed || !this._hass) return;
    const id = this._wxCfg().weather; if (!id) return;
    this._fcSubbed = true; this._fc = { daily: this._st(id)?.attributes.forecast || [] }; this._fcUnsub = [];
    for (const type of ['hourly', 'daily']) {
      if (this._hass.demoForecast) { this._fc[type] = this._hass.demoForecast(type); continue; }
      try { this._fcUnsub.push(await this._hass.connection.subscribeMessage((m) => { this._fc[type] = m.forecast || []; this._update(); }, { type: 'weather/subscribe_forecast', forecast_type: type, entity_id: id })); } catch (e) { /* niet ondersteund */ }
    }
    this._update();
  }
  _updWeather(el) {
    const c = this._wxCfg(), st = this._st(c.weather), a = st?.attributes || {}, now = +this._now();
    const night = this._st(this._config.sun_entity || 'sun.sun')?.state === 'below_horizon';
    const t = Number(this._st(c.temperature)?.state ?? a.temperature);
    if (el.dataset.cond !== `${st?.state}${night}`) { el.dataset.cond = `${st?.state}${night}`; el.querySelector('.wsi').innerHTML = wx(st?.state, night); }
    el.querySelector('.wst .v').textContent = isNaN(t) ? '—' : nf(t, 1);
    const d0 = (this._fc?.daily || [])[0];
    el.querySelector('.wsc').textContent = `${WXN[st?.state] || st?.state || ''}${d0 ? ` · ${nf(d0.templow ?? d0.temperature, 0)}° / ${nf(d0.temperature, 0)}°` : ''}`;
    // wind
    const w = windInfo(this, c);
    el.querySelector('.wsa').innerHTML = w.deg != null ? `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="none" stroke="${w.color}" stroke-opacity=".55" stroke-width="2"/><g transform="rotate(${w.deg} 20 20)"><path d="M20 31 L14 13 L20 17 L26 13 Z" fill="${w.color}"/></g></svg>` : '';
    el.querySelector('.wswt b').textContent = w.b != null ? `${w.b} Bft${w.deg != null ? ' ' + dirName(w.deg) : ''}` : '—';
    el.querySelector('.wswt small').textContent = [w.kmh != null ? `${nf(w.kmh, 0)} km/u` : '', w.gust != null ? `stoten ${nf(w.gust, 0)}` : ''].filter(Boolean).join(' · ');
    const ty = el.querySelector('.wsty'); ty.textContent = w.type || ''; ty.style.color = w.color; ty.style.borderColor = w.color; ty.style.display = w.type ? '' : 'none';
    // komende uren
    const hrs = (this._fc?.hourly || []).filter((h) => Date.parse(h.datetime) > now).filter((_, i) => i % 2 === 0).slice(0, 5);
    el.querySelector('.wshr').innerHTML = hrs.map((h) => { const hh = new Date(h.datetime).getHours(); return `<div><span>${String(hh).padStart(2, '0')}</span>${wx(h.condition, hh < 8 || hh > 17)}<b>${nf(h.temperature, 0)}°</b></div>`; }).join('');
    // regen of zon
    const rain = (this._fc?.hourly || []).filter((h) => { const tt = Date.parse(h.datetime); return tt > now && tt < now + 12 * 3600e3 && (h.precipitation || 0) >= 0.2; });
    const cfg = this._hass?.config || {}, sun = sunTimes(now, cfg.latitude ?? 52.62, cfg.longitude ?? 4.63);
    const hm = (x) => new Date(x).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    const mp = moonPhase(now), ill = (1 - Math.cos(2 * Math.PI * mp)) / 2, dFull = ((0.5 - mp + 1) % 1) * 29.530588853;
    const moonTxt = `<span class="wmn">${moonSvg(mp, 7)} ${moonName(mp)} · ${Math.round(ill * 100)}% · volle maan ${new Date(now + dFull * 864e5).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' })}</span>`;
    const sunTxt = now < sun.rise ? `Zon op ${hm(sun.rise)}` : now < sun.set ? `Zon onder ${hm(sun.set)}` : `Zon op morgen ${hm(sun.rise + 864e5)}`;
    el.querySelector('.wsf').innerHTML = rain.length ? `<span class="rain">${svg('water')} Regen vanaf ${hm(Date.parse(rain[0].datetime))} · ${nf(rain.reduce((x, h) => x + (h.precipitation || 0), 0), 1)} mm</span><span>${sunTxt}</span>${moonTxt}` : `<span class="dry">${svg('sun')} Droog komende 12 uur</span><span>${sunTxt}</span>${moonTxt}`;
  }

  // ---------- huis laten draaien of stilzetten ----------
  _setRotate(on, init) {
    this._rotate = on;
    this._scene?.setAutoRotate(on);
    const b = this.shadowRoot.querySelector('.rotb'); if (b) { b.classList.toggle('on', on); b.querySelector('.rl2').textContent = on ? 'Draait' : 'Staat stil'; b.querySelector('small').textContent = on ? 'tik om te stoppen' : 'tik om te draaien'; }
    if (!init) { try { localStorage.setItem('huis3d-rotate', on ? '1' : '0'); } catch (e) { /* geen opslag */ } }
  }

  // ---------- pagina's in de linkerbalk ----------
  _goPage(i, force) {
    const c = this._config, p = c.pages[i]; if (!p) return;
    if (p.navigation_path) { history.pushState(null, '', p.navigation_path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); return; }
    if (i === this._page && !force) return;
    this._page = i;
    const root = this.shadowRoot;
    root.querySelectorAll('.rail .rb, .rail .rlogo').forEach((b) => b.classList.toggle('active', +b.dataset.p === i));
    this._pageObj?.destroy(); this._pageObj = null;
    const dash = root.querySelector('.page.dash'), house = root.querySelector('.page.house');
    if (p.type === 'house') {
      dash.classList.remove('on'); dash.innerHTML = ''; house.classList.add('on');
      if (this.isConnected) this._scene?.start();
    } else {
      this._scene?.stop(); house.classList.remove('on'); dash.classList.add('on'); dash.scrollTop = 0;
      this._pageObj = makePage(this, p, dash);
      this._pageObj?.render(); if (this._hass) this._pageObj?.update();
      this._tickClock();
    }
    root.querySelector('.root').dataset.page = p.type;
  }

  // ---------- binnen / buiten ----------
  _setInside(on, keepView) {
    this._inside = !!on;
    const root = this.shadowRoot;
    root.querySelectorAll('nav.io button').forEach((b) => b.classList.toggle('active', (b.dataset.io === '1') === this._inside));
    root.querySelector('.root').classList.toggle('inside', this._inside);
    this._scene?.setInterior(this._inside);
    if (!keepView) this._scene?.setView(this._inside ? 'interior' : this._viewOf(this._slide));
    if (this._scene) this._scene.onFrame = this._inside ? () => this._placeLabels() : null;
    this._updateLabels();
  }

  _roomCfg() { return this._config.rooms || DEMO.rooms; }

  _buildLabels() {
    const box = this.shadowRoot.querySelector('.labels');
    box.querySelectorAll('.rl').forEach((e) => e.remove());
    this._labels = {};
    for (const [id, rc] of Object.entries(this._roomCfg())) {
      const el = document.createElement('div'); el.className = 'rl';
      el.innerHTML = `<div class="rn">${esc(rc.name || id)}</div><div class="rv"></div>`;
      el.addEventListener('click', () => rc.temperature && this._moreInfo(rc.temperature));
      box.appendChild(el); this._labels[id] = el;
    }
  }

  _updateLabels() {
    if (!this._labels || !this._hass) return;
    for (const [id, rc] of Object.entries(this._roomCfg())) {
      const el = this._labels[id]; if (!el) continue;
      const parts = [];
      if (rc.temperature) { const f = this._fmt({ entity: rc.temperature, decimals: 1 }); if (f.raw != null) parts.push(`${f.v}°`); }
      if (rc.humidity) { const f = this._fmt({ entity: rc.humidity, decimals: 0 }); if (f.raw != null) parts.push(`${f.v}% vocht`); }
      const on = [].concat(this._config.lights?.[id] || []).some((e) => this._st(e)?.state === 'on');
      if (on) parts.push('licht aan');
      el.querySelector('.rv').textContent = parts.join(' · ');
      el.classList.toggle('lit', on);
    }
  }

  _placeLabels() {
    const sc = this._scene, root = this.shadowRoot; if (!sc || !this._labels) return;
    const W = sc.container.clientWidth, Hh = sc.container.clientHeight;
    const pts = sc.projectRooms().filter((p) => this._labels[p.id] && p.visible);
    const cx = pts.reduce((a, p) => a + p.x, 0) / Math.max(1, pts.length);
    const sides = { l: [], r: [] };
    pts.forEach((p) => sides[p.x < cx ? 'l' : 'r'].push(p));
    let svgs = '';
    const narrow = W < 700, off = narrow ? 70 : 150;
    for (const [k, arr] of Object.entries(sides)) {
      arr.sort((a, b) => a.y - b.y);
      let last = -1e9;
      for (const p of arr) {
        const el = this._labels[p.id], lw = el.offsetWidth || 120, lh = el.offsetHeight || 36;
        let y = Math.max(p.y - lh / 2 - 26, last + 8, 70); last = y + lh;
        let x = k === 'l' ? Math.max(8, p.x - off - lw) : Math.min(W - lw - 8, p.x + off);
        el.style.transform = `translate(${x | 0}px, ${y | 0}px)`; el.style.opacity = 1;
        const ex = k === 'l' ? x + lw : x, ey = y + lh - 3;
        svgs += `<line x1="${p.x | 0}" y1="${p.y | 0}" x2="${ex | 0}" y2="${ey | 0}"/><line x1="${ex | 0}" y1="${ey | 0}" x2="${(k === 'l' ? x : x + lw) | 0}" y2="${ey | 0}"/><circle cx="${p.x | 0}" cy="${p.y | 0}" r="3"/>`;
      }
    }
    for (const id of Object.keys(this._labels)) if (!pts.find((p) => p.id === id)) this._labels[id].style.opacity = 0;
    const svg = root.querySelector('.labels svg'); svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`); svg.innerHTML = svgs;
  }

  _viewOf(i) { return this._config.slides[i]?.view || (i === 0 ? 'house' : 'solar'); }

  _go(i) {
    const n = this._config.slides.length;
    i = ((i % n) + n) % n;
    if (i === this._slide) return;
    this._slide = i;
    if (this._inside && this._config.slides[i]?.solar) this._setInside(false, true);
    this._scene?.setView(this._inside ? 'interior' : this._viewOf(i));
    const ui = this.shadowRoot.querySelector('.ui');
    ui.classList.add('switching');
    setTimeout(() => { this._renderSlide(); this._update(); ui.classList.remove('switching'); }, 220);
  }

  _renderSlide() {
    const root = this.shadowRoot, s = this._config.slides[this._slide];
    root.querySelectorAll('nav button[data-i]').forEach((b, i) => b.classList.toggle('active', i === this._slide));
    root.querySelector('nav.io').classList.toggle('off', !!s.solar);
    const by = { left: [], right: [], bottom: [] };
    (s.cards || []).forEach((cd, idx) => (by[cd.position] || by.bottom).push({ cd, idx }));
    for (const pos of ['left', 'right', 'bottom']) {
      root.querySelector(`.${pos}`).innerHTML = by[pos].map(({ cd, idx }) => cd.thermostat ? thermoHTML(cd, idx, this._thZone || 0) : cd.climate ? climateHTML(cd, idx) : (pos === 'bottom' && s.bottom_style !== 'cards') ? chipHTML(cd, idx) : cd.summary === 'weather' ? `
        <div class="glass card wsum" data-idx="${idx}" tabindex="0">
          <div class="wsh"><span>${esc(cd.name || 'Weer')}</span><span class="wsgo">Weer ›</span></div>
          <div class="wsn"><div class="wsi"></div><div><div class="wst"><span class="v">—</span><span class="u">°C</span></div><div class="wsc"></div></div></div>
          <div class="wsw"><div class="wsa"></div><div class="wswt"><b></b><small></small><div class="wsty"></div></div></div>
          <div class="wshr"></div>
          <div class="wsf"></div>
        </div>` : cd.persons ? `
        <div class="glass card people" data-idx="${idx}">
          <div class="pname">${esc(cd.name || 'Wie is er thuis')}<span class="pcount"></span></div>
          <div class="plist">${this._personIds(cd).map((id) => `<button class="pp" data-e="${esc(id)}"><span class="av"></span><span class="pt2"><b></b><small></small></span></button>`).join('')}</div>
        </div>` : `
        <div class="glass card" data-idx="${idx}" tabindex="0">
          <div class="ic">${icon(cd.icon)}</div>
          <div class="txt">
            <div class="name">${esc(cd.name || cd.entity)}</div>
            <div class="val"><span class="v">—</span><span class="u"></span></div>
            <div class="sec"></div>
          </div>
          ${cd.bar_max ? '<div class="bar"><i></i></div>' : ''}
        </div>`).join('');
    }
    // vliegtuig boven het huis (alleen op de huis-slide met kaartjes rechts)
    const fpi = this._config.pages?.findIndex((p) => p.type === 'flights') ?? -1;
    if (fpi >= 0 && !s.solar && root.querySelector('.right')) {
      root.querySelector('.right').insertAdjacentHTML('beforeend', '<div class="glass card fover" tabindex="0" hidden></div>');
      root.querySelector('.card.fover').addEventListener('click', () => this._goPage(fpi));
    }
    const spi = this._config.pages?.findIndex((p) => p.type === 'sea' && p.tide_forecast) ?? -1;
    if (spi >= 0 && !s.solar && (root.querySelector('.right') || root.querySelector('.left'))) {
      const R = root.querySelector('.right'), ws = R?.querySelector('.card.wsum'), html = '<div class="glass card ftide" tabindex="0"></div>';
      if (ws) ws.insertAdjacentHTML('afterend', html); else (R || root.querySelector('.left')).insertAdjacentHTML('afterbegin', html);
      root.querySelector('.card.ftide').addEventListener('click', () => this._goPage(spi));
    }
    root.querySelectorAll('.card.people .pp').forEach((b) => b.addEventListener('click', () => this._moreInfo(b.dataset.e)));
    root.querySelectorAll('.card.wsum').forEach((el) => {
      const go = () => { const i = this._config.pages.findIndex((p) => p.type === 'weather'); if (i >= 0) this._goPage(i); else this._moreInfo(this._wxCfg().weather); };
      el.addEventListener('click', go); el.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    });
    root.querySelectorAll('.card.thermo').forEach((el) => bindThermo(this, el, s.cards[+el.dataset.idx]));
    root.querySelectorAll('.card.clim').forEach((el) => bindClimate(this, el, s.cards[+el.dataset.idx]));
    root.querySelectorAll('.row .chip').forEach((el) => {
      const cd = s.cards[+el.dataset.idx];
      el.addEventListener('click', () => {
        const pi = cd.page ? this._config.pages.findIndex((p) => p.type === cd.page) : -1;
        if (pi >= 0) this._goPage(pi); else if (cd.entity) this._moreInfo(cd.entity);
      });
    });
    root.querySelectorAll('.card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)').forEach((el) => {
      const cd = s.cards[+el.dataset.idx];
      const open = () => cd.entity && this._moreInfo(cd.entity);
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
    // hero voor zonne-slide
    const hero = root.querySelector('.hero');
    if (s.solar) {
      hero.innerHTML = `
        <div class="glass solarhero">
          <div><div class="gtitle">Opbrengst nu</div><div class="gauge">
            <svg viewBox="0 0 120 70"><path class="track" d="M10 62 A50 50 0 0 1 110 62"/><path class="arc" d="M10 62 A50 50 0 0 1 110 62" pathLength="100"/></svg>
            <div class="gval"><span class="v">—</span><span class="u">kW</span><div class="gl"></div></div>
          </div></div>
          <div class="spark">
            <div class="sl"><span>Vandaag</span><span class="peak"></span></div>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc857" stop-opacity=".55"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></linearGradient></defs><path class="area" fill="url(#sg)"/><path class="line"/><line class="now" y1="0" y2="80"/></svg>
            <div class="axis"><span>06</span><span>09</span><span>12</span><span>15</span><span>18</span><span>21</span></div>
          </div>
        </div>`;
      hero.querySelector('.solarhero').addEventListener('click', () => this._moreInfo(s.solar.power_entity));
      this._loadHistory(s.solar);
    } else hero.innerHTML = '';
    root.querySelector('.root').dataset.view = s.view || '';
  }

  // ---------- data ----------
  _st(id) { return id && this._hass?.states?.[id]; }

  _solarCfg() {
    const c = this._config, sc = c.slides.find((x) => x.solar)?.solar || c.solar;
    if (!sc) return null;
    const cfg = this._hass?.config || {};
    return { ...sc, peak: sc.peak_power || 1720, tilt: sc.tilt ?? 48, azimuth: sc.azimuth ?? 270, lat: sc.latitude ?? cfg.latitude ?? 52.62, lon: sc.longitude ?? cfg.longitude ?? 4.63 };
  }

  _solarNow() {
    const o = this._solarCfg(); if (!o) return null;
    const st = this._st(o.power_entity);
    if (st && !isNaN(Number(st.state))) {
      let w = Number(st.state); if (st.attributes.unit_of_measurement === 'kW') w *= 1000;
      return { w, estimate: false, o };
    }
    return { w: clearSkyPower(this._now(), o), estimate: true, o };
  }
  _now() { return this._hass?.demoNow ? this._hass.demoNow() : new Date(); }

  _fmtSource(cd) {
    const o = this._solarCfg();
    if (!o) return { v: '—', u: '', raw: null };
    const now = this._now(), pts = daySeries(now, o);
    const hm = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    switch (cd.source) {
      case 'solar_now': { const s = this._solarNow(); return s.w >= 1000 ? { v: nf(s.w / 1000, 2), u: 'kW', raw: s.w } : { v: nf(s.w, 0), u: 'W', raw: s.w, sec: s.estimate ? 'schatting, heldere lucht' : '' }; }
      case 'solar_today': { const tot = energy(pts), sofar = energy(pts, +now); return { v: nf(sofar, 2), u: 'kWh', raw: sofar, sec: `van ${nf(tot, 2)} kWh bij heldere lucht` }; }
      case 'solar_peak': { const pk = pts.reduce((a, p) => (p[1] > a[1] ? p : a), [0, 0]); return { v: nf(pk[1] / 1000, 2), u: 'kW', raw: pk[1], sec: pk[1] > 0 ? 'om ' + hm(pk[0]) : '' }; }
      case 'sun': {
        const sun = this._st(this._config.sun_entity || 'sun.sun');
        const p = sun?.attributes.elevation != null ? { alt: sun.attributes.elevation, az: sun.attributes.azimuth } : sunPos(now, o.lat, o.lon);
        const dirs = ['N', 'NNO', 'NO', 'ONO', 'O', 'OZO', 'ZO', 'ZZO', 'Z', 'ZZW', 'ZW', 'WZW', 'W', 'WNW', 'NW', 'NNW'];
        return p.alt > 0 ? { v: nf(p.alt, 0), u: '° hoog', raw: p.alt, sec: 'uit het ' + dirs[Math.round(p.az / 22.5) % 16] } : { v: 'Onder', u: '', raw: null, sec: 'panelen liggen op het westen' };
      }
      case 'solar_info': return { v: `${o.panels || 4} × ${Math.round(o.peak / (o.panels || 4))}`, u: 'Wp', raw: null, sec: `${nf(o.peak / 1000, 2)} kWp · westdak ${Math.round(o.tilt)}°` };
    }
    return { v: '—', u: '', raw: null };
  }

  _fmt(cd) {
    if (cd.source) return this._fmtSource(cd);
    const st = this._st(cd.entity);
    if (!st) return { v: '—', u: '', raw: null, sec: cd.entity ? 'niet gevonden' : '' };
    let raw = cd.attribute ? st.attributes[cd.attribute] : st.state;
    let unit = cd.unit ?? (cd.attribute ? '' : st.attributes.unit_of_measurement || '');
    const domain = cd.entity.split('.')[0];
    if (domain === 'weather' && !cd.attribute) {
      const t = st.attributes.temperature, u = st.attributes.temperature_unit || '°C';
      return { v: t != null ? nf(t, 1) : '—', u, raw: t, sec: WEATHER_NL[st.state] || st.state };
    }
    if (domain === 'binary_sensor' && !cd.attribute) {
      const map = BIN_NL[st.attributes.device_class] || BIN_NL[/deur|door/.test(cd.entity) ? 'door' : /beweging|motion|bezetting/.test(cd.entity) ? 'motion' : ''];
      if (map && (raw === 'on' || raw === 'off')) return { v: map[raw === 'on' ? 1 : 0], u: '', raw: null };
    }
    const n = Number(raw);
    if (raw !== '' && raw != null && !isNaN(n)) {
      let val = n, d = cd.decimals;
      if (unit === 'W' && Math.abs(n) >= 1000 && !cd.unit) { val = n / 1000; unit = 'kW'; }
      if (d == null) d = Math.abs(val) >= 100 ? 0 : Math.abs(val) < 1 && val !== 0 ? 2 : 1;
      return { v: nf(val, d), u: unit, raw: n };
    }
    return { v: STATE_NL[raw] || raw, u: '', raw: null };
  }

  _updTide() {
    const el = this.shadowRoot.querySelector('.card.ftide'); if (!el) return;
    const c = this._config.pages.find((p) => p.type === 'sea') || {}, now = +this._now(), num = (id) => { const v = Number(this._st(id)?.state); return isNaN(v) ? null : v; };
    const fc = fcPts(this._st(c.tide_forecast)); if (!fc.length) { el.innerHTML = '<div class="fo-h"><span>' + svg('wave') + ' Eb en vloed</span></div><div class="mrows"><div><span>Geen verwachting</span></div></div>'; return; }
    const key = `${fc.length}|${fc[0][0]}|${Math.floor(now / 3e5)}`; if (el.dataset.k === key) return; el.dataset.k = key;
    const cur = num(c.tide_now) ?? fc.reduce((a, p) => (Math.abs(p[0] - now) < Math.abs(a[0] - now) ? p : a))[1];
    const ahead = fc.find((p) => p[0] >= now + 30 * 6e4), rising = ahead ? ahead[1] > cur : null;
    const evs = []; for (const [id, hw] of [[c.high_water, true], [c.low_water, false]]) { const st = this._st(id), t = Date.parse(st?.attributes?.Expected_Peak_Time || ''); if (st && !isNaN(t)) evs.push({ t, v: num(id), hw }); }
    const ext = extremes(fc), nexts = (evs.length ? evs : ext.filter((e) => e.t > now)).sort((a, b) => a.t - b.t).slice(0, 2);
    const hm = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    // grafiekje: 6 uur terug tot 18 uur vooruit
    const x0 = now - 6 * 3600e3, x1 = now + 18 * 3600e3, pts = fc.filter((p) => p[0] >= x0 - 3600e3 && p[0] <= x1 + 3600e3);
    const W = 260, H = 40, vs = pts.map((p) => p[1]), lo = Math.min(...vs, cur), hi = Math.max(...vs, cur);
    const X = (t) => ((t - x0) / (x1 - x0)) * W, Y = (v) => 8 + (1 - (v - lo) / (hi - lo || 1)) * (H - 20);
    const line = pts.map((p) => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    const marks = ext.filter((e) => e.t > x0 && e.t < x1).map((e) => `<circle cx="${X(e.t).toFixed(1)}" cy="${Y(e.v).toFixed(1)}" r="2.4" fill="${e.hw ? '#ffc857' : '#9fb3c8'}"/><text x="${X(e.t).toFixed(1)}" y="${e.hw ? Y(e.v) - 5 : Y(e.v) + 11}" text-anchor="middle">${hm(e.t)}</text>`).join('');
    const chart = `<svg viewBox="0 0 ${W} ${H}" class="tsp" preserveAspectRatio="none"><polygon points="0,${H} ${line} ${W},${H}" fill="rgba(100,170,255,.13)"/><polyline points="${line}" fill="none" stroke="#7fb8ff" stroke-width="1.6"/>
      <line x1="${X(now)}" x2="${X(now)}" y1="0" y2="${H}" stroke="rgba(255,255,255,.35)" stroke-dasharray="2 2"/><circle cx="${X(now)}" cy="${Y(cur).toFixed(1)}" r="3.2" fill="#fff"/>${marks}</svg>`;
    el.innerHTML = `<div class="fo-h"><span>${svg('wave')} Eb en vloed</span><small>${rising == null ? '' : rising ? 'vloed · ' : 'eb · '}${Math.round(cur)} cm</small></div>${chart}
      <div class="tnx">${nexts.map((e) => `<div title="${e.hw ? 'Hoogwater' : 'Laagwater'}"><span class="${e.hw ? 'hw' : 'lw'}">${svg(e.hw ? 'up' : 'down')}</span><b>${hm(e.t)}</b></div>`).join('')}</div>`;
  }

  _updFlyover() {
    const el = this.shadowRoot.querySelector('.card.fover'); if (!el) return;
    const pc = this._config.pages.find((p) => p.type === 'flights') || {}, A = pc.audible_km || 5;
    const fl = (this._hass.states[pc.entity || 'sensor.flightradar24_current_in_area']?.attributes.flights || [])
      .filter((f) => f && !f.on_ground && slantKm(f) != null && slantKm(f) <= A).sort((a, b) => slantKm(a) - slantKm(b));
    const f = fl[0];
    el.hidden = false;
    if (!f) {
      const all = this._hass.states[pc.entity || 'sensor.flightradar24_current_in_area']?.attributes.flights || [];
      const d0 = new Date(this._now()); d0.setHours(0, 0, 0, 0);
      const log = Object.values(flightLog()).filter((e) => e.t >= +d0), over = log.filter((e) => logSlant(e) <= A).sort((a, b) => b.t - a.t);
      const low = over.filter((e) => e.h > 0).sort((a, b) => a.h - b.h)[0], last = over[0];
      const hm = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
      const key = `d|${over.length}|${log.length}|${all.length}|${last?.t}`;
      if (el.dataset.k === key) return; el.dataset.k = key;
      el.innerHTML = `<div class="fo-h"><span>${svg('plane')} Vliegtuigen vandaag</span><small>${all.filter((x) => !x.on_ground).length} in de buurt</small></div>
        <div class="mrows"><div><span>Boven het huis</span><b>${over.length} ${over.length === 1 ? 'vlucht' : 'vluchten'}</b></div><div><span>Laagste</span><b>${low ? low.h.toLocaleString('nl-NL') + ' m' : '—'}</b></div><div><span>Laatste</span><b>${last ? hm(last.t) + ' · ' + esc(last.n) : '—'}</b></div></div>`;
      return;
    }
    el.dataset.k = '';
    const alt = f.altitude != null ? Math.round(f.altitude * 0.3048) : null;
    el.innerHTML = `<div class="fo-h"><span>${svg('plane')} Nu boven het huis</span>${fl.length > 1 ? `<small>+${fl.length - 1}</small>` : ''}</div>
      <div class="fo-b"><i></i><div class="fo-t"><div class="fo-r"><b>${esc(f.flight_number || f.callsign || '—')}</b><span>${esc(f.airport_origin_code_iata || '?')} → ${esc(f.airport_destination_code_iata || '?')}</span></div>
      <small>${alt != null ? alt.toLocaleString('nl-NL') + ' m hoog · ' : ''}${(f.distance || 0).toLocaleString('nl-NL', { maximumFractionDigits: 1 })} km</small>
      ${planeName(f) ? `<em>${esc(planeName(f))}</em>` : ''}</div></div>`;
  }

  _update() {
    if (!this._built || !this._hass) return;
    const c = this._config, root = this.shadowRoot, s = c.slides[this._slide];
    this._updFlyover();
    this._updTide();
    // kaartjes
    if (s.cards?.some((cd) => cd.persons === 'auto' && root.querySelectorAll('.card.people .pp').length !== this._personIds(cd).length)) this._renderSlide();
    root.querySelectorAll('.card.people').forEach((el) => {
      let home = 0, n = 0;
      el.querySelectorAll('.pp').forEach((b) => {
        const st = this._st(b.dataset.e), a = st?.attributes || {}, isHome = st?.state === 'home';
        const name = a.friendly_name || b.dataset.e.split('.')[1].replace(/_/g, ' ');
        n++; if (isHome) home++;
        b.classList.toggle('home', isHome);
        const av = b.querySelector('.av');
        if (a.entity_picture) { if (av.dataset.p !== a.entity_picture) { av.dataset.p = a.entity_picture; av.style.backgroundImage = `url("${a.entity_picture}")`; av.textContent = ''; } }
        else av.textContent = name.charAt(0).toUpperCase();
        b.querySelector('b').textContent = name.charAt(0).toUpperCase() + name.slice(1);
        b.querySelector('small').textContent = !st ? 'onbekend' : isHome ? 'Thuis' : st.state === 'not_home' ? 'Weg' : (STATE_NL[st.state] || st.state);
      });
      el.querySelector('.pcount').textContent = n ? `${home} van ${n}` : '';
    });
    root.querySelectorAll('.card.wsum').forEach((el) => this._updWeather(el));
    root.querySelectorAll('.card.thermo').forEach((el) => updThermo(this, el, s.cards[+el.dataset.idx]));
    root.querySelectorAll('.card.clim').forEach((el) => updClimate(this, el, s.cards[+el.dataset.idx]));
    root.querySelectorAll('.row .chip').forEach((el) => this._updChip(el, s.cards[+el.dataset.idx]));
    root.querySelectorAll('.card:not(.people):not(.wsum):not(.thermo):not(.clim):not(.fover):not(.ftide)').forEach((el) => {
      const cd = s.cards[+el.dataset.idx], f = this._fmt(cd);
      el.querySelector('.v').textContent = f.v;
      el.querySelector('.u').textContent = f.u;
      let sec = f.sec || '';
      if (cd.secondary) { const s2 = this._st(cd.secondary); if (s2 && cd.secondary.startsWith('weather.')) sec = WEATHER_NL[s2.state] || s2.state; else { const f2 = this._fmt({ entity: cd.secondary }); sec = `${f2.v}${f2.u ? ' ' + f2.u : ''}`; } }
      el.querySelector('.sec').textContent = sec;
      const st = this._st(cd.entity);
      el.classList.toggle('alert', !!st && (['unlocked', 'open'].includes(st.state) || (/^binary_sensor\..*(deur|door|raam|window)/.test(cd.entity) && st.state === 'on')));
      const bar = el.querySelector('.bar i');
      if (bar) bar.style.width = `${Math.max(0, Math.min(100, ((f.raw || 0) / cd.bar_max) * 100))}%`;
    });
    // nacht/dag
    const sun = this._st(c.sun_entity || 'sun.sun');
    const night = c.night === true || (c.night !== false && sun?.state === 'below_horizon');
    if (night !== this._night) { this._night = night; root.querySelector('.root').classList.toggle('night', night); }
    if (this._scene && this._scene.night !== night) this._scene.setNight(night);
    const so = this._solarCfg() || { lat: this._hass.config?.latitude ?? 52.62, lon: this._hass.config?.longitude ?? 4.63 };
    const sp = sun?.attributes.elevation != null ? { alt: sun.attributes.elevation, az: sun.attributes.azimuth } : sunPos(this._now(), so.lat, so.lon);
    this._scene?.setSunPosition(sp.az, sp.alt);
    this._scene?.setSky(sp, moonPos(this._now(), so.lat, so.lon));
    // lampen per ruimte
    const lv = {};
    for (const [room, ids] of Object.entries(c.lights || {})) {
      let best = 0;
      for (const id of [].concat(ids)) {
        const st = this._st(id);
        if (st?.state === 'on') best = Math.max(best, st.attributes.brightness != null ? Math.max(0.25, st.attributes.brightness / 255) : 1);
      }
      lv[room] = best;
    }
    this._scene?.setRoomLights(lv);
    this._updateLabels();
    // zonnepanelen
    const sn = this._solarNow();
    if (sn) {
      const peak = sn.o.peak, w = sn.w;
      this._scene?.setSolar(w / peak);
      const hero = root.querySelector('.solarhero');
      if (hero) {
        hero.querySelector('.gval .v').textContent = nf(w / 1000, 2);
        hero.querySelector('.arc').style.strokeDasharray = `${Math.min(100, (w / peak) * 100)} 100`;
        hero.querySelector('.gl').textContent = sn.estimate ? 'schatting bij heldere lucht' : `${Math.round((w / peak) * 100)}% van piekvermogen`;
      }
    }
  }

  async _loadHistory(sc) {
    const id = sc?.power_entity;
    if (!id || !this._st(id)) { const o = this._solarCfg(); if (o) this._drawSpark(daySeries(this._now(), o), true); return; }
    const now = Date.now();
    const cached = this._history[id];
    let pts = cached && now - cached.ts < 5 * 60e3 ? cached.pts : null;
    if (!pts) {
      pts = [];
      const start = new Date(); start.setHours(0, 0, 0, 0);
      try {
        if (this._hass?.callApi) {
          const res = await this._hass.callApi('GET', `history/period/${start.toISOString()}?filter_entity_id=${encodeURIComponent(id)}&minimal_response&no_attributes`);
          const arr = (res && res[0]) || [];
          const kw = this._st(id)?.attributes.unit_of_measurement === 'kW';
          pts = arr.map((p) => [new Date(p.last_changed || p.lu * 1000).getTime(), (Number(p.state || p.s) || 0) * (kw ? 1000 : 1)]).filter((p) => !isNaN(p[1]));
        } else if (this._hass?.demoHistory) pts = this._hass.demoHistory(id);
      } catch (e) { pts = this._hass?.demoHistory ? this._hass.demoHistory(id) : []; }
      this._history[id] = { ts: now, pts };
    }
    this._drawSpark(pts);
  }

  _drawSpark(pts, estimate) {
    const el = this.shadowRoot.querySelector('.spark'); if (!el) return;
    const d0 = this._now(); d0.setHours(6, 0, 0, 0); const t0 = d0.getTime(), t1 = t0 + 15 * 3600e3;
    el.querySelector('.sl span').textContent = estimate ? 'Vandaag, heldere lucht' : 'Vandaag';
    const max = Math.max(1, ...pts.map((p) => p[1]));
    const X = (t) => ((t - t0) / (t1 - t0)) * 300, Y = (v) => 76 - (v / max) * 70;
    const ps = pts.filter((p) => p[0] >= t0 && p[0] <= t1);
    if (ps.length < 2) { el.querySelector('.line').setAttribute('d', ''); el.querySelector('.area').setAttribute('d', ''); el.querySelector('.peak').textContent = 'nog geen data'; return; }
    const line = ps.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ');
    el.querySelector('.line').setAttribute('d', line);
    el.querySelector('.area').setAttribute('d', `${line} L${X(ps[ps.length - 1][0]).toFixed(1)} 80 L${X(ps[0][0]).toFixed(1)} 80 Z`);
    const nx = X(+this._now()); const nl = el.querySelector('.now'); nl.setAttribute('x1', nx); nl.setAttribute('x2', nx);
    el.querySelector('.peak').textContent = `piek ${nf(max / 1000, 2)} kW`;
  }

  // ---------- chips onderaan ----------
  _lightIds() {
    const lp = this._config.pages.find((p) => p.type === 'lights');
    if (lp) return (lp.rooms || []).flatMap((r) => (r.lights || []).map((l) => (typeof l === 'string' ? l : l.entity)));
    return Object.values(this._config.lights || {}).flat();
  }
  _updChip(el, cd) {
    const vis = chipVisible(this, cd);
    el.style.display = vis ? '' : 'none'; if (!vis) return;
    let v, name = cd.name || '', tone = '';
    if (cd.source === 'lights_on') {
      const ids = this._lightIds(), on = ids.filter((id) => this._st(id)?.state === 'on').length;
      v = on ? `${on} aan` : 'Alles uit'; tone = on ? 'warm' : 'dim';
    } else {
      const f = this._fmt(cd); v = `${f.v}${f.u ? ' ' + f.u : ''}`;
      if (cd.export_name && f.raw != null && f.raw < 0) { name = cd.export_name; v = `${this._fmt({ ...cd }).v.replace('-', '')}${f.u ? ' ' + f.u : ''}`; tone = 'green'; }
      else if (cd.warn_above != null && f.raw != null && f.raw > cd.warn_above) tone = 'hot';
      const st = this._st(cd.entity);
      if (st && /^binary_sensor\./.test(cd.entity) && st.state === 'on') tone = 'alert';
    }
    el.querySelector('b').textContent = v;
    el.querySelector('small').textContent = name;
    el.dataset.tone = tone || cd.tone || '';
  }

  _moreInfo(entityId) {
    const ev = new Event('hass-more-info', { bubbles: true, composed: true });
    ev.detail = { entityId };
    this.dispatchEvent(ev);
  }

  _tickClock() {
    const r = this.shadowRoot; if (!r.querySelector('.time')) return;
    const d = new Date();
    r.querySelectorAll('.time').forEach((e) => { e.textContent = d.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }); });
    r.querySelectorAll('.date').forEach((e) => { e.textContent = d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }); });
    if (this._pageObj && this._hass) this._pageObj.update();
    const s = this._config?.slides[this._slide];
    if (s?.solar) this._loadHistory(s.solar);
  }
}

// Config uit GitHub (basis) + lokale HA-config (persoonlijke aanvullingen gaan voor)
function mergeCfg(remote, local) {
  const { remote: _r, type: _t, page_overrides: po, __merged: _m, ...rest } = local || {};
  const out = { ...remote, ...rest };
  if (po && Array.isArray(out.pages)) out.pages = out.pages.map((p) => (po[p.type] ? { ...p, ...po[p.type] } : p));
  return out;
}

function svg(name) {
  const p = ICONS[name] || ICONS.home;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p.split(' M').map((d, i) => `<path d="${i ? 'M' + d : d}"/>`).join('')}</svg>`;
}
function icon(name) {
  if (name && String(name).startsWith('mdi:')) return `<ha-icon icon="${esc(name)}"></ha-icon>`;
  return svg(name);
}

const STYLE = `
:host { display:block; }
.root { display:block; position:relative; height:var(--h); min-height:560px; overflow:hidden; border-radius:var(--ha-card-border-radius,20px); border:none; color:#f3f5f9;
  font-family: var(--paper-font-body1_-_font-family, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif); background:#0a0b0e; }
.bg { position:absolute; inset:0; background: radial-gradient(120% 90% at 50% 30%, #262a31 0%, #15171b 48%, #08090b 100%); transition: background 1s; }
.night .bg { background: radial-gradient(120% 90% at 50% 30%, #1c1f25 0%, #0f1114 50%, #050607 100%); }
.stage { position:absolute; inset:0; }
.main { position:absolute; inset:0; } .main.hasrail { left:92px; }
.page { position:absolute; inset:0; } .page.house { display:none; } .page.house.on { display:block; }
.hasrail .logo { display:none; }
.rail { position:absolute; left:14px; top:14px; bottom:14px; width:68px; z-index:3; display:flex; flex-direction:column; align-items:center; gap:8px; padding:12px 0; box-sizing:border-box; border-radius:22px; }
.rlogo { all:unset; cursor:pointer; box-sizing:border-box; width:46px; height:46px; border-radius:14px; display:grid; place-items:center; color:#ffc857; background: rgba(255,200,87,.08); border:1px solid rgba(255,200,87,.22); margin-bottom:10px; transition: all .2s; }
.rlogo:hover { background: rgba(255,200,87,.14); } .rlogo.active { background: rgba(255,200,87,.16); border-color: rgba(255,200,87,.55); box-shadow: 0 0 16px rgba(255,200,87,.25); }
.rlogo svg { width:22px; height:22px; }
.rb { all:unset; cursor:pointer; width:56px; padding:10px 0 8px; border-radius:14px; display:flex; flex-direction:column; align-items:center; gap:5px; font-size:11px; color:#c9d0dc; transition: background .2s, color .2s, box-shadow .2s; }
.rb svg, .rb ha-icon { width:22px; height:22px; --mdc-icon-size:22px; }
.rb:hover { background: rgba(255,255,255,.08); color:#fff; }
.rb.active { color:#fff; background: rgba(255,255,255,.12); box-shadow: 0 0 0 1px rgba(255,255,255,.22); }
.stage canvas { touch-action:none; cursor:grab; }
.stage canvas:active { cursor:grabbing; }
.err { padding:80px 24px; text-align:center; opacity:.8; }
.ui { position:absolute; inset:0; display:grid; pointer-events:none; padding:18px; gap:14px;
  grid-template-columns: minmax(200px, 250px) 1fr minmax(200px, 250px);
  grid-template-rows: auto 1fr auto; grid-template-areas: "head head head" "left mid right" "left bottom right"; transition: opacity .22s; }
.ui.switching .col, .ui.switching .row, .ui.switching .hero { opacity:0; transform: translateY(6px); }
.col, .row, .hero { transition: opacity .25s, transform .25s; }
.glass { pointer-events:auto; background: rgba(20,22,26,.55); border:1px solid rgba(255,255,255,.09); border-radius:18px;
  backdrop-filter: blur(16px) saturate(140%); -webkit-backdrop-filter: blur(16px) saturate(140%); box-shadow: 0 10px 30px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06); }
header { grid-area:head; display:flex; align-items:center; justify-content:space-between; gap:16px; }
.brand { display:flex; align-items:center; gap:12px; pointer-events:auto; }
.logo { width:40px; height:40px; border-radius:12px; display:grid; place-items:center; color:#ffc857; background: rgba(255,200,87,.12); border:1px solid rgba(255,200,87,.35); }
.logo svg { width:22px; height:22px; }
.title { font-size:22px; font-weight:600; letter-spacing:.2px; }
.sub { font-size:12.5px; opacity:.7; margin-top:2px; }
nav { display:flex; gap:6px; padding:5px; pointer-events:auto; background: rgba(20,22,26,.55); border:1px solid rgba(255,255,255,.09); border-radius:16px; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
nav button { all:unset; cursor:pointer; display:flex; align-items:center; gap:8px; padding:9px 16px; border-radius:12px; font-size:14px; color:#d6dbe5; transition: background .2s, color .2s, box-shadow .2s; }
nav button svg, nav button ha-icon { width:18px; height:18px; --mdc-icon-size:18px; }
nav button:hover { background: rgba(255,255,255,.08); }
nav button.active { color:#fff; background: rgba(255,255,255,.12); box-shadow: 0 0 0 1px rgba(255,255,255,.22); }
.clock { text-align:right; pointer-events:auto; }
.time { font-size:24px; font-weight:600; font-variant-numeric: tabular-nums; }
.date { font-size:12.5px; opacity:.7; text-transform:capitalize; }
.col { display:flex; flex-direction:column; gap:12px; justify-content:center; }
.left { grid-area:left; } .right { grid-area:right; }
.row { grid-area:bottom; display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
.row .card { flex: 1 1 170px; max-width: 240px; }
.card { position:relative; display:flex; gap:12px; align-items:center; padding:14px 16px; cursor:pointer; transition: transform .2s, background .2s; outline:none; }
.card:hover, .card:focus-visible { transform: translateY(-2px); background: rgba(34,37,43,.7); }
.card .ic { flex:none; width:38px; height:38px; border-radius:12px; display:grid; place-items:center; background: rgba(255,255,255,.1); color:#ffd27a; }
.card .ic svg { width:21px; height:21px; } .card .ic ha-icon { --mdc-icon-size:21px; }
.card .txt { min-width:0; }
.card .name { font-size:12.5px; opacity:.75; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.card .val { display:flex; align-items:baseline; gap:4px; margin-top:2px; }
.card .v { font-size:22px; font-weight:600; font-variant-numeric: tabular-nums; }
.card .u { font-size:13px; opacity:.7; }
.card .sec { font-size:12px; opacity:.6; margin-top:1px; min-height:0; }
.card .sec:empty { display:none; }
.card .bar { position:absolute; left:16px; right:16px; bottom:8px; height:3px; border-radius:2px; background: rgba(255,255,255,.12); overflow:hidden; }
.card .bar i { display:block; height:100%; width:0; background: linear-gradient(90deg,#ffc857,#ff9f43); border-radius:2px; transition: width .8s; }
.card.alert .ic { color:#ff8a7a; background: rgba(255,110,90,.16); }
.hero { grid-area: mid; display:flex; align-items:flex-end; justify-content:center; pointer-events:none; }
.solarhero { display:flex; gap:22px; align-items:center; padding:14px 20px; cursor:pointer; }
.gauge { position:relative; width:170px; height:104px; }
.gtitle { font-size:12.5px; opacity:.75; text-align:center; margin-bottom:2px; }
.gauge svg { width:170px; height:92px; }
.gauge path { fill:none; stroke-width:9; stroke-linecap:round; }
.gauge .track { stroke: rgba(255,255,255,.13); }
.gauge .arc { stroke:#ffc857; stroke-dasharray: 0 100; transition: stroke-dasharray 1s; filter: drop-shadow(0 0 6px rgba(255,200,87,.6)); }
.gval { position:absolute; left:0; right:0; bottom:0; text-align:center; }
.gval .v { font-size:28px; font-weight:650; font-variant-numeric: tabular-nums; } .gval .u { font-size:13px; opacity:.7; margin-left:3px; }
.gl { font-size:11.5px; opacity:.65; }
.spark { width:300px; }
.sl { display:flex; justify-content:space-between; font-size:12.5px; opacity:.75; margin-bottom:4px; }
.spark svg { width:300px; height:80px; display:block; }
.spark .line { fill:none; stroke:#ffc857; stroke-width:2; vector-effect: non-scaling-stroke; }
.spark .now { stroke: rgba(255,255,255,.35); stroke-dasharray: 3 3; vector-effect: non-scaling-stroke; }
.axis { display:flex; justify-content:space-between; font-size:10.5px; opacity:.5; margin-top:3px; }
.navs { display:flex; gap:8px; align-items:center; pointer-events:auto; }
.rotb { padding:6px 14px 6px 6px !important; gap:10px !important; }
.orb { position:relative; width:32px; height:32px; border-radius:10px; display:grid; place-items:center; background: rgba(255,255,255,.08); color:#aab3c2; transition: background .3s, color .3s, box-shadow .3s; }
.orb svg { width:20px; height:20px; transition: transform .3s; }
.orb .dot { position:absolute; right:-2px; top:-2px; width:8px; height:8px; border-radius:50%; background:#6c7686; border:2px solid #17191d; transition: background .3s, box-shadow .3s; }
.rotb.on .orb { background: rgba(255,255,255,.14); color:#fff; box-shadow: 0 0 0 1px rgba(255,255,255,.25); }
.rotb.on .orb svg { animation: spin360 7s linear infinite; }
.rotb.on .orb .dot { background:#5fd08f; box-shadow: 0 0 8px #5fd08f; }
@keyframes spin360 { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
.rtx { display:flex; flex-direction:column; line-height:1.15; text-align:left; } .rtx b { font-size:13.5px; font-weight:600; min-width:68px; } .rtx small { font-size:10.5px; opacity:.55; }
@media (prefers-reduced-motion: reduce) { .rotb.on .orb svg { animation:none; } }
.card.wsum { flex-direction:column; align-items:stretch; gap:10px; padding:14px 16px; }
.wsh { display:flex; justify-content:space-between; font-size:12.5px; opacity:.75; } .wsgo { opacity:.7; font-size:12px; }
.wsn { display:flex; align-items:center; gap:10px; } .wsi .wx { width:54px; height:54px; display:block; }
.wst { display:flex; align-items:baseline; gap:3px; } .wst .v { font-size:30px; font-weight:300; letter-spacing:-.02em; line-height:1; } .wst .u { font-size:13px; opacity:.6; }
.wsc { font-size:12.5px; opacity:.75; margin-top:3px; }
.wsw { display:flex; align-items:center; gap:9px; padding-top:10px; border-top:1px solid rgba(255,255,255,.08); }
.wsa svg { width:30px; height:30px; display:block; } .wswt { display:flex; flex-direction:column; flex:1; min-width:0; } .wswt b { font-size:14px; font-weight:600; white-space:nowrap; } .wswt small { font-size:11.5px; opacity:.6; white-space:nowrap; }
.wsty { align-self:flex-start; margin-top:4px; font-size:10.5px; padding:1px 8px; border-radius:20px; border:1px solid; white-space:nowrap; text-transform:capitalize; }
.wshr { display:flex; justify-content:space-between; padding-top:8px; border-top:1px solid rgba(255,255,255,.08); }
.wshr:empty { display:none; } .wshr div { display:flex; flex-direction:column; align-items:center; font-size:11.5px; gap:1px; } .wshr span { opacity:.55; font-size:10.5px; } .wshr .wx { width:26px; height:26px; } .wshr b { font-weight:600; }
.wsf { display:flex; flex-direction:column; gap:3px; font-size:11.5px; opacity:.85; flex-wrap:nowrap; } .wsf span { display:flex; align-items:center; gap:5px; } .wsf svg { width:14px; height:14px; } .wsf .rain { color:#8cc4ff; } .wsf .dry { color:#ffd27a; }
.card.people { flex-direction:column; align-items:stretch; gap:8px; cursor:default; }
.card.people:hover { transform:none; }
.fo-d { display:grid; grid-template-columns: repeat(3, 1fr); gap:6px; } .fo-d div { display:flex; flex-direction:column; padding:7px 9px; border-radius:11px; background: rgba(255,255,255,.05); min-width:0; } .fo-d b { font-size:15px; font-weight:600; white-space:nowrap; color:#ffd88a; font-variant-numeric: tabular-nums; } .fo-d small { font-size:11px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mrows { display:flex; flex-direction:column; gap:5px; } .mrows div { display:flex; justify-content:space-between; align-items:baseline; gap:10px; font-size:12.5px; } .mrows span { opacity:.6; } .mrows b { font-weight:600; color:#ffd88a; font-variant-numeric: tabular-nums; white-space:nowrap; }
.card.ftide { flex-direction:column; align-items:stretch; gap:6px; padding-top:11px; padding-bottom:11px; cursor:pointer; } .tnx { display:grid; grid-template-columns:1fr 1fr; gap:8px; } .tnx div { display:flex; justify-content:space-between; align-items:baseline; font-size:12px; padding:4px 8px; border-radius:9px; background: rgba(255,255,255,.05); } .tnx span { display:flex; } .tnx span svg { width:15px; height:15px; stroke-width:2.2; } .tnx .hw { color:#7fb8ff; } .tnx .lw { color:#9fb3c8; opacity:.8; } .tnx b { color:#ffd88a; font-weight:600; font-variant-numeric: tabular-nums; }
.tsp { width:100%; height:40px; display:block; overflow:visible; } .tsp text { font-size:8.5px; fill:rgba(255,255,255,.6); font-family:inherit; }
.wsf .wmn { opacity:.9; } .wsf .wmn svg { width:14px; height:14px; flex:none; }
.card.fover { flex-direction:column; align-items:stretch; gap:8px; cursor:pointer; animation: foin .5s ease; } .card.fover[hidden] { display:none; }
@keyframes foin { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform:none; } }
.fo-h { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; opacity:.75; } .fo-h span { display:flex; align-items:center; gap:6px; } .fo-h svg { width:15px; height:15px; color:#ffc857; } .fo-h small { opacity:.7; }
.fo-b { display:flex; gap:10px; padding:9px 11px; border-radius:12px; background: rgba(255,255,255,.06); } .fo-b > i { width:5px; border-radius:3px; background:#ffc857; flex:none; }
.fo-t { display:flex; flex-direction:column; gap:2px; min-width:0; flex:1; } .fo-r { display:flex; justify-content:space-between; gap:10px; } .fo-r b { font-size:16px; } .fo-r span { opacity:.8; font-size:13px; }
.fo-t small { font-size:12px; opacity:.6; } .fo-t em { font-style:normal; font-size:12.5px; color:#ffd88a; }
.pname { font-size:12.5px; opacity:.75; display:flex; justify-content:space-between; } .pcount { opacity:.8; }
.plist { display:flex; gap:8px; }
.pp { all:unset; cursor:pointer; flex:1; min-width:0; display:flex; align-items:center; gap:8px; padding:6px 8px; border-radius:12px; background: rgba(255,255,255,.06); transition: background .2s; }
.pp:hover { background: rgba(255,255,255,.12); }
.av { position:relative; flex:none; width:30px; height:30px; border-radius:50%; display:grid; place-items:center; font-weight:600; font-size:13px; background: rgba(255,255,255,.12) center/cover; color:#cfd6e2; box-shadow: 0 0 0 2px rgba(255,255,255,.15); opacity:.6; filter: grayscale(.8); }
.pp.home .av { opacity:1; filter:none; background-color: rgba(90,200,140,.25); color:#bff2d5; box-shadow: 0 0 0 2px #5fd08f, 0 0 12px rgba(95,208,143,.45); }
.pt2 { display:flex; flex-direction:column; min-width:0; } .pt2 b { font-size:14px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .pt2 small { font-size:11.5px; opacity:.65; }
.pp.home small { color:#8fe3b2; opacity:1; }
nav.io.off { display:none; }
.labels { position:absolute; inset:0; pointer-events:none; opacity:0; transition: opacity .4s; }
.inside .labels { opacity:1; }
.labels svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.labels line { stroke: rgba(255,255,255,.7); stroke-width:1; }
.labels circle { fill:#fff; }
.rl { position:absolute; left:0; top:0; pointer-events:auto; cursor:pointer; padding:2px 0 6px; color:#fff; text-shadow: 0 1px 8px rgba(0,0,0,.6); transition: opacity .3s; white-space:nowrap; }
.rn { font-size:13px; font-weight:600; letter-spacing:.12em; text-transform:uppercase; }
.rv { font-size:12.5px; opacity:.8; font-variant-numeric: tabular-nums; }
.rv:empty { display:none; }
.rl.lit .rn::after { content:''; display:inline-block; width:7px; height:7px; border-radius:50%; background:#ffc857; margin-left:7px; vertical-align:middle; box-shadow:0 0 8px #ffc857; }
.inside .col.left, .inside .col.right { visibility:hidden; }
.hint { position:absolute; left:50%; bottom:6px; transform:translateX(-50%); font-size:11px; opacity:.35; white-space:nowrap; }

.ui { grid-template-columns: minmax(220px, 268px) 1fr minmax(220px, 268px); }
/* ---------- thermostaat ---------- */
.card.thermo { flex-direction:column; align-items:stretch; gap:8px; cursor:default; padding:14px 14px 12px; --glow:transparent; }
.card.thermo:hover { transform:none; background: rgba(20,22,26,.55); }
.thh { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; } .thn { opacity:.75; }
.thpw { all:unset; cursor:pointer; width:28px; height:28px; border-radius:9px; display:grid; place-items:center; color:#8d97a8; background: rgba(255,255,255,.06); transition: all .25s; }
.thpw svg { width:15px; height:15px; } .thpw.on { color:#ffb36b; background: rgba(255,160,90,.14); box-shadow: 0 0 0 1px rgba(255,160,90,.35); }
.thz { display:flex; gap:2px; padding:2px; border-radius:11px; background: rgba(255,255,255,.06); }
.thz button { all:unset; cursor:pointer; flex:1; text-align:center; font-size:11.5px; padding:5px 6px; border-radius:9px; opacity:.65; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; transition: all .2s; }
.thz button.on { opacity:1; background: rgba(255,255,255,.13); }
.dialw { position:relative; width:100%; max-width:216px; margin:0 auto; aspect-ratio:1; }
.dialw::before { content:''; position:absolute; inset:22%; border-radius:50%; background: radial-gradient(circle, var(--glow) 0%, transparent 70%); opacity:.1; transition: background .6s; pointer-events:none; }
.dial { position:absolute; inset:0; width:100%; height:100%; overflow:visible; touch-action:none; }
.dial .tks line { stroke: rgba(255,255,255,.14); stroke-width:1; stroke-linecap:round; }
.dial .trk { fill:none; stroke: rgba(255,255,255,.07); stroke-width:7; stroke-linecap:round; }
.dial .val { fill:none; stroke: var(--arc, #ff9f5a); stroke-width:7; stroke-linecap:round; stroke-dasharray:0 100; transition: stroke-dasharray .35s ease; }
.dial .hit { fill:none; stroke:transparent; stroke-width:44; cursor:pointer; }
.dial .knob { fill:#fff; stroke: rgba(20,26,38,.85); stroke-width:3; filter: drop-shadow(0 2px 6px rgba(0,0,0,.45)); cursor:grab; transition: cx .35s ease, cy .35s ease; }
.dial .cur { fill: rgba(255,255,255,.75); }
.thermo.drag .val, .thermo.drag .knob { transition:none; } .thermo.drag .knob { cursor:grabbing; }
.thermo.off .val { opacity:.18; } .thermo.off .knob { opacity:.5; }
.dc { position:absolute; inset:28% 18% 26%; display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; text-align:center; }
.dl { font-size:10.5px; letter-spacing:.14em; text-transform:uppercase; opacity:.55; }
.dt { display:flex; align-items:flex-start; line-height:1; margin:3px 0 4px; } .dv { font-size:44px; font-weight:250; letter-spacing:-.03em; font-variant-numeric: tabular-nums; } .du { font-size:14px; opacity:.55; margin-top:5px; margin-left:2px; }
.dn { display:flex; flex-direction:column; align-items:center; gap:2px; font-size:11.5px; opacity:.8; } .dn b { font-weight:600; }
.dn .act { font-size:10.5px; padding:1px 8px; border-radius:20px; background: rgba(255,255,255,.08); } .dn .act.heating { color:#ffb36b; background: rgba(255,150,80,.16); }
.thb { all:unset; cursor:pointer; position:absolute; bottom:3%; width:34px; height:34px; border-radius:50%; display:grid; place-items:center; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.12); transition: background .2s; }
.thb:hover { background: rgba(255,255,255,.16); } .thb:active { transform: scale(.94); } .thb svg { width:16px; height:16px; }
.thb.minus { left:16%; } .thb.plus { right:16%; }
.thp { display:flex; gap:6px; }
.thp button { all:unset; cursor:pointer; flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; padding:8px 2px 7px; border-radius:12px; font-size:11.5px; color:#c9d0dc; background: rgba(255,255,255,.05); border:1px solid transparent; transition: all .25s; }
.thp button svg { width:18px; height:18px; }
.thp button:hover { background: rgba(255,255,255,.1); }
.thp button.on { color:#fff; border-color: color-mix(in srgb, var(--pc) 70%, transparent); background: color-mix(in srgb, var(--pc) 20%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--pc) 30%, transparent); }
.thp button.on svg { color: var(--pc); }
/* ---------- binnenklimaat ---------- */
.card.clim { flex-direction:column; align-items:stretch; gap:2px; cursor:default; padding:12px 12px 8px; }
.card.clim:hover { transform:none; background: rgba(20,22,26,.55); }
.clh { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; opacity:.75; padding:0 4px 4px; }
.clhu { display:flex; align-items:center; gap:4px; opacity:.7; } .clhu svg { width:13px; height:13px; } .clhu i { width:1px; height:10px; background: rgba(255,255,255,.3); margin:0 3px; }
.clr { all:unset; cursor:pointer; display:grid; grid-template-columns: 1fr auto 74px; align-items:center; gap:10px; padding:7px 4px; border-radius:10px; transition: background .2s; }
.clr + .clr { border-top:1px solid rgba(255,255,255,.06); }
.clr:hover { background: rgba(255,255,255,.07); }
.cln { font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.clt { font-size:13px; opacity:.85; font-variant-numeric: tabular-nums; } .clt b { font-size:18px; font-weight:600; }
.clv { display:flex; align-items:center; gap:6px; justify-content:flex-end; font-size:12.5px; font-variant-numeric: tabular-nums; opacity:.85; }
.clb { flex:1; height:4px; border-radius:2px; background: rgba(255,255,255,.1); overflow:hidden; } .clb i { display:block; height:100%; border-radius:2px; background:#6fb2ff; transition: width .6s; }
.clr.humid .clb i { background:#ffb26b; } .clr.humid .clv span { color:#ffc48e; }
/* ---------- chips onderaan ---------- */
.row.bottom { flex-wrap:nowrap; gap:10px; align-items:center; overflow-x:auto; scrollbar-width:none; padding:2px 4px; }
.row.bottom::-webkit-scrollbar { display:none; }
.chip { all:unset; pointer-events:auto; cursor:pointer; flex:none; display:flex; align-items:center; gap:10px; padding:7px 16px 7px 7px; border-radius:999px; background: rgba(20,22,26,.7); box-shadow: 0 6px 20px rgba(0,0,0,.25); border:1px solid rgba(255,255,255,.14); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); transition: transform .2s, background .2s; --tc:#ffd27a; }
.chip:hover { background: rgba(36,39,45,.8); transform: translateY(-1px); }
.chi { width:32px; height:32px; border-radius:50%; display:grid; place-items:center; color:var(--tc); background: color-mix(in srgb, var(--tc) 16%, transparent); } .chi svg { width:17px; height:17px; }
.cht { display:flex; flex-direction:column; line-height:1.15; } .cht b { font-size:14.5px; font-weight:600; font-variant-numeric: tabular-nums; white-space:nowrap; } .cht small { font-size:10.5px; opacity:.6; white-space:nowrap; }
.chip[data-tone="green"] { --tc:#6fdc9a; } .chip[data-tone="hot"] { --tc:#ff8a5a; } .chip[data-tone="blue"] { --tc:#7fc0ff; }
.chip[data-tone="warm"] { --tc:#ffc857; } .chip[data-tone="warm"] .chi { box-shadow: 0 0 14px rgba(255,200,87,.35); } .chip[data-tone="dim"] { --tc:#9aa4b5; }
.chip[data-tone="alert"] { --tc:#ff8a7a; border-color: rgba(255,120,100,.5); }
.chip[data-tone="violet"] { --tc:#b9a6ff; }
@media (max-width: 900px) {
  .root { height:auto; min-height:0; }
  .rail { position:relative; left:auto; top:auto; bottom:auto; width:auto; margin:10px 10px 0; flex-direction:row; justify-content:space-around; padding:5px; border-radius:18px; }
  .rlogo { margin:0; width:40px; height:40px; flex:none; } .rb { flex:1; width:auto; padding:7px 0 6px; font-size:10.5px; gap:3px; } .rb svg { width:20px; height:20px; }
  .main, .main.hasrail { position:relative; inset:auto; left:auto; } .page { position:relative; inset:auto; }
  .bg { position:absolute; }
  .stage { position:absolute; inset:68px 0 auto 0; height:52vh; }
  .ui { position:relative; inset:auto; padding:12px; gap:10px; grid-template-columns:1fr 1fr;
    grid-template-rows: 48px calc(52vh - 4px) auto auto auto; grid-template-areas: "head head" "gap gap" "left right" "mid mid" "bottom bottom"; }
  header { gap:8px; } .sub, .clock, .logo { display:none; } .title { font-size:17px; }
  nav button { padding:8px 10px; font-size:13px; }
  .col { justify-content:flex-start; gap:10px; }
  .card { padding:12px; gap:10px; } .card .v { font-size:19px; } .card .ic { width:32px; height:32px; }
  .hero { justify-content:stretch; align-items:stretch; } .solarhero { flex-direction:column; width:100%; gap:12px; } .spark, .spark svg { width:100%; }
  .row { display:grid; grid-template-columns:1fr 1fr; } .row .card { max-width:none; }
  .hint { display:none; }
  .navs { flex-wrap:nowrap; gap:6px; } nav button > span:not(.orb) { display:none; } .rotb { padding:6px !important; } nav button { padding:8px 11px; } .rl2 { display:none; } nav.rot button { padding:8px 9px; }
  .plist { flex-direction:column; gap:6px; } .card.people { min-width:0; }
  header { justify-content:center; } .brand { display:none; }
  .row.bottom { display:flex; flex-wrap:wrap; justify-content:flex-start; overflow:visible; } .chip { padding:6px 12px 6px 6px; } .chi { width:28px; height:28px; }
  .dialw { max-width:200px; }
  .ui { grid-template-columns:1fr 1fr; grid-template-rows: 48px calc(52vh - 4px) auto auto auto auto; grid-template-areas: "head head" "gap gap" "left left" "right right" "mid mid" "bottom bottom"; }
  .labels { height:52vh; top:68px; inset:68px 0 auto 0; }
  .inside .col.left, .inside .col.right { visibility:visible; }
}
` + PAGE_STYLE;

if (!customElements.get('huis3d-card')) {
  customElements.define('huis3d-card', Huis3dCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'huis3d-card', name: 'Huis 3D', description: 'Ons huis in 3D met info-kaartjes en slides (o.a. zonnepanelen).', preview: false });
  console.info(`%c HUIS3D-CARD %c v${VERSION} `, 'background:#ffc857;color:#111;font-weight:700', 'background:#222;color:#fff');
}
