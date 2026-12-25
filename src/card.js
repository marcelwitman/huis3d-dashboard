// <huis3d-card>: Home Assistant custom card met ons huis in 3D en info-kaartjes eromheen.
import { HouseScene } from './scene.js';
import { wxFromHA } from './weatherfx.js';
import { sunPos, moonPos, clearSkyPower, daySeries, energy } from './solar.js';
import { thermoHTML, bindThermo, updThermo, climateHTML, bindClimate, updClimate, chipHTML, chipVisible, si } from './thermo.js';
import { feedFlightLog, FLOG, slantKm, planeName, flightLog, fcPts, extremes, moonPhase, moonName, moonSvg } from './pages.js';
import { IdleScreen, IDLE_STYLE } from './idle.js';
import { loadSolarDays, loadPrices, todayBalance, daySaved, cloudFactor } from './solarstats.js';
import { loadForecast, fcLabel } from './forecast.js';
import { SPACE_STYLE } from './spacepage.js';
import { kpForecast, kpNow, solarWind, auroraAt, moonIllum, cloudAt } from './space.js';
import { SidePanel, PANEL_STYLE, heatColor, heatLegend, mediaActive, mediaTitle } from './roompanel.js';
import { makePage, PAGE_STYLE, ico, wx, windInfo, WX_NL as WXN, BFT, dirName, sunTimes } from './pages.js';

const VERSION = '4.11.0';

// Eenvoudige lijn-iconen (fallback als ha-icon niet beschikbaar is of geen mdi: is opgegeven)
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  temp: 'M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  plug: 'M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5',
  battery: 'M6 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M21 10v4 M8 10v4 M11 10v4',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  siren: 'M7 18v-6a5 5 0 0 1 10 0v6 M5 21h14v-3H5z M12 2v2 M4.2 5.2l1.4 1.4 M19.8 5.2l-1.4 1.4 M2 11h2 M20 11h2',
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
  euro: 'M17 6.5A6.5 6.5 0 1 0 17 17.5 M4 10.5h9 M4 13.5h9',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3z M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  rocket: 'M12 2c3 2.5 4.5 6 4.5 10.5L14 16h-4l-2.5-3.5C7.5 8 9 4.5 12 2z M12 7.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z M9.5 13.5L6 15.5l1 4 3-2 M14.5 13.5l3.5 2-1 4-3-2 M10.5 19l1.5 3 1.5-3',
  wash: 'M5 3h14v18H5z M5 7h14 M8 5h.01 M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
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
        // links: wat de panelen deden · rechts: de rekensom verbruikt − opgewekt = van het net, en wat het scheelt
        { source: 'sol_gen', name: 'Opgewekt vandaag', icon: 'sun', position: 'left' },
        { source: 'sol_self', name: 'Zelf gebruikt', icon: 'home', position: 'left' },
        { source: 'sol_export', name: 'Teruggeleverd', icon: 'up', position: 'left' },
        { source: 'use_today', name: 'Verbruikt vandaag', icon: 'plug', position: 'right' },
        { source: 'net_today', name: 'Van het net (netto)', icon: 'down', position: 'right' },
        { source: 'saved_today', name: 'Bespaard vandaag', icon: 'euro', position: 'right' },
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
    slaapkamer: { name: 'Slaapkamer', temperature: 'sensor.slaapkamer_temperatuur_slaapkamer_temperatuur', humidity: 'sensor.slaapkamer_temperatuur_slaapkamer_luchtvochtigheid' },
    kantoor: { name: 'Kantoor', temperature: 'sensor.overloop_temperatuur_overloop_temperatuur', humidity: 'sensor.overloop_temperatuur_overloop_luchtvochtigheid' },
    overloop: { name: 'Overloop' },
    woonkamer: { name: 'Woonkamer', temperature: 'sensor.woonkamer_temperatuur_kamer_temperatuur', humidity: 'sensor.woonkamer_temperatuur_kamer_luchtvochtigheid' },
    entree: { name: 'Hal' },
    berging: { name: 'Schuurtje', temperature: 'sensor.schuurtje_temperatuur_schuurtje_temperatuur', humidity: 'sensor.schuurtje_temperatuur_schuurtje_luchtvochtigheid', door: 'binary_sensor.schuurtje_deur_schuurtje_deur' },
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
    this._idle = new IdleScreen(this);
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
    this._idle?.observe(hass);
    if (!this._fc && !this._fcBusy && this._config) this._loadFc();
    if (this._config?.pages?.some((p) => p.type === 'flights')) feedFlightLog(hass);
    if (!this._built) { this._build(); this._fit(); }
    this._update();
    this._pageObj?.update();
    if (!this._wfcSubbed) this._subForecast();
  }

  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 12 }; }

  connectedCallback() {
    if (!this._built && this._config) this._build();
    if (this._built && this._page) this._goPage(this._page, true);
    else this._scene?.start();
    this._clock = setInterval(() => this._tickClock(), 15000);
    this._idle.start();
    this._startRest();
    if (!this._onFit) this._onFit = () => this._fit();
    window.addEventListener('resize', this._onFit); window.visualViewport?.addEventListener('resize', this._onFit);
    this._fit(); setTimeout(this._onFit, 300); setTimeout(this._onFit, 1500);
  }
  disconnectedCallback() {
    this._hro?.disconnect();
    (this._wfcUnsub || []).forEach((u) => { try { u(); } catch (e) { /* */ } }); this._wfcUnsub = []; this._wfcSubbed = false;
    this._scene?.stop();
    this._pageObj?.destroy(); this._pageObj = null;
    clearInterval(this._clock);
    this._idle.stop();
    this._stopRest();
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
      this._syncFree();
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
        ${c.pages.length > 1 ? `<div class="rail glass"><button class="rlogo${c.pages[0]?.type === 'house' ? ' active' : ''}" data-p="${c.pages.findIndex((p) => p.type === 'house')}" title="Home">${svg('home')}</button>${c.pages.map((p, i) => p.type === 'house' ? '' : `<button class="rb${i === 0 ? ' active' : ''}" data-p="${i}" title="${esc(p.name || '')}">${p.icon && String(p.icon).startsWith('mdi:') ? `<ha-icon icon="${esc(p.icon)}"></ha-icon>` : svg(p.icon || ({ house: 'home', lights: 'bulb', flights: 'plane', energy: 'bolt', weather: 'cloud', sea: 'wave', space: 'rocket', water: 'drop', alarm: 'siren' })[p.type] || 'grid')}<span>${esc(p.name || p.type)}</span></button>`).join('')}</div>` : ''}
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
            <div class="pres"><span class="pav"></span></div></div>
            <div class="clock"><div class="time"></div><div class="date"></div></div>
          </header>
          <nav class="fl" aria-label="Verdieping"><button data-fl="all" class="active">Hele huis</button><button data-fl="ground">Begane grond</button><button data-fl="upper">Boven</button><i class="fsep"></i><button data-hm="temp" aria-pressed="false" title="Kamers kleuren naar temperatuur">${si('temp')}<span>Warmte</span></button><button data-hm="hum" aria-pressed="false" title="Kamers kleuren naar luchtvochtigheid">${si('drop')}<span>Vocht</span></button></nav>
          <div class="heatleg"></div>
          <aside class="col left"></aside>
          <aside class="col right"></aside>
          <section class="hero"></section>
          <footer class="row bottom"></footer>
        </div>
        <div class="side glass" hidden></div>
        <div class="sunpanel glass" hidden>
          <div class="sph"><span class="spr"></span><button class="spx" title="Sluiten">×</button></div>
          <div class="spd"><button data-d="0">Vandaag</button><button data-d="3-20">20 mrt</button><button data-d="6-21">21 jun</button><button data-d="9-22">22 sep</button><button data-d="12-21">21 dec</button></div>
          <div class="spt"><span class="sprise"></span><input type="range" min="0" max="1439" step="1" aria-label="Tijd van de dag"><span class="spset"></span></div>
          <div class="spt sppan"><span class="spg1"></span><div class="spps" title="Wanneer de zon op de panelen schijnt (lichter = meer panelen in de zon)"></div><span class="spg2"></span></div>
          <div class="sppt"></div>
          <div class="spb"><button class="spplay">▶ Dag afspelen</button><button class="spnow">Nu</button></div>
        </div>
        </div>
        <div class="page dash"></div>
        </div>
      </ha-card>`;
    const root = this.shadowRoot;
    root.querySelectorAll('nav button[data-i]').forEach((b) => b.addEventListener('click', () => this._go(+b.dataset.i)));
    root.querySelectorAll('nav.io button').forEach((b) => b.addEventListener('click', () => this._setInside(b.dataset.io === '1')));
    root.querySelectorAll('nav.fl button[data-fl]').forEach((b) => b.addEventListener('click', () => this._setFloor(b.dataset.fl)));
    root.querySelectorAll('nav.fl button[data-hm]').forEach((b) => b.addEventListener('click', () => this._setHeat(this._heat === b.dataset.hm ? null : b.dataset.hm)));
    this._panel = new SidePanel(this, root.querySelector('.side'));
    root.querySelectorAll('.rail .rb, .rail .rlogo').forEach((b) => b.addEventListener('click', () => this._goPage(+b.dataset.p)));
    root.querySelector('.rotb')?.addEventListener('click', () => this._setRotate(!this._rotate));
    this._bindSun();
    this._buildLabels();
    // swipe tussen slides op de kaartjes-laag
    let sx = null;
    root.querySelector('.ui').addEventListener('touchstart', (e) => { if (e.target.closest('.glass') && !e.target.closest('.thermo, .row')) sx = e.touches[0].clientX; }, { passive: true });
    root.querySelector('.ui').addEventListener('touchend', (e) => {
      if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 60) this._go(this._slide + (dx < 0 ? 1 : -1));
    });

    try { this._thZone = +(localStorage.getItem('huis3d-thzone') || 0) || 0; } catch (e) { this._thZone = 0; }
    try { this._eunit = localStorage.getItem('huis3d-eunit') === 'eur' ? 'eur' : 'kwh'; } catch (e) { this._eunit = 'kwh'; }
    this._scene?.dispose(); this._floor = 'all';
    try {
      this._scene = new HouseScene(root.querySelector('.stage'));
      let saved = null; try { saved = localStorage.getItem('huis3d-rotate'); } catch (e) { /* geen opslag */ }
      this._setRotate(saved != null ? saved === '1' : c.auto_rotate !== false, true);
      this._scene.setView(this._viewOf(this._slide), true);
      if (this.isConnected) this._scene.start();
      this._buildFlowLabels(root.querySelector('.stage'));
      this._bindPick(this._scene.renderer.domElement);
      this._syncFree();
    } catch (err) {
      root.querySelector('.stage').innerHTML = `<div class="err">3D kon niet starten: ${esc(err.message)}</div>`;
    }
    this._idle.attach(root.querySelector('.root'));
    this._renderSlide();
    this._tickClock();
  }

  // Wandscherm: na een tijd niets doen terug naar het Huis-tabblad, eerste slide, buitenaanzicht
  _goHome() {
    const hi = this._config.pages.findIndex((p) => p.type === 'house');
    if (hi >= 0 && this._page !== hi) this._goPage(hi);
    this._panel?.close(); if (this._heat) this._setHeat(null);
    if (this._floor !== 'all') this._setFloor('all');
    if (this._inside) this._setInside(false);
    if (this._slide !== 0) this._go(0);
  }

  // ---------- weerblok (samenvatting van het Weer-tabblad) ----------
  _wxCfg() { return this._config.pages.find((p) => p.type === 'weather') || { weather: 'weather.thuis' }; }
  async _subForecast() {
    if (this._wfcSubbed || !this._hass) return;
    const id = this._wxCfg().weather; if (!id) return;
    this._wfcSubbed = true; this._wfc = { daily: this._st(id)?.attributes.forecast || [] }; this._wfcUnsub = [];
    for (const type of ['hourly', 'daily']) {
      if (this._hass.demoForecast) { this._wfc[type] = this._hass.demoForecast(type); continue; }
      try { this._wfcUnsub.push(await this._hass.connection.subscribeMessage((m) => { this._wfc[type] = m.forecast || []; this._update(); }, { type: 'weather/subscribe_forecast', forecast_type: type, entity_id: id })); } catch (e) { /* niet ondersteund */ }
    }
    this._update();
  }
  _updWeather(el) {
    const c = this._wxCfg(), st = this._st(c.weather), a = st?.attributes || {}, now = +this._now();
    const night = this._st(this._config.sun_entity || 'sun.sun')?.state === 'below_horizon';
    const t = Number(this._st(c.temperature)?.state ?? a.temperature);
    if (el.dataset.cond !== `${st?.state}${night}`) { el.dataset.cond = `${st?.state}${night}`; el.querySelector('.wsi').innerHTML = wx(st?.state, night); }
    el.querySelector('.wst .v').textContent = isNaN(t) ? '—' : nf(t, 0);
    const d0 = (this._wfc?.daily || [])[0];
    el.querySelector('.wsc').textContent = `${WXN[st?.state] || st?.state || ''}${d0 ? ` · ${nf(d0.templow ?? d0.temperature, 0)}° / ${nf(d0.temperature, 0)}°` : ''}`;
    // wind: één rustige regel
    const w = windInfo(this, c);
    el.querySelector('.wsa').innerHTML = w.deg != null ? `<svg viewBox="0 0 20 20"><g transform="rotate(${w.deg} 10 10)"><path d="M10 17 L6 5 L10 7.5 L14 5 Z" fill="currentColor"/></g></svg>` : '';
    el.querySelector('.wswt').textContent = w.b != null ? `${w.b} Bft${w.deg != null ? ' ' + dirName(w.deg) : ''}${w.kmh != null ? ` · ${nf(w.kmh, 0)} km/u` : ''}` : '';
    // komende uren
    const hrs = (this._wfc?.hourly || []).filter((h) => Date.parse(h.datetime) > now).filter((_, i) => i % 2 === 0).slice(0, 5);
    el.querySelector('.wshr').innerHTML = hrs.map((h) => { const hh = new Date(h.datetime).getHours(); return `<div><span>${String(hh).padStart(2, '0')}</span>${wx(h.condition, hh < 8 || hh > 17)}<b>${nf(h.temperature, 0)}°</b></div>`; }).join('');
    // regen of droog + zon, op één regel
    const rain = (this._wfc?.hourly || []).filter((h) => { const tt = Date.parse(h.datetime); return tt > now && tt < now + 12 * 3600e3 && (h.precipitation || 0) >= 0.2; });
    const cfg = this._hass?.config || {}, sun = sunTimes(now, cfg.latitude ?? 52.62, cfg.longitude ?? 4.63);
    const hm = (x) => new Date(x).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    const sunTxt = now < sun.rise ? `zon op ${hm(sun.rise)}` : now < sun.set ? `zon onder ${hm(sun.set)}` : `zon op ${hm(sun.rise + 864e5)}`;
    el.querySelector('.wsf').innerHTML = `<span class="${rain.length ? 'rain' : 'dry'}">${rain.length ? `Regen vanaf ${hm(Date.parse(rain[0].datetime))}` : 'Droog komende 12 uur'}</span><span>${sunTxt}</span>`;
  }

  // ---------- weerkaart even hoog als de thermostaat (naast elkaar, bovenaan) ----------
  _syncHeights() {
    this._hro?.disconnect();
    const root = this.shadowRoot, th = root.querySelector('.col.left .card.thermo'), ws = root.querySelector('.col.right .card.wsum');
    if (!th || !ws) return;
    const sync = () => {
      th.style.minHeight = ''; ws.style.minHeight = '';
      if (window.matchMedia('(max-width: 900px)').matches) return;
      const h = Math.max(th.offsetHeight, ws.offsetHeight);
      th.style.minHeight = ws.style.minHeight = h + 'px';
    };
    let raf = 0;
    this._hro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); });
    this._hro.observe(th); this._hro.observe(ws);
    sync();
  }

  // ---------- wie is er thuis: ronde fotootjes in de header, alleen wie thuis is ----------
  _updPresence() {
    const box = this.shadowRoot.querySelector('.pav'); if (!box) return;
    const cd = this._config.slides.flatMap((x) => x.cards || []).find((x) => x.persons) || { persons: 'auto' };
    const home = this._personIds(cd).map((id) => [id, this._st(id)]).filter(([, st]) => st?.state === 'home');
    const key = home.map(([id, st]) => id + '|' + (st.attributes.entity_picture || '')).join(',');
    if (box.dataset.k === key) return; box.dataset.k = key;
    box.innerHTML = home.map(([id, st]) => {
      const a = st.attributes, name = a.friendly_name || id.split('.')[1].replace(/_/g, ' ');
      return `<button class="pav1" data-e="${esc(id)}" title="${esc(name)} is thuis"${a.entity_picture ? ` style="background-image:url(&quot;${esc(a.entity_picture)}&quot;)"` : ''}>${a.entity_picture ? '' : esc(name.charAt(0).toUpperCase())}</button>`;
    }).join('');
    box.querySelectorAll('.pav1').forEach((b) => b.addEventListener('click', () => this._moreInfo(b.dataset.e)));
  }

  // ---------- zonnestand: echte tijd of de tijdschuif ----------
  _sunLL() { const o = this._solarCfg(); return o ? { lat: o.lat, lon: o.lon } : { lat: this._hass?.config?.latitude ?? 52.62, lon: this._hass?.config?.longitude ?? 4.63 }; }
  _sunDay() { if (this._sunT) return this._sunT.day; const m = new Date(this._now()); m.setHours(0, 0, 0, 0); return +m; }
  _sunTime() { return this._sunT ? new Date(this._sunT.day + this._sunT.min * 6e4) : this._now(); }
  _sunRiseSet(day) {
    const { lat, lon } = this._sunLL(); let rise = null, set = null, prev = sunPos(new Date(day), lat, lon).alt;
    for (let m = 2; m <= 1440; m += 2) { const a = sunPos(new Date(day + m * 6e4), lat, lon).alt; if (prev < -0.833 && a >= -0.833 && rise == null) rise = m; if (prev >= -0.833 && a < -0.833) set = m; prev = a; }
    return { rise, set };
  }
  _applySun() {
    const c = this._config; if (!c || !this._hass) return;
    const { lat, lon } = this._sunLL(), t = this._sunTime(), sp = sunPos(t, lat, lon), sun = this._st(c.sun_entity || 'sun.sun');
    // live volgt dag/nacht sun.sun; met de schuif de berekende zon
    const night = c.night === true || (c.night !== false && (this._sunT || !sun ? sp.alt < -0.833 : sun.state === 'below_horizon'));
    if (night !== this._night) { this._night = night; this.shadowRoot.querySelector('.root')?.classList.toggle('night', night); }
    if (this._scene && this._scene.night !== night) this._scene.setNight(night);
    this._scene?.setSunPosition(sp.az, sp.alt);
    this._scene?.setSky(sp, moonPos(t, lat, lon));
    this._skyTint(sp.alt);
    const day = this._sunDay(), key = day + '|' + lat;
    if (this._pathKey !== key) {
      this._pathKey = key; const pts = [];
      for (let m = 0; m <= 1440; m += 10) { const p = sunPos(new Date(day + m * 6e4), lat, lon); pts.push([p.az, p.alt, m % 60 === 0]); }
      this._scene?.setSunPath(pts); this._rs = this._sunRiseSet(day);
    }
    this._sunUI(sp, t);
  }
  _sunUI(sp, t) {
    const P = this.shadowRoot.querySelector('.sunpanel'); if (!P || P.hidden) return;
    const hm = (m) => m == null ? '—' : `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const R = ['N', 'NNO', 'NO', 'ONO', 'O', 'OZO', 'ZO', 'ZZO', 'Z', 'ZZW', 'ZW', 'WZW', 'W', 'WNW', 'NW', 'NNW'];
    const tm = t.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }), dt = t.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
    const len = sp.alt > 0 ? 1 / Math.tan((Math.max(sp.alt, 0.5) * Math.PI) / 180) : null;
    P.querySelector('.spr').innerHTML = sp.alt > -0.833
      ? `<b>${tm}</b> · ${dt} · zon ${nf(Math.max(sp.alt, 0), 0)}° hoog uit het ${R[Math.round(sp.az / 22.5) % 16]}${len != null ? ` · schaduw ${len > 20 ? '> 20' : nf(len, 1)}× zo lang als hoog` : ''}`
      : `<b>${tm}</b> · ${dt} · zon onder`;
    P.querySelector('.sprise').textContent = '↑ ' + hm(this._rs?.rise);
    P.querySelector('.spset').textContent = hm(this._rs?.set) + ' ↓';
    // zon op de panelen: strook over de dag (zelfde breedte als de schuif) + nu
    P.querySelector('.spg1').textContent = P.querySelector('.sprise').textContent; P.querySelector('.spg2').textContent = P.querySelector('.spset').textContent;
    if (this._scene && this._pdayKey !== this._pathKey) {
      this._pdayKey = this._pathKey; const { lat, lon } = this._sunLL(), day = this._sunDay(), seg = [];
      for (let m = 0; m < 1440; m += 10) { const p = sunPos(new Date(day + (m + 5) * 6e4), lat, lon), f = this._scene.panelSun(p.az, p.alt); seg.push(f.length ? f.reduce((a, b) => a + b, 0) / f.length : 0); }
      this._pday = seg;
      const on = seg.map((v, i) => [i * 10, v]).filter(([, v]) => v > 0.5), sumH = seg.reduce((a, v) => a + v, 0) / 6;
      this._pdayTxt = on.length ? `Zon op de panelen ${hm(on[0][0])}–${hm(on[on.length - 1][0] + 10)} · ~${nf(sumH, 1)} uur vol in de zon` : 'Vandaag geen directe zon op de panelen';
      const st = seg.map((v, i) => `rgba(255,200,87,${(0.06 + 0.84 * v).toFixed(2)}) ${(i / 1.44).toFixed(2)}% ${((i + 1) / 1.44).toFixed(2)}%`).join(',');
      P.querySelector('.spps').style.background = `linear-gradient(90deg,${st})`;
    }
    const pf = sp.alt > 0 && this._scene ? this._scene.panelSun(sp.az, sp.alt) : [], lit = pf.filter((v) => v > 0.5).length;
    P.querySelector('.sppt').textContent = `${this._pdayTxt || ''}${pf.length ? ` · nu ${lit === pf.length ? 'alle ' + lit : lit + ' van ' + pf.length} panelen in de zon` : sp.alt > 0 ? '' : ' · zon onder'}`;
    const sl = P.querySelector('input'); if (this.shadowRoot.activeElement !== sl) sl.value = this._sunT ? this._sunT.min : t.getHours() * 60 + t.getMinutes();
    P.querySelector('.spnow').classList.toggle('on', !this._sunT);
    P.querySelectorAll('.spd button').forEach((b) => b.classList.toggle('on', b.dataset.d === (this._sunChip || '0')));
  }
  _toggleSun(on) {
    const P = this.shadowRoot.querySelector('.sunpanel'); if (!P) return;
    P.hidden = !on; this.shadowRoot.querySelector('.sunb')?.classList.toggle('on', on);
    this._scene?.setSunViz(on);
    this._scene?.setView(on ? 'sun' : this._inside ? this._inView() : this._viewOf(this._slide));
    if (!on) { this._stopPlay(); this._sunT = null; this._sunChip = '0'; }
    this._pathKey = null; this._applySun();
  }
  _stopPlay() { if (this._playRaf) cancelAnimationFrame(this._playRaf); this._playRaf = null; const b = this.shadowRoot.querySelector('.spplay'); if (b) b.textContent = '▶ Dag afspelen'; }
  _playDay() {
    if (this._playRaf) return this._stopPlay();
    const day = this._sunDay(), rs = this._sunRiseSet(day), a = Math.max(0, (rs.rise ?? 360) - 25), b = Math.min(1439, (rs.set ?? 1080) + 25);
    const D = 16000 * Math.sqrt((b - a) / 720), t0 = performance.now(), st = this._sunT && this._sunT.min > a && this._sunT.min < b - 5 ? (this._sunT.min - a) / (b - a) : 0;
    this.shadowRoot.querySelector('.spplay').textContent = '❚❚ Pauze';
    const step = (n) => { const k = Math.min(1, st + (n - t0) / D); this._sunT = { day, min: Math.round(a + (b - a) * k) }; this._applySun(); if (k < 1) this._playRaf = requestAnimationFrame(step); else this._stopPlay(); };
    this._playRaf = requestAnimationFrame(step);
  }
  _bindSun() {
    const R = this.shadowRoot, P = R.querySelector('.sunpanel'); if (!P) return;
    R.querySelector('.sunb')?.addEventListener('click', () => this._toggleSun(P.hidden));
    P.querySelector('.spx').addEventListener('click', () => this._toggleSun(false));
    const sl = P.querySelector('input');
    sl.addEventListener('input', () => { this._stopPlay(); this._sunT = { day: this._sunDay(), min: +sl.value }; this._applySun(); });
    P.querySelectorAll('.spd button').forEach((b) => b.addEventListener('click', () => {
      this._stopPlay(); const now = this._now(); let day;
      if (b.dataset.d === '0') { const m = new Date(now); m.setHours(0, 0, 0, 0); day = +m; } else { const [M, D] = b.dataset.d.split('-').map(Number); day = +new Date(now.getFullYear(), M - 1, D); }
      this._sunChip = b.dataset.d; this._sunT = { day, min: this._sunT ? this._sunT.min : now.getHours() * 60 + now.getMinutes() };
      this._pathKey = null; this._applySun();
    }));
    P.querySelector('.spplay').addEventListener('click', () => this._playDay());
    P.querySelector('.spnow').addEventListener('click', () => { this._stopPlay(); this._sunT = null; this._sunChip = '0'; this._pathKey = null; this._applySun(); });
  }

  // ---------- huis laten draaien of stilzetten ----------
  _setRotate(on, init) {
    this._rotate = on;
    this._scene?.setAutoRotate(on);
    const b = this.shadowRoot.querySelector('.rotb'); if (b) { b.classList.toggle('on', on); b.title = on ? 'Huis draait – tik om te stoppen' : 'Huis staat stil – tik om te draaien'; }
    if (!init) { try { localStorage.setItem('huis3d-rotate', on ? '1' : '0'); } catch (e) { /* geen opslag */ } }
  }

  // ---------- pagina's in de linkerbalk ----------
  _goPage(i, force) {
    const c = this._config, p = c.pages[i]; if (!p) return;
    if (p.navigation_path) { history.pushState(null, '', p.navigation_path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); return; }
    if (i === this._page && !force) return;
    this._page = i; this._panel?.close();
    const root = this.shadowRoot;
    root.querySelectorAll('.rail .rb, .rail .rlogo').forEach((b) => b.classList.toggle('active', +b.dataset.p === i));
    this._pageObj?.destroy(); this._pageObj = null;
    const dash = root.querySelector('.page.dash'), house = root.querySelector('.page.house');
    if (p.type === 'house') {
      dash.classList.remove('on'); dash.innerHTML = ''; house.classList.add('on');
      if (this.isConnected && this._idle.mode === 'awake') this._scene?.start();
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
    this._inside = !!on; this._panel?.close();
    const root = this.shadowRoot;
    root.querySelectorAll('nav.io button').forEach((b) => b.classList.toggle('active', (b.dataset.io === '1') === this._inside));
    root.querySelector('.root').classList.toggle('inside', this._inside);
    this._scene?.setInterior(this._inside); this._syncFree();
    if (!keepView) this._scene?.setView(this._inside ? this._inView() : this._viewOf(this._slide));
    if (this._scene) this._scene.onFrame = this._inside ? () => this._placeLabels() : null;
    this._updateLabels();
  }

  // binnen: alles, alleen begane grond of alleen de verdieping
  _setFloor(f) {
    this._floor = f === 'ground' || f === 'upper' ? f : 'all';
    this.shadowRoot.querySelectorAll('nav.fl button[data-fl]').forEach((b) => b.classList.toggle('active', b.dataset.fl === this._floor));
    this._scene?.setFloor(this._floor);
    if (this._inside) this._scene?.setView(this._inView());
  }
  _inView() { return this._floor === 'ground' || this._floor === 'upper' ? 'interior_' + this._floor : 'interior'; }

  // warmtekaart: 'temp', 'hum' of null
  _setHeat(kind) {
    this._heat = kind;
    this.shadowRoot.querySelectorAll('nav.fl button[data-hm]').forEach((b) => { const on = b.dataset.hm === kind; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
    const lg = this.shadowRoot.querySelector('.heatleg'); lg.classList.toggle('on', !!kind); lg.innerHTML = heatLegend(kind); this._syncFree();
    this._updateLabels(); this._scene?.renderOnce();
  }
  _roomHeat(rc) { return this._heat ? heatColor(this._heat, parseFloat(this._st(this._heat === 'temp' ? rc.temperature : rc.humidity)?.state)) : null; }
  _openRoom(id) { if (this._roomCfg()[id]) this._panel?.open({ room: id }); }
  _panelChanged() {
    this.shadowRoot.querySelector('.root').classList.toggle('panel-open', !!this._panel?.isOpen);
    const open = this._panel?.isOpen && !window.matchMedia('(max-width: 900px)').matches;
    this._panelW = open ? 310 : 0; this._scene?.setShift(this._panelW / 2); this._syncFree();
    if (this._inside && this._scene) this._placeLabels();
    const r = this._panel?.what?.room;
    for (const [id, el] of Object.entries(this._labels || {})) el.classList.toggle('sel', id === r);
  }
  // telefoon: welk deel van het 3D-beeld vrij is tussen de knoppen en het kamerpaneel
  _syncFree() {
    const sc = this._scene; if (!sc) return;
    const root = this.shadowRoot, st = sc.container.getBoundingClientRect(); if (!st.height) return;
    const below = (q) => { const r = root.querySelector(q)?.getBoundingClientRect(); return r?.height ? r.bottom - st.top + 6 : 0; };
    const top = this._inside ? Math.max(0, below('nav.fl'), below('.heatleg')) : 0;
    let bot = st.height;
    if (this._panel?.isOpen && window.matchMedia('(max-width: 900px)').matches) {
      const side = root.querySelector('.side');
      if (side.classList.contains('full')) bot = this._freeBot ?? bot; // omhoog geveegd: het huis blijft staan
      else bot = Math.min(bot, Math.max(top + 90, side.getBoundingClientRect().top - st.top - 8));
    }
    this._freeTop = top; this._freeBot = bot; sc.setFree(top, bot);
  }
  // tik op een kamer in het 3D-huis (slepen = draaien)
  _bindPick(cv) {
    let p = null;
    cv.addEventListener('pointerdown', (e) => { p = e.isPrimary ? [e.clientX, e.clientY, Date.now()] : null; });
    cv.addEventListener('pointerup', (e) => {
      if (!p || !this._inside) { p = null; return; }
      const tap = Math.hypot(e.clientX - p[0], e.clientY - p[1]) < 8 && Date.now() - p[2] < 500; p = null;
      const id = tap ? this._scene.pickRoom(e.clientX, e.clientY) : null; if (id) this._openRoom(id);
    });
  }

  _roomCfg() { return this._config.rooms || DEMO.rooms; }

  _buildLabels() {
    const box = this.shadowRoot.querySelector('.labels');
    box.querySelectorAll('.rl').forEach((e) => e.remove());
    this._labels = {};
    for (const [id, rc] of Object.entries(this._roomCfg())) {
      const el = document.createElement('button'); el.className = 'rl';
      el.innerHTML = `<div class="rn">${esc(rc.name || id)}</div><div class="rv"></div>`;
      el.addEventListener('click', () => this._openRoom(id));
      box.appendChild(el); this._labels[id] = el;
    }
  }

  _updateLabels() {
    if (!this._labels || !this._hass) return;
    const heat = {};
    for (const [id, rc] of Object.entries(this._roomCfg())) {
      const el = this._labels[id]; if (!el) continue;
      const parts = [], extra = []; // extra = op een telefoon verborgen (staat in het kamerpaneel)
      if (rc.temperature) { const f = this._fmt({ entity: rc.temperature, decimals: 1 }); if (f.raw != null) parts.push(`${f.v}°`); }
      if (rc.humidity) { const f = this._fmt({ entity: rc.humidity, decimals: 0 }); if (f.raw != null) (this._heat === 'hum' ? parts : extra).push(`${f.v}% vocht`); }
      const on = [].concat(this._config.lights?.[id] || []).some((e) => this._st(e)?.state === 'on');
      if (on) extra.push('licht aan');
      if (rc.door && this._st(rc.door)?.state === 'on') parts.push('deur open');
      const main = parts.join(' · '), more = extra.join(' · '), html = `${this._heat === 'hum' && parts.length > 1 ? `<span class="rx">${parts[0]} · </span>${parts.slice(1).join(' · ')}` : main}${more ? `<span class="rx">${main ? ' · ' : ''}${more}</span>` : ''}`;
      const rv = el.querySelector('.rv'); if (rv._h !== html) { rv._h = html; rv.innerHTML = html; el._sz = null; }
      el.classList.toggle('lit', on);
      const hc = this._roomHeat(rc); if (hc) heat[id] = hc;
      el.style.setProperty('--hc', hc || 'transparent');
    }
    this._scene?.setHeat(this._heat ? heat : null);
  }

  _placeLabels() {
    const sc = this._scene, root = this.shadowRoot; if (!sc || !this._labels) return;
    const W = sc.container.clientWidth, Hh = sc.container.clientHeight;
    const fl = this._floor === 'ground' ? 0 : this._floor === 'upper' ? 1 : null;
    const pts = sc.projectRooms().filter((p) => this._labels[p.id] && p.visible && (fl == null || p.floor === fl));
    const cx = pts.reduce((a, p) => a + p.x, 0) / Math.max(1, pts.length);
    const sides = { l: [], r: [] };
    pts.forEach((p) => sides[p.x < cx ? 'l' : 'r'].push(p));
    let svgs = '';
    const narrow = W < 700, off = narrow ? 70 : 150, phone = W < 600;
    const top = phone ? (this._freeTop || 0) + 4 : 70, bot = phone ? (this._freeBot || Hh) - 4 : Infinity;
    for (const [k, arr] of Object.entries(sides)) {
      arr.sort((a, b) => a.y - b.y);
      let last = -1e9;
      const ys = arr.map((p) => { const lh = this._lblSize(p.id, this._labels[p.id])[1], y = Math.max(p.y - lh / 2 - 26, last + 8, top); last = y + lh; return y; });
      if (phone) for (let i = arr.length - 1, lim = bot; i >= 0; i--) { const lh = this._lblSize(arr[i].id, this._labels[arr[i].id])[1]; ys[i] = Math.max(top, Math.min(ys[i], lim - lh)); lim = ys[i] - 5; }
      for (const [i, p] of arr.entries()) {
        const el = this._labels[p.id], [lw, lh] = this._lblSize(p.id, el), y = ys[i];
        // telefoon: labels tegen de rand, zodat het huis in het midden vrij blijft
        let x = phone ? (k === 'l' ? 8 : W - lw - 8) : k === 'l' ? Math.max(8, p.x - off - lw) : Math.max(8, Math.min(W - (this._panelW || 0) - lw - 8, p.x + off));
        const tr = `translate(${x | 0}px, ${y | 0}px)`; if (el._tr !== tr) { el._tr = tr; el.style.transform = tr; }
        if (el._vis !== true) { el._vis = true; el.style.opacity = 1; el.style.visibility = 'visible'; }
        const ex = k === 'l' ? x + lw : x, ey = y + lh / 2;
        svgs += `<line x1="${p.x | 0}" y1="${p.y | 0}" x2="${ex | 0}" y2="${ey | 0}"/><circle cx="${p.x | 0}" cy="${p.y | 0}" r="3"/>`;
      }
    }
    for (const id of Object.keys(this._labels)) if (this._labels[id]._vis !== false && !pts.find((p) => p.id === id)) { this._labels[id]._vis = false; this._labels[id].style.opacity = 0; this._labels[id].style.visibility = 'hidden'; }
    const svg = root.querySelector('.labels svg'); const key = W + 'x' + Hh + svgs; if (svg._key === key) return; // niets verschoven: niets hertekenen
    svg._key = key; svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`); svg.innerHTML = svgs;
  }
  // maat van een label onthouden: elk beeld opnieuw meten kost veel tijd
  _lblSize(id, el) {
    const k = el.textContent + window.innerWidth; if (el._sz?.k !== k && el.offsetWidth) el._sz = { k, v: [el.offsetWidth, el.offsetHeight] };
    return el._sz?.v || [120, 36];
  }

  _viewOf(i) { return this._config.slides[i]?.view || (i === 0 ? 'house' : 'solar'); }

  _go(i) {
    const n = this._config.slides.length;
    i = ((i % n) + n) % n;
    if (i === this._slide) return;
    this._slide = i; this._panel?.close();
    if (this._inside && this._config.slides[i]?.solar) this._setInside(false, true);
    this._scene?.setView(this._inside ? this._inView() : this._viewOf(i));
    const ui = this.shadowRoot.querySelector('.ui');
    ui.classList.add('switching');
    setTimeout(() => { this._renderSlide(); this._update(); this._syncFree(); ui.classList.remove('switching'); }, 220);
  }

  _renderSlide() {
    const root = this.shadowRoot, s = this._config.slides[this._slide];
    root.querySelectorAll('nav button[data-i]').forEach((b, i) => b.classList.toggle('active', i === this._slide));
    root.querySelector('nav.io').classList.toggle('off', !!s.solar);
    const by = { left: [], right: [], bottom: [] };
    (s.cards || []).forEach((cd, idx) => { if (!cd.persons) (by[cd.position] || by.bottom).push({ cd, idx }); });
    for (const pos of ['left', 'right', 'bottom']) {
      root.querySelector(`.${pos}`).innerHTML = by[pos].map(({ cd, idx }) => cd.thermostat ? thermoHTML(cd, idx, this._thZone || 0) : cd.climate ? climateHTML(cd, idx) : (pos === 'bottom' && s.bottom_style !== 'cards') ? chipHTML(cd, idx) : cd.summary === 'weather' ? `
        <div class="glass card wsum" data-idx="${idx}" tabindex="0">
          <div class="wsh"><span>${esc(cd.name || 'Weer')}</span><span class="wsgo">›</span></div>
          <div class="wsn"><div class="wsi"></div><div class="wst"><span class="v">—</span><span class="u">°</span></div><div class="wsr"><div class="wsc"></div><div class="wsw"><span class="wsa"></span><span class="wswt"></span></div></div></div>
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
    // tik op het weericoon: demo van de weereffecten (elke tik het volgende, na 20 s terug naar live)
    root.querySelectorAll('.card.wsum .wsi').forEach((ic) => ic.addEventListener('click', (e) => {
      e.stopPropagation();
      const L = [['rainy', 'Regen'], ['pouring', 'Stortbui met wind'], ['lightning-rainy', 'Onweer'], ['hail', 'Hagel'], ['snowy', 'Sneeuw'], ['fog', 'Mist'], ['windy', 'Harde wind'], ['cloudy', 'Bewolkt'], ['sunny', 'Zon']];
      const i = this._wxDemo && this._wxDemo.until > Date.now() ? this._wxDemo.i + 1 : 0;
      clearTimeout(this._wxDemoT);
      if (i >= L.length) { this._wxDemo = null; this._toast?.('Weer: live'); this._update(); return; }
      this._wxDemo = { i, state: L[i][0], until: Date.now() + 20000 };
      this._wxDemoT = setTimeout(() => { this._wxDemo = null; this._update(); }, 20100);
      let tag = ic.closest('.wsum').querySelector('.wxdemo'); if (!tag) { ic.closest('.wsum').insertAdjacentHTML('beforeend', '<div class="wxdemo"></div>'); tag = ic.closest('.wsum').querySelector('.wxdemo'); }
      tag.textContent = 'Demo: ' + L[i][1]; tag.classList.add('on'); clearTimeout(this._tagT); this._tagT = setTimeout(() => tag.classList.remove('on'), 20000);
      this._update();
    }));
    root.querySelectorAll('.card.wsum').forEach((el) => {
      const go = () => { const i = this._config.pages.findIndex((p) => p.type === 'weather'); if (i >= 0) this._goPage(i); else this._moreInfo(this._wxCfg().weather); };
      el.addEventListener('click', go); el.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    });
    root.querySelectorAll('.card.thermo').forEach((el) => bindThermo(this, el, s.cards[+el.dataset.idx]));
    this._syncHeights();
    root.querySelectorAll('.card.clim').forEach((el) => bindClimate(this, el, s.cards[+el.dataset.idx]));
    root.querySelectorAll('.row .chip').forEach((el) => {
      const cd = s.cards[+el.dataset.idx];
      el.addEventListener('click', () => {
        const pi = cd.page ? this._config.pages.findIndex((p) => p.type === cd.page) : -1;
        const si = cd.source === 'solar_now' || cd.source === 'wash_best' ? this._config.slides.findIndex((x) => x.solar) : -1;
        if (cd.source === 'media') { if (this._panel.what?.media) this._panel.close(); else this._panel.open({ media: true }); return; }
        if (cd.toggle && cd.entity) { this._hass.callService('homeassistant', 'toggle', { entity_id: cd.entity }); return; }
        if (si >= 0) this._go(si); else if (pi >= 0) this._goPage(pi); else if (cd.entity) this._moreInfo(cd.entity);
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
        <div class="glass solarhero sh-now">
          <div><div class="gtitle">Opbrengst nu</div><div class="gauge">
            <svg viewBox="0 0 120 70"><path class="track" d="M10 62 A50 50 0 0 1 110 62"/><path class="arc" d="M10 62 A50 50 0 0 1 110 62" pathLength="100"/></svg>
            <div class="gval"><span class="v">—</span><span class="u">kW</span><div class="gl"></div></div>
          </div></div>
          <div class="spark">
            <div class="sl"><span>Vandaag</span><span class="peak"></span></div>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc857" stop-opacity=".55"/><stop offset="1" stop-color="#ffc857" stop-opacity="0"/></linearGradient></defs><path class="clrl"/><path class="area" fill="url(#sg)"/><path class="line"/><line class="now" y1="0" y2="80"/></svg>
            <div class="axis"><span>06</span><span>09</span><span>12</span><span>15</span><span>18</span><span>21</span></div>
          </div>
        </div>
        <div class="glass solarhero sh-days">
          <div class="sdays">
            <div class="sl"><span>Opbrengst per dag</span><span class="sdt"></span></div>
            <div class="sdb"></div>
            <div class="lg"><i class="lself"></i>Zelf gebruikt <i class="lexp"></i>Teruggeleverd (gemeten)<span class="sdn"></span></div>
          </div>
        </div>`;
      hero.querySelector('.solarhero').addEventListener('click', () => s.solar.power_entity && this._moreInfo(s.solar.power_entity));
      this._loadHistory(s.solar);
      this._loadSolarDays(true);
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
      case 'sol_gen': case 'sol_self': case 'sol_export': case 'use_today': case 'net_today': case 'saved_today': {
        const b = this._balance(); if (!b) return { v: '—', u: '', raw: null };
        const fx = (x, d) => Number(x).toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d }), k = (x) => (x == null ? '—' : fx(x, x >= 10 ? 1 : 2)), eur = (x) => '€ ' + fx(x, 2);
        const pct = b.gen > 0.005 ? Math.round((b.self / b.gen) * 100) : null;
        switch (cd.source) {
          case 'sol_gen': return { v: k(b.gen), u: 'kWh', raw: b.gen, sec: b.measured ? 'gemeten' : `schatting · heldere lucht ${k(b.clear)}` };
          case 'sol_self': return { v: k(b.self), u: 'kWh', raw: b.self, sec: pct != null ? `${pct}% van de opwek` : 'nog niets opgewekt' };
          case 'sol_export': return { v: k(b.exp), u: 'kWh', raw: b.exp, sec: b.exp != null ? `gemeten · ${eur((b.exp || 0) * b.pE)} vergoeding` : 'geen meterdata' };
          case 'use_today': return { v: k(b.use), u: 'kWh', raw: b.use, sec: b.imp != null ? `${k(b.imp)} van het net + ${k(b.self)} eigen zon` : '' };
          case 'net_today': return { v: k(b.net), u: 'kWh', raw: b.net, sec: b.use != null ? `${k(b.use)} verbruikt − ${k(b.gen)} opgewekt` : '' };
          case 'saved_today': { const tot = this._sdays?.days?.reduce((a, d) => a + daySaved(d.today ? { ...d, est: b.gen, exp: b.exp } : d, this._prices).eur, 0); return { v: eur(b.saved), u: '', raw: b.saved, sec: tot != null ? `${this._sdays.days.length} dagen samen ${eur(tot)}` : `zon × € ${nf(b.pI, 2)} per kWh` }; }
        }
        return { v: '—', u: '', raw: null };
      }
      case 'fc_tomorrow': case 'fc_today': {
        const fc = this._fc, d = fc?.days?.[cd.source === 'fc_today' ? 0 : 1];
        if (!d) return { v: '—', u: '', raw: null, sec: 'verwachting laden…' };
        const pk = d.pts.reduce((a, p) => (p[1] > a[1] ? p : a), [0, 0]), pI = this._prices ? (this._prices.imp[1] + this._prices.imp[2]) / 2 : null;
        const rem = cd.source === 'fc_today' ? Number(this._st(fc.cfg.remaining)?.state) : NaN;
        const extra = !isNaN(rem) ? `nog ${nf(rem, 2)} kWh` : pk[1] > 5 ? `piek ~${nf(pk[1], 0)} W om ${hm(pk[0])}` : 'nauwelijks zon';
        return { v: nf(d.total, 2), u: 'kWh', raw: d.total, sec: extra + (pI != null && d.total > 0.05 ? ` · ≈ € ${nf(d.total * pI, 2)}` : '') };
      }
      case 'wash_best': {
        const L = fcLabel(this._fc); if (!L) return { v: '—', u: '', raw: null, sec: 'verwachting laden…' };
        return { v: `${L.when} ${L.span}`, u: '', raw: L.kwh, sec: L.little ? `weinig zon (~${nf(L.kwh, 2)} kWh), tijd maakt weinig uit` : `~${nf(L.kwh, 2)} kWh zon in ${this._fc.cfg.window_hours} uur` };
      }
      case 'solar_info': return { v: `${o.panels || 4} × ${Math.round(o.peak / (o.panels || 4))}`, u: 'Wp', raw: null, sec: `${nf(o.peak / 1000, 2)} kWp · westdak ${Math.round(o.tilt)}°` };
    }
    return { v: '—', u: '', raw: null };
  }

  _balance() {
    const o = this._solarCfg(); if (!o) return null;
    return todayBalance(this, o, o, this._sdays, this._prices);
  }

  async _loadSolarDays(force) {
    const o = this._solarCfg(); if (!o || !this._hass) return;
    if (this._sdLoading) return;
    if (!force && this._sdays && Date.now() - this._sdays.ts < 10 * 60e3) { this._drawDays(); return; }
    this._sdLoading = true;
    try {
      if (!this._prices) this._prices = await loadPrices(this._hass, o);
      if (!this._sdays || Date.now() - this._sdays.ts > 10 * 60e3) this._sdays = await loadSolarDays(this, o, o, o.days || 10);
    } catch (e) { /* geen data */ }
    this._sdLoading = false;
    this._drawDays(); this._update();
    const s = this._config.slides[this._slide]; if (s?.solar) this._loadHistory(s.solar);
  }

  _drawDays() {
    const el = this.shadowRoot.querySelector('.sdays'); if (!el || !this._sdays) return;
    const b = this._balance(), days = this._sdays.days.map((d) => d.today && b ? { ...d, est: b.gen, exp: b.exp } : d);
    const vals = days.map((d) => daySaved(d, this._prices));
    const max = Math.max(0.3, ...vals.map((v) => v.gen), ...days.map((d) => d.clear));
    const fmt = (x) => Number(x).toLocaleString('nl-NL', { minimumFractionDigits: x >= 1 ? 1 : 2, maximumFractionDigits: x >= 1 ? 1 : 2 });
    const wd = (t) => new Date(t).toLocaleDateString('nl-NL', { weekday: 'short' }).replace('.', '');
    el.querySelector('.sdb').innerHTML = days.map((d, i) => {
      const v = vals[i], h = (x) => Math.max(0, (x / max) * 100);
      return `<div class="sdc${d.today ? ' tod' : ''}" title="${new Date(d.d0).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })}: ${fmt(v.gen)} kWh opgewekt (${fmt(v.self)} zelf gebruikt, ${fmt(v.exp)} teruggeleverd) · € ${v.eur.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} bespaard">
        <div class="sdv">${fmt(v.gen)}</div>
        <div class="sdbar"><i class="clr" style="height:${h(d.clear).toFixed(1)}%"></i><i class="self" style="height:${h(v.self).toFixed(1)}%"></i><i class="exp" style="height:${h(v.exp).toFixed(1)}%;bottom:${h(v.self).toFixed(1)}%"></i></div>
        <div class="sdd">${d.today ? 'vandaag' : wd(d.d0)}</div></div>`;
    }).join('');
    const tot = vals.reduce((a, v) => a + v.gen, 0), eur = vals.reduce((a, v) => a + v.eur, 0);
    el.querySelector('.sdt').textContent = `${days.length} dagen: ${fmt(tot)} kWh · € ${eur.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} bespaard`;
    el.querySelector('.sdn').textContent = this._solarCfg()?.energy_stat ? '' : 'opwek geschat uit zon en bewolking';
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
    const fc = fcPts(this._st(c.tide_forecast)); if (!fc.length) { el.hidden = true; el.dataset.k = ''; return; }
    el.hidden = false;
    const key = `${fc.length}|${fc[0][0]}|${Math.floor(now / 3e5)}`; if (el.dataset.k === key) return; el.dataset.k = key;
    const cur = num(c.tide_now) ?? fc.reduce((a, p) => (Math.abs(p[0] - now) < Math.abs(a[0] - now) ? p : a))[1];
    const ahead = fc.find((p) => p[0] >= now + 30 * 6e4), rising = ahead ? ahead[1] > cur : null;
    const evs = []; for (const [id, hw] of [[c.high_water, true], [c.low_water, false]]) { const st = this._st(id), t = Date.parse(st?.attributes?.Expected_Peak_Time || ''); if (st && !isNaN(t)) evs.push({ t, v: num(id), hw }); }
    const ext = extremes(fc), nexts = (evs.length ? evs : ext.filter((e) => e.t > now)).sort((a, b) => a.t - b.t).slice(0, 2);
    const hm = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    // grafiekje: 6 uur terug tot 18 uur vooruit
    const x0 = now - 6 * 3600e3, x1 = now + 18 * 3600e3, pts = fc.filter((p) => p[0] >= x0 - 3600e3 && p[0] <= x1 + 3600e3);
    const W = 260, H = 34, vs = pts.map((p) => p[1]), lo = Math.min(...vs, cur), hi = Math.max(...vs, cur);
    const X = (t) => ((t - x0) / (x1 - x0)) * W, Y = (v) => 4 + (1 - (v - lo) / (hi - lo || 1)) * (H - 8);
    const line = pts.map((p) => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    const marks = '';
    const chart = `<svg viewBox="0 0 ${W} ${H}" class="tsp" preserveAspectRatio="none"><polygon points="0,${H} ${line} ${W},${H}" fill="rgba(100,170,255,.08)"/><polyline points="${line}" fill="none" stroke="#7fb8ff" stroke-opacity=".7" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
      <circle cx="${X(now)}" cy="${Y(cur).toFixed(1)}" r="3" fill="#fff"/>${marks}</svg>`;
    el.innerHTML = `<div class="fo-h"><span>${svg('wave')} Eb en vloed</span><small>${rising == null ? '' : rising ? 'vloed · ' : 'eb · '}${Math.round(cur)} cm</small></div>${chart}
      <div class="tnx">${nexts.map((e) => `<span>${e.hw ? 'Hoog' : 'Laag'} <b>${hm(e.t)}</b></span>`).join('')}</div>`;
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
      const log = flightLog().filter((e) => e.t >= +d0), over = log.filter((e) => e.x === 1).sort((a, b) => b.t - a.t);
      const low = over.filter((e) => e.h > 0).sort((a, b) => a.h - b.h)[0], last = over[0];
      const hm = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
      const key = `d|${over.length}|${log.length}|${all.length}|${last?.t}|${FLOG.at ? 1 : 0}`;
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
    this._updPresence();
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
    this._applySun();
    if (this._scene && c.weather_fx !== false) {
      const wst = this._st(this._wxCfg().weather), sea = this._config.pages.find((p) => p.type === 'sea') || {}, kmh = Number(this._st(sea.wind_kmh)?.state), gk = Number(this._st(sea.wind_gust)?.state);
      const demo = this._wxDemo && this._wxDemo.until > Date.now() ? this._wxDemo.state : c.weather_demo;
      const w = demo ? wxFromHA({ state: demo, attributes: { wind_speed: ['windy', 'pouring', 'lightning-rainy'].includes(demo) ? 75 : 10, wind_bearing: 250 } }) : wxFromHA(wst, { windKmh: isNaN(kmh) ? undefined : kmh, gustKmh: isNaN(gk) ? undefined : gk });
      const key = JSON.stringify(w); if (key !== this._scene._wxKey) { this._scene._wxKey = key; this._scene.setWeather(w); }
    }
    this._updFlows();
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
    if (c.fireplace?.entity) this._scene?.setFire(this._st(c.fireplace.entity)?.state === 'on');
    // ir_panels: { keuken: 'sensor.ir_paneel_keuken_vermogen' } (vermogen > 15 W, of een switch/climate die aan staat)
    for (const [id, ent] of Object.entries(c.ir_panels || {})) { const st = this._st(ent); this._scene?.setIrPanel(id, !!st && (st.state === 'on' || st.state === 'heat' || st.attributes?.hvac_action === 'heating' || parseFloat(st.state) > 15)); }
    { const d = this._st(this._roomCfg().berging?.door)?.state; if (d === 'on' || d === 'off') this._scene?.setShedDoor(d === 'on'); }
    this._updateLabels(); this._panel?.update();
    if (this._scene?.held && Date.now() - (this._heldDraw || 0) > 10e3) { this._heldDraw = Date.now(); this._scene.renderOnce(); }
    // zonnepanelen
    const sn = this._solarNow();
    if (sn) {
      const peak = sn.o.peak, w = sn.w;
      this._scene?.setSolar(w / peak);
      const hero = root.querySelector('.solarhero');
      if (hero) {
        let hw = w;
        if (sn.estimate) {
          const cc = Number(this._st(sn.o.weather || this._wxCfg?.().weather)?.attributes.cloud_coverage), gv = Number(this._st(c.pages?.find((p) => p.type === 'energy')?.power)?.state);
          hw = Math.max(w * cloudFactor(cc), !isNaN(gv) && gv < 0 ? -gv : 0);
        }
        hero.querySelector('.gval .v').textContent = nf(hw / 1000, 2);
        hero.querySelector('.arc').style.strokeDasharray = `${Math.min(100, (hw / peak) * 100)} 100`;
        hero.querySelector('.gl').textContent = sn.estimate ? (hw > 0 ? 'schatting met bewolking' : 'geen opwek') : `${Math.round((w / peak) * 100)}% van piekvermogen`;
        this._drawDays();
      }
    }
  }

  async _loadHistory(sc) {
    const id = sc?.power_entity;
    if (!id || !this._st(id)) {
      const o = this._solarCfg(); if (!o) return;
      const clr = daySeries(this._now(), o), td = this._sdays?.today;
      if (td && td.pts.length) {
        // gemeten bewolking tot nu, daarna de huidige bewolking als verwachting
        const cc = Number(this._st(o.weather || this._wxCfg?.().weather)?.attributes.cloud_coverage), last = td.pts[td.pts.length - 1][0];
        this._drawSpark([...td.pts.map((p) => [p[0], p[1]]), ...clr.filter((p) => p[0] > last).map((p) => [p[0], p[1] * cloudFactor(cc)])], true, clr);
      } else this._drawSpark(clr, true);
      return;
    }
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

  _drawSpark(pts, estimate, clear) {
    const el = this.shadowRoot.querySelector('.spark'); if (!el) return;
    const d0 = this._now(); d0.setHours(6, 0, 0, 0); const t0 = d0.getTime(), t1 = t0 + 15 * 3600e3;
    el.querySelector('.sl span').textContent = estimate ? (clear ? 'Vandaag, geschat' : 'Vandaag, heldere lucht') : 'Vandaag';
    const max = Math.max(1, ...pts.map((p) => p[1]), ...(clear || []).map((p) => p[1]));
    const X0 = (t) => ((t - t0) / (t1 - t0)) * 300, Y0 = (v) => 76 - (v / max) * 70;
    const cl = (clear || []).filter((p) => p[0] >= t0 && p[0] <= t1);
    el.querySelector('.clrl')?.setAttribute('d', cl.length > 1 ? cl.map((p, i) => `${i ? 'L' : 'M'}${X0(p[0]).toFixed(1)} ${Y0(p[1]).toFixed(1)}`).join(' ') : '');
    const X = (t) => ((t - t0) / (t1 - t0)) * 300, Y = (v) => 76 - (v / max) * 70;
    const ps = pts.filter((p) => p[0] >= t0 && p[0] <= t1);
    if (ps.length < 2) { el.querySelector('.line').setAttribute('d', ''); el.querySelector('.area').setAttribute('d', ''); el.querySelector('.peak').textContent = 'nog geen data'; return; }
    const line = ps.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ');
    el.querySelector('.line').setAttribute('d', line);
    el.querySelector('.area').setAttribute('d', `${line} L${X(ps[ps.length - 1][0]).toFixed(1)} 80 L${X(ps[0][0]).toFixed(1)} 80 Z`);
    const nx = X(+this._now()); const nl = el.querySelector('.now'); nl.setAttribute('x1', nx); nl.setAttribute('x2', nx);
    const pk = Math.max(...ps.map((p) => p[1]));
    el.querySelector('.peak').textContent = `piek ${nf(pk / 1000, 2)} kW${clear ? ` · helder ${nf(max / 1000, 2)}` : ''}`;
  }

  // ---------- stroomkabels in 3D: groen = zonnepanelen, geel = net ----------
  _buildFlowLabels(stage) {
    stage.querySelectorAll('.flab').forEach((e) => e.remove());
    this._flab = {};
    for (const k of ['solar', 'grid']) {
      const el = document.createElement('div'); el.className = `flab flab-${k}`;
      el.innerHTML = '<span class="fdot"></span><span class="ft"><b></b><small></small></span>';
      stage.appendChild(el); this._flab[k] = el;
    }
    this._scene.onFlows = () => {
      const pos = this._scene.projectFlows();
      for (const k of ['solar', 'grid']) {
        const el = this._flab[k], p = pos[k];
        if (!p || this._inside) { el.style.opacity = '0'; continue; }
        // binnen het beeld houden (niet afgesneden aan de randen)
        const W = this._scene.container.clientWidth, Hh = this._scene.container.clientHeight, hw = (el.offsetWidth || 90) / 2 + 6, hh = (el.offsetHeight || 30) / 2 + 6;
        const x0 = this._colR - this._colL > 2 * hw ? this._colL : 0, x1 = this._colR - this._colL > 2 * hw ? this._colR : W, x = Math.min(x1 - hw, Math.max(x0 + hw, p.x)), y = Math.min(Hh - hh - (this._botH || 0), Math.max(hh, p.y));
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
        el.style.opacity = String(p.vis);
      }
    };
  }
  _updFlows() {
    const c = this._config; if (!this._scene || !this._flab) return;
    // ruimte onderin die door de pillen wordt bedekt: kaartjes daarboven houden
    const rb = (this.shadowRoot.querySelector('.sh-now') || this.shadowRoot.querySelector('.row.bottom'))?.getBoundingClientRect(), sb = this._scene.container.getBoundingClientRect();
    this._botH = rb && rb.height ? Math.max(0, sb.bottom - rb.top + 4) : 0;
    // en tussen de kaarten links en rechts
    const cl = this.shadowRoot.querySelector('.col.left')?.getBoundingClientRect(), cr = this.shadowRoot.querySelector('.col.right')?.getBoundingClientRect();
    this._colL = cl && cl.width ? Math.max(0, cl.right - sb.left + 4) : 0;
    this._colR = cr && cr.width ? Math.min(sb.width, cr.left - sb.left - 4) : sb.width;
    if (c.flows === false) { this._scene.setFlows({}); return; }
    const fw = (w) => (Math.abs(w) >= 1000 ? `${nf(Math.abs(w) / 1000, 2)} kW` : `${nf(Math.abs(w), 0)} W`);
    const so = this._idle?.solarNow(), sol = so ? so.w : null;
    const gid = c.pages?.find((p) => p.type === 'energy')?.power, gv = Number(this._st(gid)?.state), grid = gid && !isNaN(gv) ? gv : null;
    this._scene.setFlows({ solar: sol, grid });
    const S = this._flab.solar, G = this._flab.grid;
    if (sol != null) { S.querySelector('b').textContent = fw(sol); S.querySelector('small').textContent = so.estimate && !so.back ? 'Zon (geschat)' : 'Zonnepanelen'; }
    if (grid != null) { G.querySelector('b').textContent = fw(grid); G.querySelector('small').textContent = grid < 0 ? 'Naar het net' : 'Van het net'; G.classList.toggle('back', grid < 0); }
  }

  // ---------- chips onderaan ----------
  _lightIds() {
    const lp = this._config.pages.find((p) => p.type === 'lights');
    if (lp) return (lp.rooms || []).flatMap((r) => (r.lights || []).map((l) => (typeof l === 'string' ? l : l.entity)));
    return Object.values(this._config.lights || {}).flat();
  }
  _updChip(el, cd) {
    // zonnepanelen en 'machine klaar': alleen zichtbaar als er iets te melden is, met pulserend lampje
    if (cd.source === 'solar_now' || cd.source === 'done') {
      let v = null, name = cd.name || '';
      if (cd.source === 'solar_now') { const so = this._idle?.solarNow(); if (so && so.w >= (cd.min_w ?? 0)) { v = so.w >= 1000 ? `${nf(so.w / 1000, 2)} kW` : `${nf(so.w, 0)} W`; name = cd.name || 'Zon wekt op'; } }
      else { const it = this._idle?.doneItems().find((x) => x.a.entity === cd.entity); if (it) { v = `${it.a.name || cd.name || ''} klaar`; name = `sinds ${String(it.t.getHours()).padStart(2, '0')}:${String(it.t.getMinutes()).padStart(2, '0')}`; } }
      el.style.display = v ? '' : 'none'; if (!v) return;
      el.querySelector('b').textContent = v; el.querySelector('small').textContent = name;
      el.dataset.tone = cd.tone || (cd.source === 'solar_now' ? 'green' : 'violet'); el.dataset.pulse = '1';
      return;
    }
    if (cd.source === 'wash_best') {
      const L = fcLabel(this._fc), h = this._now().getHours(), f = this._fc?.cfg || {};
      const vis = !!L && h >= (cd.from ?? 6) && h < (cd.until ?? 22) && !(cd.hide_little && L.little);
      el.style.display = vis ? '' : 'none'; if (!vis) return;
      el.querySelector('b').textContent = `${L.when} ${L.span}`;
      el.querySelector('small').textContent = L.little ? (cd.name ? cd.name + ' · ' : '') + 'weinig zon' : `${cd.name || 'Wassen op zon'} · ~${nf(L.kwh, 2)} kWh`;
      el.dataset.tone = L.little ? 'dim' : (cd.tone || 'green'); delete el.dataset.pulse;
      return;
    }
    const vis = chipVisible(this, cd);
    el.style.display = vis ? '' : 'none'; if (!vis) return;
    let v, name = cd.name || '', tone = '';
    if (cd.source === 'lights_on') {
      const ids = this._lightIds(), on = ids.filter((id) => this._st(id)?.state === 'on').length;
      v = on ? `${on} aan` : 'Alles uit'; tone = on ? 'warm' : 'dim';
      if (!on && cd.hide_off) { el.style.display = 'none'; return; }
    } else if (cd.source === 'media') {
      const L = this._config.media || [], a = L.find((m) => this._st(m.entity)?.state === 'playing') || L.find((m) => mediaActive(this._st(m.entity)));
      const on = L.filter((m) => !['off', 'standby', 'unavailable', 'unknown', undefined].includes(this._st(m.entity)?.state)).length;
      v = a ? mediaTitle(this._st(a.entity)) : on ? `${on} aan` : 'Uit'; if (a) name = a.name; tone = a ? 'violet' : 'dim';
    } else {
      const f = this._fmt(cd); v = `${f.v}${f.u ? ' ' + f.u : ''}`;
      if (cd.export_name && f.raw != null && f.raw < 0) { name = cd.export_name; v = `${this._fmt({ ...cd }).v.replace('-', '')}${f.u ? ' ' + f.u : ''}`; tone = 'green'; }
      else if (cd.warn_above != null && f.raw != null && f.raw > cd.warn_above) tone = 'hot';
      const st = this._st(cd.entity);
      if (st && /^binary_sensor\./.test(cd.entity) && st.state === 'on') tone = 'alert';
      if (st && cd.states) { const on = st.state === 'on'; v = cd.states[on ? 1 : 0] ?? v; tone = on ? (cd.tone_on || 'hot') : 'dim'; }
    }
    el.querySelector('b').textContent = v;
    el.querySelector('small').textContent = name;
    el.dataset.tone = tone || cd.tone || '';
  }

  // 3D stilzetten als niemand kijkt: na een paar minuten zonder muis/aanraking/toets, of als het venster niet actief is.
  // Bewegen, tikken of terug naar het venster zet hem direct weer aan. Scheelt warmte en fans op laptops.
  _startRest() {
    if (this._rest) return;
    const mins = Number(this._config?.rest_after_minutes ?? 3);
    const act = () => {
      this._lastAct = Date.now();
      if (this._scene?.held && document.visibilityState !== 'hidden' && (document.hasFocus?.() ?? true)) this._scene.hold(false);
    };
    const away = () => this._scene?.hold(true);
    const vis = () => (document.visibilityState === 'hidden' ? away() : act());
    const ev = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel', 'focus'];
    ev.forEach((e) => window.addEventListener(e, act, { passive: true, capture: true }));
    window.addEventListener('blur', away); document.addEventListener('visibilitychange', vis);
    this._lastAct = Date.now();
    const iv = mins > 0 ? setInterval(() => { if (Date.now() - this._lastAct > mins * 60e3) away(); }, 10e3) : null;
    this._rest = () => { ev.forEach((e) => window.removeEventListener(e, act, { capture: true })); window.removeEventListener('blur', away); document.removeEventListener('visibilitychange', vis); clearInterval(iv); };
  }
  _stopRest() { this._rest?.(); this._rest = null; this._scene?.hold(false); }

  _moreInfo(entityId) {
    const ev = new Event('hass-more-info', { bubbles: true, composed: true });
    ev.detail = { entityId };
    this.dispatchEvent(ev);
  }

  _tickClock() {
    const r = this.shadowRoot; if (!r.querySelector('.time')) return;
    const d = new Date();
    const p2 = (n) => String(n).padStart(2, '0'), tk = `${p2(d.getHours())}${p2(d.getMinutes())}`;
    r.querySelectorAll('.time').forEach((e) => { if (e.dataset.t !== tk) { e.dataset.t = tk; e.innerHTML = `<b>${p2(d.getHours())}</b><i>:</i><span>${p2(d.getMinutes())}</span>`; } });
    r.querySelectorAll('.date').forEach((e) => { e.textContent = d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }); });
    if (this._pageObj && this._hass) this._pageObj.update();
    const s = this._config?.slides[this._slide];
    if (s?.solar) { this._loadHistory(s.solar); this._loadSolarDays(); }
    this._loadFc();
    this._auroraTick();
  }
  // Noorderlicht in het 3D-model: elke 10 minuten, alleen als het donker is. 'huis3d-aurora' in localStorage (0-100) = voorbeeld forceren.
  async _auroraTick() {
    if (!this._scene || this._config?.aurora === false) return;
    let force = null; try { const v = localStorage.getItem('huis3d-aurora'); if (v != null && v !== '') force = +v; } catch (e) { /* geen opslag */ }
    if (force != null && !isNaN(force)) { this._scene.setAurora(force / 100); return; }
    const now = Date.now(), { lat, lon } = this._sunLL(), sp = sunPos(new Date(), lat, lon);
    if (sp.alt > -3) { this._scene.setAurora(0); return; }
    if (this._auT && now - this._auT < 10 * 60e3) return; this._auT = now;
    try {
      const [kp, kn, w] = await Promise.all([kpForecast(), kpNow(), solarWind()]);
      const mp = moonPos(new Date(), lat, lon), clouds = (this._wfc?.hourly || []).map((h) => [Date.parse(h.datetime), h.cloud_coverage]).filter((r) => r[1] != null);
      const kpv = kn?.kp ?? (kp || []).filter((r) => r.t <= now).pop()?.kp;
      const cc = clouds.length ? cloudAt(clouds, now) : this._st(this._wxCfg?.().weather || 'weather.thuis')?.attributes?.cloud_coverage;
      const a = auroraAt({ kp: kpv, bz: w?.bz, speed: w?.speed, sunAlt: sp.alt, cloud: cc, moonIllum: moonIllum(mp.phase), moonAlt: mp.alt });
      // pas tonen vanaf een redelijke kans, anders hangt er elke avond een groen waas
      this._scene.setAurora(a.score < 20 ? 0 : Math.min(1, 0.25 + (a.score - 20) / 60));
    } catch (e) { /* bron weg: niets tonen */ }
  }
  // achtergrond kleurt mee met de zon: goud uur, schemering (paars/roze), blauw uur, nacht
  _skyTint(alt) {
    const bg = this.shadowRoot.querySelector('.bg'); if (!bg) return;
    const K = [[-90, ['#1c1f25', '#0f1114', '#050607']], [-12, ['#1c1f25', '#0f1114', '#050607']], [-8, ['#1a2240', '#0f1320', '#05060b']], [-3, ['#33264a', '#181427', '#07070d']], [1, ['#47302e', '#1c1616', '#09080a']], [8, ['#3a302a', '#191614', '#09090a']], [16, ['#262a31', '#15171b', '#08090b']], [90, ['#262a31', '#15171b', '#08090b']]];
    const i = Math.max(0, K.findIndex((k) => k[0] > alt) - 1), [a0, c0] = K[i], [a1, c1] = K[Math.min(K.length - 1, i + 1)], f = a1 === a0 ? 0 : Math.min(1, Math.max(0, (alt - a0) / (a1 - a0)));
    const mix = (x, y) => { const p = (h) => [1, 3, 5].map((j) => parseInt(h.slice(j, j + 2), 16)); const A = p(x), B = p(y); return `rgb(${A.map((v, j) => Math.round(v + (B[j] - v) * f)).join(',')})`; };
    const key = Math.round(alt * 2); if (key === this._tintKey) return; this._tintKey = key;
    bg.style.background = `radial-gradient(120% 90% at 50% 30%, ${mix(c0[0], c1[0])} 0%, ${mix(c0[1], c1[1])} 48%, ${mix(c0[2], c1[2])} 100%)`;
  }

  // zonverwachting: elke 15 min opnieuw (Forecast.Solar zelf ververst ongeveer elk uur)
  async _loadFc() {
    if (!this._hass || this._fcBusy || !this._solarCfg()) return;
    if (this._fc && Date.now() - this._fc.ts < 15 * 60e3) return;
    this._fcBusy = true;
    try {
      if (!this._prices) this._prices = await loadPrices(this._hass, this._solarCfg());
      await loadForecast(this, this._config.solar_forecast);
    } catch (e) { /* geen verwachting */ }
    this._fcBusy = false; this._update();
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
.clock { flex:none; text-align:right; pointer-events:auto; display:flex; flex-direction:column; align-items:flex-end; gap:5px; }
.time { display:flex; align-items:baseline; font-size:38px; line-height:.95; font-weight:200; letter-spacing:-.03em; font-variant-numeric: tabular-nums; color:#f2f4f7; }
.time b { font-weight:300; color:#ffc857; text-shadow: 0 0 18px rgba(255,200,87,.35); }
.time i { font-style:normal; color:#ffc857; margin:0 1px; transform: translateY(-.06em); animation: tblink 2s steps(1) infinite; }
@keyframes tblink { 50% { opacity:.25; } }
@media (prefers-reduced-motion: reduce) { .time i { animation:none; } }
.date { display:flex; align-items:center; gap:8px; font-size:10.5px; font-weight:500; letter-spacing:.16em; text-transform:uppercase; color: rgba(255,255,255,.55); white-space:nowrap; }
.col { display:flex; flex-direction:column; gap:12px; justify-content:flex-start; }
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
.spark .clrl { fill:none; stroke: rgba(255,200,87,.45); stroke-width:1.2; stroke-dasharray: 3 3; vector-effect: non-scaling-stroke; }
.solarhero { flex-wrap:wrap; justify-content:center; box-sizing:border-box; width:100%; max-width:560px; row-gap:10px; column-gap:16px; }
.solarhero .spark { flex:1 1 220px; width:auto; min-width:0; } .solarhero .spark svg { width:100%; }
@media (max-height: 900px) { .solarhero .gauge { width:150px; height:94px; } .solarhero .gauge svg { width:150px; height:82px; } .sdb { height:84px; } .solarhero { padding:12px 16px; } }
.sdays { flex: 1 0 100%; border-top:1px solid rgba(255,255,255,.08); padding-top:10px; }
.sdb { display:flex; gap:6px; height:104px; align-items:stretch; }
.sdc { flex:1; display:flex; flex-direction:column; align-items:center; min-width:0; }
.sdv { font-size:10.5px; font-variant-numeric: tabular-nums; opacity:.8; height:14px; }
.sdbar { position:relative; flex:1; width:100%; max-width:30px; border-radius:6px 6px 3px 3px; background: rgba(255,255,255,.05); overflow:hidden; }
.sdbar i { position:absolute; left:0; right:0; bottom:0; display:block; }
.sdbar .clr { border-top:1px dashed rgba(255,200,87,.45); background:none; }
.sdbar .self { background: linear-gradient(#ffc857, rgba(255,200,87,.55)); border-radius:4px 4px 0 0; box-shadow: 0 0 10px rgba(255,200,87,.35); }
.sdbar .exp { background:#fff1c9; }
.sdc.tod .sdbar { box-shadow: inset 0 0 0 1px rgba(255,255,255,.25); }
.sdc.tod .sdd { color:#ffc857; opacity:1; }
.sdd { font-size:10.5px; opacity:.55; margin-top:4px; text-transform:lowercase; }
.sdays .lg { display:flex; align-items:center; gap:6px; font-size:10.5px; opacity:.6; margin-top:6px; }
.sdays .lg i { width:9px; height:9px; border-radius:2px; display:inline-block; } .sdays .lg .lself { background:#ffc857; } .sdays .lg .lexp { background:#fff1c9; margin-left:8px; }
.sdn { margin-left:auto; }
/* zonne-slide: twee panelen onderin over de volle breedte, links nu/vandaag, rechts per dag, even hoog */
.hero .solarhero { flex:1 1 0; max-width:none; min-width:0; }
.sh-now { flex-wrap:nowrap; align-items:center; }
.sh-now .spark { flex:1 1 auto; }
.sh-days { flex-direction:column; align-items:stretch; }
.sh-days .sdays { border-top:0; padding-top:0; flex:1; display:flex; flex-direction:column; }
.sh-days .sdb { flex:1; min-height:84px; }
@media (min-width: 901px) {
  .root[data-view="solar"] .ui { grid-template-areas: "head head head" "left mid right" "hero hero hero"; }
  .root[data-view="solar"] .hero { grid-area: hero; align-items:stretch; justify-content:stretch; gap:14px; }
  .root[data-view="solar"] .row.bottom { display:none; }
}
.navs { display:flex; gap:8px; align-items:center; pointer-events:auto; }
.pres { display:flex; align-items:center; gap:10px; margin-left:6px; }
.pav { display:flex; gap:10px; } .pav:empty { display:none; }
.pav1, .rotb, .sunb { all:unset; box-sizing:border-box; cursor:pointer; width:38px; height:38px; border-radius:50%; display:grid; place-items:center; flex:none; transition: box-shadow .3s, opacity .3s, color .3s, filter .3s; }
.pav1 { background: rgba(255,255,255,.12) center/cover; color:#dfe6ef; font-weight:600; font-size:14px; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); animation: pavin .35s ease-out; }
@keyframes pavin { from { opacity:0; transform: scale(.85); } to { opacity:1; transform:none; } }
.rotb { background: rgba(23,25,29,.55); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); color:#8a93a2; box-shadow: 0 0 0 2px rgba(255,255,255,.14); opacity:.6; }
.rotb svg { width:20px; height:20px; }
.rotb.on { color:#fff; opacity:1; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); }
.rotb.on svg { animation: spin360 7s linear infinite; }
@keyframes spin360 { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
@media (prefers-reduced-motion: reduce) { .rotb.on svg { animation:none; } }
.sunb { background: rgba(23,25,29,.55); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); color:#8a93a2; box-shadow: 0 0 0 2px rgba(255,255,255,.14); opacity:.6; } .sunb svg { width:20px; height:20px; }
.sunb.on { color:#ffc857; opacity:1; box-shadow: 0 0 0 2px #ffc857, 0 0 10px rgba(255,200,87,.35); }
.sunpanel { position:absolute; z-index:4; left:50%; transform:translateX(-50%); top:86px; width:min(600px, calc(100% - 28px)); box-sizing:border-box; padding:12px 16px; display:flex; flex-direction:column; gap:10px; color:#e6ebf3; font-size:13px; }
.sunpanel[hidden] { display:none !important; }
.sph { display:flex; align-items:flex-start; justify-content:space-between; gap:10px; } .spr { line-height:1.4; opacity:.9; } .spr b { font-size:15px; font-variant-numeric:tabular-nums; }
.spx { all:unset; cursor:pointer; font-size:20px; line-height:1; opacity:.6; padding:0 4px; } .spx:hover { opacity:1; }
.spd, .spb { display:flex; gap:6px; flex-wrap:wrap; } .spb { justify-content:space-between; }
.spd button, .spb button { all:unset; cursor:pointer; padding:6px 11px; border-radius:10px; font-size:12.5px; background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.13); }
.spd button:hover, .spb button:hover { background:rgba(255,255,255,.13); }
.spd button.on, .spb button.on { background:rgba(255,200,87,.22); border-color:rgba(255,200,87,.6); color:#fff; }
.spt { display:flex; align-items:center; gap:10px; font-size:12px; font-variant-numeric:tabular-nums; opacity:.92; } .spt input { flex:1; accent-color:#ffc857; height:22px; }
.sppan { margin-top:-8px; } .sppan .spg1, .sppan .spg2 { visibility:hidden; } .spps { flex:1; height:6px; border-radius:3px; margin:0 6px; background:rgba(255,255,255,.06); }
.sppt { font-size:11.5px; opacity:.7; text-align:center; margin-top:-4px; }
.wxdemo { position:absolute; top:10px; left:50%; transform:translateX(-50%); font-size:11px; padding:2px 9px; border-radius:20px; background: rgba(255,200,87,.18); color:#ffd88a; opacity:0; transition: opacity .3s; pointer-events:none; } .wxdemo.on { opacity:1; } .wsi { cursor:pointer; }
.card.wsum { position:relative; flex-direction:column; align-items:stretch; justify-content:space-between; gap:12px; padding:14px 16px; box-sizing:border-box; }
.wsh { display:flex; justify-content:space-between; font-size:12.5px; opacity:.6; } .wsgo { font-size:14px; line-height:1; }
.wsn { display:flex; align-items:center; gap:10px; } .wsi .wx { width:52px; height:52px; display:block; }
.wst { display:flex; align-items:flex-start; } .wst .v { font-size:44px; font-weight:200; letter-spacing:-.02em; line-height:1; } .wst .u { font-size:20px; font-weight:300; opacity:.6; }
.wsr { margin-left:auto; text-align:right; display:flex; flex-direction:column; gap:3px; min-width:0; }
.wsc { font-size:12px; opacity:.75; white-space:nowrap; }
.wsw { display:flex; align-items:center; justify-content:flex-end; gap:4px; font-size:12px; opacity:.55; white-space:nowrap; } .wsa svg { width:12px; height:12px; display:block; }
.wshr { display:flex; justify-content:space-between; }
.wshr:empty { display:none; } .wshr div { display:flex; flex-direction:column; align-items:center; font-size:11.5px; gap:1px; } .wshr span { opacity:.45; font-size:10.5px; } .wshr .wx { width:26px; height:26px; } .wshr b { font-weight:500; opacity:.85; font-size:13px; }
.wsf { display:flex; justify-content:space-between; gap:8px; font-size:11.5px; opacity:.55; white-space:nowrap; } .wsf .rain { color:#8cc4ff; opacity:1; }
.card.people { flex-direction:column; align-items:stretch; gap:8px; cursor:default; }
.card.people:hover { transform:none; }
.fo-d { display:grid; grid-template-columns: repeat(3, 1fr); gap:6px; } .fo-d div { display:flex; flex-direction:column; padding:7px 9px; border-radius:11px; background: rgba(255,255,255,.05); min-width:0; } .fo-d b { font-size:15px; font-weight:600; white-space:nowrap; color:#ffd88a; font-variant-numeric: tabular-nums; } .fo-d small { font-size:11px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mrows { display:flex; flex-direction:column; gap:5px; } .mrows div { display:flex; justify-content:space-between; align-items:baseline; gap:10px; font-size:12.5px; } .mrows span { opacity:.6; } .mrows b { font-weight:600; color:#ffd88a; font-variant-numeric: tabular-nums; white-space:nowrap; }
.card.ftide[hidden] { display:none; } .card.ftide { flex-direction:column; align-items:stretch; gap:8px; padding-top:12px; padding-bottom:12px; cursor:pointer; } .tnx { display:flex; justify-content:space-between; font-size:11.5px; opacity:.55; } .tnx b { font-weight:500; font-variant-numeric: tabular-nums; }
.tsp { width:100%; height:34px; display:block; overflow:visible; }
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
nav.fl { display:none; position:absolute; top:86px; left:50%; transform:translateX(-50%); z-index:2; padding:4px; border-radius:14px; }
.inside nav.fl { display:flex; } .root[data-view="solar"] nav.fl { display:none; }
nav.fl button { padding:7px 14px; font-size:13px; white-space:nowrap; }
.flab { position:absolute; left:0; top:0; pointer-events:none; display:flex; align-items:center; gap:7px; padding:4px 11px 4px 8px; border-radius:999px; background: rgba(14,16,20,.72); border:1px solid color-mix(in srgb, var(--fc) 45%, transparent); box-shadow: 0 6px 20px rgba(0,0,0,.3), 0 0 16px color-mix(in srgb, var(--fc) 18%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); opacity:0; transition: opacity .35s; white-space:nowrap; will-change: transform; --fc:#ffc857; }
.flab.flab-solar { --fc:#34d399; } .flab.flab-grid.back { --fc:#6fdc9a; }
.flab .fdot { width:7px; height:7px; border-radius:50%; background:var(--fc); box-shadow:0 0 8px var(--fc); animation: chpulse 2.4s ease-in-out infinite; }
.flab .ft { display:flex; flex-direction:column; line-height:1.15; } .flab b { font-size:12.5px; font-weight:600; font-variant-numeric: tabular-nums; } .flab small { font-size:9.5px; opacity:.6; }
.labels { position:absolute; inset:0; pointer-events:none; opacity:0; transition: opacity .4s; }
.inside .labels { opacity:1; }
.labels svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.labels line { stroke: rgba(255,255,255,.7); stroke-width:1; }
.labels circle { fill:#fff; }
.rl { all:unset; box-sizing:border-box; position:absolute; left:0; top:0; pointer-events:auto; cursor:pointer; padding:6px 11px 7px; border-radius:11px; color:#fff; background: rgba(16,18,22,.78); border:1px solid rgba(255,255,255,.14); box-shadow: inset 3px 0 0 var(--hc, transparent), 0 4px 14px rgba(0,0,0,.25); transition: opacity .3s, background .2s, border-color .2s; white-space:nowrap; }
/* binnen geen waas achter knoppen en panelen: dat moet anders elk 3D-beeld opnieuw berekend worden (zwaar op een tablet) */
.root.inside .glass, .root.inside nav, .root.inside .chip, .root.inside .rotb, .root.inside .sunb { -webkit-backdrop-filter:none; backdrop-filter:none; background-color: rgba(22,24,28,.88); }
.root.inside .side { background-color: rgba(20,22,26,.97); }
.rl:hover { background: rgba(36,39,45,.9); } .rl.sel { border-color:#ffc857; }
.rn { font-size:13px; font-weight:600; letter-spacing:.12em; text-transform:uppercase; }
.rv { font-size:12.5px; opacity:.8; font-variant-numeric: tabular-nums; }
.rv:empty { display:none; }
.rl.lit .rn::after { content:''; display:inline-block; width:7px; height:7px; border-radius:50%; background:#ffc857; margin-left:7px; vertical-align:middle; box-shadow:0 0 8px #ffc857; }
.inside .col.left, .inside .col.right { visibility:hidden; }
.hint { position:absolute; left:50%; bottom:6px; transform:translateX(-50%); font-size:11px; opacity:.35; white-space:nowrap; }

.ui { grid-template-columns: minmax(220px, 268px) 1fr minmax(220px, 268px); }
/* ---------- thermostaat ---------- */
.card.thermo { flex-direction:column; align-items:stretch; gap:6px; cursor:default; padding:12px 12px 10px; --glow:transparent; }
.card.thermo:hover { transform:none; background: rgba(20,22,26,.55); }
.thh { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; } .thn { opacity:.75; }
.thpw { all:unset; cursor:pointer; width:28px; height:28px; border-radius:9px; display:grid; place-items:center; color:#8d97a8; background: rgba(255,255,255,.06); transition: all .25s; }
.thpw svg { width:15px; height:15px; } .thpw.on { color:#ffb36b; background: rgba(255,160,90,.14); box-shadow: 0 0 0 1px rgba(255,160,90,.35); }
.thz { display:flex; gap:2px; padding:2px; border-radius:11px; background: rgba(255,255,255,.06); }
.thz button { all:unset; cursor:pointer; flex:1; text-align:center; font-size:11px; padding:4px 6px; border-radius:9px; opacity:.65; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; transition: all .2s; }
.thz button.on { opacity:1; background: rgba(255,255,255,.13); }
.dialw { position:relative; width:100%; max-width:176px; margin:0 auto; aspect-ratio:1; }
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
.dt { display:flex; align-items:flex-start; line-height:1; margin:3px 0 4px; } .dv { font-size:36px; font-weight:250; letter-spacing:-.03em; font-variant-numeric: tabular-nums; } .du { font-size:14px; opacity:.55; margin-top:5px; margin-left:2px; }
.dn { display:flex; flex-direction:column; align-items:center; gap:2px; font-size:11.5px; opacity:.8; } .dn b { font-weight:600; }
.dn .act { font-size:10.5px; padding:1px 8px; border-radius:20px; background: rgba(255,255,255,.08); } .dn .act.heating { color:#ffb36b; background: rgba(255,150,80,.16); }
.thb { all:unset; cursor:pointer; position:absolute; bottom:2%; width:30px; height:30px; border-radius:50%; display:grid; place-items:center; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.12); transition: background .2s; }
.thb:hover { background: rgba(255,255,255,.16); } .thb:active { transform: scale(.94); } .thb svg { width:16px; height:16px; }
.thb.minus { left:16%; } .thb.plus { right:16%; }
.thp { display:flex; gap:6px; }
.thp button { all:unset; cursor:pointer; flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; padding:6px 2px 5px; border-radius:11px; font-size:11px; color:#c9d0dc; background: rgba(255,255,255,.05); border:1px solid transparent; transition: all .25s; }
.thp button svg { width:16px; height:16px; }
.thp button:hover { background: rgba(255,255,255,.1); }
.thp button.on { color:#fff; border-color: color-mix(in srgb, var(--pc) 70%, transparent); background: color-mix(in srgb, var(--pc) 20%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--pc) 30%, transparent); }
.thp button.on svg { color: var(--pc); }
/* ---------- binnenklimaat ---------- */
.card.clim { flex-direction:column; align-items:stretch; gap:0; cursor:default; padding:10px 10px 6px; }
.card.clim:hover { transform:none; background: rgba(20,22,26,.55); }
.clh { display:flex; justify-content:space-between; align-items:center; font-size:12.5px; opacity:.75; padding:0 4px 4px; }
.clhu { display:flex; align-items:center; gap:4px; opacity:.7; } .clhu svg { width:13px; height:13px; } .clhu i { width:1px; height:10px; background: rgba(255,255,255,.3); margin:0 3px; }
.clr { all:unset; cursor:pointer; display:grid; grid-template-columns: 1fr auto 64px; align-items:center; gap:8px; padding:5px 4px; border-radius:10px; transition: background .2s; }
.clr + .clr { border-top:1px solid rgba(255,255,255,.06); }
.clr:hover { background: rgba(255,255,255,.07); }
.cln { font-size:12.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.clt { font-size:13px; opacity:.85; font-variant-numeric: tabular-nums; } .clt b { font-size:16px; font-weight:600; }
.clv { display:flex; align-items:center; gap:6px; justify-content:flex-end; font-size:12.5px; font-variant-numeric: tabular-nums; opacity:.85; }
.clb { flex:1; height:4px; border-radius:2px; background: rgba(255,255,255,.1); overflow:hidden; } .clb i { display:block; height:100%; border-radius:2px; background:#6fb2ff; transition: width .6s; }
.clr.humid .clb i { background:#ffb26b; } .clr.humid .clv span { color:#ffc48e; }
/* ---------- chips onderaan ---------- */
.row.bottom { flex-wrap:wrap; gap:6px; align-items:center; justify-content:center; align-content:flex-end; overflow:visible; padding:2px 0; min-width:0; }
.row.bottom::-webkit-scrollbar { display:none; }
@media (min-width: 901px) { .row.bottom { margin-inline:-130px; } } /* chips mogen onder de kolommen door, zodat ze op één rij passen */
.chip { all:unset; pointer-events:auto; cursor:pointer; flex:none; display:flex; align-items:center; gap:7px; padding:4px 11px 4px 4px; border-radius:999px; background: rgba(20,22,26,.7); box-shadow: 0 6px 20px rgba(0,0,0,.25); border:1px solid rgba(255,255,255,.14); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); transition: transform .2s, background .2s; --tc:#ffd27a; }
.chip:hover { background: rgba(36,39,45,.8); transform: translateY(-1px); }
.chi { width:26px; height:26px; border-radius:50%; display:grid; place-items:center; color:var(--tc); background: color-mix(in srgb, var(--tc) 16%, transparent); } .chi svg { width:14px; height:14px; }
.cht { display:flex; flex-direction:column; line-height:1.15; } .cht b { max-width:118px; overflow:hidden; text-overflow:ellipsis; font-size:13px; font-weight:600; font-variant-numeric: tabular-nums; white-space:nowrap; } .cht small { font-size:9.5px; opacity:.6; white-space:nowrap; }
.chip[data-tone="green"] { --tc:#6fdc9a; } .chip[data-tone="hot"] { --tc:#ff8a5a; } .chip[data-tone="blue"] { --tc:#7fc0ff; }
.chip[data-tone="warm"] { --tc:#ffc857; } .chip[data-tone="warm"] .chi { box-shadow: 0 0 14px rgba(255,200,87,.35); } .chip[data-tone="dim"] { --tc:#9aa4b5; }
.chip[data-tone="alert"] { --tc:#ff8a7a; border-color: rgba(255,120,100,.5); }
.chip[data-tone="violet"] { --tc:#b9a6ff; }
.chip[data-pulse] { border-color: color-mix(in srgb, var(--tc) 45%, transparent); }
.chip[data-pulse] .chi { position:relative; }
.chip[data-pulse] .chi::after { content:''; position:absolute; top:-1px; right:-1px; width:7px; height:7px; border-radius:50%; background:var(--tc); box-shadow:0 0 8px var(--tc); animation: chpulse 2.4s ease-in-out infinite; }
@keyframes chpulse { 50% { opacity:.25; transform:scale(.7); } }
@media (max-width: 900px) {
  .root { height:auto; min-height:0; }
  .rail { position:relative; left:auto; top:auto; bottom:auto; width:auto; margin:10px 10px 0; flex-direction:row; justify-content:space-around; padding:5px; border-radius:18px; }
  .rlogo { margin:0; width:40px; height:40px; flex:none; } .rb { flex:1; width:auto; padding:7px 0 6px; font-size:10.5px; gap:3px; } .rb svg { width:20px; height:20px; }
  .main, .main.hasrail { position:relative; inset:auto; left:auto; } .page { position:relative; inset:auto; }
  .bg { position:absolute; }
  .stage { position:absolute; inset:68px 0 auto 0; height:52vh; }
  .sunpanel { top:calc(68px + 52vh - 6px); transform:translate(-50%,-100%); padding:8px 10px; gap:7px; border-radius:14px; } .spr { font-size:12px; } .spr b { font-size:13.5px; } .spd { flex-wrap:nowrap; overflow-x:auto; scrollbar-width:none; } .spd button, .spb button { padding:5px 9px; font-size:12px; white-space:nowrap; } .spt { gap:8px; }
  .ui { position:relative; inset:auto; padding:12px; gap:10px; grid-template-columns:1fr 1fr;
    grid-template-rows: 48px calc(52vh - 4px) auto auto auto; grid-template-areas: "head head" "gap gap" "left right" "mid mid" "bottom bottom"; }
  header { gap:8px; } .sub, .clock, .logo { display:none; } .title { font-size:17px; }
  nav button { padding:8px 10px; font-size:13px; }
  .col { justify-content:flex-start; gap:10px; }
  .card { padding:12px; gap:10px; } .card .v { font-size:19px; } .card .ic { width:32px; height:32px; }
  .hero { justify-content:stretch; align-items:stretch; } .solarhero { flex-direction:column; width:100%; gap:12px; } .spark, .spark svg { width:100%; } .solarhero { max-width:none; } .sdn { display:none; } .hero { flex-direction:column; gap:10px; } .sh-now { flex-direction:column; }
  .row { display:grid; grid-template-columns:1fr 1fr; } .row .card { max-width:none; }
  .hint { display:none; }
  .navs { flex-wrap:nowrap; gap:6px; } nav button > span:not(.orb) { display:none; } nav.fl { top:76px; } nav.fl button { padding:6px 11px; font-size:12.5px; } nav button { padding:8px 11px; } .pres, .pav { gap:7px; } .pav1, .rotb, .sunb { width:34px; height:34px; }
  .plist { flex-direction:column; gap:6px; } .card.people { min-width:0; }
  header { justify-content:center; } .brand { display:none; }
  .row.bottom { display:flex; flex-wrap:wrap; justify-content:flex-start; overflow:visible; } .chip { padding:6px 12px 6px 6px; } .chi { width:28px; height:28px; }
  .dialw { max-width:200px; }
  .ui { grid-template-columns:1fr 1fr; grid-template-rows: 48px calc(52vh - 4px) auto auto auto auto; grid-template-areas: "head head" "gap gap" "left left" "right right" "mid mid" "bottom bottom"; }
  .labels { height:52vh; top:68px; inset:68px 0 auto 0; }
  .inside .col.left, .inside .col.right { visibility:visible; }
  .dial { touch-action:pan-y; }
}
/* telefoon: grotere tikvlakken, tekst op Buiten/Binnen, compacte kamerlabels */
@media (max-width: 599px) {
  .rail { justify-content:space-between; gap:2px; } .rb { min-width:0; flex:0 1 auto; }
  .navs nav { padding:3px; } .navs nav button { box-sizing:border-box; min-width:44px; height:42px; padding:0 11px; justify-content:center; }
  .navs nav.io button svg { display:none; } .navs nav.io button > span { display:inline; }
  nav.fl { left:12px; right:12px; transform:none; top:78px; padding:3px; justify-content:space-between; gap:2px; }
  nav.fl button { box-sizing:border-box; height:42px; min-width:42px; padding:0 9px; justify-content:center; font-size:13px; }
  .ui .heatleg { top:136px; }
  .rl { display:flex; align-items:baseline; gap:6px; padding:6px 9px; border-radius:10px; }
  .rl::before { content:''; position:absolute; inset:-5px; }
  .rn { font-size:12px; letter-spacing:.02em; text-transform:none; } .rv { font-size:12px; } .rx { display:none; }
  .rl.lit .rn::after { width:6px; height:6px; margin-left:5px; }
}
@media (max-width: 379px) { .rail .rb { font-size:10px; } .rail .rlogo { width:36px; height:36px; } .navs nav button { padding:0 8px; min-width:40px; } nav.fl button { padding:0 6px; min-width:38px; } }
` + PAGE_STYLE + SPACE_STYLE + IDLE_STYLE + PANEL_STYLE;

if (!customElements.get('huis3d-card')) {
  customElements.define('huis3d-card', Huis3dCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'huis3d-card', name: 'Huis 3D', description: 'Ons huis in 3D met info-kaartjes en slides (o.a. zonnepanelen).', preview: false });
  console.info(`%c HUIS3D-CARD %c v${VERSION} `, 'background:#ffc857;color:#111;font-weight:700', 'background:#222;color:#fff');
}
