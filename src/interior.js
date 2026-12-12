// Interieur voor de opengewerkte 'binnen'-weergave: vloeren, wanden, trap en inrichting per kamer.
// Indeling volgt de plattegrond van het eigen huismodel (lokale coördinaten van het huis, meter).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8 }, o));
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function oakTex(ru, rv) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'), r = rnd(21);
  for (let i = 0; i < 8; i++) {
    const k = 0.9 + r() * 0.18; g.fillStyle = `rgb(${205 * k | 0},${160 * k | 0},${112 * k | 0})`; g.fillRect(0, i * 32, 256, 32);
    for (let n = 0; n < 6; n++) { g.strokeStyle = `rgba(120,78,40,${0.05 + r() * 0.08})`; g.beginPath(); const y = i * 32 + r() * 32; g.moveTo(0, y); g.bezierCurveTo(80, y + 3, 170, y - 3, 256, y + 1); g.stroke(); }
    g.fillStyle = 'rgba(80,50,25,.45)'; g.fillRect(0, i * 32, 256, 1.5); g.fillRect((r() * 256) | 0, i * 32, 1.5, 32);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ru, rv); t.anisotropy = 4; return t;
}

export function buildInterior(H, D) {
  const IN = new THREE.Group(); H.add(IN);
  const lamps = {}; // ruimte -> [materialen van lampenkappen]
  const box = (w, h, d, x, y, z, m, p = IN, cast = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; p.add(o); return o; };
  const rbox = (w, h, d, r, x, y, z, m, p = IN) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const cyl = (rt, rb, h, x, y, z, m, p = IN) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 20), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; p.add(o); return o; };
  const shade = (room) => { const m = new THREE.MeshStandardMaterial({ color: 0xf6ead6, roughness: 0.7, emissive: 0xffc27a, emissiveIntensity: 0.2 }); (lamps[room] = lamps[room] || []).push(m); return m; };

  const m = {
    oak: M(0xffffff, { map: oakTex(3, 3), roughness: 0.7 }), oakK: M(0xffffff, { map: oakTex(2, 4), roughness: 0.7 }),
    plaster: M(0xeadfcd, { roughness: 0.95 }), panel: M(0xc89462, { roughness: 0.8 }), wood: M(0xb07a4a, { roughness: 0.7 }), woodD: M(0x7a5232, { roughness: 0.7 }),
    linen: M(0xefe9df, { roughness: 1 }), linen2: M(0xd9cfc0, { roughness: 1 }), throw: M(0xb9a58c, { roughness: 1 }), cream: M(0xeee5d6, { roughness: 1 }),
    rug: M(0xd8cdbd, { roughness: 1 }), stone: M(0xe7e3dc, { roughness: 0.4 }), black: M(0x1d1e20, { roughness: 0.5, metalness: 0.3 }), steel: M(0xb9bcc0, { metalness: 0.7, roughness: 0.3 }),
    white: M(0xf3f2ef, { roughness: 0.5 }), tile: M(0xdfe3e4, { roughness: 0.35 }), glass: new THREE.MeshStandardMaterial({ color: 0xcfe2ea, transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false }),
    leaf: M(0x5f8a4a, { roughness: 0.9, flatShading: true }), pot: M(0xc9b9a2, { roughness: 0.9 }), screen: M(0x202631, { emissive: 0x6d8fbf, emissiveIntensity: 0.35 }),
    book: [M(0x8a5a3c), M(0x3f5a6b), M(0xb88a4a), M(0x6b4a5a), M(0xd8cbb5)],
  };
  const F1 = 2.75;
  const plant = (x, y, z, s = 1) => { cyl(0.16 * s, 0.12 * s, 0.3 * s, x, y + 0.15 * s, z, m.pot); for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16 * s, 0), m.leaf); l.position.set(x + Math.cos(i * 1.3) * 0.12 * s, y + (0.4 + (i % 3) * 0.12) * s, z + Math.sin(i * 1.3) * 0.12 * s); l.castShadow = true; IN.add(l); } };

  // ---------- vloeren en wanden ----------
  box(5.6, 0.04, 4.0, 2.94, 0.08, 2.13, m.oak, IN, false);                  // woonkamer + hal
  box(1.95, 0.04, 4.1, 4.78, 0.08, 6.36, m.oakK, IN, false);                // keuken
  box(1.95, 0.04, 0.95, 4.78, 0.08, 9.05, m.tile, IN, false);               // badkamer
  // verdiepingsvloer met trapgat (x 4,9..5,88 / z 3,15..4,27)
  box(4.9, 0.22, D, 2.45, F1 - 0.11, D / 2, m.woodD); box(0.98, 0.22, 3.15, 5.39, F1 - 0.11, 1.575, m.woodD);
  box(4.8, 0.03, 4.0, 2.45, F1 + 0.015, 2.13, m.oak, IN, false); box(0.9, 0.03, 3.0, 5.39, F1 + 0.015, 1.55, m.oak, IN, false);
  // binnenafwerking: westwand (hal, trap, keuken) en hal-wanden
  box(0.03, 2.6, 4.0, 5.73, 1.4, 2.13, m.plaster); box(0.03, 2.4, 4.0, 5.73, 1.3, 6.36, m.plaster);
  box(0.1, 2.6, 2.43, 4.92, 1.4, 1.22, m.plaster); box(0.96, 2.6, 0.1, 5.4, 1.4, 2.43, m.plaster);
  box(2.2, 2.45, 0.1, 4.78, 1.3, 8.5, m.plaster);                            // wand keuken/badkamer
  // verdieping: tussenwanden onder de dakvorm
  const prof = (pts) => new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  { const s = prof([[0, 0], [D, 0], [D, 1.05], [0, 1.05]]); const w = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }), m.plaster); w.rotation.y = -Math.PI / 2; w.position.set(2.3, F1, 0); w.castShadow = w.receiveShadow = true; IN.add(w); }
  { const s = prof([[2.35, 0], [5.88, 0], [5.88, 0.45], [2.94, 3.6], [2.35, 3.0]]); const w = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }), m.panel); w.position.set(0, F1, 3.1); w.castShadow = w.receiveShadow = true; IN.add(w); }
  box(0.16, 0.04, D, 2.25, F1 + 1.07, D / 2, m.wood);                       // afgezaagde wand (opengewerkt)
  // houten dakbeschot tegen het westelijke dakvlak (binnenkant)
  { const ang = Math.atan2(3.4 + 0.25, 2.94 + 0.35), L = Math.hypot(3.4, 2.94);
    const g = new THREE.Group(); g.position.set(4.41, F1 + 0.45 + 3.4 / 2 - 0.12, D / 2); g.rotation.z = -ang; IN.add(g);
    box(L, 0.03, D - 0.3, 0, 0, 0, m.panel, g); for (let i = 0; i < 6; i++) box(L, 0.08, 0.06, 0, -0.04, -D / 2 + 0.4 + i * 0.7, m.wood, g); }

  // ---------- trap (rechtsachter in de woonkamer) ----------
  for (let i = 0; i < 10; i++) { box(0.9, 0.05, 0.28, 5.35, 0.27 * (i + 1), 2.75 + i * 0.15, m.wood); box(0.9, 0.27 * (i + 1), 0.03, 5.35, 0.135 * (i + 1), 2.62 + i * 0.15, m.woodD, IN, false); }
  { const len = Math.hypot(1.5, 2.7), a = Math.atan2(2.7, 1.5); const r = box(0.05, 0.05, len, 4.88, 1.5 + 0.9, 3.43, m.woodD); r.rotation.x = -a; }
  for (let i = 0; i < 7; i++) box(0.03, 0.9, 0.03, 4.88, 0.27 * (i * 1.4 + 1) + 0.45, 2.75 + i * 0.21, m.woodD, IN, false);
  // reling boven bij het trapgat
  box(0.04, 0.9, 1.1, 4.88, F1 + 0.45, 3.7, m.woodD); for (let i = 0; i < 6; i++) box(0.03, 0.9, 0.03, 4.88, F1 + 0.45, 3.2 + i * 0.2, m.wood, IN, false);

  // ---------- woonkamer ----------
  box(2.6, 0.02, 1.8, 1.9, 0.11, 2.0, m.rug, IN, false);
  // bank (rug naar de tuin), kussens
  rbox(2.3, 0.42, 0.9, 0.12, 1.9, 0.32, 2.95, m.cream); rbox(2.3, 0.5, 0.22, 0.1, 1.9, 0.7, 3.33, m.cream);
  rbox(0.22, 0.55, 0.9, 0.1, 0.8, 0.45, 2.95, m.cream); rbox(0.22, 0.55, 0.9, 0.1, 3.0, 0.45, 2.95, m.cream);
  rbox(0.4, 0.32, 0.14, 0.06, 1.3, 0.72, 3.15, m.linen2); rbox(0.4, 0.32, 0.14, 0.06, 2.5, 0.72, 3.15, m.throw);
  // salontafel
  rbox(1.0, 0.08, 0.55, 0.03, 1.9, 0.42, 1.9, m.wood); for (const dx of [-0.42, 0.42]) for (const dz of [-0.2, 0.2]) box(0.05, 0.32, 0.05, 1.9 + dx, 0.24, 1.9 + dz, m.woodD, IN, false);
  cyl(0.06, 0.05, 0.14, 1.75, 0.53, 1.85, m.white);
  // staande lamp naast de bank
  cyl(0.015, 0.015, 1.5, 0.45, 0.85, 3.2, m.black); cyl(0.16, 0.22, 0.26, 0.45, 1.65, 3.2, shade('woonkamer')); cyl(0.16, 0.16, 0.03, 0.45, 0.11, 3.2, m.black);
  // houtkachel voor, met rookkanaal
  box(0.55, 0.6, 0.45, 4.25, 0.45, 0.55, m.black); cyl(0.07, 0.07, 2.0, 4.25, 1.75, 0.55, m.black);
  const fire = { mat: new THREE.MeshStandardMaterial({ color: 0x2a2522, emissive: 0xff7a1a, emissiveIntensity: 0 }), light: new THREE.PointLight(0xff8a3a, 0, 3.5, 2) };
  { const o = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.2), fire.mat); o.position.set(4.25, 0.42, 0.785); IN.add(o); fire.light.position.set(4.25, 0.5, 1.0); IN.add(fire.light); }
  box(0.9, 0.06, 0.55, 4.25, 0.13, 0.55, m.stone, IN, false);
  // tv-meubel tegen de voorgevel
  box(1.5, 0.42, 0.38, 1.8, 0.32, 0.35, m.wood); box(1.1, 0.62, 0.04, 1.8, 0.95, 0.25, m.screen);
  // eettafel bij de keukendoorgang
  box(1.2, 0.05, 0.8, 3.6, 0.76, 3.55, m.wood); for (const dx of [-0.52, 0.52]) for (const dz of [-0.33, 0.33]) box(0.05, 0.7, 0.05, 3.6 + dx, 0.41, 3.55 + dz, m.woodD, IN, false);
  for (const [dx, dz] of [[-0.3, -0.6], [0.3, -0.6], [-0.3, 0.6], [0.3, 0.6]]) { box(0.42, 0.05, 0.42, 3.6 + dx, 0.47, 3.55 + dz, m.wood); box(0.42, 0.42, 0.04, 3.6 + dx, 0.7, 3.55 + dz + (dz > 0 ? 0.19 : -0.19), m.wood); }
  cyl(0.18, 0.05, 0.16, 3.6, 2.0, 3.55, shade('woonkamer')); cyl(0.005, 0.005, 0.6, 3.6, 2.4, 3.55, m.black);
  plant(0.4, 0.1, 0.4, 1.4);

  // ---------- hal ----------
  box(0.5, 0.02, 0.8, 5.4, 0.11, 0.6, m.throw, IN, false);
  box(0.6, 0.05, 0.25, 5.4, 1.7, 2.3, m.wood); for (const dx of [-0.2, 0, 0.2]) box(0.04, 0.1, 0.04, 5.4 + dx, 1.62, 2.25, m.black, IN, false);
  rbox(0.35, 0.8, 0.2, 0.05, 5.25, 1.25, 2.25, m.throw);
  cyl(0.12, 0.12, 0.05, 5.4, 2.55, 1.2, shade('entree'));

  // ---------- keuken (uitbouw) ----------
  box(0.62, 0.86, 3.0, 5.4, 0.53, 5.9, m.wood); box(0.66, 0.04, 3.0, 5.38, 0.98, 5.9, m.stone);
  for (let i = 0; i < 5; i++) box(0.02, 0.7, 0.01, 5.08, 0.5, 4.5 + i * 0.6, m.woodD, IN, false);
  box(0.5, 0.02, 0.55, 5.35, 1.0, 5.2, m.black, IN, false);               // kookplaat
  box(0.4, 0.05, 0.5, 5.4, 0.99, 6.6, m.steel, IN, false);                  // spoelbak
  box(0.25, 0.4, 0.5, 5.6, 1.9, 5.2, m.steel);                              // afzuigkap
  for (const y of [1.45, 1.8]) box(0.28, 0.03, 1.4, 5.58, y, 6.4, m.wood);   // open planken
  for (let i = 0; i < 6; i++) cyl(0.05, 0.05, 0.12, 5.58, 1.53, 5.9 + i * 0.2, i % 2 ? m.white : m.pot);
  box(0.7, 1.85, 0.65, 5.45, 1.03, 7.75, m.steel);                          // koelkast
  // wasmachine + droger gestapeld
  box(0.6, 0.85, 0.6, 4.05, 0.53, 8.1, m.white); box(0.6, 0.85, 0.6, 4.05, 1.4, 8.1, m.white);
  cyl(0.18, 0.18, 0.02, 4.05, 0.55, 7.79, m.glass).rotation.x = Math.PI / 2; cyl(0.18, 0.18, 0.02, 4.05, 1.42, 7.79, m.glass).rotation.x = Math.PI / 2;
  // kleine tafel met twee krukken
  cyl(0.35, 0.35, 0.04, 4.3, 0.76, 5.6, m.wood); cyl(0.04, 0.04, 0.7, 4.3, 0.42, 5.6, m.woodD);
  for (const dz of [-0.45, 0.45]) cyl(0.16, 0.16, 0.45, 4.2, 0.32, 5.6 + dz, m.wood);
  for (const z of [5.3, 6.6]) { cyl(0.13, 0.05, 0.14, 4.9, 2.05, z, shade('keuken')); cyl(0.005, 0.005, 0.35, 4.9, 2.3, z, m.black); }
  plant(3.95, 0.1, 4.55, 1);

  // ---------- badkamer ----------
  box(0.85, 0.05, 0.9, 5.4, 0.12, 9.05, m.tile, IN, false); box(0.02, 2.0, 0.9, 4.97, 1.1, 9.05, m.glass, IN, false); box(0.85, 2.0, 0.02, 5.4, 1.1, 8.6, m.glass, IN, false);
  cyl(0.1, 0.1, 0.02, 5.7, 2.0, 9.05, m.steel); cyl(0.01, 0.01, 0.6, 5.78, 1.7, 9.05, m.steel);
  rbox(0.38, 0.4, 0.55, 0.1, 4.2, 0.3, 9.25, m.white); box(0.38, 0.35, 0.15, 4.2, 0.6, 9.5, m.white);
  box(0.6, 0.45, 0.4, 4.6, 0.6, 9.4, m.wood); box(0.6, 0.04, 0.42, 4.6, 0.84, 9.4, m.white); box(0.5, 0.6, 0.02, 4.6, 1.45, 9.55, M(0xb6c6cf, { metalness: 0.8, roughness: 0.1 }));
  cyl(0.1, 0.1, 0.04, 4.6, 2.3, 9.05, shade('badkamer'));

  // ---------- verdieping: slaapkamer (voor) ----------
  const y1 = F1 + 0.03;
  box(1.9, 0.02, 2.3, 4.6, y1 + 0.01, 1.55, m.rug, IN, false);
  rbox(1.7, 0.3, 2.05, 0.06, 4.75, y1 + 0.2, 1.55, m.wood);              // bedframe
  rbox(1.6, 0.22, 1.95, 0.1, 4.75, y1 + 0.45, 1.55, m.linen);            // matras + dekbed
  rbox(1.62, 0.06, 0.9, 0.04, 4.45, y1 + 0.58, 1.55, m.throw);            // plaid
  for (const dz of [-0.4, 0.4]) rbox(0.45, 0.16, 0.6, 0.07, 5.35, y1 + 0.62, 1.55 + dz, m.linen2);
  box(0.12, 0.7, 1.9, 5.68, y1 + 0.5, 1.55, m.panel);                     // hoofdbord tegen de knieschot
  for (const dz of [-1.25, 1.25]) { box(0.4, 0.45, 0.4, 5.45, y1 + 0.23, 1.55 + dz, m.wood); cyl(0.04, 0.06, 0.15, 5.45, y1 + 0.53, 1.55 + dz, m.white); cyl(0.12, 0.15, 0.17, 5.45, y1 + 0.68, 1.55 + dz, shade('slaapkamer')); }
  box(0.55, 1.9, 1.2, 2.72, y1 + 0.95, 0.7, m.wood); box(0.01, 1.8, 0.01, 2.99, y1 + 0.95, 0.7, m.woodD, IN, false);   // kledingkast
  plant(3.0, y1, 2.75, 1);

  // ---------- verdieping: kantoor (oost) ----------
  box(0.7, 0.04, 1.6, 1.85, y1 + 0.74, 2.1, m.wood); for (const dz of [-0.75, 0.75]) box(0.65, 0.72, 0.04, 1.85, y1 + 0.37, 2.1 + dz, m.woodD);
  box(0.06, 0.4, 0.65, 2.05, y1 + 1.0, 2.1, m.screen); box(0.15, 0.03, 0.2, 2.0, y1 + 0.77, 2.1, m.black);
  box(0.25, 0.02, 0.4, 1.7, y1 + 0.77, 2.1, m.black, IN, false);
  rbox(0.5, 0.08, 0.5, 0.04, 1.3, y1 + 0.48, 2.1, m.black); rbox(0.08, 0.55, 0.45, 0.04, 1.05, y1 + 0.8, 2.1, m.black); cyl(0.03, 0.03, 0.42, 1.3, y1 + 0.22, 2.1, m.steel);
  cyl(0.1, 0.12, 0.12, 1.9, y1 + 0.85, 2.75, shade('kantoor'));
  // boekenkast tegen de voorgevel
  box(1.6, 1.6, 0.32, 1.25, y1 + 0.8, 0.3, m.wood);
  { const r = rnd(9); for (let s = 0; s < 4; s++) { let x = 0.55; while (x < 1.9) { const w = 0.04 + r() * 0.05, h = 0.22 + r() * 0.12; box(w, h, 0.22, x, y1 + 0.12 + s * 0.38 + h / 2, 0.34, m.book[(r() * 5) | 0], IN, false); x += w + 0.01; } } }
  box(1.4, 0.02, 1.2, 1.4, y1 + 0.01, 2.1, m.rug, IN, false);

  // ---------- verdieping: overloop ----------
  plant(2.75, y1, 3.9, 0.9);
  cyl(0.1, 0.1, 0.04, 3.0, F1 + 2.35, 3.7, shade('overloop'));

  IN.visible = false;
  return { group: IN, lamps, fire };
}
