// Klein 3D-vliegtuigje als maquette, in dezelfde stijl als het huis (eigen renderer, eigen canvas).
import * as THREE from 'three';

// Huiskleuren per maatschappij (ICAO-code), voor staart en neus
export const AIRLINE_COLORS = {
  KLM: '#00a1de', KLC: '#00a1de', MPH: '#00a1de', TRA: '#00d36b', TVF: '#00d36b', EZY: '#ff6600', EJU: '#ff6600', EZS: '#ff6600',
  RYR: '#073590', RUK: '#073590', DLH: '#05164d', BAW: '#2a5ca8', TFL: '#70cbf4', TUI: '#70cbf4', TOM: '#70cbf4', CND: '#e30613', CAI: '#e30613',
  SAS: '#000f9f', NOZ: '#d81939', NSZ: '#d81939', AFR: '#002157', DAL: '#c01933', UAL: '#005daa', UAE: '#d71a21', QTR: '#5c0632',
  THY: '#c8102e', VLG: '#ffcc00', WZZ: '#c6007e', FIN: '#0b1560', IBE: '#d7192d', SWR: '#e2001a', AUA: '#e1001a', BEL: '#00235f',
  EWG: '#a5027d', AEE: '#0a2240', TAP: '#e31a22', LOT: '#11397e', ICE: '#004785', ETD: '#bd8b13', CPA: '#00645a', SIA: '#f99f1c',
};
export const airlineColor = (f) => AIRLINE_COLORS[f?.airline_icao] || '#9fb3c8';

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.15, ...o });

function buildPlane(color, wide) {
  const g = new THREE.Group();
  const white = M(0xf1f3f6), grey = M(0x9aa3ad, { metalness: 0.5, roughness: 0.4 }), tint = M(color), glass = M(0x1a2230, { roughness: 0.15, metalness: 0.4 });
  const L = wide ? 6.4 : 5.2, R = wide ? 0.42 : 0.33;
  // romp langs de x-as (neus naar +x)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L, 24, 1), white); body.rotation.z = Math.PI / 2; g.add(body);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), white); nose.rotation.z = -Math.PI / 2; nose.scale.set(1, 1.6, 1); nose.position.x = L / 2; g.add(nose);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(R, 1.5, 24), white); tail.rotation.z = Math.PI / 2; tail.position.set(-L / 2 - 0.75, 0.12, 0); tail.scale.set(1, 1, 0.85); g.add(tail);
  // cockpitruit en buik-streep in de kleur van de maatschappij
  const cw = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, R * 1.3), glass); cw.position.set(L / 2 + 0.25, R * 0.55, 0); cw.rotation.z = -0.35; g.add(cw);
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.01, R * 1.01, L * 0.96, 24, 1, true, Math.PI * 0.62, Math.PI * 0.76), tint); belly.rotation.z = Math.PI / 2; g.add(belly);
  // vleugels (pijlstand)
  const wingShape = (span, root, tip, sweep) => new THREE.Shape([[0, 0], [root, 0], [root - sweep + tip * 0.2, span], [-sweep, span]].map((p) => new THREE.Vector2(p[0], p[1])));
  const mkWing = (span, root, tip, sweep, th, mat) => {
    const geo = new THREE.ExtrudeGeometry(wingShape(span, root, tip, sweep), { depth: th, bevelEnabled: false });
    const a = new THREE.Mesh(geo, mat), b = new THREE.Mesh(geo, mat);
    a.rotation.x = -Math.PI / 2; b.rotation.x = Math.PI / 2; b.position.y = th;
    const w = new THREE.Group(); w.add(a, b); return w;
  };
  const span = wide ? 3.6 : 2.9;
  const wing = mkWing(span, 1.5, 0.45, 1.25, 0.08, grey); wing.position.set(0.55 - 1.5 / 2, -R * 0.45, 0); g.add(wing);
  const hs = mkWing(1.1, 0.7, 0.3, 0.55, 0.05, grey); hs.position.set(-L / 2 - 0.9, 0.18, 0); g.add(hs);
  // staartvin
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([[0, 0], [1.35, 0], [0.55, 1.45], [0.05, 1.45]].map((p) => new THREE.Vector2(p[0], p[1]))), { depth: 0.07, bevelEnabled: false }), tint);
  fin.position.set(-L / 2 - 0.95, R * 0.55, -0.035); g.add(fin);
  // motoren onder de vleugels
  for (const z of [-1, 1]) for (const k of wide ? [0.95, 2.1] : [1.05]) {
    const e = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.8, 18), grey); e.rotation.z = Math.PI / 2; e.position.set(0.35 - k * 0.38, -R * 0.45 - 0.22, z * k); g.add(e);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 20), tint); ring.rotation.y = Math.PI / 2; ring.position.set(0.75 - k * 0.38, -R * 0.45 - 0.22, z * k); g.add(ring);
  }
  // raampjes
  const wm = M(0x26303d, { roughness: 0.3 });
  for (let i = 0; i < 16; i++) for (const z of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 0.02), wm); w.position.set(L / 2 - 0.7 - i * (L - 1.3) / 16, R * 0.32, z * R * 0.96); g.add(w); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export class PlaneView {
  constructor(el) {
    this.el = el;
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    el.appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(32, 1, 0.1, 200); this.cam.position.set(13, 8.5, 16); this.cam.lookAt(0, 0.6, 0);
    s.add(new THREE.HemisphereLight(0xe8eefc, 0x2a2622, 1.2));
    const sun = new THREE.DirectionalLight(0xfff2dc, 2.2); sun.position.set(6, 12, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }); s.add(sun);
    // sokkel zoals bij het huis
    const base = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.4, 0.5, 64), M(0xe9ecf1, { roughness: 0.6, metalness: 0 })); base.position.y = -0.25; base.receiveShadow = true; s.add(base);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(4.9, 4.9, 0.06, 64), M(0x2b2f35, { roughness: 0.95, metalness: 0 })); top.position.y = 0.03; top.receiveShadow = true; s.add(top);
    // landingsbaan-streepjes
    for (let i = -3; i <= 3; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.01, 0.08), M(0xdfe3e8, { metalness: 0 })); m.position.set(i * 0.9, 0.065, 0); s.add(m); }
    this.holder = new THREE.Group(); this.holder.position.y = 1.9; this.holder.scale.setScalar(0.7); s.add(this.holder);
    this.t0 = performance.now(); this.key = null;
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(el); this.resize();
    const loop = () => { this.raf = requestAnimationFrame(loop); this.frame(); }; loop();
  }
  resize() { const w = this.el.clientWidth || 300, h = this.el.clientHeight || 220; this.renderer.setSize(w, h, false); this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%'; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  setFlight(f) {
    const color = airlineColor(f), wide = /^(A3[3-5]|A38|B7[4-8]|B77|B78|A35)/.test(f?.aircraft_code || '');
    const key = f ? `${f.id}|${color}|${wide}` : 'none';
    this.heading = f?.heading ?? 90; this.vs = f?.vertical_speed || 0;
    if (key === this.key) return; this.key = key;
    this.holder.clear(); if (f) { this.plane = buildPlane(color, wide); this.holder.add(this.plane); } else this.plane = null;
  }
  frame() {
    const t = (performance.now() - this.t0) / 1000;
    if (this.plane) {
      // langzaam ronddraaien, licht wiegen; neus omhoog of omlaag bij stijgen of dalen
      this.holder.rotation.y = t * 0.25;
      this.holder.position.y = 1.9 + Math.sin(t * 1.3) * 0.08;
      this.plane.rotation.z = Math.max(-0.12, Math.min(0.12, this.vs / 12000));
      this.plane.rotation.x = Math.sin(t * 0.9) * 0.04;
    }
    this.renderer.render(this.scene, this.cam);
  }
  dispose() { cancelAnimationFrame(this.raf); this.ro.disconnect(); this.renderer.dispose(); this.renderer.domElement.remove(); this.renderer.forceContextLoss?.(); }
}
