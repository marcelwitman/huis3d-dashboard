// Ons huis: voorhuis met zadeldak (nok van straat naar tuin), dakkapel, uitbouw met lessenaarsdak,
// schuurtje, tuin op het zuiden en het gespiegelde buurhuis ertegenaan.
// Maten en vorm overgenomen uit het eigen huismodel (plattegronden + verkoopfoto). Eenheid: meter.
import * as THREE from 'three';
import { buildInterior } from './interior.js';

const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85 }, o));

function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// antraciet betonpannen met golfprofiel en wat korstmos
function tileTex(ru, rv) {
  const N = 300, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'), im = g.createImageData(N, N), r = rnd(17);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const fu = (x % 100) / 100, fv = (y % 100) / 100;
    let v = 58 + 15 * Math.sin(fv * 2 * Math.PI) + 10 * fu + (r() * 8 - 4);
    if (fu < 0.1) v -= 26 * (1 - fu / 0.1); if (fv < 0.03) v -= 10;
    const i = (y * N + x) * 4; im.data[i] = v; im.data[i + 1] = v + 1; im.data[i + 2] = v + 4; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  for (let k = 0; k < 70; k++) { g.fillStyle = r() < 0.7 ? 'rgba(196,186,70,.85)' : 'rgba(150,150,130,.7)'; g.beginPath(); g.arc(r() * N, r() * N, 1 + r() * 2.2, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ru, rv); t.anisotropy = 4; return t;
}
// baksteen met voegen
function brickTex(base, ru, rv) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'), r = rnd(base & 0xffff);
  g.fillStyle = '#7a5a4a'; g.fillRect(0, 0, 256, 256);
  const bh = 16, bw = 52, col = { r: ((base >> 16) & 255) / 255, g: ((base >> 8) & 255) / 255, b: (base & 255) / 255 };
  for (let row = 0; row < 256 / bh; row++) for (let i = -1; i < 6; i++) {
    const x = i * bw + (row % 2 ? bw / 2 : 0), k = 0.82 + r() * 0.3;
    g.fillStyle = `rgb(${col.r * 255 * k | 0},${col.g * 255 * k | 0},${col.b * 255 * k | 0})`;
    g.fillRect(x + 1, row * bh + 1, bw - 2, bh - 2);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ru, rv); t.anisotropy = 4; return t;
}

function box(w, h, d, x, y, z, m, g, shadow = true) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; g.add(o); return o;
}
function wall(x1, z1, x2, z2, h, m, g, y0 = 0, t = 0.25) {
  if (z1 === z2) return box(Math.abs(x2 - x1) + t, h, t, (x1 + x2) / 2, y0 + h / 2, z1, m, g);
  return box(t, h, Math.abs(z2 - z1) + t, x1, y0 + h / 2, (z1 + z2) / 2, m, g);
}

// Ruimtes (lokale coördinaten van het huis): middelpunt voor de lamp
export const ROOMS = {
  woonkamer: { f: 0, x: 0, z: 0, w: 4.92, d: 4.27 },
  entree: { f: 0, x: 4.92, z: 0, w: 0.96, d: 2.43 },
  keuken: { f: 0, x: 3.68, z: 4.27, w: 2.2, d: 4.23 },
  badkamer: { f: 0, x: 3.68, z: 8.5, w: 2.2, d: 1.1 },
  berging: { f: 0, x: 1.3, z: 7.87, w: 2.2, d: 1.73 },
  kantoor: { f: 1, x: 0, z: 0, w: 2.31, d: 4.27 },
  overloop: { f: 1, x: 2.39, z: 3.18, w: 1.15, d: 1.07 },
  slaapkamer: { f: 1, x: 2.39, z: 0, w: 3.45, d: 3.12 },
};

export function buildHouse() {
  const root = new THREE.Group();
  // Zelfde plaatsing als het eigen model: straat op het noorden (-z), tuin op het zuiden (+z), gespiegeld in x.
  const H = new THREE.Group(); H.position.set(2.94, 0, -4.8); H.scale.x = -1; root.add(H);
  const D = 4.27, EAVE = 3.2, RID = 6.6;
  const mat = {
    brick: M(0xffffff, { map: brickTex(0x9a5236, 3, 2.2) }), brick2: M(0xffffff, { map: brickTex(0x86452d, 2, 2.2) }), // baksteenrood
    render: M(0xe8e6e1), yellow: M(0xf2e2a8, { roughness: 0.7 }), roof: M(0xffffff, { roughness: 0.92 }), frame: M(0xf4f3ef), pave: M(0x6d6259), road: M(0x2b2d31, { roughness: 0.95 }),
    tilesG: M(0x45484c, { roughness: 0.95 }), wood: M(0x7a5638), slab: M(0x3a3530), tile: M(0xffffff, { roughness: 0.9 }),
    panel: new THREE.MeshStandardMaterial({ color: 0x0f1422, roughness: 0.28, metalness: 0.55, emissive: 0x3b82f6, emissiveIntensity: 0 }),
  };
  const out = { root, H, rooms: {}, wins: {}, panels: [], mat, neighbour: null, lamps: {} };

  // ---- straat, stoep en tuin (zoals in het eigen model) ----
  const S = new THREE.Group(); H.add(S);
  box(9.3, 0.06, 2.6, 2.87, 0.03, -1.5, mat.pave, S, false);
  // groenstrook met kleine plantjes aan de overkant van het voetpad
  { box(9.3, 0.08, 0.9, 2.87, 0.04, -3.3, M(0x4f6b38, { roughness: 1 }), S, false);
    box(9.3, 0.12, 0.08, 2.87, 0.06, -2.84, M(0x8d8a84, { roughness: 0.9 }), S, false); // kantsteen
    const greens = [0x5d7a3e, 0x4a6a34, 0x6f8a45, 0x557245].map((c) => M(c, { roughness: 1 }));
    const flowers = [0xf2d16b, 0xe58fb0, 0xffffff, 0xb59ce8].map((c) => M(c, { roughness: 0.8 }));
    const rnd = (i) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
    for (let i = 0; i < 22; i++) {
      const x = -1.55 + i * 0.41 + (rnd(i) - 0.5) * 0.2, z = -3.3 + (rnd(i + 40) - 0.5) * 0.45, r = 0.09 + rnd(i + 7) * 0.1;
      const o = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 7), greens[i % 4]); o.position.set(x, 0.08 + r * 0.6, z); o.scale.y = 0.8; o.castShadow = true; S.add(o);
      if (i % 3 !== 1) for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 4), flowers[(i + k) % 4]); const a = rnd(i * 3 + k) * 6.28; f.position.set(x + Math.cos(a) * r * 0.6, 0.08 + r * 1.15, z + Math.sin(a) * r * 0.6); S.add(f); }
    } }
  box(1.3, 0.05, 9.6, -0.65, 0.025, 4.8, mat.tilesG, S, false); // eigen zijpad langs het huis naar de tuin
  box(4.98, 0.05, 5.33, 1.19, 0.025, 6.93, mat.tilesG, S, false); // achtertuin: tegels
  for (let i = 0; i < 13; i++) box(0.02, 0.051, 5.33, -1.1 + 0.4 * i, 0.025, 6.93, M(0x34373a), S, false);
  for (let i = 0; i < 3; i++) box(0.02, 0.051, 4.27, -1.1 + 0.4 * i, 0.025, 2.13, M(0x34373a), S, false);
  const tuinmuur = box(0.24, 1.9, 9.7, -1.42, 0.95, 4.75, M(0xe4e1da), S); // witgeschilderde tuinmuur, buitenkant zijpad
  { const gp = M(0x2f5a3a); box(1.2, 1.85, 0.07, -0.68, 0.95, -0.05, gp, S);
    const kl = M(0xcfd2d4, { metalness: 0.7, roughness: 0.3 });
    for (const z of [-0.1, 0]) { box(0.05, 0.2, 0.02, -0.22, 1.05, z, kl, S, false); box(0.03, 0.03, 0.14, -0.22, 1.1, z + (z < 0 ? -0.06 : 0.06), kl, S, false); box(0.14, 0.03, 0.03, -0.28, 1.1, z + (z < 0 ? -0.12 : 0.12), kl, S, false); } } // groene poortdeur voor
  box(2.6, 1.9, 0.08, 0, 0.95, 9.62, M(0x3d5a37), S); // groene poort achter
  // groenstrook achter de tuin (deels van ons)
  box(9, 0.04, 5.6, 2.94, 0.02, 12.4, M(0x4b6b35, { roughness: 1 }), S, false);
  box(5.88, 0.05, 2.8, 2.94, 0.03, 11.0, M(0x56793c, { roughness: 1 }), S, false);
  { const sh = M(0x5d7440, { roughness: 1 }), br = M(0x7a5a3c, { roughness: 1 }), tr = M(0x6b5a4a);
    const P = [[-0.6, 11.2, 0.45], [0.9, 12.3, 0.55], [2.2, 10.8, 0.35], [3.3, 13.0, 0.6], [4.6, 11.4, 0.45], [5.7, 12.6, 0.5], [6.8, 11.0, 0.55], [2.0, 14.3, 0.6], [4.8, 14.4, 0.7], [-0.2, 14.0, 0.6], [7.3, 13.8, 0.55]];
    P.forEach(([x, z, r], i) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), i % 3 ? sh : br); o.position.set(x, r * 0.75, z); o.scale.y = 0.85; o.castShadow = true; o.receiveShadow = true; S.add(o); });
    [[1.2, 12.9], [4.0, 13.4], [6.2, 11.2]].forEach(([x, z]) => {
      box(0.12, 3.2, 0.12, x, 1.6, z, tr, S);
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.8, 14, 10), M(0x6e6a55, { transparent: true, opacity: 0.35, roughness: 1, depthWrite: false }));
      c.position.set(x, 3.4, z); S.add(c);
    }); }
  // picknickbank bij het huis
  { const pw = M(0x8f8576, { roughness: 1 }); box(1.8, 0.06, 0.7, 1.55, 0.74, 5.55, pw, S); box(1.8, 0.05, 0.28, 1.55, 0.45, 5.0, pw, S); box(1.8, 0.05, 0.28, 1.55, 0.45, 6.1, pw, S);
    for (const x of [0.85, 2.25]) for (const z of [5.25, 5.85]) box(0.07, 0.74, 0.07, x, 0.37, z, pw, S); }
  // containers in een rij tegen de achterwand, met de rug tegen het schuurtje
  { const body = M(0x2f3336, { roughness: 0.6 }); [[1.0, 8.6, 0x3f8a4a], [1.0, 9.25, 0xe0642a]].forEach(([x, z, c]) => { box(0.58, 1.0, 0.6, x, 0.5, z, body, S); box(0.62, 0.06, 0.66, x, 1.03, z, M(c), S); }); }
  // twee fietsen tegen de tuinmuur
  { const bk = M(0x18191b, { metalness: 0.4, roughness: 0.5 }); [[-0.95, 8.2], [-0.65, 8.05]].forEach(([x, z]) => {
      for (const dz of [-0.52, 0.52]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.025, 6, 24), bk); w.position.set(x, 0.35, z + dz); w.rotation.y = Math.PI / 2; S.add(w); }
      box(0.03, 0.04, 0.9, x, 0.62, z, bk, S); box(0.03, 0.5, 0.03, x, 0.55, z - 0.2, bk, S); box(0.05, 0.04, 0.25, x, 0.84, z - 0.22, bk, S); box(0.4, 0.03, 0.03, x, 0.92, z + 0.48, bk, S); }); }
  // potten en struik langs de muur
  { const pots = [[-1.0, 6.6, 0.22, M(0x2a4f8a)], [-0.95, 7.05, 0.16, M(0xa0623e)], [-1.05, 6.2, 0.14, M(0xd8d2c8)]];
    pots.forEach(([x, z, r, m]) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.8, r * 1.4, 14), m); o.position.set(x, r * 0.7, z); o.castShadow = true; S.add(o); });
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), M(0xa5582c, { roughness: 1 })); b.position.set(-0.85, 1.0, 7.0); b.scale.set(0.8, 1.2, 0.8); b.castShadow = true; S.add(b); }

  // lichtsnoer: één driehoek van de hoek van het huis naar het dak van de berging
  const BULB = new THREE.MeshStandardMaterial({ color: 0xfff2d0, emissive: 0xffc36b, emissiveIntensity: 0 });
  { const pts = [[-0.05, 2.5, 4.4], [1.35, 2.42, 7.9], [3.45, 2.42, 7.9], [-0.05, 2.5, 4.4]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = new THREE.Vector3(...pts[i]), b = new THREE.Vector3(...pts[i + 1]);
      const crv = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, -0.3, 0)), b);
      S.add(new THREE.Mesh(new THREE.TubeGeometry(crv, 16, 0.008, 4, false), M(0x111111)));
      for (let k = 1; k < 6; k++) { const p = crv.getPoint(k / 6); const o = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), BULB); o.position.copy(p).add(new THREE.Vector3(0, -0.06, 0)); S.add(o); }
    } }
  const tuinLight = new THREE.PointLight(0xffc36b, 0, 7, 1.6); tuinLight.position.set(1.6, 2.0, 6.7); H.add(tuinLight);
  out.lamps.tuin = { mat: BULB, light: tuinLight, base: 5 };
  // buitenlamp bij de voordeur: zwarte lantaarn aan een gebogen muurarm (zoals op de foto)
  const VLAMP = new THREE.MeshStandardMaterial({ color: 0x8b949a, roughness: 0.2, metalness: 0.2, emissive: 0xffc36b, emissiveIntensity: 0 });
  { const LX = 4.53, LY = 1.98, LZ = -0.32, blk = M(0x16181a, { roughness: 0.45, metalness: 0.5 });
    box(0.13, 0.17, 0.13, LX, LY, LZ, VLAMP, H, false); // glas
    for (const dx of [-0.07, 0.07]) for (const dz of [-0.07, 0.07]) box(0.015, 0.19, 0.015, LX + dx, LY, LZ + dz, blk, H, false);
    box(0.16, 0.03, 0.16, LX, LY - 0.1, LZ, blk, H, false); // voet
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.09, 4), blk); hood.rotation.y = Math.PI / 4; hood.position.set(LX, LY + 0.14, LZ); hood.castShadow = true; H.add(hood);
    box(0.03, 0.03, 0.03, LX, LY + 0.2, LZ, blk, H, false);
    const arm = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 18, Math.PI * 1.3), blk); // krul van de muur over de lantaarn
    arm.rotation.y = Math.PI / 2; arm.rotation.x = 0.2; arm.position.set(LX, LY + 0.2, LZ + 0.09); H.add(arm);
    box(0.05, 0.12, 0.03, LX, LY + 0.12, -0.14, blk, H, false); // muurplaatje
  }
  const voorLight = new THREE.PointLight(0xffc36b, 0, 5, 1.6); voorLight.position.set(4.6, 1.9, -0.9); H.add(voorLight);
  out.lamps.voordeur = { mat: VLAMP, light: voorLight, base: 4 };
  // huisnummer: geglazuurd tegeltje met '2' (geel/blauwe rand)
  { const N = 256, c = document.createElement('canvas'); c.width = N; c.height = Math.round(N * 1.2); const g = c.getContext('2d'), Hc = c.height;
    g.translate(N, 0); g.scale(-1, 1); // het huis is in x gespiegeld: tekening ook spiegelen
    g.fillStyle = '#2b2f5c'; g.fillRect(0, 0, N, Hc);
    g.fillStyle = '#e9b93a'; g.fillRect(8, 8, N - 16, Hc - 16);
    const bw = 42; // breedte van de sierrand
    g.fillStyle = '#d98a2b'; for (let i = 0; i < 8; i++) { const t = (i + 0.5) / 8; for (const [x, y] of [[8 + t * (N - 16), 8 + bw / 2], [8 + t * (N - 16), Hc - 8 - bw / 2], [8 + bw / 2, 8 + t * (Hc - 16)], [N - 8 - bw / 2, 8 + t * (Hc - 16)]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } }
    g.fillStyle = '#2f4fa8'; for (let i = 0; i < 8; i++) { const t = i / 8; for (const [x, y] of [[8 + t * (N - 16), 8 + bw / 2], [8 + t * (N - 16), Hc - 8 - bw / 2], [8 + bw / 2, 8 + t * (Hc - 16)], [N - 8 - bw / 2, 8 + t * (Hc - 16)]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }
    g.fillStyle = '#4caf6a'; for (const [x, y] of [[8 + bw / 2, 8 + bw / 2], [N - 8 - bw / 2, 8 + bw / 2], [8 + bw / 2, Hc - 8 - bw / 2], [N - 8 - bw / 2, Hc - 8 - bw / 2]]) { g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); }
    g.fillStyle = '#2b2f5c'; g.fillRect(8 + bw, 8 + bw, N - 16 - 2 * bw, Hc - 16 - 2 * bw);
    g.fillStyle = '#fbfaf5'; g.fillRect(12 + bw, 12 + bw, N - 24 - 2 * bw, Hc - 24 - 2 * bw);
    g.font = 'bold italic 150px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 6; g.strokeStyle = '#6f86c9'; g.strokeText('2', N / 2, Hc / 2 + 6);
    g.fillStyle = '#1c2552'; g.fillText('2', N / 2, Hc / 2 + 6);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const side = M(0xe9b93a, { roughness: 0.3 }), face = new THREE.MeshStandardMaterial({ map: t, roughness: 0.22, metalness: 0.05 });
    box(0.15, 0.18, 0.015, 4.8, 1.68, -0.133, side, H);
    const tf = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.18), face); tf.rotation.y = Math.PI; tf.position.set(4.8, 1.68, -0.1415); H.add(tf); }
  // ronde zwarte bel/codeslot op de gevel en klein kastje op het deurkozijn
  { const blk = M(0x141516, { roughness: 0.4, metalness: 0.3 });
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 24), blk); r.rotation.x = Math.PI / 2; r.position.set(4.63, 1.28, -0.15); r.castShadow = true; H.add(r);
    box(0.03, 0.05, 0.004, 4.63, 1.28, -0.177, M(0x6b7075, { metalness: 0.6, roughness: 0.3 }), H, false);
    box(0.055, 0.1, 0.03, 5.86, 1.45, -0.225, blk, H, false); box(0.02, 0.02, 0.004, 5.86, 1.43, -0.242, M(0x9aa0a6), H, false); }

  // ---- huis ----
  const G = new THREE.Group(); H.add(G);
  box(5.88, 0.12, 4.27, 2.94, 0.0, 2.13, mat.slab, G, false); box(2.2, 0.12, 5.33, 4.78, 0.0, 6.93, mat.slab, G, false);
  wall(0, 0, 5.88, 0, EAVE, mat.brick, G); const wBack = wall(0.125, D, 3.68, D, EAVE, mat.render, G, 0, 0.27); /* achtergevel wit gestuct */ box(3.805, 0.4, 0.29, 1.9025, 0.2, D, M(0x3b3d40, { roughness: 0.9 }), G); /* donkergrijze plint, 40 cm */ const wEast = wall(0, 0, 0, D, EAVE, mat.brick, G); wall(5.88, 0, 5.88, D, EAVE, mat.brick2, G);
  // uitbouw (keuken + badkamer) met lessenaarsdak
  const uEast = wall(3.68, D, 3.68, 9.6, 2.5, mat.render, G); wall(5.88, D, 5.88, 9.6, 3.2, mat.brick2, G); const uBack = wall(3.68, 9.6, 5.63, 9.6, 2.5, mat.render, G); // stopt tegen de zijgevel (geen overlap = geen geflikker)
  const uRoof = box(2.7, 0.12, 5.6, 4.7, 2.88, 6.93, mat.tile, G); uRoof.rotation.z = 0.29; const uGutter = box(0.12, 0.12, 5.6, 3.42, 2.48, 6.93, mat.frame, G, false);
  // schuurtje
  box(2.2, 2.3, 1.73, 2.4, 1.15, 8.73, M(0xa8a398, { roughness: 1 }), G); box(2.36, 0.1, 1.9, 2.4, 2.35, 8.73, M(0x3a332e), G);
  box(2.4, 0.04, 1.94, 2.4, 2.41, 8.73, M(0xb9bec2, { metalness: 0.5, roughness: 0.4 }), G, false);
  box(0.85, 2.0, 0.05, 3.0, 1.0, 7.85, M(0x141414), G, false);
  { const m = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 6, 20), M(0xb59a72)); m.position.set(1.95, 1.55, 7.84); G.add(m); }

  // zadeldak met puntgevels voor en achter
  // puntgevel: ExtrudeGeometry heeft UV's in meters, dus de herhaling omrekenen naar die van de muur eronder
  // (muur voor: 3 x over 6,13 m breed, 2,2 x over 3,2 m hoog) zodat stenen even groot zijn en de lagen doorlopen
  mat.brickGable = M(0xffffff, { map: brickTex(0x9a5236, 3 / 6.13, 2.2 / EAVE) });
  const gs = new THREE.Shape([[0, EAVE], [5.88, EAVE], [2.94, RID]].map((p) => new THREE.Vector2(p[0], p[1])));
  const gables = []; for (const z of [-0.125, D - 0.135]) { const back = z > 0; const g = new THREE.Mesh(new THREE.ExtrudeGeometry(gs, { depth: back ? 0.27 : 0.25, bevelEnabled: false }), back ? mat.render : mat.brickGable); g.position.z = z; g.castShadow = g.receiveShadow = true; G.add(g); gables.push(g); }
  const ang = Math.atan2(RID - EAVE + 0.25, 2.94 + 0.35), L = Math.hypot(RID - EAVE + 0.25, 3.29), RD = D + 0.7;
  mat.roof.map = tileTex(L, RD / 0.9); mat.tile.map = tileTex(2.7, 5.6 / 0.9);
  function slope(left, parent, m = mat.roof) {
    const g = new THREE.Group(); g.position.set(left ? (2.94 - 0.35) / 2 : (2.94 + 6.23) / 2, (EAVE - 0.25 + RID) / 2 + 0.05, D / 2); g.rotation.z = left ? ang : -ang;
    box(L, 0.14, RD, 0, 0, 0, m, g); for (const z of [-RD / 2, RD / 2]) box(L, 0.32, 0.07, 0, -0.08, z, mat.yellow, g); // gele windveren
    parent.add(g); return g;
  }
  const ls = slope(true, G), rs = slope(false, G);
  const ridgeM = M(0x7c4a33, { roughness: 1 });
  const ridge = (p) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, RD, 10, 1, false, 0, Math.PI), ridgeM); r.rotation.x = Math.PI / 2; r.rotation.y = Math.PI / 2; r.position.set(2.94, RID + 0.12, D / 2); r.castShadow = true; p.add(r); };
  ridge(G);
  const skyGlass = M(0x1c2632, { roughness: 0.15, metalness: 0.4 });
  box(0.75, 0.05, 0.45, 0.2, 0.1, -1.5, skyGlass, ls); box(0.75, 0.05, 0.45, -0.32, 0.1, 0.27, skyGlass, rs); // dakramen
  box(0.1, 1.3, 0.08, 2.94, 5.75, -0.36, mat.yellow, G); box(1.7, 0.1, 0.08, 2.94, 5.35, -0.36, mat.yellow, G); // sierspant
  const chimney = box(0.45, 1.6, 0.45, 2.53, 6.2, 0.4, M(0x5a3426), G); // schoorsteen
  const dk1 = box(1.3, 1.35, 1.47, 0.85, 3.95, 2.4, mat.render, G), dk2 = box(1.5, 0.12, 1.7, 0.8, 4.68, 2.4, M(0x2c2f34), G); // dakkapel
  // zonnepanelen: 4 x 430 Wp, staand naast elkaar
  for (let i = 0; i < 4; i++) {
    const p = box(1.72, 0.05, 1.11, -1.55, 0.11, (i - 1.5) * 1.14, mat.panel, rs);
    for (const dx of [-0.43, 0, 0.43]) box(0.012, 0.052, 1.08, -1.55 + dx, 0.115, (i - 1.5) * 1.14, M(0x3a4352, { metalness: 0.6 }), rs, false);
    out.panels.push(p);
  }
  // Stroomkabels (lokale coördinaten van het huis): panelen -> dakgoot -> zijgevel -> meterkast, en straat -> voorgevel
  {
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    rs.updateMatrix(); const onRoof = (x, z) => V(x, 0.13, z).applyMatrix4(rs.matrix);
    const zb = D - 0.25; // achterkant, net binnen de achtergevel
    out.flows = {
      // links (voorkant) beginnen, horizontaal onder de panelen door naar de achterkant, daar via de goot naar beneden (omvormer)
      solar: [onRoof(-0.58, -2.25), onRoof(-0.58, zb - D / 2), onRoof(L / 2 - 0.12, zb - D / 2), V(6.08, EAVE - 0.45, zb), V(6.08, 0.55, zb), V(5.8, 0.55, zb)],
      grid: [V(4.65, 0.08, -3.0), V(4.65, 0.08, -0.42), V(4.65, 0.5, -0.22), V(4.65, 0.5, 0.02)],
      solarLabel: V(6.1, 1.9, zb), gridLabel: V(4.65, 0.35, -1.4),
    };
  }

  // ramen: gloeien als er in die ruimte licht aan is
  const WG = new THREE.Group(); H.add(WG);
  const WIN = [];
  const win = (room, x, y, z, w, h, axis) => {
    const m = new THREE.MeshStandardMaterial({ color: 0x1c2632, roughness: 0.2, metalness: 0.3, emissive: 0xffb35c, emissiveIntensity: 0 });
    const fw = axis === 'z' ? [w + 0.14, h + 0.14, 0.05] : [0.05, h + 0.14, w + 0.14], gw = axis === 'z' ? [w, h, 0.07] : [0.07, h, w];
    const fr = box(...fw, x, y, z, axis === 'z' ? mat.yellow : mat.frame, WG, false), gl = box(...gw, x, y, z, m, WG, false);
    (out.wins[room] = out.wins[room] || []).push(m); const wi = { room, m, gl, fr }; WIN.push(wi); return wi;
  };
  const YEL = M(0xd9a53a);
  win('woonkamer', 1.43, 1.6, -0.14, 1.13, 1.55, 'z'); win('woonkamer', 3.17, 1.6, -0.14, 0.96, 1.55, 'z');
  for (const x of [0.95, 1.43, 1.9, 2.75, 3.17, 3.6]) box(0.16, 0.3, 0.04, x, 2.62, -0.15, YEL, WG, false);
  win('entree', 5.42, 2.47, -0.14, 0.8, 0.36, 'z'); // bovenlicht
  // voordeur: donkergroen, matglas boven, rvs brievenbus, knop, paneel onder; brede crème kozijnstijlen
  { const DX = 5.42, DZ = -0.15, green = M(0x1b3a32, { roughness: 0.45 }), fz = DZ - 0.035;
    box(0.8, 2.15, 0.07, DX, 1.075, DZ, green, WG, false);
    box(0.58, 0.62, 0.02, DX, 1.73, fz - 0.002, M(0xdfe5e8, { roughness: 0.6, metalness: 0.05 }), WG, false); // matglas
    for (const [w, h, x, y] of [[0.66, 0.05, 0, 2.065], [0.66, 0.05, 0, 1.395], [0.05, 0.72, -0.31, 1.73], [0.05, 0.72, 0.31, 1.73], [0.5, 0.04, 0, 0.98], [0.5, 0.04, 0, 0.5], [0.04, 0.5, -0.23, 0.74], [0.04, 0.5, 0.23, 0.74]])
      box(w, h, 0.025, DX + x, y, fz - 0.01, green, WG, false); // lijstwerk rond glas en onderpaneel
    box(0.3, 0.32, 0.03, DX, 0.74, fz - 0.008, green, WG, false); // verhoogd paneel
    const rvs = M(0xd5d8da, { metalness: 0.85, roughness: 0.25 });
    box(0.34, 0.07, 0.015, DX, 1.3, fz - 0.008, rvs, WG, false); box(0.28, 0.02, 0.01, DX, 1.3, fz - 0.017, M(0x9a9ea2, { metalness: 0.8, roughness: 0.3 }), WG, false); // brievenbus
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), rvs); knob.position.set(DX - 0.3, 1.3, fz - 0.05); WG.add(knob);
    box(0.025, 0.03, 0.035, DX - 0.3, 1.3, fz - 0.02, rvs, WG, false);
    box(0.02, 0.06, 0.01, DX - 0.33, 1.15, fz - 0.005, rvs, WG, false); // cilinder
    box(0.11, 2.75, 0.09, DX - 0.46, 1.375, -0.165, mat.yellow, WG, false); box(0.06, 2.75, 0.09, DX + 0.43, 1.375, -0.165, mat.yellow, WG, false); // kozijnstijlen (rechts tot de hoek)
    box(0.975, 0.08, 0.09, DX - 0.0275, 2.2, -0.165, mat.yellow, WG, false); box(0.975, 0.1, 0.09, DX - 0.0275, 2.75, -0.165, mat.yellow, WG, false); // tussendorpel + bovendorpel
    // stoeptrede van natuursteen
    box(1.15, 0.14, 0.38, DX, 0.07, -0.32, M(0x8f8b78, { roughness: 1 }), WG); }
  // gele siersteentjes in een segmentboog boven de deur en het zolderraam (rood en geel afwisselend)
  const arch = (cx, cy, w, n) => { const R = w * 0.9; for (let i = 0; i < n; i++) { const a = ((i - (n - 1) / 2) / (n - 1)) * 0.95 * Math.asin(w / 2 / R) * 2;
    const o = box(0.1, 0.24, 0.04, cx + Math.sin(a) * R, cy + Math.cos(a) * R - R, -0.14, YEL, WG, false); o.rotation.z = -a; } };
  arch(5.42, 2.98, 1.1, 5); arch(2.94, 4.82, 0.75, 3);
  // zwarte vensterbanken onder de ramen voor
  for (const [x, w] of [[1.43, 1.13], [3.17, 0.96]]) box(w + 0.24, 0.06, 0.13, x, 0.8, -0.19, M(0x26282a, { roughness: 0.6 }), WG);
  box(0.8, 0.05, 0.1, 2.94, 3.4, -0.18, M(0x26282a, { roughness: 0.6 }), WG);
  // plantenbak met lavendel langs de gevel, betonnen opsluitbanden
  { const pb = new THREE.Group(); H.add(pb); const kb = M(0x9c9890, { roughness: 0.95 });
    box(4.55, 0.1, 0.06, 2.45, 0.1, -0.68, kb, pb); box(0.06, 0.1, 0.55, 0.2, 0.1, -0.41, kb, pb); box(0.06, 0.1, 0.55, 4.7, 0.1, -0.41, kb, pb);
    box(4.44, 0.06, 0.5, 2.45, 0.08, -0.4, M(0x3d3027, { roughness: 1 }), pb, false);
    const lav = [0x6f8064, 0x627556, 0x7b8a70].map((c) => M(c, { roughness: 1 })), bloem = M(0x9b7fd0, { roughness: 0.8 }), bruin = M(0x6a5a48, { roughness: 1 });
    const rr = (i) => { const v = Math.sin(i * 57.3) * 9731.7; return v - Math.floor(v); };
    for (let i = 0; i < 12; i++) {
      const x = 0.45 + i * 0.36 + (rr(i) - 0.5) * 0.12, z = -0.4 + (rr(i + 9) - 0.5) * 0.14, r = 0.12 + rr(i + 3) * 0.07;
      const o = new THREE.Mesh(new THREE.SphereGeometry(r, 9, 7), i % 6 === 4 ? bruin : lav[i % 3]); o.position.set(x, 0.11 + r * 0.55, z); o.scale.y = 0.75; o.castShadow = true; pb.add(o);
      if (i % 6 !== 4) for (let k = 0; k < 9; k++) { const a = rr(i * 11 + k) * 6.28, d = 0.25 + rr(i * 7 + k) * 0.5; const f = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.09, 5), bloem); f.position.set(x + Math.cos(a) * r * d, 0.11 + r * 0.95 + 0.03, z + Math.sin(a) * r * d); f.rotation.set(Math.sin(a) * 0.3, 0, Math.cos(a) * 0.3); pb.add(f); }
    } }
  win('slaapkamer', 2.94, 4.0, -0.14, 0.6, 1.15, 'z'); // gevelraam voor
  win('overloop', 2.66, 4.0, D + 0.14, 0.4, 0.7, 'z'); // gevelraam achter
  win('woonkamer', 1.88, 1.5, D + 0.14, 1.45, 1.3, 'z');
  // bamboe rolgordijnen woonkamer (2x voor, 1x achter): boven en onder open
  const bambooTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'), r = rnd(5);
    for (let y = 0; y < 256; y += 4) { const l = 48 + r() * 14; g.fillStyle = `hsl(${32 + r() * 6},${48 + r() * 12}%,${l}%)`; g.fillRect(0, y, 128, 3); g.fillStyle = 'rgba(60,35,15,.55)'; g.fillRect(0, y + 3, 128, 1); }
    g.fillStyle = 'rgba(70,45,20,.35)'; for (const x of [30, 98]) g.fillRect(x, 0, 2, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  const blind = (x, yc, h, face, w, dir, wi) => {
    const y0 = yc - h / 2, top = h * 0.34, bot = h * 0.14, bh = h - top - bot, cy = y0 + bot + bh / 2;
    wi.fr.visible = false; const fz = face + dir * 0.03;
    box(w + 0.14, 0.07, 0.06, x, yc + h / 2 + 0.035, fz, mat.yellow, WG, false); box(w + 0.14, 0.07, 0.06, x, yc - h / 2 - 0.035, fz, mat.yellow, WG, false);
    box(0.07, h, 0.06, x - w / 2 - 0.035, yc, fz, mat.yellow, WG, false); box(0.07, h, 0.06, x + w / 2 + 0.035, yc, fz, mat.yellow, WG, false);
    wi.gl.position.z = face + dir * 0.004; wi.gl.scale.z = 0.1;
    const t = bambooTex.clone(); t.needsUpdate = true; t.repeat.set(1, bh / 0.5);
    const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, emissive: 0xffb35c, emissiveMap: t, emissiveIntensity: 0 });
    out.wins[wi.room].push(m);
    box(w, bh, 0.012, x, cy, face + dir * 0.016, m, WG, false);
    box(w, 0.04, 0.02, x, cy + bh / 2, face + dir * 0.02, M(0x8a6436), WG, false); box(w, 0.03, 0.02, x, cy - bh / 2, face + dir * 0.02, M(0x8a6436), WG, false);
    box(w, h, 0.01, x, yc, face + dir * 0.05, new THREE.MeshStandardMaterial({ color: 0xa9c2d6, transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.3, depthWrite: false }), WG, false);
  };
  const WK = WIN.filter((w) => w.room === 'woonkamer');
  blind(1.43, 1.6, 1.55, -0.125, 1.13, -1, WK[0]); blind(3.17, 1.6, 1.55, -0.125, 0.96, -1, WK[1]); blind(1.88, 1.5, 1.3, D + 0.135, 1.45, 1, WK[2]);
  win('keuken', 3.53, 1.08, 5.0, 0.8, 2.05, 'x'); win('keuken', 3.53, 1.6, 6.72, 0.95, 1.0, 'x');
  win('kantoor', 0.18, 3.95, 2.4, 1.1, 0.85, 'x'); // dakkapel

  // ---- opengewerkte 'binnen'-weergave: oostgevel, oostelijk dakvlak en dak van de uitbouw eraf ----
  const inter = buildInterior(H, D);
  const hide = [wEast, uEast, uRoof, uGutter, gables[1], ls, chimney, dk1, dk2];
  WG.children.forEach((o) => { const p = o.position; if (p.z > D - 0.3 || (p.z > 0 && p.x > 3.4 && p.x < 3.7) || (p.x < 0.4 && p.y > 3)) hide.push(o); });
  const low = [[wBack, 1.0], [uBack, 1.0], [tuinmuur, 0.6]];
  low.forEach(([o]) => { o.userData.h0 = o.scale.y; o.userData.y0 = o.position.y; });
  out.interior = inter;
  out.setInterior = (on) => {
    hide.forEach((o) => { o.visible = !on; });
    low.forEach(([o, h]) => { const full = o.geometry.parameters.height; o.scale.y = on ? h / full : 1; o.position.y = on ? h / 2 : o.userData.y0; });
    inter.group.visible = on;
  };

  // lampen per ruimte (binnen)
  for (const [id, r] of Object.entries(ROOMS)) {
    const p = new THREE.PointLight(0xffb867, 0, 6, 1.8); p.position.set(r.x + r.w / 2, (r.f ? 2.75 : 0) + 1.6, r.z + r.d / 2); H.add(p);
    out.rooms[id] = { light: p, base: id === 'berging' ? 3 : 5 };
  }

  // Oriëntatie zonnepanelen (wereld): dakvlak op het westen, helling in graden
  out.panelTilt = (ang * 180) / Math.PI; // ~48°
  out.panelAzimuth = 270;
  return out;
}

// Wereld-coördinaten (na plaatsing van H): huis x -2,9..2,9, straat z ≈ -9, tuin tot z ≈ 5, groenstrook tot z ≈ 9.
export const BOUNDS = { x0: -4.55, x1: 4.75, z0: -8.45, z1: 10.4 };
