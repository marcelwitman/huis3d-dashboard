// 3D scene: ons huis als maquette op een diorama-sokkel.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildHouse, BOUNDS, ROOMS } from './house.js';
import { Smoke } from './smoke.js';
import { WeatherFX } from './weatherfx.js';
import { Aurora3D } from './aurora3d.js';

function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function grassTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), r = rnd(3);
  g.fillStyle = '#62754a'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${75 + r() * 55 | 0},${98 + r() * 45 | 0},${58 + r() * 30 | 0},0.5)`; g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 2 + r() * 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 4); return t;
}

const SCALE = 1.5; // maquette iets opgeschaald zodat camera en schaduwen goed passen
const CENTER = [((BOUNDS.x0 + BOUNDS.x1) / 2) * SCALE, 0, ((BOUNDS.z0 + BOUNDS.z1) / 2) * SCALE]; // midden van de sokkel (wereld)
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
// richting naar de zon: azimut vanaf noord (straat = -z), hoogte in graden
const sunDir = (az, alt) => { const a = (az * Math.PI) / 180, e = (alt * Math.PI) / 180; return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); };

// Camera-standpunten (wereld, na schaal). Straat = noord (-z), tuin = zuid (+z), panelen op het westen (-x).
const VIEWS = {
  house: { pos: [14, 40, 42], target: [0, 1.6, 1.2] },      // tuinzijde (zelfde standpunt als het eigen model)
  garden: { pos: [14, 40, 42], target: [0, 1.6, 1.2] },
  street: { pos: [19.5, 13.5, -31.5], target: [0, 4.2, -3] }, // straatzijde
  solar: { pos: [-38, 32, 6], target: [0, 4.2, -2.5] },     // zonnedak (westelijk dakvlak)
  top: { pos: [2, 46, 10], target: [0, 0, 0] },
  sun: { pos: [-10, 40, -50], target: [0, 3, 3] },          // vanaf de straat, met de zonneboog om het huis
  interior: { pos: [27, 27, 17], target: [-0.6, 2.2, -0.8] },   // opengewerkt, van oost/zuidoost
  interior_ground: { pos: [18, 27, 13], target: [-0.8, 0.8, -0.2] },   // alleen begane grond, er schuin van boven in
  interior_upper: { pos: [21, 29, 9], target: [-1.4, 3.8, -3.2] },   // alleen verdieping
};
// hoogte (huis-coördinaten) waarop het huis wordt doorgesneden bij 'alleen begane grond' / 'alleen verdieping'
const FLOOR_CUT = 2.5;

export class HouseScene {
  constructor(container) {
    this.container = container;
    this.solarLevel = 0; this.night = false; this.view = 'house'; this._anim = null; this._running = false;
    this.levels = {};

    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(r.domElement); r.domElement.style.display = 'block';
    // twee vingers = zoomen: de browser mag dat gebaar niet als scrollen of paginazoom oppakken
    for (const t of ['touchstart', 'touchmove']) r.domElement.addEventListener(t, (e) => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 2, 400);
    const c = this.controls = new OrbitControls(this.camera, r.domElement);
    c.enableDamping = true; c.dampingFactor = 0.08; c.minDistance = 14; c.maxDistance = 80;
    c.maxPolarAngle = Math.PI * 0.47; c.enablePan = false; c.autoRotateSpeed = 0.35;
    c.addEventListener('start', () => { this._userTs = performance.now(); c.autoRotate = false; });
    c.addEventListener('change', () => { if (this._userTs && performance.now() - this._userTs < 3000) this._userTs = performance.now(); });

    const pm = new THREE.PMREMGenerator(r);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    this.scene.environmentIntensity = 0.45;

    this.hemi = new THREE.HemisphereLight(0xdfe8ff, 0x4a3a28, 1.1); this.scene.add(this.hemi);
    const s = this.sun = new THREE.DirectionalLight(0xfff0d8, 2.4);
    // schaduwkaart: 4096 op een computer, 2048 op telefoon/tablet; het schaduwvak sluit precies om de sokkel
    const coarse = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches);
    s.position.set(14, 30, 22); s.castShadow = true; s.shadow.mapSize.setScalar(Math.min(coarse ? 2048 : 4096, r.capabilities.maxTextureSize || 4096));
    Object.assign(s.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 110 });
    s.shadow.bias = -0.0002; s.shadow.normalBias = 0.045; s.target.position.set(...CENTER); this.scene.add(s); this.scene.add(s.target);

    this._buildWorld();
    this._buildSky();
    try { this.fx = new WeatherFX(this.scene, this.world, BOUNDS, this.house.trees, { sway: this.house.sway, windsock: this.house.windsock }); } catch (e) { this.fx = null; }
    this._buildHeat();
    try { this.aurora = new Aurora3D(this.scene, new THREE.Vector3(...CENTER), this.camera); } catch (e) { this.aurora = null; }
    this.wx = { clouds: 0, rain: 0, fog: 0 };
    try { this.smoke = this.house.chimneyTop ? new Smoke(this.world, this.house.chimneyTop) : null; } catch (e) { this.smoke = null; }
    this.fire = false;
    this._buildFlows();
    this._buildSunViz();
    this.setNight(false);
    this.setView('house', true);
    this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(container); this.resize();
  }

  _buildWorld() {
    const W = this.world = new THREE.Group(); W.scale.setScalar(SCALE); this.scene.add(W);
    // sokkel
    const b = BOUNDS, w = b.x1 - b.x0 + 0.6, d = b.z1 - b.z0 + 0.6, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(w + 1.2, 1.1, d + 1.2, 6, 0.5), new THREE.MeshStandardMaterial({ color: 0xe9ecf1, roughness: 0.55 }));
    plinth.position.set(cx, -0.85, cz); plinth.receiveShadow = true; W.add(plinth);
    const soil = new THREE.Mesh(new RoundedBoxGeometry(w + 0.2, 0.55, d + 0.2, 4, 0.2), new THREE.MeshStandardMaterial({ color: 0x5a4332, roughness: 1 }));
    soil.position.set(cx, -0.27, cz); W.add(soil);
    const grass = new THREE.Mesh(new RoundedBoxGeometry(w, 0.1, d, 3, 0.05), new THREE.MeshStandardMaterial({ color: 0x3a3e43, roughness: 0.95 }));
    grass.position.set(cx, -0.05, cz); grass.receiveShadow = true; W.add(grass);

    const h = this.house = buildHouse(); W.add(h.root);
    h.root.traverse((o) => { if (o.isMesh && o.material && !o.material.userData.cloned) { /* gedeelde materialen blijven gedeeld */ } });
  }

  // zon en maan als zichtbare bollen aan de hemel
  _glowTex(inner, outer) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, inner); gr.addColorStop(0.22, inner); gr.addColorStop(0.3, outer); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  _buildSky() {
    const mk = (tex, size) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false })); m.scale.setScalar(size); m.visible = false; m.renderOrder = -1; this.scene.add(m); return m; };
    this.sunSprite = mk(this._glowTex('rgba(255,236,170,1)', 'rgba(255,200,87,.28)'), 7);
    this._moonCanvas = document.createElement('canvas'); this._moonCanvas.width = this._moonCanvas.height = 128;
    this._moonTex = new THREE.CanvasTexture(this._moonCanvas); this._moonTex.colorSpace = THREE.SRGBColorSpace;
    this.moonSprite = mk(this._moonTex, 3.4);
    this.moonGlow = mk(this._glowTex("rgba(220,230,255,.0)", "rgba(190,210,255,.16)"), 9);
    this._moonPhase = -1;
  }
  _drawMoon(p) {
    const g = this._moonCanvas.getContext('2d'), r = 46, c = 64, k = Math.cos(2 * Math.PI * p), wax = p < 0.5;
    g.clearRect(0, 0, 128, 128);
    g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.fillStyle = 'rgba(60,70,95,.55)'; g.fill();
    const d = `M${c} ${c - r} A${r} ${r} 0 0 ${wax ? 1 : 0} ${c} ${c + r} A${Math.abs(k) * r} ${r} 0 0 ${wax ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0)} ${c} ${c - r}Z`;
    const gr = g.createRadialGradient(c - 12, c - 14, 4, c, c, r); gr.addColorStop(0, '#fffbe9'); gr.addColorStop(1, '#ddd3b0');
    g.fillStyle = gr; g.fill(new Path2D(d));
    this._moonTex.needsUpdate = true;
  }
  _skyPos(az, alt) {
    const a = (az * Math.PI) / 180, e = (Math.max(alt, 4) * Math.PI) / 180, R = 18;
    return new THREE.Vector3(Math.sin(a) * Math.cos(e) * R, 5 + Math.sin(e) * 5.5, -Math.cos(a) * Math.cos(e) * R);
  }
  // sun/moon: { az, alt } (graden), moon.phase 0..1
  setSky(sun, moon) {
    this._lastSky = [sun, moon];
    if (!this.sunSprite) return;
    const w = this.wx || {}, sv = !!sun && sun.alt > -1 && (w.clouds || 0) < 0.6 && (w.fog || 0) < 0.4 && Math.max(w.rain || 0, w.snow || 0, w.hail || 0) < 0.2;
    this.sunSprite.visible = sv && !this.sunViz?.visible; if (sv) this.sunSprite.position.copy(this._skyPos(sun.az, sun.alt));
    const mv = !!moon && moon.alt > 0 && (this.night || (sun && sun.alt < 12));
    this.moonSprite.visible = this.moonGlow.visible = mv;
    if (mv) {
      const p = this._skyPos(moon.az, moon.alt); this.moonSprite.position.copy(p); this.moonGlow.position.copy(p);
      if (Math.abs(moon.phase - this._moonPhase) > 0.01) { this._moonPhase = moon.phase; this._drawMoon(moon.phase); }
    }
    // 's nachts komt het (zwakke) licht van de maan
    if (this.night && moon && moon.alt > 0) { const a = (moon.az * Math.PI) / 180, e = (Math.max(moon.alt, 8) * Math.PI) / 180; this.sun.position.set(Math.sin(a) * Math.cos(e) * 45, Math.sin(e) * 45, -Math.cos(a) * Math.cos(e) * 45); this.sun.intensity = 0.15 + 0.45 * Math.sin(Math.PI * moon.phase); }
    else if (this.night) this.sun.intensity = 0.12;
  }

  // ---------- stroomkabels met bewegende lichtpulsen ----------
  _flowTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 8; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 128, 0);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,.15)'); gr.addColorStop(0.82, 'rgba(255,255,255,1)'); gr.addColorStop(0.9, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 8);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }
  _roundPts(pts, r = 0.18) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], a = pts[i - 1].clone().sub(p), b = pts[i + 1].clone().sub(p);
      out.push(p.clone().add(a.setLength(Math.min(r, a.length() / 2))), p.clone(), p.clone().add(b.setLength(Math.min(r, b.length() / 2))));
    }
    out.push(pts[pts.length - 1]); return out;
  }
  _buildFlows() {
    const F = this.house.flows; this.flows = {}; if (!F) return;
    const mk = (pts, color) => {
      const curve = new THREE.CatmullRomCurve3(this._roundPts(pts), false, 'centripetal');
      const len = curve.getLength(), geo = new THREE.TubeGeometry(curve, Math.max(60, Math.round(len * 24)), 0.032, 8, false);
      const base = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x1b1f26, roughness: 0.5, emissive: color, emissiveIntensity: 0.35, side: THREE.DoubleSide }));
      const tex = this._flowTex(); tex.repeat.set(Math.max(1, Math.round(len / 0.9)), 1);
      const glow = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(60, Math.round(len * 24)), 0.048, 8, false),
        new THREE.MeshBasicMaterial({ color, map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
      const g = new THREE.Group(); g.add(base, glow); g.visible = false; this.house.H.add(g);
      return { g, tex, speed: 0 };
    };
    this.flows.solar = mk(F.solar, 0x34d399);
    this.flows.grid = mk(F.grid, 0xffc857);
  }
  // { solar: W of null, grid: W (negatief = teruglevering) of null }
  setFlows(v = {}) {
    const sp = (w) => Math.sign(w) * (0.35 + Math.min(1.8, Math.abs(w) / 900));
    for (const k of ['solar', 'grid']) {
      const f = this.flows?.[k]; if (!f) continue;
      const w = v[k]; f.g.visible = w != null && Math.abs(w) >= 1; f.speed = f.g.visible ? sp(w) : 0;
    }
  }
  // schermpositie (px t.o.v. het canvas) van de kaartjes bij de kabels, plus of die kant naar de camera wijst
  projectFlows() {
    const F = this.house.flows; if (!F) return {};
    const W = this.container.clientWidth, Hh = this.container.clientHeight, out = {};
    this.house.H.updateMatrixWorld(true);
    const normals = { solar: new THREE.Vector3(-1, 0.15, 0), grid: new THREE.Vector3(0, 0.7, -1) };
    for (const k of ['solar', 'grid']) {
      const f = this.flows?.[k]; if (!f?.g.visible) continue;
      const v = F[k + 'Label'].clone(); this.house.H.localToWorld(v);
      const face = normals[k].clone().normalize().dot(this.camera.position.clone().sub(v).normalize());
      v.project(this.camera);
      out[k] = { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * Hh, vis: v.z < 1 ? Math.max(0, Math.min(1, face * 3 - 0.1)) : 0 };
    }
    return out;
  }

  // ---------- publieke API ----------
  setNight(night) {
    this.night = night;
    this.hemi.intensity = night ? 0.22 : 1.1; this.hemi.color.set(night ? 0x5a6a99 : 0xdfe8ff);
    this.sun.intensity = night ? 0.3 : 2.4; this.sun.color.set(night ? 0x8aa0ff : 0xfff0d8);
    this.renderer.toneMappingExposure = night ? 1.3 : 1.05;
    this.scene.environmentIntensity = night ? 0.1 : 0.45;
    this._applyWx();
    this._applyLights();
    this._blindTarget = night ? 1 : 0;
  }
  // weer: { rain, snow, fog, wind (0..1), windDir (graden), clouds (0..1) }
  setWeather(w) { this.wx = { ...this.wx, ...w }; this.fx?.set(w); this._applyWx(); if (this._lastSky) this.setSky(...this._lastSky); }
  _applyWx() {
    if (this.night) return;
    // met de tijdschuif open rekenen we met heldere lucht, anders zie je in juni de bewolking van vandaag
    const w = this.clearSky ? {} : (this.wx || {}), dim = (1 - 0.65 * (w.clouds || 0)) * (1 - 0.4 * (w.fog || 0)) * (1 - 0.25 * Math.max(w.rain || 0, w.snow || 0));
    // zonhoogte: laag = zwak, warm oranje licht en een paarsige lucht; hoog = fel wit licht
    const alt = this._alt ?? 35, k = smooth(-1, 10, alt), hi = smooth(1, 32, alt);
    this.sun.intensity = 2.6 * k * lerp(0.55, 1, hi) * dim * (w.sunny ? 1.15 : 1);
    this.sun.color.setRGB(1, lerp(0.52, 0.94, hi), lerp(0.28, 0.85, hi));
    this.hemi.intensity = lerp(0.42, 1.1, smooth(-4, 26, alt)) * (1 - 0.15 * (w.clouds || 0));
    if ((w.clouds || 0) > 0.5) this.hemi.color.set(0xc9d0da); else this.hemi.color.setRGB(lerp(0.66, 0.87, hi), lerp(0.6, 0.91, hi), lerp(0.74, 1, hi));
    this.scene.environmentIntensity = lerp(0.2, 0.45, hi);
    this.renderer.toneMappingExposure = lerp(1.2, 1.05, hi);
    if (this.sunSprite) this.sunSprite.material.opacity = 1 - 0.85 * (w.clouds || 0);
  }

  // Zon op de echte plek zetten (azimut vanaf noord, hoogte in graden)
  // Geen ondergrens meer: de lage winterzon geeft ook in het model lange schaduwen.
  setSunPosition(az, alt) {
    if (az == null || alt == null) return;
    this._az = az; this._alt = alt;
    // welk deel van elk paneel in de zon ligt: alleen opnieuw rekenen als de zon een stukje verder is
    if (!this._plKey || Math.abs(az - this._plKey[0]) > 0.8 || Math.abs(alt - this._plKey[1]) > 0.5) { this._plKey = [az, alt]; try { this._panelLit = this.panelSun(az, alt); } catch (e) { this._panelLit = null; } }
    if (!this.night) {
      this.sun.position.copy(this.sun.target.position).addScaledVector(sunDir(az, Math.max(alt, 0.7)), 45);
      this._applyWx();
    }
    this._placeSunViz();
  }

  // ---------- zonneboog (bij de tijdschuif) en windrichtingen op de sokkel ----------
  _buildSunViz() {
    this._pathR = 21;
    const g = this.sunViz = new THREE.Group(); g.visible = false; this.scene.add(g);
    this._pathG = new THREE.Group(); g.add(this._pathG);
    this._dotGeo = new THREE.SphereGeometry(0.14, 8, 6); this._hourGeo = new THREE.SphereGeometry(0.3, 12, 8);
    this._dotMat = new THREE.MeshBasicMaterial({ color: 0xffc670, transparent: true, opacity: 0.7, toneMapped: false });
    this._hourMat = new THREE.MeshBasicMaterial({ color: 0xffdca0, transparent: true, opacity: 0.95, toneMapped: false });
    this._disc = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff1d0, toneMapped: false })); g.add(this._disc);
    { const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: this._glowTex('rgba(255,236,170,1)', 'rgba(255,190,90,.3)'), transparent: true, depthWrite: false, toneMapped: false })); gl.scale.set(8, 8, 1); this._disc.add(gl); }
    // N/O/Z/W op de zijkanten van de sokkel (straat = noord)
    const b = BOUNDS, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    const letter = (ch, arrow) => {
      const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
      x.fillStyle = 'rgba(70,78,92,.85)'; x.font = '700 150px system-ui,-apple-system,Segoe UI,Roboto,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(ch, 128, arrow ? 150 : 134);
      if (arrow) { x.beginPath(); x.moveTo(128, 8); x.lineTo(166, 62); x.lineTo(90, 62); x.closePath(); x.fillStyle = '#e0a02a'; x.fill(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    };
    const mk = (ch, arrow, x, z, ry) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), new THREE.MeshBasicMaterial({ map: letter(ch, arrow), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      m.position.set(x, -0.83, z); m.rotation.y = ry; this.world.add(m);
    };
    mk('N', true, cx, b.z0 - 0.9 - 0.012, Math.PI); mk('Z', false, cx, b.z1 + 0.9 + 0.012, 0);
    mk('O', false, b.x1 + 0.9 + 0.012, cz, Math.PI / 2); mk('W', false, b.x0 - 0.9 - 0.012, cz, -Math.PI / 2);
  }
  _placeSunViz() {
    if (!this._disc) return;
    const alt = this._alt ?? 35, p = new THREE.Vector3(...CENTER).addScaledVector(sunDir(this._az ?? 180, alt), this._pathR);
    this._disc.position.copy(p); this._disc.visible = alt > -1;
    const hi = smooth(0, 20, alt); this._disc.material.color.setRGB(1, 0.62 + 0.36 * hi, 0.35 + 0.55 * hi);
  }
  // punten: [[az, alt, heelUur], ...] voor één dag
  setSunPath(pts) {
    const G = this._pathG; if (!G) return;
    while (G.children.length) G.remove(G.children[0]);
    const C = new THREE.Vector3(...CENTER);
    for (const [az, alt, hour] of pts || []) {
      if (alt < -0.5) continue;
      const m = new THREE.Mesh(hour ? this._hourGeo : this._dotGeo, hour ? this._hourMat : this._dotMat);
      m.position.copy(C).addScaledVector(sunDir(az, alt), this._pathR); G.add(m);
    }
  }
  // tijdschuif open: boog tonen, de decoratieve zon aan de koepel verbergen en met heldere lucht rekenen
  setSunViz(on) {
    on = !!on; if (!this.sunViz) return;
    this.sunViz.visible = on; this.clearSky = on;
    if (this._lastSky) this.setSky(...this._lastSky);
    if (!this.night) this._applyWx();
  }

  // levels: { ruimte|tuin|voordeur: 0..1 }
  setRoomLights(levels) { this.levels = levels || {}; this._applyLights(); }
  _applyLights() {
    const h = this.house; if (!h) return;
    const f = this.night ? 1 : 0.3, lv = this.levels, I = this.interior;
    const fl = this._floorNow(), hid = (id) => (fl === 'ground' && ROOMS[id]?.f === 1) || (fl === 'upper' && ROOMS[id]?.f === 0);
    for (const [id, r] of Object.entries(h.rooms)) r.light.intensity = hid(id) ? 0 : (lv[id] || 0) * r.base * f * (I ? 1.6 : 1) + (I ? (this.night ? 1.2 : 0.5) : 0);
    for (const [id, mats] of Object.entries(h.interior?.lamps || {})) for (const m of mats) m.emissiveIntensity = 0.1 + (lv[id] || 0) * 2.2;
    for (const [id, mats] of Object.entries(h.wins)) for (const m of mats) m.emissiveIntensity = (lv[id] || 0) * (this.night ? 1.6 : 0.25);
    for (const [id, l] of Object.entries(h.lamps)) {
      const v = lv[id] || 0;
      l.mat.emissiveIntensity = v * (this.night ? 3 : 0.8);
      l.light.intensity = v * l.base * f;
    }
  }

  // houtkachel: rook uit de pijp en vuur in de kachel
  setFire(on) {
    on = !!on; if (on === this.fire) return; this.fire = on; this.smoke?.set(on);
    const F = this.house?.interior?.fire; if (F) F.mat.color.setHex(on ? 0xffa040 : 0x2a2522);
  }
  // IR-paneel (binnen) laten gloeien als de verwarming aan staat
  setIrPanel(id, on) {
    const m = this.house?.interior?.irPanels?.[id]; if (!m) return;
    const v = on ? 0.45 : 0; if (m.emissiveIntensity === v) return; m.emissiveIntensity = v; m.color.setHex(on ? 0xe0a080 : 0xf4f3ef); this.renderOnce?.();
  }
  // schuurdeur open of dicht; de eerste stand staat er meteen, daarna draait hij rustig
  setShedDoor(open) {
    const k = open ? 1 : 0, S = this.house?.shed; if (!S || this._doorT === k) return;
    const first = this._doorT == null; this._doorT = k;
    if (first || !this._running) { S.setDoor(k); this.renderOnce(); }
  }
  // opengewerkte weergave aan/uit
  setInterior(on) {
    this.interior = !!on;
    this.fx?.setInside(this.interior);
    this._applyFloor();
    this._applyLights();
  }
  // binnen: 'all', 'ground' (alleen begane grond) of 'upper' (alleen verdieping)
  setFloor(f) {
    this.floor = f === 'ground' || f === 'upper' ? f : 'all';
    this._applyFloor(); this._applyLights(); this.renderOnce?.();
  }
  _floorNow() { return this.interior ? this.floor || 'all' : 'all'; }
  _applyFloor() {
    const h = this.house, I = h?.interior; if (!I?.ground) return;
    const f = this._floorNow();
    h.setInterior?.(this.interior, f);
    I.ground.visible = f !== 'upper'; I.upper.visible = f !== 'ground';
    this._applyHeat();
    if (!this._clip) {
      if (f === 'all') return;
      this._initClip();
    }
    // zonder doorsnede geen snijvlakken: dat tekent sneller
    for (const [m, planes] of this._clipMats) m.clippingPlanes = f === 'all' ? null : planes;
    // ground: het hele huis (gevels, dak, ramen, interieur) wordt op FLOOR_CUT afgesneden; tuin, straat en buurhuis niet.
    // upper: de opengewerkte delen komen terug, maar alleen tot de verdiepingsvloer (de uitbouw blijft heel).
    const [pG, pY, pZ] = this._clip, c = h.H.localToWorld(new THREE.Vector3(0, FLOOR_CUT, 4.45));
    pG.constant = f === 'ground' ? c.y : 1e6;
    pY.constant = f === 'all' ? 1e6 : c.y;
    pZ.constant = f === 'upper' ? -c.z : -1e6;
  }
  _initClip() {
    const h = this.house, skip = new Set([h.site, h.neighbour, this.heatG].filter(Boolean));
    const shell = [];
    const walk = (o) => { if (skip.has(o)) return; if (o.isMesh) shell.push(o); o.children.forEach(walk); };
    walk(h.H);
    const cut = new Set(); (h.cutaway || []).forEach((o) => o.traverse((c) => { if (c.isMesh) cut.add(c); }));
    const inShell = new Set(shell), used = new Set(), usedShell = new Set();
    this.scene.traverse((o) => { if (o.isMesh && !inShell.has(o)) [].concat(o.material).forEach((m) => used.add(m)); });
    shell.forEach((o) => { if (!cut.has(o)) [].concat(o.material).forEach((m) => usedShell.add(m)); });
    // pG: huis boven de verdiepingsvloer weg (alleen begane grond).
    // pY + pZ: voor de opengewerkte delen; die worden alleen afgesneden waar beide gelden: boven de vloer én in het hoofdhuis (niet de uitbouw).
    const pG = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e6), pY = pG.clone(), pZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1e6);
    this._clip = [pG, pY, pZ]; this._clipMats = new Map();
    // materiaal dat ook elders gebruikt wordt krijgt een eigen kopie, zodat bomen, tuin en de rest van het huis heel blijven
    const copies = new Map(), copy = (m, k) => { const key = m.uuid + k; if (!copies.has(key)) copies.set(key, m.clone()); return copies.get(key); };
    const fix = (m) => {
      if (used.has(m)) m = copy(m, 's');
      this._clipMats.set(m, [pG]); m.clipShadows = true; return m;
    };
    const fixCut = (m) => {
      if (used.has(m) || usedShell.has(m)) m = copy(m, 'c');
      this._clipMats.set(m, [pY, pZ]); m.clipIntersection = true; m.clipShadows = true; return m;
    };
    for (const o of shell) { const f = cut.has(o) ? fixCut : fix; o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); }
    this._clipCopies = copies.size;
    this.renderer.localClippingEnabled = true;
  }

  // ---------- shaders vooraf klaarzetten ----------
  // De grafische kaart bouwt een shader pas als iets voor het eerst in beeld komt. Daardoor haperde het openen van Binnen,
  // Begane grond en Boven. Dit doet dat werk vooraf, in kleine stapjes, terwijl er niets beweegt.
  _warmup() {
    if (this._warm || this._dead) return;
    const states = [[false, 'all'], [true, 'all'], [true, 'ground'], [true, 'upper']], todo = [];
    if (!this._clip) this._initClip();
    const mats = new Set(); this.house.H.traverse((o) => { if (o.isMesh && !Array.isArray(o.material) && !mats.has(o.material)) { mats.add(o.material); todo.push(o); } });
    this._warm = { n: 0 };
    let si = 0, i = 0;
    const later = (f, ms) => { this._warmT = setTimeout(f, ms); };
    const step = () => {
      if (this._dead) return;
      const now = performance.now();
      if (this._anim || document.hidden || (this._userTs && now - this._userTs < 1500)) return later(step, 400);
      const keep = [!!this.interior, this.floor], r = this.renderer, cam = this._warmCam = this._warmCam || new THREE.PerspectiveCamera(), auto = r.shadowMap.autoUpdate;
      cam.copy(this.camera); cam.layers.set(1);
      this.scene.traverse((o) => { if (o.isLight) o.layers.enable(1); });
      this.interior = states[si][0]; this.floor = states[si][1]; this._applyFloor();
      r.shadowMap.autoUpdate = false;
      const before = r.info.programs.length;
      while (i < todo.length && r.info.programs.length - before < 2 && performance.now() - now < 12) {
        const o = todo[i++]; let vis = true; for (let p = o; p; p = p.parent) if (!p.visible) { vis = false; break; }
        if (!vis) continue;
        const fc = o.frustumCulled; o.frustumCulled = false; o.layers.enable(1);
        r.render(this.scene, cam);
        o.layers.disable(1); o.frustumCulled = fc; this._warm.n++;
      }
      r.shadowMap.autoUpdate = auto;
      this.interior = keep[0]; this.floor = keep[1]; this._applyFloor();
      this.renderOnce();
      if (i >= todo.length) { i = 0; si++; }
      if (si < states.length) later(step, 60); else this._warm.done = true;
    };
    later(step, 1500);
  }

  // ---------- warmtekaart en aantikken: per kamer een vlak op de vloer ----------
  _buildHeat() {
    const G = this.heatG = new THREE.Group(); this.heat = {}; this.house.H.add(G);
    for (const [id, r] of Object.entries(ROOMS)) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(r.w - 0.06, r.d - 0.06), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }));
      m.rotation.x = -Math.PI / 2; m.position.set(r.x + r.w / 2, (r.f ? 2.75 : 0) + 0.12, r.z + r.d / 2);
      m.visible = false; m.renderOrder = 2; m.userData.room = id; G.add(m); this.heat[id] = m;
    }
  }
  // colors: { kamer: '#rrggbb' } of null (uit)
  setHeat(colors) { this.heatColors = colors; this._applyHeat(); }
  _roomShown(id) { const f = this._floorNow(); return this.interior && !(f === 'ground' && ROOMS[id].f === 1) && !(f === 'upper' && ROOMS[id].f === 0); }
  _applyHeat() {
    for (const [id, m] of Object.entries(this.heat || {})) {
      const c = this.heatColors?.[id]; m.visible = !!c && this._roomShown(id); if (c) m.material.color.set(c);
    }
  }
  // kamer onder een punt op het scherm (clientX/Y), of null
  pickRoom(x, y) {
    if (!this.interior || !this.heat) return null;
    const b = this.renderer.domElement.getBoundingClientRect(), rc = this._pick = this._pick || new THREE.Raycaster();
    this.heatG.updateWorldMatrix(true, true);
    rc.setFromCamera(new THREE.Vector2(((x - b.left) / b.width) * 2 - 1, 1 - ((y - b.top) / b.height) * 2), this.camera);
    return rc.intersectObjects(Object.values(this.heat).filter((m) => this._roomShown(m.userData.room)), false)[0]?.object.userData.room || null;
  }

  // schermposities van de kamers (voor labels), in px t.o.v. het canvas
  projectRooms() {
    const out = [], W = this.container.clientWidth, Hh = this.container.clientHeight;
    this.house.H.updateMatrixWorld(true);
    const all = this._floorNow() === 'all';
    for (const [id, r] of Object.entries(ROOMS)) {
      if (all && r.hideAll) continue; // zit in 'Hele huis' volledig achter de verdieping
      const v = all && r.at ? new THREE.Vector3(...r.at) : new THREE.Vector3(r.x + r.w / 2, (r.f ? 2.75 : 0) + 1.0, r.z + r.d / 2);
      this.house.H.localToWorld(v); v.project(this.camera);
      out.push({ id, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * Hh, visible: v.z < 1, floor: r.f });
    }
    return out;
  }

  // noorderlicht 0..1 (alleen 's nachts zichtbaar)
  setAurora(level) { this.aurora?.set(level); }

  // Welk deel van elk zonnepaneel in de zon ligt (0..1), met echte schaduw van dakkapel, schoorsteen, buurhuis en bomen.
  panelSun(az, alt) {
    const P = this.house?.panels || []; if (!P.length) return [];
    if (alt == null || alt <= 0.3) return P.map(() => 0);
    if (!this._blk) {
      this._blk = []; this.world.updateMatrixWorld(true);
      this.world.traverse((o) => { if (o.isMesh && o.castShadow && !P.includes(o)) this._blk.push(o); });
      this._rc = new THREE.Raycaster(); this._rc.far = 200;
    }
    const dir = sunDir(az, alt).normalize(), n = new THREE.Vector3(), p = new THREE.Vector3();
    return P.map((m) => {
      m.updateMatrixWorld(true);
      n.set(0, 1, 0).transformDirection(m.matrixWorld);
      if (n.dot(dir) <= 0.02) return 0;
      const g = m.geometry.parameters || { width: 1.6, height: 0.05, depth: 1 };
      let lit = 0, tot = 0;
      for (const fx of [-0.38, 0, 0.38]) for (const fz of [-0.38, 0, 0.38]) {
        p.set(fx * g.width, g.height / 2 + 0.02, fz * g.depth).applyMatrix4(m.matrixWorld);
        this._rc.set(p, dir); tot++;
        if (!this._rc.intersectObjects(this._blk, false).length) lit++;
      }
      return lit / tot;
    });
  }

  setSolar(level) { this.solarLevel = Math.max(0, Math.min(1, level || 0)); }
  // Panelen blijven zwart; vol in de zon en met een goede opbrengst trekt er een glinstering overheen.
  _tickPanels(t, pulse) {
    const P = this.house?.panels || [], lvl = this.night ? 0 : this.solarLevel; let any = false;
    P.forEach((m, i) => {
      const lit = this._panelLit?.[i] ?? 1;
      m.material.emissiveIntensity = this.view === 'solar' ? lvl * 0.9 * pulse : 0; // panelen blijven zwart; alleen in de zonnedak-weergave de oude pols
      const g = m.userData.glint; if (!g) return;
      const want = lvl > 0.25 && lit > 0.75 ? Math.min(1, (lvl - 0.25) / 0.5) * lit : 0;
      g.userData.k = (g.userData.k || 0) + (want - (g.userData.k || 0)) * 0.08;
      const k = g.userData.k; g.visible = k > 0.01; if (!g.visible) return; any = true;
      g.material.opacity = 0.3 * k;
      g.material.map.offset.x = ((t / 9000) + i * 0.09) % 1; // band trekt over de rij panelen, daarna even niets
    });
    this._glintOn = any;
  }

  // Buurhuis: onzichtbaar, werpt alleen schaduw. 'hidden' zet ook de schaduw uit.
  setNeighbour(mode = 'shadow') { this._nbMode = mode; this._applyNeighbour(); }
  _applyNeighbour() {
    const NB = this.house?.neighbour; if (!NB) return;
    const on = this._nbMode !== 'hidden';
    NB.traverse((o) => { if (o.isMesh) o.castShadow = on; });
    this._blk = null; // schaduwberekening panelen opnieuw opbouwen
  }

  setView(view, instant) {
    this.view = view;
    const v = VIEWS[view] || VIEWS.house;
    const to = { pos: new THREE.Vector3(...v.pos), target: new THREE.Vector3(...v.target) };
    this._fitView(view, to);
    if (instant) { this.camera.position.copy(to.pos); this.controls.target.copy(to.target); this._anim = null; return; }
    this._anim = { t0: performance.now(), dur: 1400, from: { pos: this.camera.position.clone(), target: this.controls.target.clone() }, to };
  }

  // Smal scherm (telefoon staand): afstand en richtpunt zo kiezen dat het huis het vrije deel van het beeld vult.
  // De kijkrichting blijft die uit VIEWS.
  _narrow() { const w = this.container.clientWidth, h = this.container.clientHeight; return !!w && !!h && w < 600 && w / h < 1.3; }
  _fitView(view, to) {
    if (view === 'sun' || !this._narrow()) return;
    const w = this.container.clientWidth, h = this.container.clientHeight, H = this.house.H, core = [], plot = [];
    this.world.updateMatrixWorld(true);
    const only = view === 'interior_ground' ? 0 : view === 'interior_upper' ? 1 : null;
    for (const r of Object.values(ROOMS)) {
      if (only != null && r.f !== only) continue;
      for (const x of [r.x, r.x + r.w]) for (const z of [r.z, r.z + r.d]) for (const y of r.f ? [2.75, 6.2] : [0, 2.6]) core.push(H.localToWorld(new THREE.Vector3(x, y, z)));
    }
    if (view === 'house' || view === 'garden' || view === 'street') { const b = BOUNDS; for (const x of [b.x0 - 0.9, b.x1 + 0.9]) for (const z of [b.z0 - 0.9, b.z1 + 0.9]) for (const y of [-1.4, 0]) plot.push(this.world.localToWorld(new THREE.Vector3(x, y, z))); }
    const all = [...core, ...plot], dir = to.pos.clone().sub(to.target).normalize();
    const cam = new THREE.PerspectiveCamera(this.camera.fov, w / h, 1, 500), v = new THREE.Vector3();
    const top = this._freeTop || 0, free = Math.max(0.3, (h - top) / h);
    const box = (pts, d) => {
      cam.position.copy(to.target).addScaledVector(d.dir, d.len); cam.lookAt(to.target); cam.updateMatrixWorld(true);
      const b = { x0: 9, x1: -9, y0: 9, y1: -9 };
      for (const p of pts) { v.copy(p).project(cam); b.x0 = Math.min(b.x0, v.x); b.x1 = Math.max(b.x1, v.x); b.y0 = Math.min(b.y0, v.y); b.y1 = Math.max(b.y1, v.y); }
      return b;
    };
    to.target.copy(new THREE.Box3().setFromPoints(all).getCenter(v));
    // het huis zelf moet ook in beeld blijven terwijl het ronddraait
    const Y = new THREE.Vector3(0, 1, 0), turns = [...Array(12)].map((_, i) => dir.clone().applyAxisAngle(Y, (i * Math.PI) / 6));
    const ok = (len) => {
      const a = box(all, { dir, len }); if (a.x1 - a.x0 > 1.9 || a.y1 - a.y0 > 1.9 * free) return false;
      return turns.every((t) => { const c = box(core, { dir: t, len }); return Math.max(-c.x0, c.x1) <= 1.0; });
    };
    let len = 60;
    for (let n = 0; n < 3; n++) {
      let lo = this.controls.minDistance, hi = this.controls.maxDistance;
      for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (ok(m)) hi = m; else lo = m; }
      len = hi;
      // hoogte bijstellen tot het geheel midden in beeld staat (richtpunt blijft op de draaias)
      const b = box(all, { dir, len }); to.target.y += ((b.y0 + b.y1) / 2) * Math.tan((cam.fov * Math.PI) / 360) * len / Math.max(0.3, Math.hypot(dir.x, dir.z));
    }
    to.pos.copy(to.target).addScaledVector(dir, len);
  }
  // Vrij deel van het beeld (px vanaf boven): knoppen erboven, kamerpaneel eronder. Het huis schuift naar het midden daarvan.
  setFree(top, bottom) {
    const h = this.container.clientHeight, b = bottom ?? h, sy = this._narrow() ? Math.round(h / 2 - (top + b) / 2) : 0;
    this._freeTop = top;
    if (sy === (this._shiftY || 0)) return;
    this._shiftY = sy; this._offset(); this.renderOnce();
  }
  _offset() {
    const w = this.container.clientWidth, h = this.container.clientHeight, x = this._shift || 0, y = this._shiftY || 0;
    if (x || y) this.camera.setViewOffset(w, h, x, y, w, h); else this.camera.clearViewOffset();
  }

  setAutoRotate(on) { this._autoRotate = on; this.controls.autoRotate = on; }

  resize() {
    const w = this.container.clientWidth, h = this.container.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = w + 'px'; this.renderer.domElement.style.height = h + 'px';
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1 ? 30 / Math.max(0.55, w / h) : 32;
    this._offset();
    this.camera.updateProjectionMatrix();
    // gestapelde indeling (telefoon, tablet staand): omhoog en omlaag vegen scrolt de pagina, opzij vegen draait het huis
    this.renderer.domElement.style.touchAction = matchMedia('(max-width: 900px)').matches ? 'pan-y' : 'none';
    const nw = this._narrow(), key = nw ? w : 0;
    if (key !== (this._fitW || 0)) { this._fitW = key; this.setView(this.view, true); }
    this.renderOnce();
  }

  // huis opzij schuiven (px) zodat het naast een open zijpaneel past
  setShift(px) {
    if ((this._shift || 0) === px) return; this._shift = px;
    const w = this.container.clientWidth, h = this.container.clientHeight; if (!w || !h) return;
    this._offset(); // alleen de camera: het canvas zelf blijft staan
    this.renderOnce();
  }

  // start/stop = of de kaart de animatie wil; hold = tijdelijk stil (niemand kijkt of ander venster)
  start() { this._want = true; this._sync(); this._warmup(); }
  stop() { this._want = false; this._sync(); }
  hold(on) { if (!!on === !!this._held) return; this._held = !!on; this._sync(); if (on) this.renderOnce(); }
  get held() { return !!this._held; }
  _sync() {
    const run = this._want && !this._held;
    if (run === this._running) return;
    this._running = run;
    if (!run) { cancelAnimationFrame(this._raf); return; }
    this._lt = 0; this._lf = 0;
    const loop = (t) => {
      if (!this._running) return; this._raf = requestAnimationFrame(loop);
      // beeldsnelheid begrenzen: 60 bij slepen/draaien met de hand, 30 bij beweging, 12 als alles rustig is
      const user = this._userTs && t - this._userTs < 1500, busy = this.controls.autoRotate || this.fx?.rain?.visible || this.fire;
      const calm = !this._glintOn && (this.fx?.cur.kmh || 0) < 5; // wind (bomen, windzak) en glinsterende panelen: vloeiend genoeg op 20
      const fps = user || this._anim || (this._doorT != null && this._doorT !== this.house.shed.k) ? 60 : busy ? 30 : calm ? 12 : 20;
      if (this._lf && t - this._lf < 1000 / fps - 2) return;
      this._lf = t; this._tick(t);
    };
    this._raf = requestAnimationFrame(loop);
  }

  _tick(t) {
    if (this._anim) {
      const a = this._anim, k = Math.min(1, (t - a.t0) / a.dur), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      this.camera.position.lerpVectors(a.from.pos, a.to.pos, e);
      this.controls.target.lerpVectors(a.from.target, a.to.target, e);
      if (k >= 1) this._anim = null;
    }
    if (this._autoRotate && !this.controls.autoRotate && this._userTs && t - this._userTs > 15000) this.controls.autoRotate = true;
    const pulse = 0.75 + 0.25 * Math.sin(t / 600);
    this._tickPanels(t, pulse);
    const dt = this._lt ? Math.min(0.1, (t - this._lt) / 1000) : 0; this._lt = t;
    for (const f of Object.values(this.flows || {})) if (f.g.visible) f.tex.offset.x -= f.speed * dt;
    this.fx?.tick(t, dt, this.night);
    this.aurora?.tick(t, dt, this.night);
    this.smoke?.tick(t, dt, this.fx?.cur.wind || 0, this.fx?.s.windDir ?? 250, this.night, this.interior);
    { const F = this.house?.interior?.fire; if (F) { const fl = this.fire ? 0.8 + 0.15 * Math.sin(t / 90) + 0.1 * Math.sin(t / 37 + 1) : 0; F.mat.emissiveIntensity = 1.8 * fl; F.light.intensity = fl * (this.night ? 1.8 : 0.9); } }
    // rolgordijnen woonkamer: 's avonds rustig dicht, overdag weer half open
    const bt = this._blindTarget ?? 0, bk = this._blindK ?? 0;
    if (Math.abs(bt - bk) > 0.001 || this._blindK == null) { this._blindK = this._blindK == null ? bt : bk + Math.sign(bt - bk) * Math.min(Math.abs(bt - bk), dt * 0.25); this.house.setBlinds?.(this._blindK); }
    { const S = this.house.shed, d = (this._doorT ?? S.k) - S.k; if (d) { S.setDoor(S.k + Math.sign(d) * Math.min(Math.abs(d), (dt || 0.016) * 1.4)); this._shT = 0; } }
    this.controls.update();
    this._fadeTrees();
    // binnen hoeft de zonschaduw niet elk beeld opnieuw: twee keer per seconde is genoeg
    const sm = this.renderer.shadowMap; sm.autoUpdate = !this.interior;
    if (this.interior && t - (this._shT || 0) > 500) { this._shT = t; sm.needsUpdate = true; }
    this.renderer.render(this.scene, this.camera);
    this.onFrame?.();
    this.onFlows?.();
  }
  // bomen achter in de tuin wegfaden zodra ze tussen de camera en het huis hangen (anders kijk je door een kruin naar het huis)
  _fadeTrees() {
    const T = this.house?.trees; if (!T?.length) return;
    const cam = this.camera.position, tgt = this.controls.target, d = tgt.clone().sub(cam), len = d.length(); d.divideScalar(len);
    const p = new THREE.Vector3();
    for (const { crown, trunk } of T) {
      crown.getWorldPosition(p);
      const along = p.clone().sub(cam).dot(d);
      const off = along > 0 && along < len ? p.clone().sub(cam).addScaledVector(d, -along).length() : Infinity;
      const o = cam.distanceTo(p) < 4 || off < 2.8 ? 0 : 1; // in de weg = direct weg (half doorzichtig oogt als doorkijk)
      for (const m of [crown, trunk]) {
        const mt = m.material, vis = o > 0.1;
        m.visible = vis; if (!vis) continue;
        const tr = o < 0.99; if (mt.transparent !== tr) { mt.transparent = tr; mt.needsUpdate = true; } mt.opacity = o; mt.depthWrite = o >= 0.99;
      }
    }
    // zon en maan staan op een koepel van 18 m rond het huis; staat de camera verder weg aan dezelfde kant,
    // dan hangen die gloedschijven vóór de gevel en lijkt het alsof je door de muur kijkt -> dan wegfaden
    for (const sp of [this.sunSprite, this.moonSprite, this.moonGlow]) {
      if (!sp?.visible) continue;
      const k = Math.max(0, Math.min(1, (cam.distanceTo(sp.position) - len + 2) / 5)); // achter het huis = 1, ervoor = 0
      sp.material.opacity = k;
    }
  }
  renderOnce() { this.controls.update(); this._fadeTrees(); this.renderer.shadowMap.needsUpdate = true; this.renderer.render(this.scene, this.camera); }

  dispose() {
    this._dead = true; clearTimeout(this._warmT); this.stop(); this._ro.disconnect(); this.controls.dispose();
    this.scene.traverse((o) => { o.geometry?.dispose?.(); });
    this.renderer.dispose(); this.renderer.domElement.remove();
  }
}
