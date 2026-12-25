// Thermostaat, binnenklimaat en de info-chips onderaan het huis-scherm.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d) => Number(v).toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });
const num = (st) => (st && st.state !== '' && !isNaN(Number(st.state)) ? Number(st.state) : null);

const I = {
  comfort: 'M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z',
  eco: 'M5 19c0-9 6-14 15-15-1 9-6 15-15 15z M5 19l7-7',
  sleep: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
  away: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  power: 'M12 3v9 M6.3 7a8 8 0 1 0 11.4 0',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  temp: 'M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z M12 9v7',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', plug: 'M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5',
  flame: 'M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z', door: 'M6 21V3h12v18 M3 21h18 M14 12h.01',
  wash: 'M5 3h14v18H5z M5 7h14 M8 5h.01 M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', solar: 'M3 20l3-10h12l3 10z M9 10l-1 10 M15 10l1 10 M4.5 15h15',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 1v3 M12 20v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M1 12h3 M20 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1',
  media: 'M9 18V6l11-2v12 M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0z M20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0z',
  minus: 'M6 12h12', plus: 'M12 6v12 M6 12h12', fan: 'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M12 10c0-4 1-7 4-7s3 4-4 7 M14 12c4 0 7 1 7 4s-4 3-7-4 M12 14c0 4-1 7-4 7s-3-4 4-7 M10 12c-4 0-7-1-7-4s4-3 7 4',
};
export function si(name) {
  const p = I[name] || I.temp;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p.split(' M').map((d, i) => `<path d="${i ? 'M' + d : d}"/>`).join('')}</svg>`;
}

export const PRESETS = {
  comfort: { label: 'Comfort', icon: 'comfort', color: '#ff9f5a' },
  eco: { label: 'Eco', icon: 'eco', color: '#6fdc9a' },
  sleep: { label: 'Slapen', icon: 'sleep', color: '#a99bff' },
  away: { label: 'Weg', icon: 'away', color: '#8fb4ff' },
};
const ACTION_NL = { heating: 'Verwarmt', idle: 'Op temperatuur', off: 'Uit', cooling: 'Koelt', fan: 'Ventileert' };

// ---------- geometrie van de draaiknop ----------
const C = 100, R = 80, A0 = -135, A1 = 135;
const pt = (deg, r = R) => { const a = (deg * Math.PI) / 180; return [C + Math.sin(a) * r, C - Math.cos(a) * r]; };
const arcPath = (d0, d1, r = R) => { const [x0, y0] = pt(d0, r), [x1, y1] = pt(d1, r); return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${d1 - d0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };

export function thermoHTML(cd, idx, zoneIdx) {
  const zones = thermoZones(cd);
  const ticks = Array.from({ length: 10 }, (_, i) => { const d = A0 + (i * 270) / 9, [x0, y0] = pt(d, R + 11), [x1, y1] = pt(d, R + 15); return `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}"/>`; }).join('');
  return `
  <div class="glass card thermo" data-idx="${idx}">
    <div class="thh"><span class="thn">${esc(cd.name || 'Thermostaat')}</span><button class="thpw" title="Verwarming aan of uit">${si('power')}</button></div>
    ${zones.length > 1 ? `<div class="thz">${zones.map((z, i) => `<button data-z="${i}" class="${i === zoneIdx ? 'on' : ''}">${esc(z.name)}</button>`).join('')}</div>` : ''}
    <div class="dialw">
      <svg class="dial" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="thg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#5aa9ff"/><stop offset=".55" stop-color="#ffc857"/><stop offset="1" stop-color="#ff7a45"/></linearGradient>
          <filter id="thglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <g class="tks">${ticks}</g>
        <path class="trk" d="${arcPath(A0, A1)}"/>
        <path class="val" d="${arcPath(A0, A1)}" pathLength="100"/>
        <circle class="cur" r="3.2"/>
        <circle class="knob" r="10"/>
        <path class="hit" d="${arcPath(A0, A1)}"/>
      </svg>
      <div class="dc">
        <div class="dl">Ingesteld</div>
        <div class="dt"><span class="dv">—</span><span class="du">°C</span></div>
        <div class="dn"></div>
      </div>
      <button class="thb minus" aria-label="Lager">${si('minus')}</button>
      <button class="thb plus" aria-label="Hoger">${si('plus')}</button>
    </div>
    <div class="thp"></div>
  </div>`;
}

export function thermoZones(cd) {
  const t = cd.thermostat || {};
  if (Array.isArray(t.zones) && t.zones.length) return t.zones.map((z) => ({ ...z, entities: [].concat(z.entities || z.entity || []) }));
  return [{ name: cd.name || 'Thermostaat', entities: [].concat(t.entities || t.entity || cd.entity || []) }];
}

// Bindt de interactie; card is de huis3d-card (voor _hass, _st en _moreInfo)
export function bindThermo(card, el, cd) {
  const svgEl = el.querySelector('.dial');
  const zone = () => thermoZones(cd)[card._thZone || 0] || thermoZones(cd)[0];
  const main = () => card._st(zone().entities[0]);
  const range = () => {
    const a = main()?.attributes || {}, t = cd.thermostat || {};
    const min = t.min ?? Math.max(a.min_temp ?? 7, 5), max = t.max ?? Math.min(a.max_temp ?? 30, 28);
    return { min, max: Math.max(max, min + 1), step: t.step ?? a.target_temp_step ?? 0.5 };
  };
  const send = (temp) => {
    for (const id of zone().entities) {
      const a = card._st(id)?.attributes || {};
      const tt = Math.min(a.max_temp ?? 99, Math.max(a.min_temp ?? -99, temp));
      card._hass?.callService('climate', 'set_temperature', { entity_id: id, temperature: tt });
    }
  };
  const setLocal = (temp) => { card._thPending = { temp, until: Date.now() + 6000, zone: card._thZone || 0 }; updThermo(card, el, cd); };
  const fromEvent = (e) => {
    const r = svgEl.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 200 - C, y = ((e.clientY - r.top) / r.height) * 200 - C;
    let deg = (Math.atan2(x, -y) * 180) / Math.PI;
    if (deg > A1 || deg < A0) deg = deg > 0 ? A1 : A0;
    const { min, max, step } = range();
    const v = min + ((deg - A0) / (A1 - A0)) * (max - min);
    return Math.round(v / step) * step;
  };
  let drag = false;
  // op de ring draai je de temperatuur, ernaast mag de pagina scrollen
  svgEl.addEventListener('touchstart', (e) => { if (e.target.closest('.hit, .knob, .val, .trk') && e.cancelable) e.preventDefault(); }, { passive: false });
  svgEl.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.hit, .knob, .val, .trk')) return;
    drag = true; svgEl.setPointerCapture(e.pointerId); el.classList.add('drag'); setLocal(fromEvent(e)); e.preventDefault(); e.stopPropagation();
  });
  svgEl.addEventListener('pointermove', (e) => { if (drag) { setLocal(fromEvent(e)); e.preventDefault(); } });
  const end = () => { if (!drag) return; drag = false; el.classList.remove('drag'); if (card._thPending) send(card._thPending.temp); };
  svgEl.addEventListener('pointerup', end); svgEl.addEventListener('pointercancel', end);
  ['touchstart', 'touchmove'].forEach((t) => svgEl.addEventListener(t, (e) => { if (drag || e.target.closest('.hit, .knob')) e.stopPropagation(); }, { passive: true }));
  let deb;
  const bump = (dir) => {
    const { min, max, step } = range();
    const cur = card._thPending && card._thPending.zone === (card._thZone || 0) && card._thPending.until > Date.now() ? card._thPending.temp : Number(main()?.attributes.temperature ?? min);
    setLocal(Math.min(max, Math.max(min, Math.round((cur + dir * step) / step) * step)));
    clearTimeout(deb); deb = setTimeout(() => send(card._thPending.temp), 700);
  };
  el.querySelector('.minus').addEventListener('click', (e) => { e.stopPropagation(); bump(-1); });
  el.querySelector('.plus').addEventListener('click', (e) => { e.stopPropagation(); bump(1); });
  el.querySelectorAll('.thz button').forEach((b) => b.addEventListener('click', () => {
    card._thZone = +b.dataset.z; card._thPending = null; el.querySelectorAll('.thz button').forEach((x) => x.classList.toggle('on', x === b)); el.dataset.pk = ''; updThermo(card, el, cd);
    try { localStorage.setItem('huis3d-thzone', String(card._thZone)); } catch (err) { /* */ }
  }));
  el.querySelector('.thpw').addEventListener('click', () => {
    const off = main()?.state === 'off';
    for (const id of zone().entities) card._hass?.callService('climate', 'set_hvac_mode', { entity_id: id, hvac_mode: off ? 'heat' : 'off' });
  });
  el.querySelector('.thp').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-p]'); if (!b) return;
    card._thPending = null;
    for (const id of zone().entities) {
      const pm = card._st(id)?.attributes.preset_modes || [];
      if (pm.includes(b.dataset.p)) card._hass?.callService('climate', 'set_preset_mode', { entity_id: id, preset_mode: b.dataset.p });
    }
    el.querySelectorAll('.thp button').forEach((x) => x.classList.toggle('on', x === b));
  });
  el.querySelector('.dc').addEventListener('click', () => zone().entities[0] && card._moreInfo(zone().entities[0]));
}

export function updThermo(card, el, cd) {
  const z = thermoZones(cd)[card._thZone || 0] || thermoZones(cd)[0];
  const st = card._st(z.entities[0]), a = st?.attributes || {};
  const t = cd.thermostat || {};
  const min = t.min ?? Math.max(a.min_temp ?? 7, 5), max0 = t.max ?? Math.min(a.max_temp ?? 30, 28), max = Math.max(max0, min + 1);
  const p = card._thPending;
  const pending = p && p.zone === (card._thZone || 0) && p.until > Date.now();
  if (p && !pending) card._thPending = null;
  // zodra HA de nieuwe waarde heeft, is de lokale waarde niet meer nodig
  if (pending && !el.classList.contains('drag') && Number(a.temperature) === p.temp) card._thPending = null;
  const target = pending ? p.temp : a.temperature != null ? Number(a.temperature) : null;
  const off = st?.state === 'off';
  const f = target == null ? 0 : Math.max(0, Math.min(1, (target - min) / (max - min)));
  el.querySelector('.val').style.strokeDasharray = `${(f * 100).toFixed(2)} 100`;
  const [kx, ky] = pt(A0 + f * 270);
  const kn = el.querySelector('.knob'); kn.setAttribute('cx', kx.toFixed(2)); kn.setAttribute('cy', ky.toFixed(2));
  const cur = a.current_temperature != null ? Number(a.current_temperature) : null;
  const cu = el.querySelector('.cur');
  if (cur != null) { const fc = Math.max(0, Math.min(1, (cur - min) / (max - min))), [cx, cy] = pt(A0 + fc * 270, R - 14); cu.setAttribute('cx', cx.toFixed(2)); cu.setAttribute('cy', cy.toFixed(2)); cu.style.display = ''; } else cu.style.display = 'none';
  const step = t.step ?? a.target_temp_step ?? 0.5;
  el.querySelector('.dv').textContent = !st ? '—' : off ? 'Uit' : target != null ? nf(target, step < 1 ? 1 : 0) : '—';
  el.querySelector('.du').style.display = off || !st ? 'none' : '';
  const act = a.hvac_action;
  el.querySelector('.dn').innerHTML = !st ? `<span>${esc(z.entities[0] || 'geen thermostaat')}</span>` : `${cur != null ? `<span>Nu <b>${nf(cur, 1)}°</b></span>` : ''}<span class="act ${act || ''}">${ACTION_NL[act] || (off ? 'Uit' : 'Aan')}</span>`;
  el.classList.toggle('off', off); el.classList.toggle('heating', act === 'heating');
  el.querySelector('.thpw').classList.toggle('on', !off && !!st);
  // presets
  const want = t.presets || ['comfort', 'eco', 'sleep'];
  const pm = a.preset_modes || [];
  const list = want.filter((k) => pm.includes(k));
  const key = list.join();
  const box = el.querySelector('.thp');
  if (el.dataset.pk !== key) {
    el.dataset.pk = key;
    box.innerHTML = list.map((k) => { const P = PRESETS[k] || { label: k, icon: 'temp', color: '#fff' }; return `<button data-p="${esc(k)}" style="--pc:${P.color}">${si(P.icon)}<span>${esc(P.label)}</span></button>`; }).join('');
    box.style.display = list.length ? '' : 'none';
  }
  box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.p === a.preset_mode));
  const pc = PRESETS[a.preset_mode]?.color;
  el.style.setProperty('--glow', pc || (act === 'heating' ? '#ff9f5a' : 'transparent'));
  el.querySelector('.dl').textContent = PRESETS[a.preset_mode] ? PRESETS[a.preset_mode].label : pending ? 'Nieuw doel' : 'Ingesteld';
}

// ---------- binnenklimaat: temperatuur en vocht per ruimte in één kaart ----------
export function climateHTML(cd, idx) {
  return `
  <div class="glass card clim" data-idx="${idx}">
    <div class="clh"><span>${esc(cd.name || 'Binnenklimaat')}</span><span class="clhu">${si('temp')}<i></i>${si('drop')}</span></div>
    ${cd.climate.map((r, i) => `<button class="clr" data-i="${i}"><span class="cln">${esc(r.name)}</span><span class="clt"><b>—</b>°</span><span class="clv"><i class="clb"><i></i></i><span>—</span></span></button>`).join('')}
  </div>`;
}
export function bindClimate(card, el, cd) {
  el.querySelectorAll('.clr').forEach((b) => b.addEventListener('click', () => { const r = cd.climate[+b.dataset.i]; card._moreInfo(r.temperature || r.humidity); }));
}
export function updClimate(card, el, cd) {
  el.querySelectorAll('.clr').forEach((b) => {
    const r = cd.climate[+b.dataset.i];
    const t = num(card._st(r.temperature)), h = num(card._st(r.humidity));
    b.querySelector('.clt b').textContent = t != null ? nf(t, 1) : '—';
    b.querySelector('.clv span').textContent = h != null ? `${nf(h, 0)}%` : '—';
    b.querySelector('.clb i').style.width = h != null ? `${Math.min(100, h)}%` : '0';
    b.classList.toggle('humid', h != null && h >= (r.humid_above ?? 70));
    b.querySelector('.clt').style.color = t == null ? '' : t < (r.cold_below ?? 16) ? '#8cc4ff' : t > (r.warm_above ?? 23) ? '#ffb26b' : '';
  });
}

// ---------- chips onderaan: alleen wat er toe doet ----------
export function chipHTML(cd, idx) {
  return `<button class="chip" data-idx="${idx}"><span class="chi">${si(cd.icon || 'bolt')}</span><span class="cht"><b>—</b><small>${esc(cd.name || '')}</small></span></button>`;
}
export function chipVisible(card, cd) {
  const sw = cd.show_when; if (!sw) return true;
  const st = card._st(sw.entity || cd.entity), n = num(st);
  if (!st) return false;
  if (sw.state != null) return [].concat(sw.state).includes(st.state);
  if (sw.above != null && !(n != null && n > sw.above)) return false;
  if (sw.below != null && !(n != null && n < sw.below)) return false;
  return true;
}
