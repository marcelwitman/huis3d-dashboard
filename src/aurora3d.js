// Noorderlicht boven de straatkant (noord) van de maquette: een paar golvende gordijnen met verticale stralen.
import * as THREE from 'three';

function curtainTex() {
  // DataTexture (geen canvas, iOS gaf daar spikkels): kolommen met wisselende helderheid,
  // onderaan felgroen met een harde onderrand, naar boven paars en uitvagend
  const W = 256, H = 128, d = new Uint8Array(W * H * 4);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const col = new Float32Array(W); for (let x = 0; x < W; x++) col[x] = 0.35 + 0.65 * r();
  for (let k = 0; k < 3; k++) for (let x = 0; x < W; x++) col[x] = (col[x] + col[(x + 1) % W] + col[(x + W - 1) % W]) / 3;
  for (let y = 0; y < H; y++) {
    const v = y / (H - 1), edge = Math.min(1, v / 0.06), fade = Math.pow(1 - v, 1.6);
    const g = [0.27 + 0.45 * v, 0.95 - 0.55 * v, 0.62 + 0.38 * v];
    for (let x = 0; x < W; x++) {
      const a = edge * fade * col[x], o = (y * W + x) * 4;
      d[o] = Math.round(255 * g[0]); d[o + 1] = Math.round(255 * g[1]); d[o + 2] = Math.round(255 * g[2]); d[o + 3] = Math.round(255 * Math.min(1, a));
    }
  }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat); t.wrapS = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}

export class Aurora3D {
  // parent = de scene (wereldcoördinaten), C = midden van de sokkel
  constructor(parent, C, camera) {
    this.C = C; this.camera = camera; this.level = 0; this.cur = 0; this.g = new THREE.Group(); this.g.visible = false; parent.add(this.g);
    const tex = curtainTex();
    this.curtains = [
      { R: 20, a0: -62, a1: 48, y: 2, h: 9, ph: 0, sp: 1 },
      { R: 23, a0: -35, a1: 70, y: 3, h: 11, ph: 2.1, sp: 0.8 },
      { R: 18, a0: -20, a1: 30, y: 1.5, h: 6, ph: 4.2, sp: 1.3 },
    ].map((c) => {
      const N = 64, geo = new THREE.BufferGeometry(), pos = new Float32Array((N + 1) * 2 * 3), uv = new Float32Array((N + 1) * 2 * 2), idx = [];
      for (let i = 0; i <= N; i++) { uv.set([i / N * 3, 0, i / N * 3, 1], i * 4); if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex.clone(), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }));
      m.material.map.needsUpdate = true; m.frustumCulled = false; m.renderOrder = -2; this.g.add(m);
      return { ...c, N, m, pos };
    });
  }
  set(level) { this.level = Math.max(0, Math.min(1, level || 0)); }
  tick(t, dt, night) {
    this.cur += ((night ? this.level : 0) - this.cur) * Math.min(1, dt * 0.5);
    // staat de camera zelf aan de noordkant, dan hangt het gordijn tussen camera en huis: dan wegfaden
    const cz = this.camera ? this.camera.position.z - this.C.z : 30, side = Math.max(0, Math.min(1, (cz + 6) / 14));
    const op = this.cur * side;
    this.g.visible = op > 0.01; if (!this.g.visible) return;
    const T = t / 1000;
    for (const c of this.curtains) {
      const P = c.pos;
      for (let i = 0; i <= c.N; i++) {
        const k = i / c.N, a = ((c.a0 + (c.a1 - c.a0) * k) * Math.PI) / 180;
        const wob = Math.sin(k * 9 + T * 0.35 * c.sp + c.ph) * 1.2 + Math.sin(k * 23 - T * 0.6 * c.sp) * 0.35;
        const R = c.R + wob, x = this.C.x + Math.sin(a) * R, z = this.C.z - Math.cos(a) * R;
        const hh = c.h * (0.65 + 0.35 * Math.sin(k * 13 + T * 0.25 + c.ph)) * (0.6 + 0.4 * this.cur);
        P.set([x, c.y, z, x, c.y + hh, z], i * 6);
      }
      c.m.geometry.attributes.position.needsUpdate = true;
      c.m.material.map.offset.x = (c.m.material.map.offset.x + dt * 0.012 * c.sp) % 1;
      c.m.material.opacity = Math.min(0.9, op * (0.72 + 0.22 * Math.sin(T * 0.5 + c.ph)));
    }
  }
}
