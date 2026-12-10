// Weereffecten boven de maquette: regen, mist, wind en bewolking.
import * as THREE from 'three';

const rnd = (a, b) => a + Math.random() * (b - a);

function softTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.premultiplyAlpha = true; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t;
}

export class WeatherFX {
  // world = de geschaalde groep van de maquette, B = BOUNDS (in maquette-eenheden)
  constructor(scene, world, B, trees) {
    this.scene = scene; this.world = world; this.B = B; this.trees = trees || [];
    this.s = { rain: 0, snow: 0, hail: 0, fog: 0, wind: 0, windDir: 250, clouds: 0, lightning: 0 };
    this.cur = { rain: 0, snow: 0, hail: 0, fog: 0, wind: 0, clouds: 0 };
    this.trees.forEach((t) => { t.bx = t.crown.position.x; t.bz = t.crown.position.z; t.ph = Math.random() * 6; });
    const pad = 1.2; this.box = { x0: B.x0 - pad, x1: B.x1 + pad, z0: B.z0 - pad, z1: B.z1 + pad, y0: -0.1, y1: 9.2 };

    // regen / sneeuw: korte lijntjes
    this.N = 1400;
    this.drops = new Float32Array(this.N * 3); this.speed = new Float32Array(this.N);
    for (let i = 0; i < this.N; i++) this._spawn(i, true);
    const rg = new THREE.BufferGeometry(); this.rainPos = new Float32Array(this.N * 6);
    rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    this.rainMat = new THREE.LineBasicMaterial({ color: 0xbcd6ff, transparent: true, opacity: 0, depthWrite: false, fog: false });
    this.rain = new THREE.LineSegments(rg, this.rainMat); this.rain.frustumCulled = false; this.rain.visible = false; world.add(this.rain);

    // windvlagen: lange dunne strepen
    this.M = 46; this.streak = [];
    const sg = new THREE.BufferGeometry(); this.strPos = new Float32Array(this.M * 6);
    sg.setAttribute('position', new THREE.BufferAttribute(this.strPos, 3));
    this.strMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false });
    this.streaks = new THREE.LineSegments(sg, this.strMat); this.streaks.frustumCulled = false; this.streaks.visible = false; world.add(this.streaks);
    for (let i = 0; i < this.M; i++) this.streak.push({ u: rnd(-1, 1), v: rnd(-1, 1), y: rnd(0.6, 9), len: rnd(1.2, 3.2), sp: rnd(0.7, 1.3) });

    // mist- en wolkenflarden
    const tex = softTex();
    this.puffs = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xdfe5ec, transparent: true, premultipliedAlpha: true, opacity: 0, depthWrite: false, fog: false }));
      m.userData = { kind: 'fog', x: rnd(this.box.x0, this.box.x1), z: rnd(this.box.z0, this.box.z1), y: rnd(0.3, 2.6), s: rnd(6, 10), sp: rnd(0.15, 0.4) };
      m.visible = false; world.add(m); this.puffs.push(m);
    }
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xc9d0da, transparent: true, premultipliedAlpha: true, opacity: 0, depthWrite: false, fog: false }));
      m.userData = { kind: 'cloud', x: rnd(this.box.x0 - 3, this.box.x1 + 3), z: rnd(this.box.z0 - 3, this.box.z1 + 3), y: rnd(10.5, 12.5), s: rnd(7, 11), sp: rnd(0.3, 0.6) };
      m.renderOrder = 5; m.visible = false; world.add(m); this.puffs.push(m);
    }
    this.fogObj = new THREE.FogExp2(0x9aa3ad, 0);

    // onweer: lichtflits + bliksemschicht
    this.flash = new THREE.PointLight(0xd8e4ff, 0, 120, 1.2); this.flash.position.set(0, 16, 0); world.add(this.flash);
    this.boltMat = new THREE.LineBasicMaterial({ color: 0xf2f6ff, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
    this.bolt = new THREE.Line(new THREE.BufferGeometry(), this.boltMat); this.bolt.visible = false; this.bolt.frustumCulled = false; world.add(this.bolt);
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
    this.bolt.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
    this.flash.position.set(x, 13, z); this.flashT = t;
  }
  _spawn(i, anyY) {
    const b = this.box, d = this.drops;
    d[i * 3] = rnd(b.x0, b.x1); d[i * 3 + 1] = anyY ? rnd(b.y0, b.y1) : b.y1 + rnd(0, 0.6); d[i * 3 + 2] = rnd(b.z0, b.z1);
    this.speed[i] = rnd(0.85, 1.15);
  }
  set(s) { Object.assign(this.s, s); }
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
      this.rainMat.opacity = (snow ? 0.9 : hail ? 0.95 : 0.55) * Math.min(1, prec * 1.5);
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
      this.rain.geometry.attributes.position.needsUpdate = true;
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
      this.streaks.geometry.attributes.position.needsUpdate = true;
    }
    // bomen zwiepen mee
    const amp = 0.04 + 0.32 * c.wind;
    for (const tr of this.trees) {
      const sw = Math.sin(t / (520 - 200 * c.wind) + tr.ph) * amp * gust;
      tr.crown.position.x = tr.bx + wx * (amp * 0.6 + sw); tr.crown.position.z = tr.bz + wz * (amp * 0.6 + sw);
    }

    // mist + wolken
    for (const m of this.puffs) {
      const u = m.userData, cloud = u.kind === 'cloud', a = cloud ? c.clouds : c.fog;
      m.visible = a > 0.02; if (!m.visible) continue;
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
  const r = { rain: 0, snow: 0, hail: 0, fog: 0, wind: 0, clouds: 0, lightning: 0, windDir: Number(a.wind_bearing) || 250, sunny: false };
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
