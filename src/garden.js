// Achtertuin en groenstrook: betontegels met voegen en mos, witte tuinmuur met afdekker, houten poort,
// en de verwilderde groenstrook achter de tuin (ruig gras, bramen/struiken, bomen met takken).
// Alles in de lokale coördinaten van het huis (H, gespiegeld in x). Eenheid: meter.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };

// ---- betontegels 40 x 40: één canvas = 4 x 4 tegels (1,6 m) ----
function pavingMaps() {
  const N = 512, T = N / 4, r = rnd(5);
  const c = document.createElement('canvas'), b = document.createElement('canvas'); c.width = c.height = b.width = b.height = N;
  const g = c.getContext('2d'), gb = b.getContext('2d');
  gb.fillStyle = '#000'; gb.fillRect(0, 0, N, N);
  for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
    const x = tx * T, y = ty * T, v = 74 + r() * 16;
    g.fillStyle = `rgb(${v | 0},${v + 2 | 0},${v + 5 | 0})`; g.fillRect(x, y, T, T);
    // lichte verloop over de tegel (verwering) en een paar vlekken
    const gr = g.createLinearGradient(x, y, x + T, y + T); gr.addColorStop(0, `rgba(255,255,255,${r() * 0.06})`); gr.addColorStop(1, `rgba(0,0,0,${r() * 0.08})`);
    g.fillStyle = gr; g.fillRect(x, y, T, T);
    for (let k = 0; k < 3; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '30,32,30' : '120,118,110'},${0.04 + r() * 0.06})`; g.beginPath(); g.ellipse(x + r() * T, y + r() * T, 6 + r() * 26, 4 + r() * 18, r() * 3, 0, 7); g.fill(); }
    gb.fillStyle = '#c8c8c8'; gb.fillRect(x + 3, y + 3, T - 6, T - 6); gb.fillStyle = '#fff'; gb.fillRect(x + 6, y + 6, T - 12, T - 12); // afgeschuinde rand
  }
  // fijne korrel (grind in het beton)
  const im = g.getImageData(0, 0, N, N), d = im.data;
  for (let i = 0; i < N * N; i++) { const n = (r() - 0.5) * 22; d[i * 4] += n; d[i * 4 + 1] += n; d[i * 4 + 2] += n; }
  g.putImageData(im, 0, 0);
  // voegen: donker zand met hier en daar mos
  for (let k = 0; k <= 4; k++) {
    for (const [x, y, w, h] of [[k * T - 2, 0, 4, N], [0, k * T - 2, N, 4]]) { g.fillStyle = '#2c2d2a'; g.fillRect(x, y, w, h); }
  }
  for (let k = 0; k < 260; k++) {
    const along = r() * N, line = Math.round(r() * 4) * T, vert = r() < 0.5, x = vert ? line : along, y = vert ? along : line;
    g.fillStyle = r() < 0.75 ? `rgba(${70 + r() * 40 | 0},${100 + r() * 40 | 0},${40 + r() * 20 | 0},.85)` : 'rgba(110,100,70,.6)';
    g.beginPath(); g.ellipse(x, y, vert ? 2 + r() * 2 : 3 + r() * 8, vert ? 3 + r() * 8 : 2 + r() * 2, 0, 0, 7); g.fill();
  }
  // donkere natte plekken en randjes groene aanslag
  for (let k = 0; k < 10; k++) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(40,50,35,.16)'); gr.addColorStop(1, 'rgba(40,50,35,0)');
    g.save(); g.translate(r() * N, r() * N); g.scale(30 + r() * 60, 20 + r() * 40); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
  return { map: tex(c), bump: tex(b, false) };
}
let _pave;
// Bestrating als plaat met UV's in wereldmaat, zodat voegen over aangrenzende vlakken doorlopen
export function pavedArea(x0, z0, x1, z1, parent, X0 = -1.3, Z0 = 0) {
  _pave ||= new THREE.MeshStandardMaterial({ ...(() => { const m = pavingMaps(); return { map: m.map, bumpMap: m.bump }; })(), bumpScale: 1.2, roughness: 0.93, color: 0xffffff });
  const w = x1 - x0, d = z1 - z0, geo = new THREE.PlaneGeometry(w, d); geo.rotateX(-Math.PI / 2); geo.translate((x0 + x1) / 2, 0.05, (z0 + z1) / 2);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - X0) / 1.6, (p.getZ(i) - Z0) / 1.6);
  const m = new THREE.Mesh(geo, _pave); m.receiveShadow = true; parent.add(m);
  const side = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), new THREE.MeshStandardMaterial({ color: 0x3a3c3e, roughness: 1 })); side.position.set((x0 + x1) / 2, 0.024, (z0 + z1) / 2); side.receiveShadow = true; parent.add(side);
  return m;
}

// ---- witgeschilderde gemetselde tuinmuur: 1 canvas = 1 x 1 m ----
export function paintedBrickMat() {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rnd(23);
  g.fillStyle = '#c9c6bd'; g.fillRect(0, 0, N, N); // voegen
  const bh = N / 15, bw = N / 4.6;
  for (let row = 0; row < 15; row++) for (let i = -1; i < 6; i++) {
    const x = i * bw + (row % 2 ? bw / 2 : 0), v = 226 + r() * 14;
    g.fillStyle = `rgb(${v | 0},${v - 3 | 0},${v - 9 | 0})`; g.fillRect(x + 1.5, row * bh + 1.5, bw - 3, bh - 3);
  }
  for (let k = 0; k < 50; k++) { g.fillStyle = `rgba(${r() < 0.6 ? '120,125,100' : '90,90,85'},${0.03 + r() * 0.05})`; g.beginPath(); g.arc(r() * N, r() * N, 3 + r() * 14, 0, 7); g.fill(); } // vuil en algen
  const t = tex(c); return t;
}
export function gardenWall(len, h, x, z, parent) {
  const t = paintedBrickMat(), ts = t.clone(); ts.needsUpdate = true; ts.repeat.set(len, h);
  const m = new THREE.MeshStandardMaterial({ map: ts, roughness: 0.95 });
  const w = new THREE.Mesh(new THREE.BoxGeometry(0.22, h, len), m); w.position.set(x, h / 2, z); w.castShadow = w.receiveShadow = true; parent.add(w);
  // groene aanslag onderaan: verlopende band als aparte dunne plaat aan beide kanten
  const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 64, 0, 0);
  gr.addColorStop(0, 'rgba(70,82,52,.55)'); gr.addColorStop(0.35, 'rgba(90,95,70,.18)'); gr.addColorStop(1, 'rgba(90,95,70,0)'); g.fillStyle = gr; g.fillRect(0, 0, 4, 64);
  const gm = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.5), gm); p.rotation.y = s * Math.PI / 2; p.position.set(x + s * 0.111, 0.3, z); w.userData.grime = (w.userData.grime || []).concat(p); parent.add(p); }
  // afdekker: grijze betonnen muurkap met overstek
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, len + 0.04), new THREE.MeshStandardMaterial({ color: 0x8e8c86, roughness: 0.9 }));
  cap.position.set(x, h + 0.03, z); cap.castShadow = cap.receiveShadow = true; parent.add(cap);
  w.userData.cap = cap; return w;
}

// ---- houten poort van verticale planken, groen geschilderd, met regels en schoor ----
export function plankGate(x, z, w, h, parent, color = 0x3d5a37) {
  const G = new THREE.Group(); G.position.set(x, 0, z); parent.add(G);
  const r = rnd(41), n = Math.round(w / 0.125), pw = w / n;
  for (let i = 0; i < n; i++) {
    const c = new THREE.Color(color).offsetHSL(0, (r() - 0.5) * 0.04, (r() - 0.5) * 0.04);
    const p = new THREE.Mesh(new THREE.BoxGeometry(pw - 0.012, h - r() * 0.02, 0.022), new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }));
    p.position.set(-w / 2 + pw * (i + 0.5), h / 2 + 0.04, 0); p.castShadow = p.receiveShadow = true; G.add(p);
  }
  const rail = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).offsetHSL(0, 0, -0.04), roughness: 0.8 });
  for (const y of [0.3, h - 0.25]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.12, 0.03), rail); b.position.set(0, y, -0.027); b.castShadow = true; G.add(b); }
  const L = Math.hypot(w - 0.2, h - 0.8), br = new THREE.Mesh(new THREE.BoxGeometry(L, 0.11, 0.03), rail);
  br.rotation.z = Math.atan2(h - 0.8, w - 0.2); br.position.set(0, h / 2 + 0.02, -0.027); G.add(br); // schoor aan de tuinkant
  const blk = new THREE.MeshStandardMaterial({ color: 0x161718, roughness: 0.5, metalness: 0.5 });
  for (const y of [0.3, h - 0.25]) { const hg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.035, 0.01), blk); hg.position.set(-w / 2 + 0.25, y, 0.016); G.add(hg); }
  const hd = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.03), blk); hd.position.set(w / 2 - 0.12, 1.05, -0.05); G.add(hd);
  return G;
}

// ---- gebladerte: verstoorde bol met vertexkleuren en een bladspikkel-textuur ----
let _leafMat;
function leafMat() {
  if (_leafMat) return _leafMat;
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rnd(71);
  g.fillStyle = '#b8b8b8'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 2600; i++) { const v = 120 + r() * 135 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.save(); g.translate(r() * N, r() * N); g.rotate(r() * 6.28); g.beginPath(); g.ellipse(0, 0, 2 + r() * 3, 1 + r() * 1.5, 0, 0, 7); g.fill(); g.restore(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = 'rgba(40,40,40,.3)'; g.beginPath(); g.arc(r() * N, r() * N, 0.8 + r() * 1.5, 0, 7); g.fill(); } // gaatjes/schaduw tussen blad
  const t = tex(c); t.repeat.set(3, 2);
  return (_leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: t, bumpMap: t, bumpScale: 1.2, roughness: 1 }));
}
function foliageBlob(radius, seed, cols, opt = {}) {
  const r = rnd(seed), ico = new THREE.IcosahedronGeometry(radius, opt.detail ?? 3); ico.deleteAttribute('uv'); ico.deleteAttribute('normal');
  const geo = mergeVertices(ico); // gedeelde hoekpunten: geen naden en zachte schaduw
  const waves = Array.from({ length: 6 }, (_, i) => ({ d: new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), f: (i < 2 ? 2 + r() * 2 : i < 4 ? 6 + r() * 4 : 13 + r() * 8) / radius, a: (i < 2 ? 0.14 : i < 4 ? 0.07 : 0.035) * radius, p: r() * 6 }));
  const p = geo.attributes.position, v = new THREE.Vector3(), col = new Float32Array(p.count * 3), c = new THREE.Color();
  const flat = opt.flat ?? 0.35, cA = new THREE.Color(cols[0]), cB = new THREE.Color(cols[1]), cD = new THREE.Color(cols[2] ?? cols[0]).multiplyScalar(0.45);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const n = v.clone().normalize();
    let k = 1; for (const w of waves) k += (Math.sin(n.dot(w.d) * w.f * radius + w.p) * w.a) / radius;
    v.multiplyScalar(k);
    if (v.y < -radius * flat) v.y = -radius * flat + (v.y + radius * flat) * 0.25; // platte onderkant
    p.setXYZ(i, v.x, v.y, v.z);
    const t = (n.y + 1) / 2; c.copy(cD).lerp(cA, Math.min(1, t * 1.6)).lerp(cB, Math.max(0, t - 0.45) * (0.6 + r() * 0.8));
    const j = 0.82 + r() * 0.3; col[i * 3] = c.r * j; col[i * 3 + 1] = c.g * j; col[i * 3 + 2] = c.b * j;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const uv = new Float32Array(p.count * 2); // bol-UV's voor de bladtextuur
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); uv[i * 2] = 0.5 + Math.atan2(v.z, v.x) / (2 * Math.PI); uv[i * 2 + 1] = 0.5 + Math.asin(Math.max(-1, Math.min(1, v.y))) / Math.PI; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}
// struik uit een paar blobs
function shrubGeo(x, z, size, seed, cols) {
  const r = rnd(seed), parts = [], n = 2 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const rad = size * (0.55 + r() * 0.45), a = r() * 6.28, o = i ? size * 0.55 : 0;
    const g = foliageBlob(rad, seed * 7 + i, cols, { detail: 3 });
    g.scale(1, 0.8 + r() * 0.25, 1); g.translate(x + Math.cos(a) * o, rad * 0.55, z + Math.sin(a) * o); parts.push(g);
  }
  return parts;
}
const PAL = {
  green: [0x4c6a33, 0x7d9550, 0x3c5528], dark: [0x34502a, 0x5c7a3e, 0x2c4220], bramble: [0x4a5a30, 0x6f6a3c, 0x3a4626],
  autumn: [0x6b5a2e, 0x9a7a3e, 0x4a4228], ivy: [0x2f4a26, 0x4d6a36, 0x22361c],
};

// middelhoge struik (vlier/meidoorn-achtig): bundel dunne stammen met een brede, rommelige kruin.
// Eén mesh voor de stammen en één voor de kruin, zodat wegfaden en wiegen in de wind blijven werken.
function tallShrub(x, y0, z, h, w, seed, cols, parent, bark) {
  const r = rnd(seed), stems = [];
  for (let i = 0; i < 6; i++) {
    const L = h * (0.55 + r() * 0.3), b = new THREE.CylinderGeometry(0.018, 0.04, L, 5); b.translate(0, L / 2, 0);
    b.rotateZ(0.15 + r() * 0.35); b.rotateY(r() * 6.28); b.translate((r() - 0.5) * 0.15, 0, (r() - 0.5) * 0.15); stems.push(b);
  }
  const tm = new THREE.Mesh(mergeGeometries(stems), bark.clone()); tm.position.set(x, y0, z); tm.castShadow = true; parent.add(tm);
  const cy = h * 0.6, blobs = [];
  for (let i = 0; i < 8; i++) {
    const rad = w * (0.38 + r() * 0.2), a = (i / 8) * 6.28 + r() * 0.6, o = i ? w * (0.35 + r() * 0.25) : 0;
    const g = foliageBlob(rad, seed * 11 + i, cols, { detail: 3, flat: 0.5 });
    g.translate(Math.cos(a) * o, (r() - 0.5) * h * 0.45 + (i ? 0 : h * 0.15), Math.sin(a) * o); blobs.push(g);
  }
  const crown = new THREE.Mesh(mergeGeometries(blobs), leafMat().clone()); // eigen materiaal: wordt los weggefaded
  crown.position.set(x, y0 + cy, z); crown.castShadow = true; crown.receiveShadow = true; parent.add(crown);
  return { crown, trunk: tm };
}

// ruig gras: plukjes sprieten als InstancedMesh
function tuftGeo() {
  const parts = [], r = rnd(9);
  for (let i = 0; i < 7; i++) {
    const h = 0.18 + r() * 0.16, w = 0.025, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, 0, w, 0, 0, (r() - 0.5) * 0.08, h, (r() - 0.5) * 0.06], 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute([0.45, 0.5, 0.4, 0.45, 0.5, 0.4, 1, 1, 1], 3));
    g.rotateY(r() * 3.14); g.translate((r() - 0.5) * 0.08, 0, (r() - 0.5) * 0.08); g.computeVertexNormals(); parts.push(g);
  }
  return mergeGeometries(parts);
}
export function grassTufts(area, count, seed, parent, opt = {}) {
  const r = rnd(seed), mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1 });
  const im = new THREE.InstancedMesh(tuftGeo(), mat, count), o = new THREE.Object3D(), c = new THREE.Color();
  const cols = opt.cols || [0x6d8a45, 0x88994e, 0xa49a5c, 0x587a3a, 0xb0a36a];
  for (let i = 0; i < count; i++) {
    const [x0, z0, x1, z1] = typeof area === 'function' ? area(r) : area;
    { const px = x0 + r() * (x1 - x0), pz = z0 + r() * (z1 - z0); o.position.set(px, opt.yAt ? opt.yAt(px, pz) - 0.01 : opt.y ?? 0.04, pz); } o.rotation.y = r() * 6.28;
    const s = (opt.scale ?? 1) * (0.6 + r() * 0.9); o.scale.set(s, s * (0.7 + r() * 0.8), s); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    im.setColorAt(i, c.setHex(cols[Math.floor(r() * cols.length)]));
  }
  im.receiveShadow = true; parent.add(im); return im;
}

// verwilderde groenstrook achter de tuin, op het duin (hoger dan de tegels)
export const DUNE_H = 1.0;
export function wildStrip(parent, trees) {
  // ondergrond: ruig gras met strooisel, kale plekken en droge pollen
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rnd(13);
  g.fillStyle = '#56693a'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 26; i++) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); const k = r(); gr.addColorStop(0, k < 0.4 ? 'rgba(110,92,60,.55)' : k < 0.7 ? 'rgba(140,135,80,.45)' : 'rgba(45,70,35,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.translate(r() * N, r() * N); g.scale(20 + r() * 70, 20 + r() * 60); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
  for (let i = 0; i < 9000; i++) { const k = r(); g.fillStyle = k < 0.55 ? `rgba(${70 + r() * 50 | 0},${95 + r() * 50 | 0},${45 + r() * 25 | 0},.6)` : k < 0.8 ? `rgba(${140 + r() * 40 | 0},${125 + r() * 30 | 0},${70 + r() * 20 | 0},.5)` : 'rgba(90,70,45,.45)';
    g.save(); g.translate(r() * N, r() * N); g.rotate(r() * 6.28); g.fillRect(0, 0, 1 + r() * 1.5, 3 + r() * 6); g.restore(); }
  const t = tex(c); t.repeat.set(3, 2);
  // het groen ligt hoger dan de tuin (het huis staat tegen een duin): talud vanaf de poort omhoog, daarna een golvend plateau
  const X0 = -1.56, X1 = 7.44, Z0 = 9.66, Z1 = 15.2, HD = DUNE_H;
  const prof = (z) => { const k = Math.max(0, Math.min(1, (z - Z0) / 1.3)); return HD * k * k * (3 - 2 * k); };
  const yAt = (x, z) => prof(z) + (z > Z0 + 1.2 ? 0.12 * Math.sin(x * 0.9 + 1) * Math.sin(z * 1.3) + 0.08 * Math.sin(x * 2.1 + z * 0.7) : 0) * Math.min(1, (z - Z0 - 1.2) / 0.8);
  const SX = 45, SZ = 30, geo = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, SX, SZ); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const gp = geo.attributes.position; for (let i = 0; i < gp.count; i++) gp.setY(i, yAt(gp.getX(i), gp.getZ(i)) + 0.02);
  geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); ground.receiveShadow = true; parent.add(ground);
  // zijkanten van de duin: zand met wortels, als doorsnede van de maquette
  const sand = new THREE.MeshStandardMaterial({ color: 0xb79c72, roughness: 1, side: THREE.DoubleSide });
  for (const x of [X0, X1]) { const pts = [new THREE.Vector2(Z0, 0)]; for (let k = 0; k <= SZ; k++) { const z = Z0 + (k / SZ) * (Z1 - Z0); pts.push(new THREE.Vector2(z, yAt(x, z) + 0.02)); } pts.push(new THREE.Vector2(Z1, 0));
    const sg = new THREE.ShapeGeometry(new THREE.Shape(pts)); sg.rotateY(-Math.PI / 2); sg.translate(x, 0, 0); // shape-x = z
    const m = new THREE.Mesh(sg, sand); m.receiveShadow = true; parent.add(m); }
  { const pts = []; for (let k = 0; k <= SX; k++) { const x = X0 + (k / SX) * (X1 - X0); pts.push(new THREE.Vector2(x, yAt(x, Z1) + 0.02)); } pts.push(new THREE.Vector2(X1, 0), new THREE.Vector2(X0, 0));
    const sg = new THREE.ShapeGeometry(new THREE.Shape(pts)); sg.translate(0, 0, Z1); parent.add(new THREE.Mesh(sg, sand)); }
  // trapje van oude bielzen achter de poort, het talud op
  { const wood = new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: 1 }), n = 4;
    for (let i = 0; i < n; i++) { const top = ((i + 1) / n) * prof(Z0 + 0.32 * (i + 1) + 0.15), z = Z0 + 0.12 + 0.32 * i;
      const st = new THREE.Mesh(new THREE.BoxGeometry(1.0, top, 0.34), wood); st.position.set(0.1, top / 2, z + 0.17); st.castShadow = st.receiveShadow = true; parent.add(st); } }

  // gras: dicht en hoog, minder op het paadje
  grassTufts((rr) => { let x, z; do { x = -1.5 + rr() * 8.9; z = 9.7 + rr() * 5.4; } while (Math.abs(x - 0.1) < 0.6 && z < 11.2); return [x, z, x, z]; }, 1500, 21, parent, { scale: 1.3, yAt });
  // langs de voet van de tuinmuur en de poort: lage onkruidjes in de voegen
  grassTufts((rr) => { const k = rr(); return k < 0.5 ? [-1.25, 4.4, -1.2, 9.5] : k < 0.8 ? [-1.25, 9.45, 1.4, 9.5] : [-1.25, 0.1, -1.2, 4.2]; }, 160, 33, parent, { scale: 0.45, cols: [0x5f7d3a, 0x6f8a45, 0x7f8f4a] });

  // struiken en bramen (één samengevoegde mesh)
  const SH = [
    [-0.9, 10.6, 0.5, 'bramble'], [1.3, 10.3, 0.42, 'green'], [2.6, 10.9, 0.55, 'bramble'], [3.9, 10.4, 0.6, 'dark'], [5.2, 10.8, 0.5, 'green'], [6.6, 10.5, 0.55, 'bramble'],
    [-0.4, 12.6, 0.7, 'dark'], [1.9, 12.4, 0.65, 'green'], [3.3, 13.1, 0.75, 'bramble'], [4.9, 12.3, 0.6, 'autumn'], [6.4, 12.9, 0.7, 'dark'], [7.2, 11.6, 0.5, 'green'],
    [-1.0, 14.4, 0.7, 'green'], [0.8, 14.3, 0.8, 'dark'], [2.6, 14.5, 0.7, 'bramble'], [4.3, 14.4, 0.85, 'dark'], [6.0, 14.4, 0.75, 'green'], [7.2, 14.2, 0.6, 'autumn'],
  ];
  const parts = []; SH.forEach(([x, z, s, p], i) => parts.push(...shrubGeo(x, z, s, 100 + i, PAL[p]).map((g) => g.translate(0, yAt(x, z) - 0.05, 0))));
  const shrubs = new THREE.Mesh(mergeGeometries(parts), leafMat());
  shrubs.castShadow = shrubs.receiveShadow = true; parent.add(shrubs);

  // kale bramenranken en riet/hoge stengels ertussen
  const stem = new THREE.MeshStandardMaterial({ color: 0x7a5a42, roughness: 1 }), rr = rnd(57), arcs = [];
  for (let k = 0; k < 26; k++) {
    const [x, z, s] = SH[Math.floor(rr() * SH.length)], a = rr() * 6.28, L = s * (1.2 + rr());
    const ex = x + Math.cos(a) * L, ez = z + Math.sin(a) * L, p0 = new THREE.Vector3(x + Math.cos(a) * s * 0.3, yAt(x, z) + s * 0.6, z + Math.sin(a) * s * 0.3), p2 = new THREE.Vector3(ex, yAt(ex, ez) + 0.03, ez);
    const p1 = p0.clone().lerp(p2, 0.5).add(new THREE.Vector3(0, s * 0.9, 0));
    arcs.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p0, p1, p2), 10, 0.012, 4, false));
  }
  const bram = new THREE.Mesh(mergeGeometries(arcs.map((g) => { g.deleteAttribute('uv'); return g; })), stem); parent.add(bram);
  const reed = [];
  for (let k = 0; k < 60; k++) {
    const h = 0.7 + rr() * 0.7, gg = new THREE.CylinderGeometry(0.006, 0.01, h, 3, 1, true); gg.deleteAttribute('uv'); gg.translate(0, h / 2, 0);
    const hd = new THREE.CylinderGeometry(0.02, 0.02, 0.1, 4, 1, true); hd.deleteAttribute('uv'); hd.translate(0, h, 0); // droge pluim
    const one = mergeGeometries([gg, hd]); one.rotateZ((rr() - 0.5) * 0.35); one.rotateX((rr() - 0.5) * 0.35); { const x = -1.4 + rr() * 8.8, z = 10.9 + rr() * 4.1; one.translate(x, yAt(x, z) - 0.03, z); } reed.push(one);
  }
  const rd = new THREE.Mesh(mergeGeometries(reed), new THREE.MeshStandardMaterial({ color: 0xa8955e, roughness: 1 })); rd.castShadow = true; parent.add(rd);

  // bomen: vlier/wilg-achtig, met takken en een rommelige kruin
  const bark = new THREE.MeshStandardMaterial({ color: 0x5e5247, roughness: 1 });
  for (const [x, z, h, w, sd, pal] of [[1.2, 12.9, 2.3, 1.5, 3, PAL.green], [4.0, 13.4, 2.6, 1.7, 4, PAL.dark], [6.2, 11.4, 2.1, 1.4, 5, PAL.green]])
    trees.push(tallShrub(x, yAt(x, z) - 0.05, z, h, w, sd, pal, parent, bark));
}
