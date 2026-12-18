// Tabblad Ruimte: noorderlicht, de hemel boven het huis, lanceringen, zichtbare satellieten, maan, meteoren en de zon.
import { Page, registerPage, moonSvg, moonName } from './pages.js';
import { sunPos, moonPos } from './solar.js';
import {
  kpForecast, kpNow, solarWind, bzSeries, ovation, flares, flareRank, launches, auroraAt, auroraTonight, auroraLabel, kpColor,
  moonIllum, moonTimes, nextPhase, nextShowers, SatSky, cacheInfo, cloudAt,
} from './space.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });
const hm = (t) => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
const DIRS = ['N', 'NNO', 'NO', 'ONO', 'O', 'OZO', 'ZO', 'ZZO', 'Z', 'ZZW', 'ZW', 'WZW', 'W', 'WNW', 'NW', 'NNW'];
const dirName = (deg) => DIRS[Math.round(((deg % 360) + 360) % 360 / 22.5) % 16];
const HOUR = 3600e3, DAY = 864e5;
const SI = {
  rocket: 'M12 2c3 2.5 4.5 6 4.5 10.5L14 16h-4l-2.5-3.5C7.5 8 9 4.5 12 2z M12 7.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z M9.5 13.5L6 15.5l1 4 3-2 M14.5 13.5l3.5 2-1 4-3-2 M10.5 19l1.5 3 1.5-3',
  sat: 'M8.5 8.5l7 7 M4 9l5-5 3 3-5 5z M12 17l5-5 3 3-5 5z M13.5 10.5l2.5-2.5 M18 3.5a3 3 0 0 1 2.5 2.5 M17.5 1a6 6 0 0 1 5.5 5.5',
  aurora: 'M3 20c2-6 2-12 4-15 M8 20c1-5 2-9 4-12 M13 20c1-4 3-8 6-10 M2 21h20 M17 4l.5 1.5L19 6l-1.5.5L17 8l-.5-1.5L15 6l1.5-.5z',
  sky: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 3v18 M3 12h18 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  meteor: 'M21 3L10 14 M17 3l-9 9 M21 7l-9 9 M7.5 14.5a2.5 2.5 0 1 0 2 2',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1',
  moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z', play: 'M8 5v14l11-7z',
};
const sico = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${(SI[n] || SI.sky).split(' M').map((d, i) => `<path d="${i ? 'M' + d : d}"/>`).join('')}</svg>`;
const dayWord = (t, now) => {
  const a = new Date(now); a.setHours(0, 0, 0, 0); const d = Math.floor((t - a) / DAY);
  return d === 0 ? 'vandaag' : d === 1 ? 'morgen' : d === -1 ? 'gisteren' : new Date(t).toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }).replace('.', '');
};
const until = (ms) => {
  const s = Math.max(0, Math.floor(Math.abs(ms) / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  if (d >= 1) return `${d} d ${h} u`;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`;
};
const STATUS = { Go: ['Go', '#5ee6a0'], TBC: ['Nog niet zeker', '#b0b8c4'], TBD: ['Datum nog open', '#8a93a2'], Hold: ['Pauze', '#ffb347'], 'In Flight': ['Onderweg', '#6fb2ff'], Success: ['Gelukt', '#5ee6a0'], Failure: ['Mislukt', '#ff6b5b'], 'Partial Failure': ['Deels mislukt', '#ffb347'] };
const COUNTRY = { US: 'VS', CN: 'China', RU: 'Rusland', FR: 'Frans-Guyana', GF: 'Frans-Guyana', IN: 'India', JP: 'Japan', NZ: 'Nieuw-Zeeland', KZ: 'Kazachstan', KR: 'Zuid-Korea', GB: 'VK', NO: 'Noorwegen', SE: 'Zweden', DE: 'Duitsland', AU: 'Australië' };

class SpacePage extends Page {
  ll() { const c = this.hass?.config || {}; return { lat: this.cfg.latitude ?? c.latitude ?? 52.62, lon: this.cfg.longitude ?? c.longitude ?? 4.63 }; }
  render() {
    const c = this.cfg;
    this.el.innerHTML = this.head(c.name || 'Ruimte', '') + `
      <div class="grid g4 spg">
        ${this.panel('s2 sau', `${sico('aurora')} Noorderlicht`, `<div class="aun"><div class="ring"></div><div class="aut"></div></div><div class="ah"><div class="ahh"><span>Vannacht per uur</span><small class="abest"></small></div><div class="ahc"></div></div><div class="akp"><div class="ahh"><span>Kp komende dagen</span><small>stippellijn = wat Egmond ongeveer nodig heeft</small></div><div class="akc"></div></div>`)}
        ${this.panel('s2 ssky', `${sico('sky')} Hemel boven het huis`, `<div class="skw"><div class="skp"></div><div class="skf"></div></div>`, '<span class="matt sktm"></span>')}
        ${this.panel('s2 slau', `${sico('rocket')} Lanceringen`, '<div class="lnx"></div><div class="lls"></div>')}
        ${this.panel('s2 spas', `${sico('sat')} Satellieten zien`, '<div class="pls"></div><div class="pnote">Je ziet een satelliet alleen in de schemering: jij staat al in het donker, hij hangt nog in de zon. Starlink-treinen zijn net gelanceerd en vliegen nog laag als een rij lichtpuntjes; na een paar weken zijn ze nauwelijks meer te zien.</div>')}
        ${this.panel('s1 smoon', `${sico('moon')} Maan`, '<div class="mnb"></div>')}
        ${this.panel('s2 smet', `${sico('meteor')} Vallende sterren`, '<div class="mtl"></div>')}
        ${this.panel('s1 ssun', `${sico('sun')} Zon`, '<div class="snb"></div>')}
      </div>
      <div class="lhint">Bronnen: NOAA Space Weather Prediction Center, The Space Devs, CelesTrak · bewolking uit de weerverwachting · alles bijgewerkt in de achtergrond</div>`;
    this.sky = this.sky || null;
    this._t1 = setInterval(() => this.tick(), 1000);
    this._t2 = setInterval(() => this.drawSky(), 20e3);
    this._t3 = setInterval(() => this.load(), 5 * 60e3);
    this.watchSize();
    this.load();
  }
  destroy() { super.destroy(); clearInterval(this._t1); clearInterval(this._t2); clearInterval(this._t3); }
  async clouds() {
    const f = this.card._fc?.hourly;
    if (f?.length) return f.map((h) => [Date.parse(h.datetime), h.cloud_coverage]).filter((r) => !isNaN(r[0]) && r[1] != null).sort((a, b) => a[0] - b[0]);
    if (this._cl && Date.now() - this._cl.ts < 30 * 60e3) return this._cl.rows;
    let rows = [];
    try {
      const wid = this.cfg.weather || 'weather.thuis', hass = this.hass;
      const fc = hass?.demoForecast ? hass.demoForecast('hourly') : (await hass.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type: 'hourly' }, target: { entity_id: wid }, return_response: true }))?.response?.[wid]?.forecast;
      rows = (fc || []).map((h) => [Date.parse(h.datetime), h.cloud_coverage]).filter((r) => !isNaN(r[0]) && r[1] != null).sort((a, b) => a[0] - b[0]);
    } catch (e) { rows = []; }
    this._cl = { ts: Date.now(), rows }; return rows;
  }
  async load() {
    const { lat, lon } = this.ll();
    const step = async (fn) => { try { await fn(); } catch (e) { /* bron tijdelijk weg */ } };
    // snelle bronnen eerst, daarna de zware
    await Promise.all([
      step(async () => { [this.kp, this.kpn, this.wind, this.cl] = await Promise.all([kpForecast(), kpNow(), solarWind(), this.clouds()]); this.drawAurora(); }),
      step(async () => { this.launch = await launches(); this.drawLaunches(); }),
      step(async () => { this.fl = await flares(); this.drawSun(); }),
    ]);
    this.drawMoon(); this.drawMeteors();
    await step(async () => { [this.ov, this.bz] = await Promise.all([ovation(lat, lon), bzSeries()]); this.drawAurora(); });
    await step(async () => {
      if (!this.sky) this.sky = new SatSky(lat, lon);
      await this.sky.load(); this.drawSky();
      // overkomsten in stukjes, zodat het scherm niet hapert
      await new Promise((r) => setTimeout(r, 30));
      this.passes = this.sky.passes(Date.now()); this.drawPasses(); this.drawSky();
    });
    if (!this.sky?.ready) this.drawSky();
    this.drawHeader();
  }
  update() { /* alles loopt op eigen klokjes */ }
  draw() { this.drawAurora(); this.drawSky(); }

  // ---------- kop ----------
  drawHeader() {
    const sub = this.el.querySelector('.ph .sub'); if (!sub) return;
    const parts = [];
    if (this.au) parts.push(`Noorderlicht: ${auroraLabel(this.au.score).t.toLowerCase()}`);
    const nx = (this.launch || []).find((l) => l.net > Date.now() - HOUR);
    if (nx) parts.push(`volgende lancering ${nx.net > Date.now() ? (nx.net - Date.now() < DAY ? 'over ' + until(nx.net - Date.now()).slice(0, 5).replace(':', ' u ') + ' m' : dayWord(nx.net, Date.now())) : 'nu bezig'}`);
    const p = (this.passes || []).find((x) => x.t1 > Date.now());
    if (p) parts.push(`${p.name} ${dayWord(p.t0, Date.now())} ${hm(p.t0)}`);
    sub.textContent = parts.join(' · ');
  }

  // ---------- noorderlicht ----------
  auroraNow() {
    const { lat, lon } = this.ll(), now = Date.now(), sp = sunPos(new Date(), lat, lon), mp = moonPos(new Date(), lat, lon);
    const kpv = this.kpn?.kp ?? (this.kp || []).filter((r) => r.t <= now).pop()?.kp ?? null;
    return auroraAt({ kp: kpv, ov: this.ov?.band, bz: this.wind?.bz, speed: this.wind?.speed, sunAlt: sp.alt, cloud: cloudAt(this.cl, now), moonIllum: moonIllum(mp.phase), moonAlt: mp.alt });
  }
  drawAurora() {
    const box = this.el.querySelector('.aun'); if (!box) return;
    if (!this.kp && !this.kpn) {
      const e = cacheInfo('kp'); box.querySelector('.aut').innerHTML = `<div class="empty">${e?.err ? 'NOAA is nu niet bereikbaar.' : 'Gegevens laden…'}</div>`; return;
    }
    const { lat, lon } = this.ll(), now = Date.now(), a = this.au = this.auroraNow(), L = auroraLabel(a.score);
    const kpv = this.kpn?.kp ?? null;
    const tn = auroraTonight({ kp: this.kp, ov: this.ov?.band, wind: this.wind, clouds: this.cl, lat, lon, now });
    const best = tn.reduce((m, r) => (r.score > (m?.score ?? -1) ? r : m), null);
    const night = tn.filter((r) => r.dark > 0.5), kmax = Math.max(0, ...night.map((r) => r.kp ?? 0));
    const why = { activity: 'te weinig activiteit op de zon', light: 'het is nog te licht', clouds: 'te veel bewolking' }[a.limit];
    // ring
    const R = 44, C = 2 * Math.PI * R, k = Math.max(0.02, a.score / 100);
    box.querySelector('.ring').innerHTML = `<svg viewBox="0 0 110 110"><defs><linearGradient id="aug" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#3ddc97"/><stop offset="1" stop-color="#b58cff"/></linearGradient></defs><circle cx="55" cy="55" r="${R}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="9"/><circle cx="55" cy="55" r="${R}" fill="none" stroke="url(#aug)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C * k).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 55 55)"/><text x="55" y="59" text-anchor="middle" class="rv">${a.score}<tspan class="rp">%</tspan></text><text x="55" y="75" text-anchor="middle" class="rs">kans nu</text></svg>`;
    const bz = this.wind?.bz, sp = this.wind?.speed;
    box.querySelector('.aut').innerHTML = `<div class="big2" style="color:${L.c}">${L.t}</div><div class="sec">${a.score >= 5 ? esc(L.s) : `Vooral ${why}.`}</div>
      <div class="chips ach">
        <div><span>Kp nu</span><b style="color:${kpColor(kpv ?? 0)}">${kpv != null ? nf(kpv, 1) : '—'}</b></div>
        <div><span>Kp max vannacht</span><b style="color:${kpColor(kmax)}">${night.length ? nf(kmax, 1) : '—'}</b></div>
        <div title="Zuidwaarts (negatief) magneetveld in de zonnewind opent de deur voor noorderlicht"><span>Bz</span><b style="color:${bz < -6 ? '#ff6b9a' : bz < 0 ? '#ffb347' : '#cfd6e2'}">${bz != null && !isNaN(bz) ? nf(bz, 1) : '—'} <small>nT</small></b></div>
        <div><span>Zonnewind</span><b>${sp ? nf(sp, 0) : '—'} <small>km/s</small></b></div>
      </div>${this.bz?.length > 5 ? this.bzSpark() : ''}`;
    this.el.querySelector('.abest').textContent = best && best.score >= 5 ? `beste kans ${hm(best.t)}–${hm(best.t + HOUR)} (${best.score}%)` : 'Kp 6 of meer nodig voor Egmond';
    // uurbalken: hoogte = kans, grijze band = bewolking
    const W = this.w('.ahc'), H = 64, n = tn.length, bw = (W - 8) / Math.max(1, n);
    let s = `<svg width="${W}" height="${H + 16}" class="chart">`;
    tn.forEach((r, i) => {
      const x = 4 + i * bw, cl = r.cloud ?? 0, h = Math.max(2, (r.score / 100) * H);
      s += `<rect x="${x + 1}" y="0" width="${bw - 2}" height="${H}" rx="3" fill="rgba(180,190,205,${0.04 + 0.14 * cl / 100})"><title>${hm(r.t)}: bewolking ${nf(cl, 0)}%</title></rect>`;
      s += `<rect x="${x + bw * 0.2}" y="${H - h}" width="${bw * 0.6}" height="${h}" rx="2" fill="${r.score >= 5 ? 'url(#aug2)' : 'rgba(255,255,255,.18)'}"><title>${hm(r.t)}: ${r.score}% · Kp ${r.kp != null ? nf(r.kp, 1) : '—'} · bewolking ${nf(cl, 0)}%</title></rect>`;
      if (r.dark < 0.3) s += `<rect x="${x + 1}" y="0" width="${bw - 2}" height="${H}" rx="3" fill="rgba(255,200,87,.05)"/>`;
      if (i % 2 === 0) s += `<text class="xt" x="${x + bw / 2}" y="${H + 12}" text-anchor="middle">${String(new Date(r.t).getHours()).padStart(2, '0')}</text>`;
    });
    s += '<defs><linearGradient id="aug2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3ddc97"/><stop offset="1" stop-color="#b58cff"/></linearGradient></defs></svg>';
    this.el.querySelector('.ahc').innerHTML = s;
    // Kp per 3 uur, vandaag t/m overmorgen
    const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
    const kp = (this.kp || []).filter((r) => r.t >= +d0 - 3 * HOUR && r.t < +d0 + 3 * DAY);
    if (kp.length) {
      const W2 = this.w('.akc'), H2 = 46, m = kp.length, b2 = (W2 - 8) / m, Y = (v) => H2 - (Math.min(9, v) / 9) * H2;
      let t = `<svg width="${W2}" height="${H2 + 16}" class="chart">`;
      kp.forEach((r, i) => {
        const x = 4 + i * b2, past = r.t + 3 * HOUR < now, cur = r.t <= now && now < r.t + 3 * HOUR;
        t += `<rect x="${x + 0.8}" y="${Y(r.kp)}" width="${b2 - 1.6}" height="${H2 - Y(r.kp)}" rx="1.5" fill="${kpColor(r.kp)}" opacity="${past ? 0.35 : cur ? 1 : 0.8}"><title>${dayWord(r.t, now)} ${hm(r.t)}: Kp ${nf(r.kp, 1)}${r.kind === 'predicted' ? ' (verwacht)' : ''}</title></rect>`;
        if (new Date(r.t).getHours() === 0 && i) t += `<line x1="${x}" x2="${x}" y1="0" y2="${H2 + 4}" stroke="rgba(255,255,255,.15)"/>`;
        if (new Date(r.t).getHours() === 12) t += `<text class="xt" x="${x}" y="${H2 + 12}" text-anchor="middle">${dayWord(r.t, now)}</text>`;
      });
      t += `<line x1="4" x2="${W2 - 4}" y1="${Y(6)}" y2="${Y(6)}" stroke="#ff6b9a" stroke-dasharray="3 3" opacity=".6"/><text x="${W2 - 6}" y="${Y(6) - 3}" text-anchor="end" class="xt">Kp 6</text></svg>`;
      this.el.querySelector('.akc').innerHTML = t;
    }
    this.drawHeader();
  }
  bzSpark() {
    const P = this.bz, W = 220, H = 30, t0 = P[0][0], t1 = P[P.length - 1][0], mx = Math.max(10, ...P.map((p) => Math.abs(p[1])));
    const X = (t) => ((t - t0) / Math.max(1, t1 - t0)) * W, Y = (v) => H / 2 - (v / mx) * (H / 2 - 1);
    const d = P.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('');
    return `<div class="bzs"><span>Bz laatste 3 uur</span><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><clipPath id="bzc"><rect x="0" y="${H / 2}" width="${W}" height="${H / 2}"/></clipPath><line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="rgba(255,255,255,.2)"/><path d="${d}" fill="none" stroke="#9fb0c8" stroke-width="1.3"/><path d="${d}" fill="none" stroke="#ff6b9a" stroke-width="1.6" clip-path="url(#bzc)"/></svg><small>onder de lijn = gunstig</small></div>`;
  }

  // ---------- hemelkaart ----------
  drawSky() {
    const box = this.el.querySelector('.skp'); if (!box) return;
    const { lat, lon } = this.ll(), d = new Date(), R = 100;
    const P = (az, el) => { const r = (R * (90 - Math.max(0, el))) / 90, a = (az * Math.PI) / 180; return [r * Math.sin(a), -r * Math.cos(a)]; };
    const sun = sunPos(d, lat, lon), moon = moonPos(d, lat, lon);
    const N = this.sky?.ready ? this.sky.now(d) : null;
    const auk = this.au ? Math.min(1, this.au.act * this.au.dark) : 0;
    let s = `<svg viewBox="-112 -112 224 224" class="skys"><defs><radialGradient id="skbg"><stop offset="0" stop-color="${sun.alt > 0 ? '#2b4a72' : sun.alt > -8 ? '#24325a' : '#121a2e'}"/><stop offset="1" stop-color="${sun.alt > 0 ? '#1a2a44' : '#0a0f1c'}"/></radialGradient>
      <radialGradient id="skau" cx="0" cy="-100" r="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3ddc97" stop-opacity=".85"/><stop offset=".45" stop-color="#3ddc97" stop-opacity=".25"/><stop offset=".7" stop-color="#b58cff" stop-opacity=".12"/><stop offset="1" stop-color="#b58cff" stop-opacity="0"/></radialGradient><clipPath id="skc"><circle r="${R}"/></clipPath></defs>
      <circle r="${R}" fill="url(#skbg)"/>`;
    if (auk > 0.05) s += `<rect x="-${R}" y="-${R}" width="${2 * R}" height="${R * 1.1}" fill="url(#skau)" opacity="${(0.25 + 0.75 * auk).toFixed(2)}" clip-path="url(#skc)"/>`;
    s += `<g class="skg"><circle r="${(R * 60) / 90}"/><circle r="${(R * 30) / 90}"/><line x1="-${R}" x2="${R}" y1="0" y2="0"/><line y1="-${R}" y2="${R}" x1="0" x2="0"/></g><circle r="${R}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/>`;
    s += [['N', 0], ['O', 90], ['Z', 180], ['W', 270]].map(([l, a]) => { const [x, y] = P(a, -8); return `<text x="${x * 1.04}" y="${y * 1.04 + 3.5}" text-anchor="middle" class="skl${l === 'N' ? ' n' : ''}">${l}</text>`; }).join('');
    s += `<text x="${(R * 60) / 90 * 0.71 + 2}" y="${-(R * 60) / 90 * 0.71}" class="skd">30°</text><text x="${(R * 30) / 90 * 0.71 + 2}" y="${-(R * 30) / 90 * 0.71}" class="skd">60°</text>`;
    // zee in het westen: een kleine aanwijzing
    s += `<text x="-${R - 8}" y="${R - 6}" class="skd">zee ↖</text>`;
    if (N) for (const p of N.sl) { const [x, y] = P(p.az, p.el); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.train ? 1.7 : 1.05}" fill="${p.train ? '#7fc0ff' : '#dbe6ff'}" opacity="${p.lit && N.dark ? 0.95 : p.lit ? 0.55 : 0.22}"/>`; }
    // volgende zichtbare ISS-baan
    const np = (this.passes || []).find((x) => x.t1 > Date.now() && x.kind === 'iss');
    if (np && np.t0 - Date.now() < 18 * HOUR && np.track.length > 1) {
      const pts = np.track.map(([az, el]) => P(az, el)), [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 2];
      const ang = (Math.atan2(ey - py, ex - px) * 180) / Math.PI, [mx, my] = P(np.azmax, np.max), out = Math.hypot(mx, my) || 1, sx = mx + (mx / out) * 4, sy = my + (my / out) * 4 + 3;
      s += `<polyline points="${pts.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#ffd27a" stroke-width="1.3" stroke-dasharray="3 3" opacity=".85"/><path d="M0 0L-6 -3L-6 3Z" fill="#ffd27a" transform="translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${ang.toFixed(0)})"/><text x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" text-anchor="${mx < 0 ? 'end' : 'start'}" class="skt">ISS ${hm(np.t0)}</text>`;
    }
    if (moon.alt > 0) { const [x, y] = P(moon.az, moon.alt); s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="9" fill="rgba(240,232,200,.12)"/>${moonGlyph(moon.phase, 5.5)}</g>`; }
    if (sun.alt > 0) { const [x, y] = P(sun.az, sun.alt); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="rgba(255,200,87,.18)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#ffc857"/>`; }
    for (const st of N?.st || []) if (st.el > 0) { const [x, y] = P(st.az, st.el); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${st.kind === 'iss' ? '#ffd27a' : '#ff9f6b'}" stroke="#0a0f1c" stroke-width="1"/><text x="${(x + 6).toFixed(1)}" y="${(y + 3).toFixed(1)}" class="skt">${st.name}</text>`; }
    box.innerHTML = s + '</svg>';
    // feiten ernaast
    const f = this.el.querySelector('.skf');
    if (!N) {
      const e = cacheInfo('tle-starlink');
      f.innerHTML = `<div class="empty">${e?.err ? 'Satellietbanen nog niet binnen (CelesTrak geeft ze hooguit eens per 2 uur per adres). Even geduld.' : 'Satellietbanen laden…'}</div>`;
    } else {
      const iss = N.st.find((x) => x.kind === 'iss');
      const tr = (this.sky.trains || []);
      f.innerHTML = `<div class="skn"><div class="big2">${nf(N.sl.length, 0)}</div><div class="sec">Starlinks nu boven de horizon${N.dark && N.lit ? `, ${nf(N.lit, 0)} daarvan in de zon` : ''}</div><div class="sec">van de ${nf(N.total, 0)} in een baan om de aarde</div></div>
        ${iss ? `<div class="skr"><i style="background:#ffd27a"></i><div><b>ISS</b><div class="sec">${iss.el > 0 ? `nu boven ons, ${nf(iss.el, 0)}° hoog in het ${dirName(iss.az)}` : `nu onder de horizon, ${nf(iss.km, 0)} km ver`} · ${nf(iss.altKm, 0)} km hoog</div></div></div>` : ''}
        ${tr.length ? `<div class="skr"><i style="background:#7fc0ff"></i><div><b>${tr.length === 1 ? '1 verse trein' : `${tr.length} verse treinen`}</b><div class="sec">${tr.slice(0, 3).map((g) => `${g.count} sats op ~${nf(g.altKm, 0)} km`).join(' · ')}</div></div></div>` : '<div class="skr"><i style="background:#7fc0ff"></i><div><b>Geen verse trein</b><div class="sec">er hangt nu geen net gelanceerde rij laag</div></div></div>'}
        <div class="sklg"><span><i style="background:#dbe6ff"></i>Starlink</span><span><i style="background:#7fc0ff"></i>trein</span>${auk > 0.05 ? '<span><i style="background:#3ddc97"></i>noorderlicht</span>' : ''}</div>`;
    }
    this.el.querySelector('.sktm').textContent = 'nu · ' + hm(d);
  }

  // ---------- overkomsten ----------
  drawPasses() {
    const box = this.el.querySelector('.pls'); if (!box) return;
    const now = Date.now(), L = (this.passes || []).filter((p) => p.t1 > now).slice(0, 6);
    if (!this.sky?.ready) { box.innerHTML = '<div class="empty">Satellietbanen laden…</div>'; return; }
    if (!L.length) { box.innerHTML = '<div class="empty">Geen zichtbare overkomsten in de komende 36 uur.</div>'; return; }
    box.innerHTML = L.map((p, i) => {
      const dur = Math.max(1, Math.round((p.t1 - p.t0) / 60e3)), q = p.max >= 50 ? 'hoog' : p.max >= 25 ? 'goed' : 'laag';
      const col = p.kind === 'iss' ? '#ffd27a' : p.kind === 'css' ? '#ff9f6b' : '#7fc0ff';
      const what = p.kind === 'iss' ? 'helderder dan elke ster' : p.kind === 'css' ? 'Chinees ruimtestation, helder' : `rij van ${p.g?.count || '?'} lichtpuntjes`;
      const live = p.t0 <= now;
      return `<div class="pr${i === 0 ? ' first' : ''}"><div class="pt0"><b>${hm(p.t0)}</b><small>${dayWord(p.t0, now)}</small></div><i style="background:${col}"></i><div class="pmid"><b>${esc(p.name)}</b><small>van ${dirName(p.az0)} naar ${dirName(p.az1)} · max ${nf(p.max, 0)}° in het ${dirName(p.azmax)} · ${dur} min${p.shadow ? ' · verdwijnt in de aardschaduw' : ''}</small><small>${what}</small></div><div class="pq ${q}">${live ? 'nu!' : i === 0 ? `<span class="pcd" data-t="${p.t0}"></span>` : q}</div></div>`;
    }).join('');
  }

  // ---------- lanceringen ----------
  drawLaunches() {
    const box = this.el.querySelector('.lnx'); if (!box) return;
    const now = Date.now(), L = (this.launch || []).filter((l) => l.net > now - 2 * HOUR);
    if (!L.length) { const e = cacheInfo('launches'); box.innerHTML = `<div class="empty">${e?.err ? 'The Space Devs is nu niet bereikbaar (max. 15 vragen per uur per adres).' : 'Lanceringen laden…'}</div>`; return; }
    const n = L[0], st = STATUS[n.status] || [n.statusName || n.status, '#b0b8c4'], sx = /spacex/i.test(n.provider), ship = /starship/i.test(n.rocket);
    const link = n.vid || (sx ? 'https://www.spacex.com/launches/' : `https://www.youtube.com/results?search_query=${encodeURIComponent(n.name + ' launch live')}`);
    const where = [n.pad, (n.place || '').split(',')[0]].filter(Boolean).join(', ');
    box.innerHTML = `<div class="lhd">${n.img ? `<div class="lim" style="background-image:url(&quot;${esc(n.img)}&quot;)"></div>` : `<div class="lim ph">${sico('rocket')}</div>`}
      <div class="lmain"><div class="ltop"><span class="lpill" style="color:${st[1]};border-color:${st[1]}">${esc(st[0])}</span>${sx ? '<span class="lpill sx">SpaceX</span>' : ''}${ship ? '<span class="lpill ss">Starship</span>' : ''}</div>
      <div class="lname">${esc(n.mission || n.name)}</div><div class="sec">${esc(n.rocket)}${n.abbrev || n.provider ? ' · ' + esc(n.abbrev || n.provider) : ''}</div><div class="sec">${esc(where)}${n.country ? ` (${esc(COUNTRY[n.country] || n.country)})` : ''}</div></div>
      <div class="lcd"><div class="lct" data-t="${n.net}"></div><div class="sec">${n.net > now ? `${dayWord(n.net, now)} ${n.prec === 'HR' || n.prec === 'SEC' || n.prec === 'MIN' || !n.prec ? hm(n.net) : ''}` : 'onderweg of net gestart'}</div><a class="lbtn" href="${esc(link)}" target="_blank" rel="noopener">${sico('play')}${n.live ? 'Live' : 'Livestream'}</a></div></div>
      <div class="chips lch">${n.ws && n.we && n.we > n.ws ? `<div><span>Venster</span><b>${hm(n.ws)}–${hm(n.we)}</b></div>` : ''}${n.prob != null ? `<div><span>Weer go</span><b>${n.prob}%</b></div>` : ''}${n.orbit ? `<div><span>Baan</span><b>${esc(n.orbit)}</b></div>` : ''}${n.mtype ? `<div><span>Missie</span><b><small>${esc(n.mtype)}</small></b></div>` : ''}</div>`;
    this.el.querySelector('.lls').innerHTML = L.slice(1, 6).map((l) => {
      const s2 = STATUS[l.status] || [l.status, '#b0b8c4'], sx2 = /spacex/i.test(l.provider);
      return `<div class="lr"><div class="lrt"><b>${l.net > now ? hm(l.net) : '—'}</b><small>${dayWord(l.net, now)}</small></div><div class="lrm"><b>${esc(l.mission || l.name)}</b><small>${esc(l.rocket)} · ${esc(l.abbrev || l.provider)}</small></div><span class="ldot${sx2 ? ' sx' : ''}" title="${esc(s2[0])}" style="background:${s2[1]}"></span></div>`;
    }).join('');
    this.tick(); this.drawHeader();
  }
  tick() {
    const now = Date.now();
    for (const e of this.el.querySelectorAll('.lct, .pcd')) {
      const t = +e.dataset.t, d = t - now;
      e.textContent = e.classList.contains('lct') ? (d > 0 ? 'T− ' + until(d) : 'T+ ' + until(-d)) : d > 0 ? (d < HOUR ? `over ${Math.ceil(d / 60e3)} min` : `over ${until(d).replace(/^(\d\d):(\d\d).*$/, (m, h, mm) => `${+h} u ${mm} m`)}`) : 'nu';
    }
  }

  // ---------- maan, meteoren, zon ----------
  drawMoon() {
    const box = this.el.querySelector('.mnb'); if (!box) return;
    const { lat, lon } = this.ll(), now = new Date(), m = moonPos(now, lat, lon), il = moonIllum(m.phase), mt = moonTimes(now, lat, lon);
    const full = nextPhase(now, 0.5), nw = nextPhase(now, 0);
    box.innerHTML = `<div class="mtop">${moonSvg(m.phase, 30)}<div><div class="big2">${nf(il * 100, 0)}%</div><div class="sec">${esc(moonName(m.phase))}</div></div></div>
      <div class="mgr"><div><span>Op</span><b>${mt.rise ? hm(mt.rise) : '—'}</b></div><div><span>Onder</span><b>${mt.set ? hm(mt.set) : '—'}</b></div><div><span>Volle maan</span><b>${full ? new Date(full).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }).replace('.', '') : '—'}</b></div><div><span>Nieuwe maan</span><b>${nw ? new Date(nw).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }).replace('.', '') : '—'}</b></div></div>`;
  }
  drawMeteors() {
    const box = this.el.querySelector('.mtl'); if (!box) return;
    const now = Date.now();
    box.innerHTML = nextShowers(now, 3).map((s, i) => {
      const days = Math.round((s.t - now) / DAY), moon = s.illum > 0.6 ? ['maan stoort', 'bad'] : s.illum > 0.3 ? ['halve maan', 'mid'] : ['donkere nacht', 'good'];
      return `<div class="mr${i === 0 ? ' first' : ''}"><div class="mrd"><b>${new Date(s.t).getDate()}</b><small>${new Date(s.t).toLocaleDateString('nl-NL', { month: 'short' }).replace('.', '')}</small></div><div class="mrm"><b>${esc(s.n)}</b><small>tot ~${s.zhr} per uur bij een donkere lucht · ${esc(s.tip)}</small></div><div class="mrr"><span class="mq ${moon[1]}">${moon[0]}</span><small>${days <= 0 ? 'vannacht' : days === 1 ? 'morgen' : `over ${days} dagen`}</small></div></div>`;
    }).join('');
  }
  drawSun() {
    const box = this.el.querySelector('.snb'); if (!box) return;
    const F = this.fl; if (!F) { box.innerHTML = '<div class="empty">Laden…</div>'; return; }
    const now = Date.now(), d1 = F.filter((f) => f.t > now - DAY), top = [...d1].sort((a, b) => flareRank(b.cls) - flareRank(a.cls))[0];
    const M = F.filter((f) => f.cls[0] === 'M').length, X = F.filter((f) => f.cls[0] === 'X').length;
    const col = (c) => (c?.[0] === 'X' ? '#c77dff' : c?.[0] === 'M' ? '#ff6b9a' : c?.[0] === 'C' ? '#ffb347' : '#9fb0c8');
    const note = X ? 'Er waren X-vlammen: als er een wolk (CME) op de aarde af komt, kan er 1 à 3 dagen later noorderlicht zijn.' : M ? 'Matig actieve zon. M-vlammen geven af en toe een kleine kans op noorderlicht.' : 'Rustige zon, weinig kans op verrassingen.';
    box.innerHTML = `<div class="sfx"><span>Sterkste vlam 24 u</span><b style="color:${col(top?.cls)}">${top ? esc(top.cls) : '—'}</b><small>${top ? `${dayWord(top.t, now)} ${hm(top.t)}` : ''}</small></div>
      <div class="mgr"><div><span>M-vlammen 7 d</span><b style="color:${M ? '#ff6b9a' : ''}">${M}</b></div><div><span>X-vlammen 7 d</span><b style="color:${X ? '#c77dff' : ''}">${X}</b></div></div><div class="sec snote">${note}</div>`;
  }
}
// kleine maan voor de hemelkaart
function moonGlyph(p, r) {
  const k = Math.cos(2 * Math.PI * p), wax = p < 0.5;
  const d = `M0 ${-r} A${r} ${r} 0 0 ${wax ? 1 : 0} 0 ${r} A${Math.abs(k) * r} ${r} 0 0 ${wax ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0)} 0 ${-r}Z`;
  return `<circle r="${r}" fill="#3a4256"/><path d="${d}" fill="#f2ead0"/>`;
}

registerPage('space', SpacePage);

export const SPACE_STYLE = `
.spg .pt .matt { margin-left:auto; }
.aun { display:flex; align-items:center; gap:16px; }
.ring { flex:none; width:112px; height:112px; } .ring svg { width:100%; height:100%; }
.ring .rv { fill:#fff; font-size:26px; font-weight:650; font-family:inherit; } .ring .rp { font-size:13px; opacity:.6; } .ring .rs { fill:rgba(255,255,255,.55); font-size:10px; font-family:inherit; }
.aut { flex:1; min-width:0; } .ach { margin-top:10px; } .ach div { padding:6px 10px; } .ach b { font-size:15px; }
.bzs { display:flex; align-items:center; gap:8px; margin-top:8px; font-size:11px; } .bzs span, .bzs small { opacity:.55; white-space:nowrap; } .bzs svg { flex:1; height:26px; min-width:60px; }
.ah, .akp { margin-top:12px; } .ahh { display:flex; justify-content:space-between; gap:8px; font-size:11.5px; margin-bottom:4px; } .ahh span { opacity:.7; } .ahh small { opacity:.55; text-align:right; }
.abest { color:#8fe3b8; opacity:.9 !important; }
.skw { display:grid; grid-template-columns: minmax(180px, 1fr) minmax(150px, 0.9fr); gap:14px; align-items:center; }
.skys { width:100%; max-width:300px; display:block; margin:0 auto; }
.skg circle, .skg line { fill:none; stroke:rgba(255,255,255,.1); } .skl { fill:rgba(255,255,255,.65); font-size:10px; font-weight:600; font-family:inherit; } .skl.n { fill:#e57373; }
.skd { fill:rgba(255,255,255,.35); font-size:7.5px; font-family:inherit; } .skt { fill:#fff; font-size:8px; font-weight:600; font-family:inherit; paint-order:stroke; stroke:rgba(10,15,28,.8); stroke-width:2.5px; }
.skf { display:flex; flex-direction:column; gap:12px; min-width:0; } .skn .big2 { font-size:30px; line-height:1; }
.skr { display:flex; gap:10px; align-items:flex-start; } .skr i, .sklg i { flex:none; width:9px; height:9px; border-radius:50%; margin-top:5px; display:inline-block; } .skr b { font-size:13.5px; font-weight:600; }
.sklg { display:flex; gap:12px; flex-wrap:wrap; font-size:11px; opacity:.6; } .sklg span { display:flex; align-items:center; gap:5px; } .sklg i { margin-top:0; }
.lhd { display:flex; gap:14px; align-items:center; } .lim { flex:none; width:74px; height:74px; border-radius:14px; background:rgba(255,255,255,.06) center/cover; } .lim.ph { display:grid; place-items:center; color:#ffd27a; } .lim.ph svg { width:30px; height:30px; }
.lmain { flex:1; min-width:0; } .lname { font-size:18px; font-weight:650; line-height:1.2; margin:4px 0 2px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .lmain .sec { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ltop { display:flex; gap:6px; } .lpill { font-size:10.5px; padding:2px 8px; border-radius:20px; border:1px solid; } .lpill.sx { color:#dfe6ef; border-color:rgba(255,255,255,.3); } .lpill.ss { color:#ffd27a; border-color:rgba(255,210,122,.5); }
.lcd { flex:none; text-align:right; display:flex; flex-direction:column; align-items:flex-end; gap:3px; } .lct { font-size:22px; font-weight:600; font-variant-numeric: tabular-nums; letter-spacing:.01em; }
.lbtn { display:inline-flex; align-items:center; gap:5px; margin-top:4px; font-size:12px; color:#fff; text-decoration:none; padding:5px 11px; border-radius:10px; background:rgba(255,80,80,.22); border:1px solid rgba(255,110,110,.4); } .lbtn svg { width:12px; height:12px; fill:currentColor; }
.lch { margin-top:12px; } .lch div { padding:6px 10px; } .lch b { font-size:14px; }
.lls { margin-top:12px; display:flex; flex-direction:column; border-top:1px solid rgba(255,255,255,.07); }
.lr { display:flex; align-items:center; gap:12px; padding:8px 2px; border-bottom:1px solid rgba(255,255,255,.05); } .lr:last-child { border-bottom:0; }
.lrt, .pt0 { flex:none; width:58px; display:flex; flex-direction:column; } .lrt b, .pt0 b { font-size:14px; font-variant-numeric: tabular-nums; } .lrt small, .pt0 small { font-size:11px; opacity:.55; }
.lrm, .pmid { flex:1; min-width:0; display:flex; flex-direction:column; } .lrm b, .pmid b { font-size:13px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .lrm small, .pmid small { font-size:11.5px; opacity:.6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ldot { flex:none; width:8px; height:8px; border-radius:50%; } .ldot.sx { box-shadow:0 0 0 2px rgba(255,255,255,.25); }
.pls { display:flex; flex-direction:column; } .pr { display:flex; align-items:center; gap:12px; padding:9px 2px; border-bottom:1px solid rgba(255,255,255,.05); } .pr:last-child { border-bottom:0; }
.pr > i { flex:none; width:9px; height:9px; border-radius:50%; } .pr.first { background:rgba(255,210,122,.06); border-radius:12px; padding:9px 10px; margin:0 -8px; }
.pq { flex:none; font-size:11px; padding:3px 8px; border-radius:20px; background:rgba(255,255,255,.07); opacity:.85; white-space:nowrap; } .pq.hoog { color:#5ee6a0; } .pq.goed { color:#cfe3ff; } .pq.laag { opacity:.55; }
.pnote { font-size:11.5px; opacity:.45; line-height:1.45; margin-top:10px; }
.mtop { display:flex; align-items:center; gap:12px; } .mtop .moon { width:62px; height:62px; }
.mgr { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:12px; } .mgr div { display:flex; flex-direction:column; padding:6px 10px; border-radius:11px; background:rgba(255,255,255,.06); } .mgr span { font-size:10.5px; opacity:.6; } .mgr b { font-size:14px; font-weight:600; font-variant-numeric: tabular-nums; }
.mtl { display:flex; flex-direction:column; gap:6px; } .mr { display:flex; align-items:center; gap:12px; padding:7px 8px; border-radius:12px; } .mr.first { background:rgba(127,192,255,.08); }
.mrd { flex:none; width:40px; height:44px; border-radius:11px; background:rgba(255,255,255,.07); display:flex; flex-direction:column; align-items:center; justify-content:center; } .mrd b { font-size:17px; line-height:1; } .mrd small { font-size:10.5px; opacity:.6; }
.mrm { flex:1; min-width:0; display:flex; flex-direction:column; } .mrm b { font-size:13.5px; } .mrm small { font-size:11.5px; opacity:.6; }
.mrr { flex:none; display:flex; flex-direction:column; align-items:flex-end; gap:3px; } .mrr small { font-size:11px; opacity:.55; }
.mq { font-size:10.5px; padding:2px 8px; border-radius:20px; background:rgba(255,255,255,.07); } .mq.good { color:#5ee6a0; } .mq.mid { color:#e8d36a; } .mq.bad { color:#ffb347; }
.sfx { display:flex; flex-direction:column; } .sfx span { font-size:11px; opacity:.6; } .sfx b { font-size:30px; font-weight:650; line-height:1.1; } .sfx small { font-size:11px; opacity:.55; }
.snote { margin-top:10px; line-height:1.45; }
@media (max-width: 700px) { .skw { grid-template-columns: 1fr; } .skys { max-width:260px; } .bzs small { display:none; } }
@media (max-width: 600px) { .lhd { flex-wrap:wrap; } .lcd { align-items:flex-start; text-align:left; width:100%; } .aun { flex-direction:column; align-items:flex-start; } }
`;
