// Weereffecten boven de maquette: regen, mist, wind en bewolking.
import * as THREE from 'three';

const rnd = (a, b) => a + Math.random() * (b - a);

function softTex() {
  // zachte witte vlek als DataTexture (geen canvas: iOS gaf daar gekleurde spikkels)
  const S = 64, d = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x - S / 2 + 0.5, y - S / 2 + 0.5) / (S / 2), a = r >= 1 ? 0 : Math.pow(1 - r, 1.6);
    const o = (y * S + x) * 4; d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(a * 255);
  }
  const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t;
}

// Dunne kruisvormige strookjes i.p.v. GL-lijnen: iPad/iOS tekent dunne lijnen als gekleurde spikkels.
class Ribbons {
  constructor(n, width, mat) {
    this.n = n; this.w = width / 2;
    const g = new THREE.BufferGeometry(); this.pos = new Float32Array(n * 8 * 3);
    const idx = new (n * 8 > 65535 ? Uint32Array : Uint16Array)(n * 12);
    for (let i = 0; i < n; i++) for (let q = 0; q < 2; q++) { const v = i * 8 + q * 4, o = i * 12 + q * 6; idx.set([v, v + 1, v + 2, v + 2, v + 1, v + 3], o); }
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false;
  }
  // seg: Float32Array met per segment [ax,ay,az,bx,by,bz]
  update(seg, count = this.n) {
    const P = this.pos, w = this.w;
    for (let i = 0; i < this.n; i++) {
      const o = i * 24;
      if (i >= count) { P.fill(0, o, o + 24); continue; }
      const ax = seg[i * 6], ay = seg[i * 6 + 1], az = seg[i * 6 + 2], bx = seg[i * 6 + 3], by = seg[i * 6 + 4], bz = seg[i * 6 + 5];
      const dx = bx - ax, dy = by - ay, dz = bz - az;
      let ux = -dz, uy = 0, uz = dx, l = Math.hypot(ux, uz); if (l < 1e-6) { ux = 1; uz = 0; l = 1; } ux *= w / l; uz *= w / l;
      let vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux; l = Math.hypot(vx, vy, vz) || 1; vx *= w / l; vy *= w / l; vz *= w / l;
      P[o] = ax + ux; P[o + 1] = ay + uy; P[o + 2] = az + uz; P[o + 3] = ax - ux; P[o + 4] = ay - uy; P[o + 5] = az - uz;
      P[o + 6] = bx + ux; P[o + 7] = by + uy; P[o + 8] = bz + uz; P[o + 9] = bx - ux; P[o + 10] = by - uy; P[o + 11] = bz - uz;
      P[o + 12] = ax + vx; P[o + 13] = ay + vy; P[o + 14] = az + vz; P[o + 15] = ax - vx; P[o + 16] = ay - vy; P[o + 17] = az - vz;
      P[o + 18] = bx + vx; P[o + 19] = by + vy; P[o + 20] = bz + vz; P[o + 21] = bx - vx; P[o + 22] = by - vy; P[o + 23] = bz - vz;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
  }
}
const ribbonMat = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide, ...extra });

export class WeatherFX {
  // world = de geschaalde groep van de maquette, B = BOUNDS (in maquette-eenheden)
  // trees = [{crown}], extra = { sway: [{obj, k}], windsock }
  constructor(scene, world, B, trees, extra = {}) {
    this.scene = scene; this.world = world; this.B = B; this.trees = trees || [];
    this.s = { rain: 0, snow: 0, hail: 0, fog: 0, wind: 0, windDir: 250, clouds: 0, lightning: 0, kmh: 0, gust: 0 };
    this.cur = { rain: 0, snow: 0, hail: 0, fog: 0, wind: 0, clouds: 0, kmh: 0, gust: 0 };
    // alles wat in de wind beweegt: kruinen van de struiken (draaipunt = bovenkant stam) en het bamboebosje
    this.sway = [...this.trees.map((t) => ({ obj: t.crown, k: 1 })), ...(extra.sway || [])];
    this.sway.forEach((o) => { o.ph = Math.random() * 6; });
    this.sock = extra.windsock || null; this._dirKey = null;
    const pad = 1.2; this.box = { x0: B.x0 - pad, x1: B.x1 + pad, z0: B.z0 - pad, z1: B.z1 + pad, y0: -0.1, y1: 9.2 };

    // regen / sneeuw: korte lijntjes
    this.N = 1400;
    this.drops = new Float32Array(this.N * 3); this.speed = new Float32Array(this.N);
    for (let i = 0; i < this.N; i++) this._spawn(i, true);
    this.rainPos = new Float32Array(this.N * 6);
    this.rainMat = ribbonMat(0xbcd6ff); this.rainR = new Ribbons(this.N, 0.022, this.rainMat);
    this.rain = this.rainR.mesh; this.rain.visible = false; world.add(this.rain);

    // windvlagen: lange dunne strepen
    this.M = 46; this.streak = [];
    this.strPos = new Float32Array(this.M * 6);
    this.strMat = ribbonMat(0xffffff); this.strR = new Ribbons(this.M, 0.022, this.strMat);
    this.streaks = this.strR.mesh; this.streaks.visible = false; world.add(this.streaks);
    for (let i = 0; i < this.M; i++) this.streak.push({ u: rnd(-1, 1), v: rnd(-1, 1), y: rnd(0.6, 9), len: rnd(1.2, 3.2), sp: rnd(0.7, 1.3) });

    // mist- en wolkenflarden
    const tex = softTex();
    this.puffs = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xdfe5ec, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      m.userData = { kind: 'fog', x: rnd(this.box.x0, this.box.x1), z: rnd(this.box.z0, this.box.z1), y: rnd(0.3, 2.6), s: rnd(6, 10), sp: rnd(0.15, 0.4) };
      m.visible = false; world.add(m); this.puffs.push(m);
    }
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xc9d0da, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      m.userData = { kind: 'cloud', x: rnd(this.box.x0 - 3, this.box.x1 + 3), z: rnd(this.box.z0 - 3, this.box.z1 + 3), y: rnd(10.5, 12.5), s: rnd(7, 11), sp: rnd(0.3, 0.6) };
      m.renderOrder = 5; m.visible = false; world.add(m); this.puffs.push(m);
    }
    this.fogObj = new THREE.FogExp2(0x9aa3ad, 0);

    // onweer: lichtflits + bliksemschicht
    this.flash = new THREE.PointLight(0xd8e4ff, 0, 120, 1.2); this.flash.position.set(0, 16, 0); world.add(this.flash);
    this.boltMat = ribbonMat(0xf2f6ff, { toneMapped: false }); this.boltR = new Ribbons(16, 0.07, this.boltMat); this.boltSeg = new Float32Array(16 * 6);
    this.bolt = this.boltR.mesh; this.bolt.visible = false; world.add(this.bolt);
    this.nextFlash = 0; this.flashT = -1e9;

    // sterren
    const SN = 220, sp = new Float32Array(SN * 3), cx = (B.x0 + B.x1) / 2, cz = (B.z0 + B.z1) / 2;
    for (let i = 0; i < SN; i++) { const a = rnd(0, Math.PI * 2), r = rnd(13, 17); sp[i * 3] = cx + Math.sin(a) * r; sp[i * 3 + 1] = rnd(5, 11); sp[i * 3 + 2] = cz - Math.cos(a) * r; }
    const sg2 = new THREE.BufferGeometry(); sg2.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    this.starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
    this.stars = new THREE.Points(sg2, this.starMat); this.stars.visible = false; world.add(this.stars);
  }
  _strike(t) {
    const b = this.box, x = rnd(b.x0 - 4, b.x1 + 4), z = rnd(b.z0 - 4, b.z0 + 2), pts = []; let px = x, pz = z;
    for (let y = 15; y > 6; y -= rnd(0.6, 1.3)) { pts.push(px, y, pz); px += rnd(-0.6, 0.6); pz += rnd(-0.4, 0.4); }
    const n = Math.min(16, pts.length / 3 - 1);
    for (let i = 0; i < n; i++) this.boltSeg.set(pts.slice(i * 3, i * 3 + 6), i * 6);
    this.boltR.update(this.boltSeg, n);
    this.flash.position.set(x, 13, z); this.flashT = t;
  }
  _spawn(i, anyY) {
    const b = this.box, d = this.drops;
    d[i * 3] = rnd(b.x0, b.x1); d[i * 3 + 1] = anyY ? rnd(b.y0, b.y1) : b.y1 + rnd(0, 0.6); d[i * 3 + 2] = rnd(b.z0, b.z1);
    this.speed[i] = rnd(0.85, 1.15);
  }
  // benedenwindse richting (wereldgroep) omzetten naar de lokale ruimte van een object
  _localDir(obj, wx, wz) {
    const v = new THREE.Vector3(wx, 0, wz).transformDirection(this.world.matrixWorld);
    const inv = new THREE.Matrix4().copy(obj.parent.matrixWorld).invert();
    v.transformDirection(inv); v.y = 0; if (v.lengthSq() < 1e-6) v.set(0, 0, 1); return v.normalize();
  }
  _wind(t, dt, wx, wz, gust) {
    const c = this.cur, kmh = Math.max(0, c.kmh || 0), gf = Math.max(0, Math.min(1.5, ((c.gust || kmh) - kmh) / Math.max(kmh, 8)));
    const key = Math.round(this.s.windDir || 0);
    if (key !== this._dirKey) {
      this._dirKey = key; this.world.updateMatrixWorld(true);
      for (const o of this.sway) { const d = this._localDir(o.obj, wx, wz); o.axis = new THREE.Vector3(d.z, 0, -d.x).normalize(); }
      if (this.sock) this.sock.dir = this._localDir(this.sock.root, wx, wz);
    }
    const w = Math.min(1, kmh / 55), lean = 0.015 + 0.16 * w, amp = 0.006 + 0.07 * w * (0.6 + 0.4 * gf), per = 950 - 450 * w;
    for (const o of this.sway) {
      if (!o.axis) continue;
      const puff = gf * w * 0.07 * Math.pow(Math.max(0, Math.sin(t / 2300 + o.ph * 0.4)), 3);
      const a = o.k * (lean + puff + amp * gust * Math.sin(t / per + o.ph) + amp * 0.35 * Math.sin(t / (per * 0.37) + o.ph * 2));
      o.obj.quaternion.setFromAxisAngle(o.axis, Math.max(-0.35, Math.min(0.35, a)));
    }
    if (this.sock?.dir) this.sock.tick(t, dt, this.sock.dir, kmh, gf);
  }
  set(s) { Object.assign(this.s, s); }
  // binnen kijk je van dichtbij: wolken- en mistflarden hangen dan als een grijze waas voor het beeld
  setInside(on) { this.inside = !!on; if (on) for (const m of this.puffs) m.visible = false; }
  get active() { const c = this.cur; return c.rain + c.snow + c.fog + c.wind + c.clouds > 0.01; }
  // dt in seconden, night = boolean
  tick(t, dt, night) {
    const s = this.s, c = this.cur, k = Math.min(1, dt * 0.8);
    for (const key of Object.keys(c)) c[key] += ((s[key] || 0) - c[key]) * k;
    const b = this.box, wr = ((s.windDir + 180) * Math.PI) / 180; // waai-richting (wind komt UIT windDir)
    const wx = Math.sin(wr), wz = -Math.cos(wr), gust = 0.75 + 0.25 * Math.sin(t / 900) + 0.15 * Math.sin(t / 310);

    // regen / sneeuw
    const prec = Math.max(c.rain, c.snow, c.hail), snow = c.snow > Math.max(c.rain, c.hail), hail = !snow && c.hail > c.rain;
    this.rain.visible = prec > 0.02;
    if (this.rain.visible) {
      const n = Math.floor(this.N * Math.min(1, prec) * (hail ? 0.6 : 1)), vy = snow ? 2.2 : hail ? 20 : 15, drift = (snow ? 1.6 : 4) * c.wind * gust;
      const len = snow ? 0.08 : hail ? 0.14 : 0.45, P = this.rainPos, d = this.drops;
      this.rainMat.color.set(snow || hail ? 0xffffff : night ? 0x8fa4c8 : 0xbcd6ff);
      this.rainMat.opacity = (snow ? 0.85 : hail ? 0.9 : 0.4) * Math.min(1, prec * 1.5);
      for (let i = 0; i < this.N; i++) {
        if (i >= n) { P.fill(0, i * 6, i * 6 + 6); continue; }
        const sp = this.speed[i];
        d[i * 3 + 1] -= vy * sp * dt; d[i * 3] += drift * wx * dt; d[i * 3 + 2] += drift * wz * dt;
        if (snow) d[i * 3] += Math.sin(t / 500 + i) * 0.3 * dt;
        if (d[i * 3 + 1] < b.y0 || d[i * 3] < b.x0 - 2 || d[i * 3] > b.x1 + 2 || d[i * 3 + 2] < b.z0 - 2 || d[i * 3 + 2] > b.z1 + 2) this._spawn(i, false);
        const x = d[i * 3], y = d[i * 3 + 1], z = d[i * 3 + 2], f = len / vy;
        P[i * 6] = x; P[i * 6 + 1] = y; P[i * 6 + 2] = z;
        P[i * 6 + 3] = x - drift * wx * f * 1.5; P[i * 6 + 4] = y + (snow ? len : len); P[i * 6 + 5] = z - drift * wz * f * 1.5;
      }
      this.rainR.update(this.rainPos, n);
    }

    // onweer
    if (s.lightning > 0 && t > this.nextFlash) { this._strike(t); this.nextFlash = t + rnd(3500, 9000); }
    const ft = t - this.flashT, on = ft < 420;
    const fl = on ? (ft < 80 ? 1 : ft < 140 ? 0.25 : ft < 220 ? 0.9 : Math.max(0, 1 - (ft - 220) / 200)) : 0;
    this.flash.intensity = fl * 900; this.bolt.visible = on && ft < 260; this.boltMat.opacity = fl;
    // sterren 's nachts bij weinig bewolking
    const sa = night ? Math.max(0, 1 - c.clouds * 1.6) * (1 - c.fog) : 0;
    this.stars.visible = sa > 0.02; if (this.stars.visible) this.starMat.opacity = sa * (0.75 + 0.25 * Math.sin(t / 700));
    // windstrepen
    this.streaks.visible = c.wind > 0.05;
    if (this.streaks.visible) {
      this.strMat.opacity = 0.32 * Math.min(1, c.wind * 1.4) * (night ? 0.5 : 1);
      const R = 14, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, P = this.strPos, px = -wz, pz = wx;
      for (let i = 0; i < this.M; i++) {
        const q = this.streak[i];
        q.u += (dt * q.sp * (0.35 + 0.9 * c.wind) * gust) / 1.2;
        if (q.u > 1) { q.u = -1; q.v = rnd(-1, 1); q.y = rnd(0.6, 9); }
        const ax = cx + wx * q.u * R + px * q.v * R * 0.8, az = cz + wz * q.u * R + pz * q.v * R * 0.8, yy = q.y + Math.sin(t / 400 + i) * 0.15;
        P[i * 6] = ax; P[i * 6 + 1] = yy; P[i * 6 + 2] = az;
        P[i * 6 + 3] = ax - wx * q.len; P[i * 6 + 4] = yy; P[i * 6 + 5] = az - wz * q.len;
      }
      this.strR.update(this.strPos);
    }
    // bomen en struiken buigen mee met de echte wind (km/u) en vlagen; windzak op het schuurtje
    this._wind(t, dt, wx, wz, gust);

    // mist + wolken
    for (const m of this.puffs) {
      const u = m.userData, cloud = u.kind === 'cloud', a = cloud ? c.clouds : c.fog;
      m.visible = a > 0.02 && !this.inside; if (!m.visible) continue;
      u.x += wx * u.sp * (0.4 + c.wind) * dt; u.z += wz * u.sp * (0.4 + c.wind) * dt;
      const xr = b.x1 - b.x0 + 8, zr = b.z1 - b.z0 + 8;
      if (u.x > b.x1 + 4) u.x -= xr; if (u.x < b.x0 - 4) u.x += xr; if (u.z > b.z1 + 4) u.z -= zr; if (u.z < b.z0 - 4) u.z += zr;
      m.position.set(u.x, u.y, u.z); m.scale.setScalar(u.s);
      m.material.opacity = (cloud ? 0.5 : 0.28) * a;
      m.material.color.set(night ? (cloud ? 0x3a4150 : 0x4a5260) : cloud ? (c.rain > 0.2 ? 0x9aa2ad : 0xe2e7ee) : 0xdfe5ec);
    }
    if (c.fog > 0.02) { this.fogObj.color.set(night ? 0x1b2028 : 0x7d8691); this.fogObj.density = 0.018 * c.fog; this.scene.fog = this.fogObj; }
    else if (this.scene.fog) this.scene.fog = null;
  }
}

// Vertaal de HA weer-entity naar effecten
export function wxFromHA(st, opts = {}) {
  if (!st) return { rain: 0, snow: 0, hail: 0, fog: 0, wind: 0, clouds: 0, lightning: 0 };
  const s = st.state, a = st.attributes || {};
  let kmh = Number(opts.windKmh ?? a.wind_speed);
  if (!opts.windKmh && /m\/s/.test(a.wind_speed_unit || '')) kmh *= 3.6;
  let gust = Number(opts.gustKmh ?? a.wind_gust_speed);
  if (opts.gustKmh == null && /m\/s/.test(a.wind_speed_unit || '')) gust *= 3.6;
  const r = { rain: 0, snow: 0, hail: 0, fog: 0, wind: 0, clouds: 0, lightning: 0, windDir: Number(a.wind_bearing) || 250, sunny: false,
    kmh: isNaN(kmh) ? 0 : Math.round(kmh), gust: isNaN(gust) ? (isNaN(kmh) ? 0 : Math.round(kmh)) : Math.round(gust) };
  if (['rainy', 'lightning-rainy'].includes(s)) r.rain = 0.55;
  if (s === 'pouring') r.rain = 1;
  if (s === 'snowy') r.snow = 0.8;
  if (s === 'snowy-rainy') { r.rain = 0.4; r.snow = 0.4; }
  if (s === 'hail') r.hail = 0.9;
  if (['lightning', 'lightning-rainy'].includes(s)) r.lightning = 1;
  if (s === 'fog') r.fog = 1;
  if (['cloudy', 'rainy', 'pouring', 'lightning-rainy', 'snowy', 'snowy-rainy', 'hail', 'lightning'].includes(s)) r.clouds = 0.9;
  if (['partlycloudy', 'windy-variant'].includes(s)) r.clouds = 0.45;
  if (['sunny', 'clear-night'].includes(s)) r.sunny = true;
  if (!isNaN(kmh)) r.wind = Math.max(0, Math.min(1, (kmh - 25) / 40));
  if (['windy', 'windy-variant'].includes(s)) r.wind = Math.max(r.wind, 0.6);
  const vis = Number(a.visibility); if (!isNaN(vis) && vis < 2 && !r.fog) r.fog = Math.min(1, (2 - vis) / 1.5);
  return r;
}
