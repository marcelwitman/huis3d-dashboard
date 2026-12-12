// Rook uit het rookkanaal zolang de houtkachel brandt; drijft mee met de wind.
import * as THREE from 'three';

function softTex() {
  // zachte vlek als DataTexture (zelfde aanpak als weatherfx: geen canvas vanwege iOS)
  const S = 64, d = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x - S / 2 + 0.5, y - S / 2 + 0.5) / (S / 2), a = r >= 1 ? 0 : Math.pow(1 - r, 1.8);
    const o = (y * S + x) * 4; d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(a * 255);
  }
  const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t;
}

const LIFE = 6.5, N = 24;

export class Smoke {
  // world = geschaalde maquette-groep, anchor = Object3D bovenop de pijp
  constructor(world, anchor) {
    this.world = world; this.anchor = anchor; this.on = false;
    this.g = new THREE.Group(); this.g.visible = false; world.add(this.g);
    const tex = softTex(); this.v = new THREE.Vector3();
    this.P = [];
    for (let i = 0; i < N; i++) {
      const m = new THREE.SpriteMaterial({ map: tex, color: 0xdcd8d2, transparent: true, opacity: 0, depthWrite: false, fog: false });
      const s = new THREE.Sprite(m); s.visible = false; this.g.add(s);
      this.P.push({ s, m, age: (i / N) * LIFE, live: false, dx: 0, dz: 0, sp: 1 });
    }
  }
  set(on) { this.on = !!on; }
  tick(t, dt, wind = 0, windDir = 250, night = false, hidden = false) {
    const any = this.P.some((p) => p.live);
    if (!this.on && !any) { this.g.visible = false; return; }
    this.g.visible = !hidden;
    const o = this.anchor.getWorldPosition(this.v); this.world.worldToLocal(o);
    const wr = ((windDir + 180) * Math.PI) / 180, wx = Math.sin(wr), wz = -Math.cos(wr);
    const gust = 0.8 + 0.2 * Math.sin(t / 900), drift = (0.12 + 1.5 * wind) * gust, rise = 0.5 * (1 - 0.45 * wind);
    const col = night ? 0x7c7f86 : 0xdcd8d2;
    for (const p of this.P) {
      p.age += dt;
      if (p.age >= LIFE) {
        p.age -= LIFE; p.live = this.on;
        if (p.live) { p.s.position.copy(o); p.dx = (Math.random() - 0.5) * 0.12; p.dz = (Math.random() - 0.5) * 0.12; p.sp = 0.8 + Math.random() * 0.4; }
      }
      p.s.visible = p.live; if (!p.live) continue;
      const u = p.age / LIFE;
      p.s.position.x += (wx * drift * u + p.dx) * dt; p.s.position.z += (wz * drift * u + p.dz) * dt;
      p.s.position.y += rise * p.sp * (1 - 0.5 * u) * dt;
      const sc = 0.25 + u * 1.9; p.s.scale.set(sc, sc, 1);
      p.m.opacity = 0.55 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 0.8) * (night ? 0.6 : 1);
      p.m.color.setHex(col);
    }
  }
}
