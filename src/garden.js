// Achtertuin en groenstrook: betontegels met voegen en mos, witte tuinmuur met afdekker, houten poort,
// en de verwilderde groenstrook achter de tuin (ruig gras, bramen/struiken, bomen met takken).
// Alles in de lokale coördinaten van het huis (H, gespiegeld in x). Eenheid: meter.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };

// ---- betontegels 30 x 30, donker en groen-zwart uitgeslagen (zoals op de foto): één canvas = 4 x 4 tegels (1,2 m) ----
const TILE = 0.3;
function pavingMaps() {
  const N = 512, T = N / 4, r = rnd(5);
  const c = document.createElement('canvas'), b = document.createElement('canvas'); c.width = c.height = b.width = b.height = N;
  const g = c.getContext('2d'), gb = b.getContext('2d');
  gb.fillStyle = '#000'; gb.fillRect(0, 0, N, N);
  for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
    const x = tx * T, y = ty * T, v = 58 + r() * 22;
    g.fillStyle = `rgb(${v | 0},${v + 3 | 0},${v + 4 | 0})`; g.fillRect(x, y, T, T);
    for (let k = 0; k < 5; k++) { // zwarte en groene aanslag in vlekken
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1), dark = r() < 0.6;
      gr.addColorStop(0, dark ? `rgba(15,18,16,${0.25 + r() * 0.3})` : `rgba(55,75,40,${0.2 + r() * 0.25})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.save(); g.translate(x + r() * T, y + r() * T); g.scale(10 + r() * 40, 8 + r() * 34); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore();
    }
    gb.fillStyle = '#bbb'; gb.fillRect(x + 3, y + 3, T - 6, T - 6); gb.fillStyle = '#fff'; gb.fillRect(x + 7, y + 7, T - 14, T - 14);
  }
  const im = g.getImageData(0, 0, N, N), d = im.data;
  for (let i = 0; i < N * N; i++) { const n = (r() - 0.5) * 18; d[i * 4] += n; d[i * 4 + 1] += n; d[i * 4 + 2] += n; }
  g.putImageData(im, 0, 0);
  for (let k = 0; k <= 4; k++) for (const [x, y, w, h] of [[k * T - 3, 0, 6, N], [0, k * T - 3, N, 6]]) { g.fillStyle = '#23261f'; g.fillRect(x, y, w, h); }
  for (let k = 0; k < 260; k++) { // mos en sprietjes in de voegen
    const along = r() * N, line = Math.round(r() * 4) * T, vert = r() < 0.5, x = vert ? line : along, y = vert ? along : line;
    g.fillStyle = r() < 0.7 ? `rgba(${45 + r() * 30 | 0},${62 + r() * 35 | 0},${30 + r() * 15 | 0},.75)` : 'rgba(95,85,60,.5)';
    g.beginPath(); g.ellipse(x, y, vert ? 2.5 + r() * 2 : 3 + r() * 9, vert ? 3 + r() * 9 : 2.5 + r() * 2, 0, 0, 7); g.fill();
  }
  return { map: tex(c), bump: tex(b, false) };
}
let _pave;
// Bestrating als plaat met UV's in wereldmaat, zodat voegen over aangrenzende vlakken doorlopen
export function pavedArea(x0, z0, x1, z1, parent, X0 = -1.3, Z0 = 0) {
  _pave ||= new THREE.MeshStandardMaterial({ ...(() => { const m = pavingMaps(); return { map: m.map, bumpMap: m.bump }; })(), bumpScale: 1.2, roughness: 0.93, color: 0xffffff });
  const w = x1 - x0, d = z1 - z0, geo = new THREE.PlaneGeometry(w, d); geo.rotateX(-Math.PI / 2); geo.translate((x0 + x1) / 2, 0.05, (z0 + z1) / 2);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - X0) / (4 * TILE), (p.getZ(i) - Z0) / (4 * TILE));
  const m = new THREE.Mesh(geo, _pave); m.receiveShadow = true; parent.add(m);
  const side = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), new THREE.MeshStandardMaterial({ color: 0x3a3c3e, roughness: 1 })); side.position.set((x0 + x1) / 2, 0.024, (z0 + z1) / 2); side.receiveShadow = true; parent.add(side);
  return m;
}

// ---- witgeschilderde gemetselde tuinmuur: 1 canvas = 1 x 1 m ----
export function paintedBrickMat() {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rnd(23);
  g.fillStyle = '#b4b1a9'; g.fillRect(0, 0, N, N); // voegen
  const bh = N / 15, bw = N / 4.6;
  for (let row = 0; row < 15; row++) for (let i = -1; i < 6; i++) {
    const x = i * bw + (row % 2 ? bw / 2 : 0), v = 200 + r() * 26;
    g.fillStyle = `rgb(${v | 0},${v - 3 | 0},${v - 9 | 0})`; g.fillRect(x + 1.5, row * bh + 1.5, bw - 3, bh - 3);
  }
  for (let k = 0; k < 70; k++) { g.fillStyle = `rgba(${r() < 0.6 ? '110,115,95' : '80,80,78'},${0.05 + r() * 0.08})`; g.beginPath(); g.arc(r() * N, r() * N, 3 + r() * 18, 0, 7); g.fill(); } // vuil en algen
  for (let k = 0; k < 14; k++) { const x = r() * N; g.fillStyle = `rgba(70,72,68,${0.05 + r() * 0.07})`; g.fillRect(x, 0, 2 + r() * 6, N); } // regenstrepen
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

// groene verf met algen en zwarte strepen (oude poort en beschoeiing)
let _algae;
function algaeTex() {
  if (_algae) return _algae;
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rnd(61);
  g.fillStyle = '#c9c9c9'; g.fillRect(0, 0, N, N);
  for (let k = 0; k < 60; k++) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, r() < 0.5 ? 'rgba(40,40,30,.45)' : 'rgba(150,170,90,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.translate(r() * N, r() * N); g.scale(8 + r() * 30, 15 + r() * 50); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
  for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(30,30,25,${0.1 + r() * 0.2})`; g.fillRect(r() * N, r() * N, 1 + r() * 2, 20 + r() * 80); }
  return (_algae = tex(c));
}
// ---- houten poort van verticale planken, groen geschilderd, met regels en schoor ----
export function plankGate(x, z, w, h, parent, color = 0x3d5a37) {
  const G = new THREE.Group(); G.position.set(x, 0, z); parent.add(G);
  const r = rnd(41), n = Math.round(w / 0.125), pw = w / n;
  for (let i = 0; i < n; i++) {
    const c = new THREE.Color(color).offsetHSL(0, (r() - 0.5) * 0.04, (r() - 0.5) * 0.04);
    const p = new THREE.Mesh(new THREE.BoxGeometry(pw - 0.012, h - r() * 0.02, 0.022), new THREE.MeshStandardMaterial({ color: c, map: algaeTex(), roughness: 0.9 }));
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

// kale takken: recursief vertakkende twijgen (winter), samengevoegd tot één geometrie
const _up = new THREE.Vector3(0, 1, 0);
function branches(out, r, from, dir, len, rad, depth, opt) {
  const sides = depth > 1 ? 3 : 5, g = new THREE.CylinderGeometry(rad * 0.65, rad, len, sides, 1, true); g.deleteAttribute('uv');
  g.translate(0, len / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(_up, dir)); g.translate(from.x, from.y, from.z); out.push(g);
  if (depth <= 0) return;
  const end = from.clone().addScaledVector(dir, len), n = depth > 2 ? 2 + (r() < 0.5) : 3;
  for (let i = 0; i < n; i++) {
    const d = dir.clone().add(new THREE.Vector3((r() - 0.5) * opt.spread, (r() - 0.2) * 0.5, (r() - 0.5) * opt.spread)).normalize();
    if (d.y < 0.15) { d.y = 0.15; d.normalize(); }
    const at = i === 0 ? end : from.clone().lerp(end, 0.55 + r() * 0.4);
    branches(out, r, at, d, len * (0.6 + r() * 0.15), rad * 0.62, depth - 1, opt);
  }
}
const inLeaf = () => { const m = new Date().getMonth(); return m >= 3 && m <= 9; }; // april t/m oktober in het blad

// middelhoge struik (vlier/meidoorn-achtig): bundel stammen die uitwaaieren in kale twijgen; van april t/m oktober met blad.
// Stammen = 'trunk', twijgen of blad = 'crown' (wiegt in de wind en kan worden weggefaded).
function tallShrub(x, y0, z, h, w, seed, cols, parent, bark) {
  const r = rnd(seed), stems = [], twigs = [], stemH = h * 0.45;
  for (let i = 0; i < 5; i++) {
    const a = r() * 6.28, d = new THREE.Vector3(Math.cos(a) * 0.35, 1, Math.sin(a) * 0.35).normalize();
    const base = new THREE.Vector3((r() - 0.5) * 0.2, 0, (r() - 0.5) * 0.2), L = stemH * (0.8 + r() * 0.4);
    branches(stems, r, base, d, L, 0.035 + r() * 0.015, 0, {});
    const top = base.clone().addScaledVector(d, L).sub(new THREE.Vector3(0, stemH, 0)); // twijgen t.o.v. het kruinpunt
    branches(twigs, r, top, d, (h - stemH) * 0.55, 0.022, 3, { spread: 1.1 * w / h + 0.5 });
  }
  const tm = new THREE.Mesh(mergeGeometries(stems), bark.clone()); tm.position.set(x, y0, z); tm.castShadow = true; parent.add(tm);
  let crown;
  if (inLeaf()) {
    const blobs = [];
    for (let i = 0; i < 8; i++) {
      const rad = w * (0.38 + r() * 0.2), a = (i / 8) * 6.28 + r() * 0.6, o = i ? w * (0.35 + r() * 0.25) : 0;
      const g = foliageBlob(rad, seed * 11 + i, cols, { detail: 3, flat: 0.5 });
      g.translate(Math.cos(a) * o, h * 0.15 + (r() - 0.5) * h * 0.35, Math.sin(a) * o); blobs.push(g);
    }
    crown = new THREE.Mesh(mergeGeometries(blobs), leafMat().clone());
  } else crown = new THREE.Mesh(mergeGeometries(twigs), bark.clone());
  crown.position.set(x, y0 + stemH, z); crown.castShadow = true; crown.receiveShadow = true; parent.add(crown);
  return { crown, trunk: tm };
}
// lage kale struik / dode takkenhoop (geen wind/fade nodig)
function bareBush(out, x, y, z, h, seed, spread = 1.4, n = 4) {
  const r = rnd(seed);
  for (let i = 0; i < n; i++) { const a = r() * 6.28, d = new THREE.Vector3(Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5).normalize();
    branches(out, r, new THREE.Vector3(x + (r() - 0.5) * 0.2, y, z + (r() - 0.5) * 0.2), d, h * 0.42, 0.018, 2, { spread }); }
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

// verwilderde groenstrook achter de tuin (zoals op de foto van december): het groen ligt op het duin, ruim
// een verdieping hoger dan de tegels, achter een houten beschoeiing met de oude poort erin. Op de strook: ruig gras,
// kale struiken en jonge boompjes, hopen dood snoeihout en bramen, klimop rechts, bamboe links en een schapenhek achteraan.
export const DUNE_H = 1.75;
export function wildStrip(parent, trees, sway = []) {
  // ondergrond: ruig, half verdord gras met kale plekken en strooisel
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), r = rnd(13);
  g.fillStyle = '#5c6e3c'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 30; i++) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); const k = r(); gr.addColorStop(0, k < 0.45 ? 'rgba(105,85,58,.6)' : k < 0.7 ? 'rgba(145,135,85,.45)' : 'rgba(55,85,40,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.translate(r() * N, r() * N); g.scale(20 + r() * 70, 20 + r() * 60); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
  for (let i = 0; i < 9000; i++) { const k = r(); g.fillStyle = k < 0.55 ? `rgba(${70 + r() * 50 | 0},${100 + r() * 50 | 0},${45 + r() * 25 | 0},.6)` : k < 0.8 ? `rgba(${140 + r() * 40 | 0},${125 + r() * 30 | 0},${70 + r() * 20 | 0},.5)` : 'rgba(90,68,45,.5)';
    g.save(); g.translate(r() * N, r() * N); g.rotate(r() * 6.28); g.fillRect(0, 0, 1 + r() * 1.5, 3 + r() * 6); g.restore(); }
  const t = tex(c); t.repeat.set(3, 2);
  const X0 = -1.56, X1 = 7.44, Z0 = 9.66, Z1 = 15.2, HD = DUNE_H;
  const yAt = (x, z) => HD + 0.18 * Math.min(1, (z - Z0) / 3) + 0.1 * Math.sin(x * 0.9 + 1) * Math.sin(z * 1.3) + 0.06 * Math.sin(x * 2.1 + z * 0.7);
  const SX = 45, SZ = 28, geo = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, SX, SZ); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const gp = geo.attributes.position; for (let i = 0; i < gp.count; i++) gp.setY(i, yAt(gp.getX(i), gp.getZ(i)));
  geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); ground.receiveShadow = true; parent.add(ground);
  // zijkanten van de duin: zand, als doorsnede van de maquette
  const sand = new THREE.MeshStandardMaterial({ color: 0xb79c72, roughness: 1, side: THREE.DoubleSide });
  for (const x of [X0, X1]) { const pts = [new THREE.Vector2(Z0, 0)]; for (let k = 0; k <= SZ; k++) { const z = Z0 + (k / SZ) * (Z1 - Z0); pts.push(new THREE.Vector2(z, yAt(x, z))); } pts.push(new THREE.Vector2(Z1, 0));
    const sg = new THREE.ShapeGeometry(new THREE.Shape(pts)); sg.rotateY(-Math.PI / 2); sg.translate(x, 0, 0); parent.add(new THREE.Mesh(sg, sand)); }
  { const pts = []; for (let k = 0; k <= SX; k++) { const x = X0 + (k / SX) * (X1 - X0); pts.push(new THREE.Vector2(x, yAt(x, Z1))); } pts.push(new THREE.Vector2(X1, 0), new THREE.Vector2(X0, 0));
    const sg = new THREE.ShapeGeometry(new THREE.Shape(pts)); sg.translate(0, 0, Z1); parent.add(new THREE.Mesh(sg, sand)); }
  // houten beschoeiing langs de achterkant van de tuin (houdt het duin tegen), groen uitgeslagen
  { const at = algaeTex().clone(); at.needsUpdate = true; at.repeat.set(4, 1);
    const wm = new THREE.MeshStandardMaterial({ color: 0x6f7a52, map: at, roughness: 1 }), wl = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0 + 0.02, HD + 0.12, 0.08), wm);
    wl.position.set((X0 + X1) / 2, (HD + 0.12) / 2, Z0 + 0.01); wl.castShadow = wl.receiveShadow = true; parent.add(wl);
    const post = new THREE.MeshStandardMaterial({ color: 0x4e4a3c, roughness: 1 });
    for (const x of [-1.25, 1.35]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, HD + 0.2, 0.1), post); p.position.set(x, (HD + 0.2) / 2, Z0 - 0.06); p.castShadow = true; parent.add(p); } }

  // gras
  grassTufts((rr) => { const x = X0 + 0.05 + rr() * (X1 - X0 - 0.1), z = Z0 + 0.1 + rr() * (Z1 - Z0 - 0.2); return [x, z, x, z]; }, 1700, 21, parent, { scale: 0.75, yAt, cols: [0x5f7f3a, 0x6d8a45, 0x7a9448, 0x9a9258, 0x52733a] });
  // langs de voet van de tuinmuur en de beschoeiing: lage onkruidjes in de voegen
  grassTufts((rr) => { const k = rr(); return k < 0.5 ? [-1.25, 4.4, -1.2, 9.5] : k < 0.8 ? [-1.25, 9.45, 1.4, 9.5] : [-1.25, 0.1, -1.2, 4.2]; }, 160, 33, parent, { scale: 0.45, cols: [0x5f7d3a, 0x6f8a45, 0x7f8f4a] });

  // dood snoeihout en bramen: bruine, lage hopen (één mesh) + losse takken erop
  const DEAD = [0x5a4632, 0x806246, 0x3a3024], heaps = [], twigs = [];
  const HP = [[-0.2, 10.05, 0.55], [0.9, 10.0, 0.5], [2.2, 10.2, 0.6], [3.4, 10.1, 0.45], [4.6, 11.4, 0.7], [5.6, 12.0, 0.6], [2.8, 12.6, 0.5], [6.8, 13.2, 0.55], [0.3, 13.8, 0.45]];
  HP.forEach(([x, z, s], i) => { const y = yAt(x, z);
    for (const gg of shrubGeo(x, z, s * 0.8, 300 + i, DEAD)) { gg.scale(1, 0.4, 1); gg.translate(0, y - 0.04, 0); heaps.push(gg); }
    bareBush(twigs, x, y + s * 0.05, z, s * 1.4, 400 + i, 2.6, 6); });
  // over de rand van de beschoeiing hangend snoeihout (boven de poort)
  for (let k = 0; k < 14; k++) { const x = -1.2 + (k / 13) * 2.6, a = (r() - 0.5) * 0.6, L = 0.5 + r() * 0.5;
    const gg = new THREE.CylinderGeometry(0.008, 0.015, L, 3, 1, true); gg.deleteAttribute('uv'); gg.translate(0, L / 2, 0); gg.rotateX(-1.1 - r() * 0.6); gg.rotateY(a); gg.translate(x, HD + 0.1, Z0 + 0.15); twigs.push(gg); }
  const hm = new THREE.Mesh(mergeGeometries(heaps), leafMat()); hm.receiveShadow = true; parent.add(hm);

  // lage kale struikjes verspreid (bramen, jonge opslag)
  const BB = [[-0.9, 11.0, 1.2], [1.7, 11.3, 1.4], [3.0, 11.2, 1.1], [5.0, 10.6, 1.0], [6.5, 11.6, 1.3], [-0.6, 12.9, 1.5], [3.6, 14.4, 1.4], [5.6, 14.0, 1.2], [1.6, 14.6, 1.6], [7.0, 14.6, 1.3]];
  BB.forEach(([x, z, h], i) => bareBush(twigs, x, yAt(x, z) - 0.03, z, h, 500 + i, 1.5, 5));
  const bark = new THREE.MeshStandardMaterial({ color: 0x5a4b3e, roughness: 1 });
  const tw = new THREE.Mesh(mergeGeometries(twigs), bark); parent.add(tw); // geen schaduw: scheelt veel rekenwerk, zie je nauwelijks

  // klimop rechts (over de achterkant van het schuurtje en richting de buren): donkergroene, groenblijvende massa
  { const parts = [];
    [[3.3, 10.0, 0.55], [4.1, 10.5, 0.65], [5.0, 10.4, 0.6], [5.9, 10.3, 0.7], [6.9, 10.2, 0.65], [6.6, 11.3, 0.6], [7.1, 12.4, 0.55]].forEach(([x, z, s], i) => {
      for (const gg of shrubGeo(x, z, s, 700 + i, PAL.ivy)) { gg.scale(1, 0.7, 1); gg.translate(0, yAt(x, z) - 0.08, 0); parts.push(gg); } });
    // klimop die over de rand van het schuurtjesdak en de beschoeiing omlaag hangt
    for (const [x, w] of [[2.5, 1.0], [3.4, 0.5]]) { const gg = foliageBlob(0.35, 790 + x * 10, PAL.ivy, { detail: 2, flat: 0.1 }); gg.scale(w / 0.35, 0.9, 0.5); gg.translate(x, HD - 0.15, Z0 - 0.05); parts.push(gg); }
    const iv = new THREE.Mesh(mergeGeometries(parts), leafMat()); iv.receiveShadow = true; parent.add(iv); }

  // bamboe links achter: bosje groene stengels met smalle blaadjes in pluimen langs de bovenste helft
  { const stems = [], leaves = [], rb = rnd(81), bx = -0.9, bz = 14.2, by = yAt(bx, bz);
    for (let k = 0; k < 22; k++) {
      const h = 2.0 + rb() * 1.3, tz = (rb() - 0.5) * 0.22, tx = (rb() - 0.5) * 0.22, ox = bx + (rb() - 0.5) * 0.6, oz = bz + (rb() - 0.5) * 0.6;
      const gg = new THREE.CylinderGeometry(0.011, 0.016, h, 4, 1, true); gg.deleteAttribute('uv'); gg.translate(0, h / 2, 0); gg.rotateZ(tz); gg.rotateX(tx); gg.translate(ox, by, oz); stems.push(gg);
      for (let j = 0; j < 14; j++) { const f = 0.45 + rb() * 0.55, lf = new THREE.PlaneGeometry(0.035, 0.2); lf.deleteAttribute('uv'); lf.translate(0, -0.1, 0);
        lf.rotateZ(1.0 + rb() * 0.9); lf.rotateY(rb() * 6.28); const lx = ox + Math.sin(tz) * -h * f, lz = oz + Math.sin(tx) * h * f; lf.translate(lx, by + h * f * Math.cos(tz), lz); leaves.push(lf); }
    }
    // draaipunt aan de voet van het bosje, zodat het als geheel in de wind kan buigen
    const piv = new THREE.Group(); piv.position.set(bx, by, bz); parent.add(piv);
    const sm = new THREE.Mesh(mergeGeometries(stems), new THREE.MeshStandardMaterial({ color: 0x8a9a52, roughness: 0.8 })); sm.castShadow = true; sm.position.set(-bx, -by, -bz); piv.add(sm);
    const lm = new THREE.Mesh(mergeGeometries(leaves), new THREE.MeshStandardMaterial({ color: 0x6f8a3c, roughness: 0.8, side: THREE.DoubleSide })); lm.castShadow = true; lm.position.set(-bx, -by, -bz); piv.add(lm);
    sway.push({ obj: piv, k: 1.7 }); }

  // schapenhek (kastanjehouten paaltjes met draad) achteraan langs de strook
  { const pal = [], rp = rnd(91);
    for (let x = X0 + 0.05; x < X1; x += 0.11) { const h = 0.95 + rp() * 0.12, gg = new THREE.BoxGeometry(0.035, h, 0.025); gg.deleteAttribute('uv'); gg.rotateZ((rp() - 0.5) * 0.06); gg.translate(x, yAt(x, Z1 - 0.1) + h / 2 - 0.05, Z1 - 0.1); pal.push(gg); }
    for (const yy of [0.25, 0.75]) { const gg = new THREE.BoxGeometry(X1 - X0, 0.012, 0.012); gg.deleteAttribute('uv'); gg.translate((X0 + X1) / 2, yAt(2, Z1 - 0.1) + yy, Z1 - 0.115); pal.push(gg); }
    const hm2 = new THREE.Mesh(mergeGeometries(pal), new THREE.MeshStandardMaterial({ color: 0x8a7a66, roughness: 1 })); hm2.castShadow = true; parent.add(hm2); }

  // drie middelhoge struiken: de hoogste beplanting van de strook
  for (const [x, z, h, w, sd, pal] of [[1.0, 12.6, 3.0, 1.6, 3, PAL.green], [3.9, 13.2, 3.3, 1.8, 4, PAL.dark], [6.1, 11.9, 2.8, 1.5, 5, PAL.green]])
    trees.push(tallShrub(x, yAt(x, z) - 0.05, z, h, w, sd, pal, parent, bark));
}
