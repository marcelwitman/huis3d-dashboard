// Interieur voor de opengewerkte 'binnen'-weergave: vloeren, wanden, trap en inrichting per kamer.
// Ingericht naar de foto's van binnen (alleen vaste inrichting en meubels, geen losse spullen).
// Lokale coördinaten van het huis in meter: x 0 = oostgevel (zijpad), x 5,88 = gedeelde muur (west),
// z 0 = voorgevel (straat), z 4,27 = achtergevel; de uitbouw (keuken + badkamer) loopt tot z 9,6.
// Binnenwanden op de verdieping zijn op ~1 m 'doorgezaagd' zodat je van bovenaf in de kamers kijkt.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8 }, o));
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// canvas-texture; elke aanroep een eigen texture zodat de herhaling per vlak kan verschillen
function ctex(w, h, draw, ru = 1, rv = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ru, rv); t.anisotropy = 4; return t;
}
const TM = (map, o = {}) => M(0xffffff, Object.assign({ map }, o));

// ---------- textures ----------
// laminaat / planken (1 texture = 2 x 2 m)
const plankDraw = (base, seed) => (g, w, h) => {
  const r = rnd(seed), rows = 11, rh = h / rows;
  for (let i = 0; i < rows; i++) {
    let x = -r() * 200;
    while (x < w) { const len = 140 + r() * 160, k = 0.94 + r() * 0.1; g.fillStyle = `rgb(${base[0] * k | 0},${base[1] * k | 0},${base[2] * k | 0})`; g.fillRect(x, i * rh, len, rh);
      for (let n = 0; n < 4; n++) { g.strokeStyle = `rgba(110,95,80,${0.04 + r() * 0.06})`; g.beginPath(); const y = i * rh + r() * rh; g.moveTo(x, y); g.bezierCurveTo(x + len / 3, y + 2, x + len * 0.66, y - 2, x + len, y); g.stroke(); }
      g.fillStyle = 'rgba(90,80,70,.35)'; g.fillRect(x, i * rh, 1.5, rh); x += len; }
    g.fillStyle = 'rgba(90,80,70,.4)'; g.fillRect(0, i * rh, w, 1.2);
  }
};
// visgraat (verdieping): zigzag-kolommen van korte planken (1 texture = 1 m)
const herringDraw = (g, w, h) => {
  g.fillStyle = '#dcc8a8'; g.fillRect(0, 0, w, h); const r = rnd(5), P = 32, s = 12;
  for (let c = 0; c < w / P; c++) for (let y = -P; y < h + P; y += s) {
    const k = 0.92 + r() * 0.12, d = c % 2 ? 1 : -1, x0 = c * P;
    g.fillStyle = `rgb(${222 * k | 0},${202 * k | 0},${170 * k | 0})`;
    g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + P, y + d * P * 0.5); g.lineTo(x0 + P, y + d * P * 0.5 + s); g.lineTo(x0, y + s); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(140,115,85,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + P, y + d * P * 0.5); g.stroke();
  }
};
// houtnerf in de lengte (balken, meubels)
const grainDraw = (base, seed, knots = 0, k = 1) => (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rnd(seed);
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${r() < 0.5 ? '60,40,25' : '255,235,200'},${(0.05 + r() * 0.1) * k})`; g.lineWidth = 0.5 + r() * 1.5; g.beginPath(); const y = r() * h; g.moveTo(0, y); g.bezierCurveTo(w / 3, y + (r() - 0.5) * 8, (2 * w) / 3, y + (r() - 0.5) * 8, w, y + (r() - 0.5) * 4); g.stroke(); }
  for (let k = 0; k < knots; k++) { g.fillStyle = 'rgba(70,40,20,.5)'; g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 4, 1.5 + r() * 2, 0, 0, 7); g.fill(); }
};
// witte schrootjes (verticale V-groeven), ~15 cm per schroot bij herhaling 1 per 1,2 m
const panelDraw = (g, w, h) => { g.fillStyle = '#f2f0ea'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += w / 8) { g.fillStyle = 'rgba(150,150,145,.55)'; g.fillRect(x, 0, 1.5, h); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x + 1.5, 0, 1, h); } };
// plafondschroten (begane grond)
const ceilDraw = (g, w, h) => { g.fillStyle = '#e9e8de'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += h / 10) { g.fillStyle = 'rgba(150,150,140,.5)'; g.fillRect(0, y, w, 1.2); } };
// kalkstuc: gebroken wit met zachte wolken
const limeDraw = (base, seed) => (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rnd(seed);
  for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,250' : '170,160,145'},.07)`; g.beginPath(); g.ellipse(r() * w, r() * h, 10 + r() * 40, 6 + r() * 25, r() * 3, 0, 7); g.fill(); }
};
// Marokkaanse cementtegels: crème met grijsgroene ster en roestrode ruitjes
const tileDraw = (g, w) => {
  const s = w / 2;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const x = i * s, y = j * s, cx = x + s / 2, cy = y + s / 2;
    g.fillStyle = '#e6dac4'; g.fillRect(x, y, s, s);
    g.fillStyle = '#9b4b3a'; for (const [px, py] of [[x, y], [x + s, y], [x, y + s], [x + s, y + s]]) { g.beginPath(); g.moveTo(px, py - s * 0.22); g.lineTo(px + s * 0.22, py); g.lineTo(px, py + s * 0.22); g.lineTo(px - s * 0.22, py); g.fill(); }
    g.fillStyle = '#7f8b82'; g.beginPath(); for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, rr = k % 2 ? s * 0.2 : s * 0.34; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fill();
    g.fillStyle = '#e6dac4'; g.beginPath(); g.arc(cx, cy, s * 0.09, 0, 7); g.fill();
    g.strokeStyle = 'rgba(120,110,95,.5)'; g.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
  }
};
// berber vloerkleed: roze met paarse ruiten, donkere rand
const berberDraw = (g, w, h) => {
  g.fillStyle = '#e7bfae'; g.fillRect(0, 0, w, h); const b = 14, r = rnd(14);
  for (let k = 0; k < 1500; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,240,235' : '170,120,120'},.25)`; g.fillRect(r() * w, r() * h, 1.5, 1.5); } // hoogpolig
  g.fillStyle = '#6d4c86'; g.fillRect(0, 0, w, b); g.fillRect(0, h - b, w, b); g.fillRect(0, 0, b, h); g.fillRect(w - b, 0, b, h);
  g.fillStyle = '#c98fa0'; g.fillRect(b, b, w - 2 * b, 4); g.fillRect(b, h - b - 4, w - 2 * b, 4);
  const cw = (w - 2 * b) / 6, ch = (h - 2 * b) / 4;
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
    const cx = b + (i + 0.5) * cw, cy = b + (j + 0.5) * ch;
    g.strokeStyle = '#7a5a9a'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - ch / 2); g.lineTo(cx + cw / 2, cy); g.lineTo(cx, cy + ch / 2); g.lineTo(cx - cw / 2, cy); g.closePath(); g.stroke();
    g.fillStyle = (i + j) % 2 ? '#b7a2d6' : '#9a6fb0'; g.beginPath(); g.moveTo(cx, cy - ch / 4); g.lineTo(cx + cw / 4, cy); g.lineTo(cx, cy + ch / 4); g.lineTo(cx - cw / 4, cy); g.closePath(); g.fill();
    g.fillStyle = '#5b3a2e'; g.fillRect(cx - 2, cy - 2, 4, 4);
  }
};
// perzisch loperkleed in de keuken: blauwgrijs met lichte rand en medaillons
const persianDraw = (g, w, h) => {
  g.fillStyle = '#6c7884'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b9c0c2'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.lineWidth = 2; g.strokeRect(18, 18, w - 36, h - 36);
  g.fillStyle = 'rgba(200,205,205,.55)'; for (const y of [h * 0.25, h * 0.5, h * 0.75]) { g.beginPath(); g.ellipse(w / 2, y, w * 0.22, h * 0.07, 0, 0, 7); g.fill(); }
  const r = rnd(3); for (let k = 0; k < 120; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '190,196,198' : '60,68,78'},.45)`; g.beginPath(); g.ellipse(24 + r() * (w - 48), 24 + r() * (h - 48), 2 + r() * 4, 2 + r() * 4, 0, 0, 7); g.fill(); }
};
// bamboe rolgordijn: horizontale latjes
const bambooDraw = (g, w, h) => { const r = rnd(8); for (let y = 0; y < h; y += 4) { const k = 0.85 + r() * 0.25; g.fillStyle = `rgb(${176 * k | 0},${136 * k | 0},${92 * k | 0})`; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(70,50,30,.5)'; g.fillRect(0, y + 3, w, 1); } g.fillStyle = 'rgba(60,40,25,.6)'; for (const x of [w * 0.2, w * 0.8]) g.fillRect(x, 0, 2, h); };
// plisségordijn (deur naar de hal)
const pleatDraw = (g, w, h) => { for (let y = 0; y < h; y += 6) { g.fillStyle = '#f7f5f0'; g.fillRect(0, y, w, 3); g.fillStyle = '#dedad2'; g.fillRect(0, y + 3, w, 3); } };
// witgeschilderde baksteen (keukenmuur)
const brickDraw = (g, w, h) => {
  g.fillStyle = '#e6e1d8'; g.fillRect(0, 0, w, h); const r = rnd(44), bh = 14, bw = 46;
  for (let row = 0; row < h / bh; row++) for (let i = -1; i < w / bw + 1; i++) {
    const x = i * bw + (row % 2 ? bw / 2 : 0), k = r();
    g.fillStyle = k < 0.55 ? `rgb(${205 + r() * 25 | 0},${170 + r() * 25 | 0},${150 + r() * 20 | 0})` : `rgb(${225 + r() * 20 | 0},${215 + r() * 20 | 0},${205 + r() * 15 | 0})`;
    g.fillRect(x + 1.5, row * bh + 1.5, bw - 3, bh - 3);
  }
};
// tegels: crème wand (4 x 4 per texture), gevlekt grijze vloer, witte tegeltjes (spatwand)
const gridTileDraw = (base, line) => (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 1.5; for (let x = 0; x <= w; x += w / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += h / 4) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } };
const floorTileDraw = (g, w, h) => { g.fillStyle = '#b4b0a8'; g.fillRect(0, 0, w, h); const r = rnd(12); for (let k = 0; k < 70; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '230,226,218' : '110,106,100'},.55)`; g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 9, 2 + r() * 5, r() * 3, 0, 7); g.fill(); } g.strokeStyle = 'rgba(80,78,74,.7)'; for (let x = 0; x <= w; x += w / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += h / 4) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } };
// stoffen
const noiseDraw = (base, a, b, n, seed, sz = 1.6) => (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rnd(seed); for (let k = 0; k < n; k++) { g.fillStyle = r() < 0.5 ? a : b; g.beginPath(); g.arc(r() * w, r() * h, sz * (0.5 + r()), 0, 7); g.fill(); } };
// gemarmerd bordeaux/crème (eetkamerstoelen)
const batikDraw = (g, w, h) => { g.fillStyle = '#e9d9c6'; g.fillRect(0, 0, w, h); const r = rnd(31); for (let k = 0; k < 60; k++) { g.strokeStyle = `rgba(${130 + r() * 40 | 0},${40 + r() * 30 | 0},${40 + r() * 20 | 0},.75)`; g.lineWidth = 2 + r() * 4; g.beginPath(); let x = r() * w, y = r() * h; g.moveTo(x, y); for (let s = 0; s < 4; s++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); } };
// grijs/crème bloemmotief (kussens eethoek)
const floralDraw = (g, w, h) => { g.fillStyle = '#d9d3c8'; g.fillRect(0, 0, w, h); const r = rnd(17); for (let k = 0; k < 40; k++) { const x = r() * w, y = r() * h; g.fillStyle = 'rgba(90,85,80,.55)'; for (let p = 0; p < 5; p++) { const a = (p / 5) * 7; g.beginPath(); g.ellipse(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4, 2, a, 0, 7); g.fill(); } g.fillStyle = 'rgba(150,120,100,.6)'; g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); } };
// kelim-stof (lampenkap): horizontale banden
const kilimDraw = (g, w, h) => { const cols = ['#2f5d63', '#c9a54a', '#a1453b', '#e8dfcc', '#3f6b45', '#6e8f93', '#2a2b4a']; let y = 0, i = 0; while (y < h) { const bh = 6 + (i * 7) % 12; g.fillStyle = cols[i % cols.length]; g.fillRect(0, y, w, bh); if (i % 3 === 0) { g.fillStyle = '#e8dfcc'; for (let x = 0; x < w; x += 12) { g.beginPath(); g.moveTo(x, y + bh); g.lineTo(x + 6, y); g.lineTo(x + 12, y + bh); g.fill(); } } y += bh; i++; } };
// rotan vlechtwerk met openingen (hanglampen)
const rattanDraw = (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#c69c62'; g.lineWidth = 3; for (let x = -h; x < w + h; x += 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + h, h); g.stroke(); g.beginPath(); g.moveTo(x + h, 0); g.lineTo(x, h); g.stroke(); } g.fillStyle = '#b8894f'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6); };
// donker hout-decor (hoge kast in de woonkamer)
const darkWoodDraw = (g, w, h) => { g.fillStyle = '#5d4f48'; g.fillRect(0, 0, w, h); const r = rnd(66); for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(${r() < 0.5 ? '40,32,28' : '120,105,95'},${0.05 + r() * 0.08})`; g.fillRect(0, y, w, 1); } };

// ---------- geometrie ----------
// blad: lensvorm in het XY-vlak (lengte langs +Y), naar +Z doorbuigend
function leafGeo(len, wid, bend = 0.2, seg = 6) {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(wid, len * 0.45, 0, len); s.quadraticCurveTo(-wid, len * 0.45, 0, 0);
  const g = new THREE.ShapeGeometry(s, seg), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const t = p.getY(i) / len; p.setZ(i, bend * len * t * t + Math.abs(p.getX(i)) * 0.4); }
  g.computeVertexNormals(); return g;
}
// monsterablad: hartvorm met insnijdingen
function monsteraGeo(L) {
  const pts = [], N = 44, cx = 0, cy = L * 0.5, rx = L * 0.47, ry = L * 0.5;
  for (let i = 0; i <= N; i++) {
    const a = -Math.PI / 2 + (i / N) * Math.PI * 2 + 0.12;
    if (i === N) break;
    let x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    const slit = i > 3 && i < N - 3 && i % 4 === 2;
    if (slit) { pts.push([x, y]); pts.push([cx + Math.cos(a) * rx * 0.45, cy + Math.sin(a) * ry * 0.45]); const a2 = a + (Math.PI * 2) / N * 0.6; pts.push([cx + Math.cos(a2) * rx, cy + Math.sin(a2) * ry]); }
    else pts.push([x, y]);
  }
  pts.push([0, L * 0.08]); // hartinsnijding bij de steel
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ShapeGeometry(s, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) / L; p.setZ(i, -x * x * 0.9 + 0.15 * L * y * y); }
  g.computeVertexNormals(); return g;
}
// golvend gordijn: verticaal vlak met plooien (in het XY-vlak)
function drapeGeo(w, h, folds, amp) {
  const g = new THREE.PlaneGeometry(w, h, folds * 6, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / w + 0.5) * folds * Math.PI * 2) * amp);
  g.computeVertexNormals(); return g;
}
// dekbed/stof over een vlak (w x d), randen hangen 'drop' naar beneden; plooien met wat ruis
function clothGeo(w, d, drop, amp, seed, sides = [1, 1, 1, 1]) {
  const W = w + 2 * drop, Dd = d + 2 * drop, g = new THREE.PlaneGeometry(W, Dd, 40, 40); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, r = rnd(seed), ph = [r() * 6, r() * 6, r() * 6];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), z = p.getZ(i), y = 0;
    const ex = Math.abs(x) - w / 2, ez = Math.abs(z) - d / 2;
    const okX = x < 0 ? sides[0] : sides[1], okZ = z < 0 ? sides[2] : sides[3];
    let over = 0;
    if (ex > 0) { if (okX) { over = Math.max(over, ex); x = Math.sign(x) * (w / 2 + ex * 0.12); } else x = Math.sign(x) * w / 2; }
    if (ez > 0) { if (okZ) { over = Math.max(over, ez); z = Math.sign(z) * (d / 2 + ez * 0.12); } else z = Math.sign(z) * d / 2; }
    y = -over + amp * (Math.sin(x * 7 + ph[0]) * Math.sin(z * 5 + ph[1]) + 0.6 * Math.sin((x + z) * 11 + ph[2]));
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return g;
}

// Alle losse meshes per materiaal samenvoegen: veel minder tekenopdrachten (belangrijk op tablet / wandscherm).
export function bake(IN) {
  IN.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(IN.matrixWorld).invert(), buckets = new Map(), done = [];
  IN.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.keep || Array.isArray(o.material)) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    if (!g.attributes.uv || !g.attributes.normal) return;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.clearGroups(); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const key = o.material.uuid + (o.castShadow ? '|s' : '') + (o.receiveShadow ? '|r' : '');
    if (!buckets.has(key)) buckets.set(key, { m: o.material, cast: o.castShadow, recv: o.receiveShadow, geos: [] });
    buckets.get(key).geos.push(g); done.push(o);
  });
  for (const o of done) { o.parent.remove(o); o.geometry.dispose(); }
  for (const b of buckets.values()) {
    const merged = b.geos.length > 1 ? mergeGeometries(b.geos) : b.geos[0];
    for (const g of merged ? [merged] : b.geos) { const mesh = new THREE.Mesh(g, b.m); mesh.castShadow = b.cast; mesh.receiveShadow = b.recv; IN.add(mesh); }
  }
  // lege groepen opruimen
  for (const o of [...IN.children]) if (o.isGroup && !o.children.length) IN.remove(o);
}

export function buildInterior(H, D) {
  // twee lagen: begane grond en verdieping (los te tonen); IN wijst naar de laag die nu wordt opgebouwd
  const ALL = new THREE.Group(); H.add(ALL);
  const GROUND = new THREE.Group(), UPPER = new THREE.Group(); ALL.add(GROUND, UPPER);
  let IN = GROUND;
  const lamps = {}; // ruimte -> [materialen van lampenkappen]
  const put = (o, x, y, z, p = IN, cast = true) => { o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; p.add(o); return o; };
  const box = (w, h, d, x, y, z, m, p = IN, cast = true) => put(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z, p, cast);
  const rbox = (w, h, d, r, x, y, z, m, p = IN) => put(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2) * 0.99), m), x, y, z, p);
  const cyl = (rt, rb, h, x, y, z, m, p = IN, seg = 20) => put(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m), x, y, z, p);
  const lathe = (pts, x, y, z, m, p = IN, seg = 28) => put(new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), seg), m), x, y, z, p);
  const geo = (g, m, x, y, z, p = IN, cast = true) => put(new THREE.Mesh(g, m), x, y, z, p, cast);
  const shade = (room, c = 0xf6ead6, o = {}) => { const m = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7, emissive: 0xffc27a, emissiveIntensity: 0.2 }, o)); (lamps[room] = lamps[room] || []).push(m); return m; };
  // liggend vlak uit een veelhoek (punten [x, z]), bovenkant op hoogte y
  const slab = (pts, y, t, m) => { const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }), m); o.rotation.x = -Math.PI / 2; return put(o, 0, y - t, 0); };
  // buis langs punten
  const tube = (pts, r, m, p = IN) => p.add(Object.assign(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), pts.length * 6, r, 6, false), m), { castShadow: true }));

  const m = {
    floor: TM(ctex(512, 512, plankDraw([198, 191, 181], 21)), { roughness: 0.7 }),
    floorK: TM(ctex(512, 512, plankDraw([214, 196, 168], 22), 1, 2), { roughness: 0.7 }),
    herring: TM(ctex(256, 256, herringDraw), { roughness: 0.7 }),
    white: M(0xf3f2ee, { roughness: 0.55 }), wall: M(0xf4f3ef, { roughness: 0.95 }), cut: M(0x8d877e, { roughness: 1 }),
    sage: M(0xb3baa2, { roughness: 0.85 }), seam: M(0xc9c7bf, { roughness: 0.8 }),
    terra: TM(ctex(256, 256, limeDraw('#b98670', 4)), { roughness: 1 }),
    stair: TM(ctex(128, 128, grainDraw('#2e241e', 3, 0, 0.35)), { roughness: 0.7 }),
    teak: TM(ctex(128, 128, grainDraw('#a8774a', 7)), { roughness: 0.7 }), teakD: M(0x7d5434, { roughness: 0.75 }),
    walnut: TM(ctex(128, 128, grainDraw('#4a3428', 8)), { roughness: 0.55 }), oakTop: TM(ctex(256, 64, grainDraw('#d8b98c', 9)), { roughness: 0.6 }),
    beam: TM(ctex(256, 64, grainDraw('#a9784c', 10, 6)), { roughness: 0.9 }), wood: TM(ctex(128, 64, grainDraw('#a87850', 11)), { roughness: 0.8 }),
    boucle: TM(ctex(128, 128, noiseDraw('#ebe7de', 'rgba(255,255,255,.8)', 'rgba(185,178,165,.6)', 900, 2), 3, 3), { roughness: 1 }),
    batik: TM(ctex(128, 128, batikDraw, 2, 2), { roughness: 1 }), floral: TM(ctex(128, 128, floralDraw, 3, 1), { roughness: 1 }),
    plum: TM(ctex(64, 64, noiseDraw('#6a2f3d', 'rgba(150,80,90,.6)', 'rgba(40,20,25,.5)', 200, 4)), { roughness: 1 }),
    black: M(0x1d1e20, { roughness: 0.5, metalness: 0.3 }), steel: M(0xb9bcc0, { metalness: 0.75, roughness: 0.28 }), brass: M(0xb08d57, { metalness: 0.7, roughness: 0.35 }),
    screen: M(0x101318, { roughness: 0.18, metalness: 0.5 }), glassD: M(0x252c33, { roughness: 0.08, metalness: 0.6 }), plastic: M(0xe9e9e6, { roughness: 0.4 }),
    sky: new THREE.MeshStandardMaterial({ color: 0xcfe0ea, emissive: 0xa9c4d6, emissiveIntensity: 0.25, roughness: 0.1 }),
    frame: TM(ctex(64, 64, grainDraw('#a06d45', 12)), { roughness: 0.6 }),
    linen: M(0xf2ede4, { roughness: 1 }), lilac: TM(ctex(128, 128, noiseDraw('#cfc3d3', 'rgba(255,255,255,.5)', 'rgba(170,160,175,.4)', 500, 6, 1.2), 3, 3), { roughness: 1, side: THREE.DoubleSide }),
    lilac2: M(0xcbc0cd, { roughness: 1 }), curtain: TM(ctex(64, 64, noiseDraw('#9fa59b', 'rgba(255,255,255,.2)', 'rgba(80,85,80,.2)', 200, 5, 1)), { roughness: 1, side: THREE.DoubleSide }),
    leaf: M(0x4f7d3a, { roughness: 0.75, side: THREE.DoubleSide }), leafD: M(0x2f5a2a, { roughness: 0.7, side: THREE.DoubleSide }),
    leafY: M(0x6f9a45, { roughness: 0.8, side: THREE.DoubleSide }), sans: M(0x3f6b3a, { roughness: 0.7, side: THREE.DoubleSide }),
    trunk: TM(ctex(64, 128, noiseDraw('#9b8a6a', 'rgba(70,60,45,.5)', 'rgba(200,190,160,.4)', 300, 3, 1.5)), { roughness: 1 }), stem: M(0x5c7d3a, { roughness: 0.8 }),
    potBlue: M(0x6f8f9a, { roughness: 0.5 }), potWhite: M(0xe8e4dc, { roughness: 0.6 }), potTerra: M(0xb56a45, { roughness: 0.9 }),
    basket: TM(ctex(64, 64, (g, w, h) => { g.fillStyle = '#d9c7a2'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 6) for (let x = (y / 6) % 2 * 4; x < w; x += 8) { g.fillStyle = 'rgba(140,110,70,.5)'; g.fillRect(x, y, 4, 5); } }, 4, 2), { roughness: 1 }),
    tileW: TM(ctex(128, 128, gridTileDraw('#efe6cf', 'rgba(120,110,95,.6)')), { roughness: 0.35 }),
    tileS: TM(ctex(128, 128, gridTileDraw('#f6f5f1', 'rgba(170,170,165,.8)'), 2, 2), { roughness: 0.3 }),
    tileF: TM(ctex(128, 128, floorTileDraw, 3, 2), { roughness: 0.6 }),
  };
  const lime = (ru = 1, rv = 1) => TM(ctex(256, 256, limeDraw('#e7e1d5', 9), ru, rv), { roughness: 1 });
  const panel = (ru, rv = 1) => TM(ctex(256, 256, panelDraw, ru, rv), { roughness: 0.7 });
  const tw = (u, v) => TM(ctex(128, 128, gridTileDraw('#efe6cf', 'rgba(120,110,95,.6)'), u / 0.6, v / 0.6), { roughness: 0.35 });
  const bamboo = (rv = 1) => TM(ctex(128, 128, bambooDraw, 1, rv), { roughness: 1 });

  const F0 = 0.1, F1 = 2.75, FU = F1 + 0.03; // vloerhoogte beneden, verdiepingsvloer (ruw / afgewerkt)
  const CEIL = F1 - 0.22;                      // onderkant van de verdiepingsvloer = plafond beneden
  const CUT = 1.05;                            // hoogte waarop de binnenwanden boven zijn doorgezaagd

  // ---------- algemene onderdelen ----------
  // plint langs een wand (van a naar b, punten [x, z]); n = kant van de kamer (+1/-1 langs de normaal)
  const plint = (a, b, y, side, m2 = m.white) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    if (Math.abs(dz) < 1e-6) box(L, 0.07, 0.015, (a[0] + b[0]) / 2, y + 0.035, a[1] + side * 0.0075, m2, IN, false);
    else box(0.015, 0.07, L, a[0] + side * 0.0075, y + 0.035, (a[1] + b[1]) / 2, m2, IN, false);
  };
  // paneeldeur (wit, opdeklijsten); axis 'x' = deur ligt in een wand langs z (normaal = x)
  const door = (x, y, z, w, h, axis, panels = 3, glass = null) => {
    const g = new THREE.Group(); g.position.set(x, y, z); if (axis === 'x') g.rotation.y = Math.PI / 2; IN.add(g);
    box(w, h, 0.04, 0, h / 2, 0, m.white, g);
    if (glass) { box(w - 0.2, h * 0.45, 0.012, 0, h * 0.7, 0.024, glass, g, false); box(w - 0.2, h * 0.45, 0.012, 0, h * 0.7, -0.024, glass, g, false); }
    const ph = (glass ? h * 0.42 : h - 0.2) / panels;
    for (let i = 0; i < panels; i++) for (const s of [-1, 1]) box(w - 0.22, ph - 0.08, 0.01, 0, 0.12 + ph * i + ph / 2, s * 0.024, m.plastic, g, false);
    for (const s of [-1, 1]) { box(0.02, 0.02, 0.1, w / 2 - 0.08, h * 0.48, s * 0.05, m.black, g, false); box(0.06, 0.14, 0.006, w / 2 - 0.08, h * 0.47, s * 0.023, m.black, g, false); }
    return g;
  };
  // kozijn (lijst rond een deuropening) aan één of beide kanten, tot hoogte h (bij een doorgezaagde wand: tot de zaagsnede)
  const casing = (x, y, z, w, h, axis, t, full = true) => {
    const g = new THREE.Group(); g.position.set(x, y, z); if (axis === 'x') g.rotation.y = Math.PI / 2; IN.add(g);
    for (const s of [-1, 1]) { box(0.07, h, t + 0.03, s * (w / 2 + 0.035), h / 2, 0, m.white, g); }
    if (full) box(w + 0.14, 0.07, t + 0.03, 0, h + 0.035, 0, m.white, g);
    return g;
  };

  // ---------- planten (alleen de grote) ----------
  const pot = (x, y, z, r, h, mat) => { lathe([[0, 0], [r * 0.8, 0], [r, h * 0.9], [r * 1.04, h], [r * 0.95, h], [r * 0.9, h * 0.95], [0, h * 0.95]], x, y, z, mat); };
  const rosette = (x, y, z, n, len, wid, mat, seed, droop = 0.9) => {
    const r = rnd(seed);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r() * 0.4, tilt = 0.25 + r() * droop, l = len * (0.7 + r() * 0.5);
      const o = new THREE.Mesh(leafGeo(l, wid, 0.15 + tilt * 0.3), mat); o.rotation.set(tilt, a, 0, 'YXZ'); put(o, x, y, z);
    }
  };
  const yucca = (x, z) => {
    pot(x, F0, z, 0.15, 0.28, m.potBlue); cyl(0.14, 0.14, 0.01, x, F0 + 0.25, z, M(0x4a3a2a, { roughness: 1 }), IN, 16);
    for (const [dx, dz, h, lean] of [[-0.04, 0.02, 1.05, -0.08], [0.04, -0.03, 1.4, 0.06], [0.0, 0.05, 0.75, 0.1]]) {
      const tx = x + dx + lean * h, tz = z + dz;
      tube([[x + dx, F0 + 0.25, z + dz], [x + dx + lean * h * 0.5, F0 + 0.25 + h * 0.5, tz], [tx, F0 + 0.25 + h, tz]], 0.028, m.trunk);
      rosette(tx, F0 + 0.25 + h, tz, 22, 0.42, 0.035, m.leafY, (h * 100) | 0, 1.3);
    }
  };
  const monstera = (x, z, s = 1, seed = 1) => {
    pot(x, F0, z, 0.18 * s, 0.28 * s, m.basket);
    const r = rnd(seed);
    for (let i = 0; i < 11; i++) {
      const a = i * 2.39 + r() * 0.3, reach = (0.25 + r() * 0.35) * s, hgt = (0.45 + r() * 0.65) * s;
      const ex = x + Math.cos(a) * reach, ez = z + Math.sin(a) * reach, ey = F0 + 0.25 * s + hgt;
      tube([[x, F0 + 0.22 * s, z], [x + Math.cos(a) * reach * 0.3, ey - hgt * 0.2, z + Math.sin(a) * reach * 0.3], [ex, ey, ez]], 0.008 * s, m.stem);
      const lf = new THREE.Mesh(monsteraGeo((0.28 + r() * 0.14) * s), i % 3 ? m.leafD : m.leaf);
      lf.rotation.set(-0.5 - r() * 0.6, -a + Math.PI / 2, 0, 'YXZ'); put(lf, ex, ey, ez);
    }
  };
  const sansevieria = (x, y, z, h, seed) => { pot(x, y, z, 0.09, 0.14, m.potBlue); const r = rnd(seed); for (let i = 0; i < 7; i++) { const o = new THREE.Mesh(leafGeo(h * (0.6 + r() * 0.5), 0.035, 0.05), m.sans); o.rotation.set(0.1 + r() * 0.25, r() * 6.28, 0, 'YXZ'); put(o, x + (r() - 0.5) * 0.06, y + 0.13, z + (r() - 0.5) * 0.06); } };

  // ================= BEGANE GROND =================
  // ---------- vloeren ----------
  box(5.6, 0.04, 4.0, 2.94, F0 - 0.02, 2.13, m.floor, IN, false);           // woonkamer, hal en trapruimte
  box(1.95, 0.04, 4.1, 4.78, F0 - 0.02, 6.36, m.floorK, IN, false);         // keuken
  box(1.95, 0.04, 0.95, 4.78, F0 - 0.02, 9.05, m.tileF, IN, false);         // badkamer

  // ---------- verdiepingsvloer met trapgat (x 3,55..5,65 / z 3,15..3,88) ----------
  IN = UPPER; // plafond beneden hoort bij de verdieping: bij 'alleen begane grond' kijk je er van boven in
  const HX0 = 3.55, HX1 = 5.65, HZ0 = 3.15, HZ1 = 3.88;
  const ceilM = TM(ctex(256, 256, ceilDraw, 3, 2), { roughness: 0.95 });
  box(5.88, 0.22, HZ0, 2.94, F1 - 0.11, HZ0 / 2, ceilM);
  box(HX0, 0.22, D - HZ0, HX0 / 2, F1 - 0.11, (HZ0 + D) / 2, ceilM);
  box(5.88 - HX0, 0.22, D - HZ1, (HX0 + 5.88) / 2, F1 - 0.11, (HZ1 + D) / 2, ceilM);
  box(5.88 - HX1, 0.22, HZ1 - HZ0, (HX1 + 5.88) / 2, F1 - 0.11, (HZ0 + HZ1) / 2, ceilM);
  // saliegroene balken onder het plafond (van muur tot muur) en een lijst langs de voorgevel
  for (const z of [0.55, 1.35, 2.15, 2.95]) box(5.6, 0.16, 0.11, 2.94, CEIL - 0.08, z, m.sage);
  box(HX0 - 0.13, 0.16, 0.11, (HX0 + 0.13) / 2, CEIL - 0.08, 3.75, m.sage);
  box(5.6, 0.12, 0.09, 2.94, CEIL - 0.06, 0.18, m.sage, IN, false);
  box(5.6, 0.12, 0.09, 2.94, CEIL - 0.06, 4.08, m.sage, IN, false);
  // trapgat: afwerklijst rondom
  box(HX1 - HX0, 0.22, 0.03, (HX0 + HX1) / 2, F1 - 0.11, HZ0 + 0.004, m.sage, IN, false);

  IN = GROUND;
  // ---------- wanden woonkamer ----------
  // voorgevel binnen: kalkstuc, tussen de ramen een strook cementtegels achter de kachel
  box(4.74, CEIL - F0, 0.02, 2.5, (CEIL + F0) / 2, 0.135, lime(3, 2));
  box(0.56, CEIL - F0, 0.015, 2.34, (CEIL + F0) / 2, 0.15, TM(ctex(128, 128, tileDraw, 1.4, 6)));
  plint([0.13, 0.145], [1.94, 0.145], F0, 1); plint([2.74, 0.145], [4.87, 0.145], F0, 1);
  // ramen (binnenkant): diepe neggen, houten kozijn met draaiend raam en bovenlicht, bamboe rolgordijn op de onderste helft
  const winIn = (x, y, w, h, z, fr = m.frame, blind = 0.45, sill = m.white) => {
    box(w, h, 0.005, x, y, z, m.sky, IN, false);
    for (const s of [-1, 1]) { box(0.08, h + 0.08, 0.06, x + s * (w / 2), y, z + 0.02, fr, IN, false); box(w + 0.08, 0.08, 0.06, x, y + s * (h / 2), z + 0.02, fr, IN, false); }
    box(w, 0.06, 0.05, x, y + h * 0.2, z + 0.02, fr, IN, false);                    // tussendorpel
    box(w - 0.08, 0.035, 0.03, x, y - h / 2 + 0.06, z + 0.04, fr, IN, false); for (const s of [-1, 1]) box(0.035, h * 0.68, 0.03, x + s * (w / 2 - 0.06), y - h * 0.13, z + 0.04, fr, IN, false); // draaiend deel
    box(0.02, 0.1, 0.02, x + w / 2 - 0.1, y - h * 0.05, z + 0.06, m.black, IN, false);   // raamkruk
    for (const s of [-1, 1]) box(0.12, h + 0.1, 0.03, x + s * (w / 2 + 0.06), y, z + 0.06, m.wall, IN, false); // dagkant
    if (blind) { const bh = h * blind; box(w - 0.08, bh, 0.012, x, y - h / 2 + bh / 2 + 0.05, z + 0.075, bamboo(blind * 8), IN, false); box(w - 0.06, 0.025, 0.03, x, y - h / 2 + bh + 0.06, z + 0.075, fr, IN, false); }
    if (sill) box(w + 0.2, 0.035, 0.2, x, y - h / 2 - 0.05, z + 0.08, sill);
  };
  winIn(1.43, 1.6, 1.13, 1.55, 0.155, m.frame, 0.45, null); // geen vensterbank: de tv staat ervoor winIn(3.17, 1.6, 0.96, 1.55, 0.155);
  // achtergevel binnen (in deze weergave laag): witte schrootjes met plint
  box(3.55, 0.9, 0.02, 1.9, F0 + 0.45, 4.125, panel(3));
  plint([0.13, 4.115], [3.68, 4.115], F0, -1);
  // wand naar de keuken (x 3,68..5,88) met doorgang, schrootjes, kozijn
  const DW0 = 3.85, DW1 = 4.6;
  box(DW0 - 3.68, CEIL - F0, 0.14, (DW0 + 3.68) / 2, (CEIL + F0) / 2, 4.2, panel(0.2));
  box(5.755 - DW1, CEIL - F0, 0.14, (DW1 + 5.755) / 2, (CEIL + F0) / 2, 4.2, panel(1));
  box(DW1 - DW0, CEIL - 2.15, 0.14, (DW0 + DW1) / 2, (CEIL + 2.15) / 2, 4.2, m.wall);
  casing((DW0 + DW1) / 2, F0, 4.2, DW1 - DW0, 2.05, 'z', 0.14);
  plint([DW1 + 0.07, 4.13], [5.755, 4.13], F0, -1); plint([DW1 + 0.07, 4.27], [5.755, 4.27], F0, 1);
  // hal: scheidingswand (woonkamerkant kalkstuc) met glasdeur (plissé), achterwand van de hal
  box(0.1, CEIL - F0, 1.55, 4.92, (CEIL + F0) / 2, 0.905, lime(1, 2));
  box(0.1, CEIL - 2.2, 0.85, 4.92, (CEIL + 2.2) / 2, 2.005, lime(0.5, 0.3));
  box(0.96, CEIL - F0, 0.1, 5.4, (CEIL + F0) / 2, 2.43, lime(1, 2));
  door(4.92, F0, 2.0, 0.78, 2.08, 'x', 2, TM(ctex(64, 128, pleatDraw, 1, 4), { roughness: 1 }));
  casing(4.92, F0, 2.0, 0.8, 2.1, 'x', 0.1);
  plint([4.865, 0.13], [4.865, 1.56], F0, -1);
  box(0.24, 0.6, 0.02, 4.86, 1.25, 1.45, m.wall, IN, false); // stucpilaster bij de deur
  // trapruimte: terracotta stuc op de gedeelde muur (ook boven langs het trapgat)
  box(0.02, FU + 1.0 - F0, 1.7, 5.745, (FU + 1.0 + F0) / 2, 3.28, m.terra);
  plint([5.735, 2.48], [5.735, 4.13], F0, -1, m.terra);

  // ---------- trap: open, donker gebeitst, kwartslag onderaan, loopt langs de keukenwand omhoog naar de overloop ----------
  {
    const N = 13, R = (FU - F0) / N, top = (i) => F0 + i * R, T = 0.045;
    const XA = 5.05, XB = 5.75, ZA = 3.18, ZB = 3.88; // hoekvak met de draaitreden
    box(XB - XA, T, 0.33, (XA + XB) / 2, top(1) - T / 2, 2.685, m.stair);
    box(XB - XA, T, 0.33, (XA + XB) / 2, top(2) - T / 2, 3.015, m.stair);
    const p1 = [XB, ZA + (XB - XA) * Math.tan(Math.PI / 6)], p2 = [XA + (ZB - ZA) / Math.tan(Math.PI / 3), ZB];
    slab([[XA, ZA], [XB, ZA], p1], top(3), T, m.stair);
    slab([[XA, ZA], p1, [XB, ZB], p2], top(4), T, m.stair);
    slab([[XA, ZA], p2, [XA, ZB]], top(5), T, m.stair);
    const run = (XA - HX0) / 7;
    for (let k = 6; k <= 12; k++) box(run + 0.03, T, ZB - ZA, XA - (k - 5.5) * run, top(k) - T / 2, (ZA + ZB) / 2, m.stair);
    // trapbomen, trappaal en leuning
    const L = Math.hypot(XA - HX0, top(13) - top(5)), a = Math.atan2(top(13) - top(5), XA - HX0);
    for (const z of [ZA - 0.03, ZB + 0.03]) { const s = box(L + 0.3, 0.24, 0.05, (XA + HX0) / 2 + 0.05, (top(5) + top(13)) / 2 - 0.12, z, m.stair); s.rotation.z = -a; }
    box(0.05, 0.24, 0.75, XB - 0.02, top(2) - 0.05, 2.85, m.stair);
    box(0.05, 0.24, 0.72, XA - 0.02, top(2) - 0.05, 2.85, m.stair);
    box(0.09, 1.95, 0.09, XA, F0 + 0.975, ZA, m.stair); box(0.11, 0.04, 0.11, XA, F0 + 1.97, ZA, m.stair);
    const hl = box(L * 0.8, 0.05, 0.06, XA - (XA - HX0) * 0.4, top(5) + (top(13) - top(5)) * 0.4 + 0.85, ZA - 0.03, m.stair); hl.rotation.z = -a;
    for (let k = 7; k <= 11; k += 2) box(0.03, 0.85, 0.03, XA - (k - 5.5) * run, top(k) + 0.42, ZA - 0.03, m.stair, IN, false); // spijlen
  }

  // ---------- woonkamer ----------
  // berber vloerkleed met franje
  box(2.3, 0.015, 1.6, 2.0, F0 + 0.008, 2.95, TM(ctex(384, 256, berberDraw)), IN, false);
  { const fr = TM(ctex(64, 16, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#f1ede4'; for (let x = 0; x < w; x += 3) g.fillRect(x, 0, 1.5, h); }, 1, 20), { transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });
    for (const x of [0.81, 3.19]) { const o = geo(new THREE.PlaneGeometry(0.08, 1.6), fr, x, F0 + 0.004, 2.95, IN, false); o.rotation.x = -Math.PI / 2; } }
  // bouclé hoekbank: lange kant tegen de zijgevel, chaise langs het tuinraam; losse zit- en rugkussens, lage plint
  { const B = m.boucle, plinth = M(0x6e675e, { roughness: 1 });
    box(0.86, 0.06, 1.9, 0.6, F0 + 0.03, 3.125, plinth); box(1.15, 0.06, 0.86, 1.65, F0 + 0.03, 3.65, plinth);
    rbox(0.9, 0.26, 1.95, 0.06, 0.6, F0 + 0.19, 3.125, B); rbox(1.22, 0.26, 0.9, 0.06, 1.64, F0 + 0.19, 3.65, B);   // onderstel
    rbox(0.9, 0.56, 0.22, 0.09, 0.6, F0 + 0.34, 2.26, B); rbox(0.22, 0.56, 0.9, 0.09, 2.14, F0 + 0.34, 3.65, B);    // armleuningen
    rbox(0.2, 0.62, 1.95, 0.08, 0.25, F0 + 0.37, 3.125, B); rbox(1.9, 0.62, 0.2, 0.08, 1.2, F0 + 0.37, 4.0, B);    // rugframe
    // zitkussens
    for (const [x, z, w, d] of [[0.71, 2.78, 0.66, 0.8], [0.71, 3.53, 0.66, 0.66], [1.4, 3.53, 0.7, 0.66], [1.86, 3.53, 0.32, 0.66]]) rbox(w - 0.02, 0.15, d - 0.02, 0.06, x, F0 + 0.39, z, B);
    // rugkussens, iets achterover
    for (const [x, z, w, d, rx, rz] of [[0.43, 2.76, 0.2, 0.76, 0, -0.12], [0.43, 3.5, 0.2, 0.7, 0, -0.12], [0.8, 3.85, 0.6, 0.2, -0.12, 0], [1.42, 3.85, 0.64, 0.2, -0.12, 0]]) {
      const o = rbox(w, 0.42, d, 0.08, x, F0 + 0.66, z, B); o.rotation.set(rx, 0, rz); } }
  // staande lamp met kelim-kap, houten krukje ernaast, yucca in de hoek
  lathe([[0, 0], [0.14, 0], [0.14, 0.015], [0.03, 0.03], [0, 0.03]], 0.35, F0, 1.62, m.black);
  cyl(0.01, 0.01, 1.38, 0.35, F0 + 0.72, 1.62, m.brass, IN, 8);
  lathe([[0.17, 0], [0.13, 0.26]], 0.35, F0 + 1.36, 1.62, shade('woonkamer', 0xffffff, { map: ctex(256, 64, kilimDraw, 2, 1), side: THREE.DoubleSide }), IN, 32);
  { const st = TM(ctex(64, 64, grainDraw('#6a3a2a', 13)), { roughness: 0.75 }), X = 0.33, Z = 1.98;
    box(0.34, 0.05, 0.34, X, F0 + 0.47, Z, st); box(0.3, 0.06, 0.3, X, F0 + 0.42, Z, st);
    for (const dx of [-0.12, 0.12]) for (const dz of [-0.12, 0.12]) lathe([[0.025, 0], [0.03, 0.05], [0.018, 0.12], [0.03, 0.2], [0.02, 0.3], [0.03, 0.39], [0, 0.39]], X + dx, F0, Z + dz, st, IN, 8);
    for (const dz of [-0.12, 0.12]) box(0.24, 0.025, 0.025, X, F0 + 0.1, Z + dz, st, IN, false); }
  yucca(0.32, 1.12);
  monstera(2.5, 3.45, 1.2, 3);
  // hoge kast (donker houtdecor, twee deuren) tussen tuinraam en keukendoorgang, met vetplanten erop
  { const dw = TM(ctex(128, 256, darkWoodDraw)), X = 3.05, Z = 3.91;
    box(0.6, 1.9, 0.4, X, F0 + 0.95, Z, dw); box(0.004, 1.86, 0.005, X, F0 + 0.95, Z - 0.2, M(0x2a221e), IN, false);
    for (const s of [-1, 1]) { box(0.012, 0.16, 0.012, X + s * 0.04, F0 + 1.05, Z - 0.21, m.brass, IN, false); const h = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.006, 6, 12), m.brass); put(h, X + s * 0.04, F0 + 0.93, Z - 0.21, IN, false); }
    sansevieria(X - 0.15, F0 + 1.9, Z, 0.42, 5); sansevieria(X + 0.12, F0 + 1.9, Z + 0.02, 0.36, 6);
    lathe([[0.07, 0], [0.09, 0.12], [0.08, 0.14], [0, 0.14]], X + 0.25, F0 + 1.9, Z, m.basket, IN, 12); }
  // teak ladekast onder de trap: drie laden boven, deur met paneel onder, op korte pootjes
  { const X = 4.86, Z = 3.92, f = Z - 0.215;
    box(0.54, 0.03, 0.44, X, F0 + 1.135, Z, m.teak); box(0.5, 1.02, 0.4, X, F0 + 0.6, Z, m.teak);
    for (const dx of [-0.23, 0.23]) for (const dz of [-0.17, 0.17]) box(0.04, 0.09, 0.04, X + dx, F0 + 0.045, Z + dz, m.teakD, IN, false);
    for (let i = 0; i < 3; i++) { const y = F0 + 1.03 - i * 0.13; box(0.44, 0.11, 0.012, X, y, f, m.teak); cyl(0.012, 0.012, 0.02, X, y, f - 0.012, m.teakD, IN, 8).rotation.x = Math.PI / 2; }
    box(0.44, 0.55, 0.012, X, F0 + 0.4, f, m.teak); box(0.34, 0.43, 0.01, X, F0 + 0.4, f - 0.01, m.teakD);
    box(0.015, 0.06, 0.02, X + 0.17, F0 + 0.45, f - 0.02, m.teakD, IN, false); }
  // tv-meubel wit (laag, vier fronten) onder het oostelijke voorraam, tv, soundbar en speakers erop
  { const X = 1.1, Z = 0.35;
    box(1.8, 0.04, 0.4, X, F0 + 0.38, Z, m.white); box(1.8, 0.3, 0.38, X, F0 + 0.21, Z - 0.005, m.white); box(1.76, 0.05, 0.36, X, F0 + 0.03, Z - 0.01, m.seam);
    for (let i = 0; i < 4; i++) box(0.44, 0.32, 0.015, X - 0.675 + i * 0.45, F0 + 0.22, Z + 0.195, m.plastic);
    box(0.95, 0.56, 0.025, X + 0.05, F0 + 0.75, 0.28, m.screen); box(0.93, 0.54, 0.002, X + 0.05, F0 + 0.75, 0.294, M(0x0b0d10, { roughness: 0.1, metalness: 0.2 }), IN, false);
    for (const s of [-1, 1]) { const l = box(0.02, 0.06, 0.14, X + 0.05 + s * 0.4, F0 + 0.43, 0.3, m.black, IN, false); l.rotation.x = 0.3; }
    rbox(0.6, 0.06, 0.08, 0.02, X + 0.05, F0 + 0.43, 0.43, m.black);
    rbox(0.12, 0.2, 0.12, 0.02, X - 0.55, F0 + 0.5, 0.3, m.black); rbox(0.22, 0.34, 0.26, 0.02, X + 0.75, F0 + 0.57, 0.3, m.black);
    for (const [x, r] of [[X - 0.55, 0.035], [X + 0.75, 0.07]]) { const c = cyl(r, r, 0.01, x, F0 + 0.55, 0.3 + (r > 0.05 ? 0.13 : 0.06), M(0x333538), IN, 16); c.rotation.x = Math.PI / 2; } }
  // houtkachel tussen de voorramen op een zwarte plaat, rookkanaal naar het plafond
  { const X = 2.34, Z = 0.38, blk = M(0x1b1c1e, { roughness: 0.55, metalness: 0.4 });
    box(0.85, 0.02, 0.75, X, F0 + 0.01, 0.52, M(0x111214, { roughness: 0.3, metalness: 0.2 }), IN, false);
    for (const dx of [-0.2, 0.2]) box(0.05, 0.06, 0.35, X + dx, F0 + 0.04, Z, blk);
    box(0.5, 0.26, 0.4, X, F0 + 0.2, Z, blk); box(0.44, 0.2, 0.02, X, F0 + 0.2, Z + 0.195, M(0x0c0c0d), IN, false); // houtvak
    for (const [dx, dy] of [[-0.12, 0], [0, 0], [0.12, 0], [-0.06, 0.08], [0.06, 0.08]]) { const l = cyl(0.04, 0.04, 0.36, X + dx, F0 + 0.13 + dy, Z, TM(ctex(32, 32, grainDraw('#8a6040', 20 + (dx * 100 | 0)))), IN, 8); l.rotation.x = Math.PI / 2; }
    box(0.5, 0.5, 0.4, X, F0 + 0.58, Z, blk); box(0.54, 0.025, 0.44, X, F0 + 0.845, Z, blk);
    box(0.42, 0.38, 0.02, X, F0 + 0.58, Z + 0.205, blk); box(0.32, 0.27, 0.01, X, F0 + 0.58, Z + 0.215, m.glassD, IN, false);
    box(0.02, 0.12, 0.03, X + 0.17, F0 + 0.58, Z + 0.23, m.steel, IN, false);
    lathe([[0.11, 0], [0.11, 0.03], [0.08, 0.06], [0.075, 0.06], [0, 0.06]], X, F0 + 0.857, Z, blk);
    cyl(0.075, 0.075, CEIL - F0 - 0.92, X, (CEIL + F0 + 0.92) / 2, Z, blk); cyl(0.09, 0.09, 0.05, X, CEIL - 0.03, Z, blk); }
  const fire = { mat: new THREE.MeshStandardMaterial({ color: 0x2a2522, emissive: 0xff7a1a, emissiveIntensity: 0 }), light: new THREE.PointLight(0xff8a3a, 0, 3.5, 2) };
  { const o = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.22), fire.mat); o.userData.keep = true; o.position.set(2.34, F0 + 0.57, 0.587); IN.add(o); fire.light.position.set(2.34, F0 + 0.55, 0.9); IN.add(fire.light); }
  // eethoek: hoekbank in de hoek bij de hal, ronde donkere tafel, twee gestoffeerde stoelen
  { const base = TM(ctex(128, 64, grainDraw('#5a3a28', 14)), { roughness: 0.75 }), FL = m.floral;
    box(1.85, 0.4, 0.46, 3.93, F0 + 0.2, 0.37, base); box(0.46, 0.4, 0.95, 4.63, F0 + 0.2, 1.08, base);
    for (let i = 0; i < 6; i++) { const c = cyl(0.04, 0.04, 0.012, 3.1 + i * 0.3, F0 + 0.03, 0.6, M(0x3e281c), IN, 12); c.rotation.x = Math.PI / 2; } // geschulpte onderrand
    rbox(1.4, 0.12, 0.46, 0.05, 3.7, F0 + 0.46, 0.37, FL); rbox(0.46, 0.12, 1.4, 0.05, 4.63, F0 + 0.46, 0.85, FL);
    rbox(1.3, 0.42, 0.13, 0.06, 3.72, F0 + 0.73, 0.2, FL).rotation.x = -0.08; rbox(0.13, 0.42, 1.0, 0.06, 4.8, F0 + 0.73, 0.95, FL).rotation.z = 0.08;
    rbox(0.38, 0.34, 0.13, 0.07, 4.55, F0 + 0.72, 0.28, m.plum).rotation.y = 0.6;
    // ronde tafel: dik blad, zarge, vier schuine taps toelopende poten
    cyl(0.5, 0.49, 0.035, 3.85, F0 + 0.745, 1.15, m.walnut, IN, 40); cyl(0.42, 0.42, 0.07, 3.85, F0 + 0.69, 1.15, m.walnut, IN, 32);
    for (const a of [0.785, 2.356, 3.927, 5.498]) { const dx = Math.cos(a) * 0.3, dz = Math.sin(a) * 0.3; const l = cyl(0.025, 0.016, 0.72, 3.85 + dx * 1.08, F0 + 0.36, 1.15 + dz * 1.08, m.walnut, IN, 8); l.rotation.set(dz * 0.3, 0, -dx * 0.3); }
    // vintage stoelen: gestoffeerde zitting, gebogen gestoffeerde rug, schuine poten
    const chair = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, F0, z); g.rotation.y = ry; IN.add(g);
      rbox(0.44, 0.07, 0.42, 0.03, 0, 0.45, 0, m.walnut, g); rbox(0.44, 0.07, 0.42, 0.035, 0, 0.5, -0.01, m.batik, g);
      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.32, 16, 1, true, -0.42, 0.84), m.batik); back.position.set(0, 0.8, -0.35); back.material.side = THREE.DoubleSide; g.add(back); back.castShadow = true;
      const bf = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.015, 6, 16, 0.88), m.walnut); bf.rotation.set(Math.PI / 2, 0, Math.PI / 2 - 0.44); bf.position.set(0, 0.97, -0.35); g.add(bf);
      for (const [dx, dz] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) { const l = box(0.032, 0.47, 0.032, dx * 1.08, 0.23, dz * 1.08, m.walnut, g); l.rotation.set(dz * 0.3, 0, -dx * 0.3); }
      for (const s of [-1, 1]) { const p = box(0.03, 0.5, 0.03, s * 0.2, 0.72, 0.19, m.walnut, g); p.rotation.x = 0.18; }
      box(0.36, 0.02, 0.02, 0, 0.18, 0, m.walnut, g, false); };
    chair(3.55, 1.85, 0.3); chair(3.0, 1.2, -1.3); }
  // hal: deurmat en plafondlamp
  box(0.6, 0.015, 0.45, 5.4, F0 + 0.008, 0.45, TM(ctex(64, 64, noiseDraw('#8a7a62', 'rgba(60,50,40,.5)', 'rgba(170,150,120,.5)', 300, 9, 1))), IN, false);
  lathe([[0.13, 0], [0.13, 0.05], [0, 0.05]], 5.4, CEIL - 0.06, 1.2, shade('entree'));

  // ---------- keuken (uitbouw) ----------
  // westmuur: witgeschilderde baksteen; wand naar de badkamer met paneeldeur
  box(0.02, 2.45, 4.18, 5.745, F0 + 1.225, 6.36, TM(ctex(256, 256, brickDraw, 3, 2.2)));
  box(4.25 - 3.805, 2.45, 0.1, (4.25 + 3.805) / 2, F0 + 1.225, 8.5, m.wall);
  box(5.755 - 4.95, 2.45, 0.1, (5.755 + 4.95) / 2, F0 + 1.225, 8.5, m.wall);
  box(0.7, 0.4, 0.1, 4.6, F0 + 2.25, 8.5, m.wall);
  door(4.6, F0, 8.5, 0.68, 2.03, 'z', 3); casing(4.6, F0, 8.5, 0.7, 2.05, 'z', 0.1);
  plint([3.805, 8.445], [4.22, 8.445], F0, -1); plint([3.805, 4.33], [DW0 - 0.04, 4.33], F0, 1);
  // aanrecht langs de tuinkant: witte kastjes met kaderfronten en koperen knoppen, houten blad, spoelbak onder het raam
  { const cab = M(0xf1efe7, { roughness: 0.5 }), FX = 4.405, z0 = 5.5, z1 = 8.1;
    box(0.58, 0.76, z1 - z0, 4.095, F0 + 0.48, (z0 + z1) / 2, cab); box(0.52, 0.1, z1 - z0, 4.07, F0 + 0.05, (z0 + z1) / 2, m.black);
    // fronten: [z-begin, breedte, aantal laden boven (0 = alleen deur), helemaal laden?]
    const fronts = [[5.5, 0.5, 3], [6.0, 0.6, 1], [6.6, 0.6, 0], [7.2, 0.45, 1], [7.65, 0.45, 1]];
    for (const [fz, fw, n] of fronts) {
      const zc = fz + fw / 2, parts = n === 3 ? [[0.2, 0.62], [0.24, 0.4], [0.28, 0.13]] : n === 1 ? [[0.16, 0.7], [0.56, 0.32]] : [[0.72, 0.42]];
      for (const [h, yc] of parts) {
        box(0.02, h - 0.01, fw - 0.01, FX + 0.01, F0 + yc + 0.08, zc, cab);
        box(0.012, h - 0.09, fw - 0.09, FX + 0.018, F0 + yc + 0.08, zc, M(0xe8e6dd, { roughness: 0.5 }), IN, false);
        const k = h < 0.3 ? cyl(0.014, 0.01, 0.03, FX + 0.035, F0 + yc + 0.08 + h * 0.15, zc, m.brass, IN, 10) : cyl(0.014, 0.01, 0.03, FX + 0.035, F0 + yc + 0.08 + h * 0.35, zc + fw * 0.35, m.brass, IN, 10);
        k.rotation.z = Math.PI / 2;
      }
    }
    box(0.64, 0.04, z1 - z0 + 0.02, 4.11, F0 + 0.88, (z0 + z1) / 2, m.oakTop);
    box(0.44, 0.025, 0.58, 4.1, F0 + 0.905, 6.72, m.steel, IN, false); box(0.36, 0.02, 0.48, 4.1, F0 + 0.915, 6.72, M(0x8d9094, { metalness: 0.7, roughness: 0.4 }), IN, false);
    tube([[3.86, F0 + 0.9, 6.72], [3.86, F0 + 1.2, 6.72], [3.9, F0 + 1.26, 6.72], [4.02, F0 + 1.2, 6.72]], 0.013, m.steel);
    box(0.06, 0.02, 0.02, 3.88, F0 + 0.95, 6.66, m.steel, IN, false);
    // open bovenkastje aan het eind (open naar de keuken)
    const UX = 3.97, UZ = 7.75, UY = F0 + 1.75;
    box(0.33, 0.6, 0.02, UX, UY, UZ - 0.365, cab); box(0.33, 0.6, 0.02, UX, UY, UZ + 0.365, cab);
    for (const y of [-0.29, 0, 0.29]) box(0.33, 0.02, 0.73, UX, UY + y, UZ, cab);
    box(0.02, 0.6, 0.73, 3.815, UY, UZ, cab); box(0.02, 0.6, 0.02, UX + 0.15, UY, UZ, cab, IN, false);
    box(0.02, 0.03, 0.5, 3.82, F0 + 1.3, 7.4, m.black, IN, false); } // messenmagneet
  // oven met kookplaat bij de badkamerdeur, tegeltjes, afzuigkap en plank erboven
  { const X = 5.3, Z = 8.15, cab = M(0xf3f2ee, { roughness: 0.5 });
    box(0.6, 0.84, 0.58, X, F0 + 0.46, Z, cab); box(0.56, 0.08, 0.52, X, F0 + 0.04, Z + 0.02, m.black);
    box(0.56, 0.12, 0.02, X, F0 + 0.79, Z - 0.3, m.black); box(0.56, 0.5, 0.02, X, F0 + 0.43, Z - 0.3, m.black);
    box(0.4, 0.25, 0.005, X, F0 + 0.41, Z - 0.312, m.glassD, IN, false); box(0.44, 0.02, 0.03, X, F0 + 0.64, Z - 0.33, m.steel, IN, false);
    for (const dx of [-0.2, -0.13, 0.13, 0.2]) { const k = cyl(0.015, 0.015, 0.02, X + dx, F0 + 0.79, Z - 0.315, m.steel, IN, 10); k.rotation.x = Math.PI / 2; }
    box(0.64, 0.04, 0.62, X, F0 + 0.9, Z, m.oakTop); box(0.52, 0.01, 0.5, X, F0 + 0.925, Z, M(0x111214, { roughness: 0.15, metalness: 0.3 }), IN, false);
    for (const [dx, dz, r] of [[-0.12, -0.1, 0.08], [0.12, -0.1, 0.06], [-0.12, 0.12, 0.06], [0.12, 0.12, 0.08]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.004, 4, 24), M(0x55585c)); t.rotation.x = Math.PI / 2; put(t, X + dx, F0 + 0.932, Z + dz, IN, false); }
    box(0.66, 0.62, 0.015, X, F0 + 1.23, 8.44, m.tileS, IN, false);
    box(0.56, 0.08, 0.38, X, F0 + 1.58, 8.26, m.white); box(0.5, 0.01, 0.3, X, F0 + 1.535, 8.26, M(0x9a9da1, { metalness: 0.6 }), IN, false);
    box(0.7, 0.03, 0.26, X, F0 + 1.8, 8.32, m.white); for (const s of [-1, 1]) box(0.02, 0.1, 0.18, X + s * 0.3, F0 + 1.74, 8.36, m.white, IN, false);
    box(0.02, 2.2, 0.62, 4.98, F0 + 1.1, Z, m.wall); }  // zijwandje van de nis
  // nis bij de doorgang: open planken en een kast met wasmachine en koelkastje; cv-ketel met leidingen op de bakstenen muur
  const washer = (x, z, face) => { // face: richting van de voorkant ('z' = +z, 'x' = -x)
    rbox(0.6, 0.85, 0.58, 0.02, x, F0 + 0.425, z, m.white);
    const fx = face === 'z' ? x : x - 0.31, fz = face === 'z' ? z + 0.3 : z;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 28), m.steel), gl = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), m.glassD);
    if (face === 'z') { put(ring, fx, F0 + 0.4, fz + 0.01); put(gl, fx, F0 + 0.4, fz + 0.005); }
    else { ring.rotation.y = Math.PI / 2; gl.rotation.y = -Math.PI / 2; put(ring, fx - 0.01, F0 + 0.4, fz); put(gl, fx - 0.005, F0 + 0.4, fz); }
    const pnl = face === 'z' ? box(0.56, 0.1, 0.01, fx, F0 + 0.76, fz + 0.002, m.plastic, IN, false) : box(0.01, 0.1, 0.56, fx - 0.002, F0 + 0.76, fz, m.plastic, IN, false);
    const knob = cyl(0.03, 0.03, 0.02, face === 'z' ? fx + 0.18 : fx - 0.01, F0 + 0.76, face === 'z' ? fz + 0.01 : fz + 0.18, m.steel, IN, 14); knob.rotation[face === 'z' ? 'x' : 'z'] = Math.PI / 2;
    return pnl;
  };
  // open schapjes naast de doorgang, daarnaast tegen de bakstenen muur de kast met wasmachine en koelkastje erop
  { const C = 5.4, S = 4.89;
    washer(C, 4.6, 'z');
    box(0.66, 0.03, 0.6, C, F0 + 0.865, 4.6, m.wood);
    rbox(0.55, 0.85, 0.55, 0.02, C, F0 + 1.31, 4.58, m.white); box(0.53, 0.004, 0.02, C, F0 + 1.55, 4.86, m.seam, IN, false); box(0.02, 0.25, 0.025, C - 0.24, F0 + 1.4, 4.87, m.steel, IN, false);
    for (const y of [1.95, 2.25]) box(0.64, 0.025, 0.3, C, F0 + y, 4.43, m.wood);
    box(0.02, 2.3, 0.6, C - 0.33, F0 + 1.15, 4.6, m.white); box(0.02, 2.3, 0.6, C + 0.325, F0 + 1.15, 4.6, m.white); box(0.68, 0.02, 0.6, C, F0 + 2.3, 4.6, m.white);
    for (const y of [0.35, 0.75, 1.15, 1.55, 1.95]) box(0.32, 0.02, 0.4, S, F0 + y, 4.5, m.wood);
    box(0.02, 2.0, 0.4, S - 0.17, F0 + 1.0, 4.5, m.white); }
  { const X = 5.59, Z = 5.15; rbox(0.3, 0.72, 0.42, 0.02, X, F0 + 1.95, Z, m.white); box(0.005, 0.12, 0.2, X - 0.152, F0 + 1.7, Z, m.seam, IN, false);
    for (const dz of [-0.12, -0.04, 0.04, 0.12]) cyl(0.012, 0.012, 0.55, X, F0 + 1.31, Z + dz, dz > 0.1 ? m.brass : m.steel, IN, 6);
    tube([[X, F0 + 2.31, Z - 0.08], [X, F0 + 2.4, Z - 0.08], [X - 0.05, F0 + 2.45, Z - 0.2], [X - 0.05, F0 + 2.45, Z - 0.6]], 0.04, m.white);
    tube([[X, F0 + 2.31, Z + 0.08], [X, F0 + 2.42, Z + 0.08], [X + 0.05, F0 + 2.5, Z + 0.1]], 0.035, m.white); }
  // vrijstaande wasmachine tegen de bakstenen muur
  washer(5.44, 6.35, 'x');
  // loper met franje
  box(0.62, 0.012, 2.3, 4.78, F0 + 0.006, 6.6, TM(ctex(128, 384, persianDraw)), IN, false);
  for (const z of [5.43, 7.77]) box(0.6, 0.006, 0.05, 4.78, F0 + 0.003, z, M(0xd8d4ca), IN, false);
  // IR-paneel aan het plafond (onder het schuine dak), gloeit op als de verwarming aan staat
  const irPanels = {};
  { const k = Math.tan(0.29), X = 4.78, y = 2.817 + (X - 4.7) * k - 0.035;
    const g = new THREE.Group(); g.position.set(X, y, 6.5); g.rotation.z = 0.29; IN.add(g);
    const face = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.6, emissive: 0xff5a1e, emissiveIntensity: 0 });
    box(0.6, 0.025, 1.2, 0, 0, 0, face, g); for (const s of [-1, 1]) { box(0.6, 0.03, 0.015, 0, 0, s * 0.6, m.white, g, false); box(0.015, 0.03, 1.2, s * 0.3, 0, 0, m.white, g, false); }
    box(0.1, 0.01, 0.06, 0.2, -0.017, 0.5, M(0x9a9da1, { metalness: 0.5 }), g, false);
    irPanels.keuken = face; }
  // spotjes aan een rail langs de bakstenen muur
  box(0.03, 0.03, 3.4, 5.72, F0 + 2.32, 6.3, m.white, IN, false);
  for (const z of [5.0, 6.3, 7.6]) { const s = cyl(0.04, 0.05, 0.1, 5.64, F0 + 2.27, z, shade('keuken', 0xffffff)); s.rotation.z = 0.5; box(0.03, 0.05, 0.03, 5.69, F0 + 2.3, z, m.white, IN, false); }

  // ---------- badkamer: douche met gordijn, wc, kacheltje ----------
  box(0.015, 1.4, 0.92, 5.745, F0 + 0.7, 9.0, tw(0.92, 1.4)); box(0.015, 0.95, 0.92, 5.745, F0 + 1.88, 9.0, m.wall, IN, false);
  box(0.75, 1.4, 0.015, 5.35, F0 + 0.7, 8.555, tw(0.75, 1.4)); box(0.44, 1.4, 0.015, 4.03, F0 + 0.7, 8.555, tw(0.44, 1.4));
  box(1.95, 1.4, 0.015, 4.78, F0 + 0.7, 9.465, tw(1.95, 1.4)); box(1.95, 1.05, 0.015, 4.78, F0 + 1.925, 9.465, m.wall, IN, false); // achterwand, volle hoogte
  // oostmuur (tegen het schuurtje): in deze weergave laag doorgezaagd, betegeld aan de binnenkant
  box(0.25, 1.0, 1.0, 3.68, 0.5, 9.04, m.wall); box(0.25, 0.012, 1.0, 3.68, 1.006, 9.04, m.cut, IN, false);
  box(0.015, 0.9, 0.9, 3.8125, F0 + 0.45, 9.015, tw(0.9, 0.9));
  // douche: glijstang, handdouche, slang, thermostaatkraan, afvoerputje, gordijn met plooien
  cyl(0.012, 0.012, 1.1, 5.72, F0 + 1.35, 9.15, m.steel, IN, 8);
  { const hd = lathe([[0, 0], [0.05, 0.005], [0.055, 0.02], [0.015, 0.04], [0.012, 0.18]], 5.64, F0 + 1.86, 9.15, m.steel, IN, 16); hd.rotation.z = -2.4; }
  tube([[5.69, F0 + 0.98, 9.08], [5.6, F0 + 0.6, 9.1], [5.62, F0 + 1.2, 9.12], [5.67, F0 + 1.78, 9.15]], 0.008, m.steel);
  box(0.06, 0.06, 0.28, 5.71, F0 + 0.98, 9.15, m.steel, IN, false); for (const dz of [-0.14, 0.14]) { const k = cyl(0.03, 0.03, 0.05, 5.68, F0 + 0.98, 9.15 + dz, m.steel, IN, 12); k.rotation.z = Math.PI / 2; }
  cyl(0.05, 0.05, 0.004, 5.37, F0 + 0.012, 9.0, m.steel, IN, 16);
  box(0.02, 0.02, 0.9, 5.0, F0 + 2.0, 9.0, m.steel, IN, false);
  { const c = geo(drapeGeo(0.5, 1.85, 4, 0.04), M(0x2a2b2e, { roughness: 1, side: THREE.DoubleSide }), 5.0, F0 + 1.05, 8.82); c.rotation.y = Math.PI / 2; }
  // wc met de rug tegen de muur aan de kant van het schuurtje (oost), duoblok met drukknop, kijkt naar de douche
  { const g = new THREE.Group(); g.position.set(3.815, F0, 8.97); g.rotation.y = Math.PI / 2; IN.add(g);
    lathe([[0.1, 0], [0.115, 0.05], [0.1, 0.18], [0.16, 0.33], [0.175, 0.38], [0, 0.38]], 0, 0, 0.42, m.white, g, 24).scale.set(1, 1, 1.3);
    box(0.24, 0.3, 0.3, 0, 0.15, 0.24, m.white, g);
    lathe([[0.11, 0], [0.185, 0], [0.185, 0.025], [0.11, 0.025]], 0, 0.385, 0.42, m.white, g, 24).scale.set(1, 1, 1.25);
    lathe([[0, 0], [0.18, 0], [0.18, 0.02], [0, 0.03]], 0, 0.41, 0.41, m.white, g, 24).scale.set(1, 1, 1.25);
    rbox(0.38, 0.36, 0.17, 0.03, 0, 0.6, 0.1, m.white, g);
    cyl(0.03, 0.03, 0.012, 0, 0.785, 0.1, m.steel, g, 14); }
  // zwart elektrisch kacheltje naast de wc (rooster aan de voorkant, op twee voetjes)
  { const X = 3.93, Z = 9.31, blk = M(0x161718, { roughness: 0.45, metalness: 0.2 });
    rbox(0.17, 0.4, 0.26, 0.03, X, F0 + 0.25, Z, blk);
    for (let i = 0; i < 7; i++) box(0.01, 0.012, 0.2, X + 0.087, F0 + 0.13 + i * 0.03, Z, M(0x2c2e31), IN, false);
    cyl(0.012, 0.012, 0.01, X + 0.087, F0 + 0.41, Z + 0.08, m.steel, IN, 10).rotation.z = Math.PI / 2;
    for (const dz of [-0.09, 0.09]) box(0.24, 0.03, 0.04, X, F0 + 0.03, Z + dz, blk, IN, false); }
  { const l = lathe([[0.18, 0], [0.17, 0.04], [0, 0.06]], 4.78, F0 + 2.3, 8.56, shade('badkamer', 0xffffff)); l.rotation.x = Math.PI / 2; }
  plint([5.735, 8.55], [5.735, 9.47], F0, -1, m.tileW);

  // ================= VERDIEPING =================
  IN = UPPER;
  // ---------- vloer: visgraat, met het trapgat ----------
  slab([[0.13, 0.13], [5.75, 0.13], [5.75, HZ0], [HX0, HZ0], [HX0, HZ1], [5.75, HZ1], [5.75, 4.13], [0.13, 4.13]], FU, 0.03, m.herring);
  // ---------- dak binnen: wit gestuct westelijk dakvlak met houten spanten ----------
  const ang = Math.atan2(3.4 + 0.25, 2.94 + 0.35), Lr = Math.hypot(3.65, 3.29);
  const roofIn = new THREE.Group(); roofIn.position.set((2.94 + 6.23) / 2, (3.2 - 0.25 + 6.6) / 2 + 0.05, D / 2); roofIn.rotation.z = -ang; IN.add(roofIn);
  const tIn = (x) => -Lr / 2 + ((x - 2.94) / 3.29) * Lr;            // plek langs de helling voor een x-waarde
  const yIn = (x) => 4.675 - Math.tan(ang) * (x - 4.585);             // hoogte onderkant dakvlak (binnen) bij x
  { const t0 = tIn(2.94), t1 = tIn(5.755); box(t1 - t0, 0.02, D - 0.26, (t0 + t1) / 2, -0.1, 0, m.wall, roofIn); }
  // dakraam in de slaapkamer (zelfde plek als buiten): witte dagkanten, kozijn met greep
  { const R = roofIn;
    for (const s of [-1, 1]) { box(0.78, 0.16, 0.02, -0.1, -0.18, 0.27 + s * 0.25, m.wall, R, false); box(0.02, 0.16, 0.5, -0.1 + s * 0.39, -0.18, 0.27, m.wall, R, false); }
    box(0.62, 0.01, 0.36, -0.1, -0.1, 0.27, m.sky, R, false);
    for (const s of [-1, 1]) { box(0.66, 0.03, 0.04, -0.1, -0.11, 0.27 + s * 0.18, m.white, R, false); box(0.04, 0.03, 0.4, -0.1 + s * 0.31, -0.11, 0.27, m.white, R, false); }
    box(0.04, 0.02, 0.2, -0.1 - 0.29, -0.13, 0.27, m.white, R, false); }
  // knieschotten met witte schuifdeuren (om en om iets naar voren) en houten lat (slaapkamer west, kantoor oost)
  const knee = (x, z0, z1) => { const sx = x > 3 ? -1 : 1, n = Math.round((z1 - z0) / 0.73), w = (z1 - z0) / n;
    box(0.04, 1.0, z1 - z0, x, FU + 0.5, (z0 + z1) / 2, m.wall);
    for (let i = 0; i < n; i++) { const zc = z0 + w * (i + 0.5); box(0.02, 0.94, w - 0.01, x + sx * (0.03 + (i % 2) * 0.02), FU + 0.49, zc, m.white); box(0.01, 0.12, 0.03, x + sx * (0.045 + (i % 2) * 0.02), FU + 0.55, zc + (i % 2 ? -1 : 1) * (w / 2 - 0.06), m.seam, IN, false); }
    box(0.09, 0.045, z1 - z0, x + sx * 0.035, FU + 0.98, (z0 + z1) / 2, TM(ctex(128, 16, grainDraw('#d2b48a', 15)), { roughness: 0.7 }));
    box(0.03, 0.02, z1 - z0, x + sx * 0.06, FU + 0.02, (z0 + z1) / 2, m.white, IN, false); };
  knee(5.39, 0.14, 3.1); knee(0.49, 0.65, 4.13);
  // spanten: houten spoor langs het westelijke dakvlak, korbeel en een hanenbalk (afgezaagd waar het oostelijke dakvlak weg is)
  for (const z of [0.75, 3.3]) {
    box(tIn(5.39) - tIn(2.94), 0.16, 0.11, (tIn(5.39) + tIn(2.94)) / 2, -0.19, z - D / 2, m.beam, roofIn);
    box(4.43 - 1.45, 0.18, 0.11, (4.43 + 1.45) / 2, FU + 2.07, z, m.beam);
    box(0.12, 0.2, 0.12, 4.4, FU + 2.07, z, m.beam); // verbinding met het spoor
  }
  // gording (langsbalk) halverwege het westelijke dakvlak
  box(0.14, 0.18, D - 0.3, 4.2 + 0.05, yIn(4.2) - 0.09, D / 2, m.beam);
  // voorgevel binnen (puntgevel): wit gestuct, met het slaapkamerraam en een linnen gordijn
  { const s = new THREE.Shape([[0.13, F1], [5.75, F1], [5.75, yIn(5.75)], [2.94, 6.45], [0.13, yIn(5.75)]].map(([x, y]) => new THREE.Vector2(x, y)));
    const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }), m.wall); o.position.z = 0.125; o.receiveShadow = true; IN.add(o); }
  winIn(2.94, 4.0, 0.6, 1.15, 0.155, m.white, 0.8, m.oakTop);
  { const c = geo(drapeGeo(0.42, 2.3, 4, 0.035), m.curtain, 3.47, FU + 1.2, 0.22); c.castShadow = true; }
  cyl(0.01, 0.01, 1.0, 3.1, FU + 2.38, 0.22, m.black, IN, 8).rotation.z = Math.PI / 2;
  plint([0.13, 0.15], [5.38, 0.15], FU, 1);
  // tussenwanden (doorgezaagd op ~1 m) met donkere zaagsnede, deuropeningen met kozijn, plinten aan beide kanten
  const cutWall = (x0, z0, x1, z1) => { const alongX = z0 === z1, L = alongX ? x1 - x0 : z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    if (alongX) { box(L, CUT, 0.1, cx, FU + CUT / 2, cz, m.wall); box(L, 0.012, 0.1, cx, FU + CUT + 0.006, cz, m.cut, IN, false); plint([x0, z0 - 0.05], [x1, z0 - 0.05], FU, -1); plint([x0, z0 + 0.05], [x1, z0 + 0.05], FU, 1); }
    else { box(0.1, CUT, L, cx, FU + CUT / 2, cz, m.wall); box(0.1, 0.012, L, cx, FU + CUT + 0.006, cz, m.cut, IN, false); plint([x0 - 0.05, z0], [x0 - 0.05, z1], FU, -1); plint([x0 + 0.05, z0], [x0 + 0.05, z1], FU, 1); } };
  cutWall(2.31, 0.13, 2.31, 3.38);        // kantoor | slaapkamer + overloop, deur kantoor z 3,38..4,12
  casing(2.31, FU, 3.75, 0.74, CUT, 'x', 0.1, false);
  cutWall(3.25, 3.12, 5.75, 3.12); cutWall(2.36, 3.12, 2.42, 3.12);        // slaapkamer | trapgat + overloop, deur slaapkamer x 2,42..3,25
  casing(2.835, FU, 3.12, 0.83, CUT, 'z', 0.1, false);
  box(0.25, 0.04, HZ1 - HZ0, HX1 + 0.05, FU + 0.02, (HZ0 + HZ1) / 2, m.sage, IN, false);   // groene rand langs het trapgat
  box(HX1 - HX0, 0.2, 0.03, (HX0 + HX1) / 2, FU + 0.1, HZ0 + 0.0, m.sage, IN, false);

  // ---------- slaapkamer: wit bed met hoofdbord tegen de tussenwand, langs de voorgevel ----------
  { const BX0 = 2.42, BX1 = 4.45, BZ0 = 0.25, BZ1 = 1.7, BZ = (BZ0 + BZ1) / 2, BX = (BX0 + BX1) / 2, W = m.white;
    // hoofdbord: twee panelen in een kader, bovenregel, palen met dopje
    box(0.05, 0.62, BZ1 - BZ0, BX0, FU + 0.62, BZ, W); box(0.07, 0.06, BZ1 - BZ0 + 0.06, BX0, FU + 0.96, BZ, W);
    for (const z of [BZ0 + 0.37, BZ1 - 0.37]) { box(0.012, 0.44, 0.6, BX0 + 0.03, FU + 0.64, z, M(0xe6e5e0), IN, false); box(0.016, 0.03, 0.62, BX0 + 0.032, FU + 0.87, z, W, IN, false); box(0.016, 0.03, 0.62, BX0 + 0.032, FU + 0.41, z, W, IN, false); }
    box(0.03, 0.44, 0.02, BX0 + 0.03, FU + 0.64, BZ, W, IN, false);
    for (const z of [BZ0, BZ1]) { box(0.075, 1.04, 0.075, BX0, FU + 0.52, z, W); box(0.09, 0.025, 0.09, BX0, FU + 1.05, z, W);
      box(0.075, 0.6, 0.075, BX1, FU + 0.3, z, W); box(0.09, 0.025, 0.09, BX1, FU + 0.61, z, W);
      box(BX1 - BX0, 0.16, 0.04, BX, FU + 0.3, z, W); }
    box(0.04, 0.22, BZ1 - BZ0, BX1, FU + 0.42, BZ, W); box(0.04, 0.1, BZ1 - BZ0, BX1, FU + 0.18, BZ, W);
    rbox(1.98, 0.2, 1.4, 0.05, BX, FU + 0.45, BZ, m.linen);                                        // matras met hoeslaken
    const duv = geo(clothGeo(1.55, 1.38, 0.26, 0.018, 4, [0, 1, 1, 1]), m.lilac, BX + 0.2, FU + 0.6, BZ); duv.castShadow = true;  // dekbed
    { const fold = rbox(0.16, 0.08, 1.42, 0.04, BX0 + 0.62, FU + 0.6, BZ, m.lilac); fold.rotation.z = 0.15; }
    for (const z of [BZ - 0.35, BZ + 0.35]) { const p = rbox(0.38, 0.13, 0.6, 0.065, BX0 + 0.28, FU + 0.64, z, m.lilac2); p.rotation.z = 0.35; p.scale.set(1, 1, 0.98); }
    // houten krukje als nachtkastje
    lathe([[0, 0], [0.16, 0], [0.16, 0.03], [0, 0.04]], 2.64, FU + 0.43, 1.98, m.teakD, IN, 20);
    for (let i = 0; i < 3; i++) { const a = i * 2.1; const l = cyl(0.018, 0.022, 0.45, 2.64 + Math.cos(a) * 0.09, FU + 0.215, 1.98 + Math.sin(a) * 0.09, m.teakD, IN, 6); l.rotation.set(Math.sin(a) * 0.18, 0, -Math.cos(a) * 0.18); }
    // rotan hanglamp
    const rat = shade('slaapkamer', 0xffffff, { map: ctex(128, 64, rattanDraw, 3, 1), alphaTest: 0.4, side: THREE.DoubleSide });
    lathe([[0.04, 0.34], [0.13, 0.3], [0.17, 0.18], [0.14, 0.04], [0.09, 0]], 3.8, FU + 1.98, 1.75, rat, IN, 24);
    lathe([[0.03, 0.02], [0.03, 0]], 3.8, FU + 2.32, 1.75, m.black, IN, 12);
    cyl(0.004, 0.004, yIn(3.8) - (FU + 2.34), 3.8, (yIn(3.8) + FU + 2.34) / 2, 1.75, m.black, IN, 6);
    lathe([[0.05, 0], [0.05, 0.03], [0, 0.03]], 3.8, yIn(3.8) - 0.04, 1.75, m.black, IN, 12); }

  // ---------- kantoor (oost, met dakkapel) ----------
  { const F = FU;
    box(0.6, 0.035, 1.5, 1.98, F + 0.74, 2.2, TM(ctex(128, 64, grainDraw('#3a302a', 16)), { roughness: 0.6 }));
    for (const dz of [-0.72, 0.72]) box(0.55, 0.72, 0.03, 1.98, F + 0.36, 2.2 + dz, m.black);
    box(0.02, 0.3, 1.4, 2.24, F + 0.55, 2.2, m.black, IN, false);
    // groot scherm op voet, speaker, toetsenbord
    box(0.035, 0.5, 0.86, 2.12, F + 1.1, 2.35, m.screen); box(0.002, 0.47, 0.83, 2.1, F + 1.1, 2.35, M(0x0b0d10, { roughness: 0.1 }), IN, false);
    box(0.04, 0.22, 0.05, 2.15, F + 0.86, 2.35, m.black); box(0.18, 0.015, 0.22, 2.12, F + 0.765, 2.35, m.black);
    rbox(0.17, 0.25, 0.21, 0.015, 2.06, F + 0.885, 1.66, m.black); { const c = cyl(0.05, 0.05, 0.01, 1.972, F + 0.86, 1.66, M(0x3a3c40), IN, 16); c.rotation.z = Math.PI / 2; }
    rbox(0.14, 0.02, 0.42, 0.008, 1.85, F + 0.77, 2.35, m.black);
    // bureaustoel
    rbox(0.48, 0.08, 0.48, 0.04, 1.35, F + 0.47, 2.3, m.black); { const bk = rbox(0.07, 0.55, 0.44, 0.03, 1.1, F + 0.82, 2.3, m.black); bk.rotation.z = 0.12; }
    cyl(0.025, 0.03, 0.36, 1.35, F + 0.24, 2.3, m.steel, IN, 10);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const l = box(0.28, 0.03, 0.04, 1.35 + Math.cos(a) * 0.14, F + 0.06, 2.3 + Math.sin(a) * 0.14, m.black, IN, false); l.rotation.y = -a; cyl(0.025, 0.025, 0.03, 1.35 + Math.cos(a) * 0.28, F + 0.025, 2.3 + Math.sin(a) * 0.28, m.black, IN, 8); }
    // open witte kledingkast met roede en legplank, ladekast (4 laden) ernaast onder de schuine kant
    const w0 = 1.32, w1 = 2.26, wz = 0.43, wh = 1.85;
    box(w1 - w0, wh, 0.02, (w0 + w1) / 2, F + wh / 2, 0.15, m.white);
    for (const x of [w0, (w0 + w1) / 2, w1]) box(0.02, wh, 0.58, x, F + wh / 2, wz, m.white);
    for (const y of [0.05, wh - 0.01, 1.55]) box(w1 - w0, 0.02, 0.58, (w0 + w1) / 2, F + y, wz, m.white);
    for (const xc of [(w0 + (w0 + w1) / 2) / 2, ((w0 + w1) / 2 + w1) / 2]) { const r = cyl(0.012, 0.012, (w1 - w0) / 2 - 0.04, xc, F + 1.48, wz, m.steel, IN, 8); r.rotation.z = Math.PI / 2; }
    box(0.42, 0.02, 0.56, ((w0 + w1) / 2 + w1) / 2, F + 0.45, wz, m.white);
    box(0.75, 0.9, 0.5, 0.905, F + 0.45, 0.4, m.white);
    for (let i = 0; i < 4; i++) { box(0.72, 0.205, 0.015, 0.905, F + 0.13 + i * 0.215, 0.655, m.plastic); box(0.12, 0.015, 0.02, 0.905, F + 0.2 + i * 0.215, 0.67, m.seam, IN, false); }
    // spotje onder de hanenbalk
    lathe([[0.045, 0], [0.05, 0.08], [0.02, 0.1], [0, 0.1]], 1.75, F + 1.88, 0.75, shade('kantoor', 0x2a2b2e));
    // dakkapel: vensterbank aan de binnenkant
    box(0.3, 0.03, 1.3, 0.62, F + 1.0, 2.4, m.white); }

  // ---------- overloop: lage witte kastjes langs de achtergevel, rotan hanglamp ----------
  box(1.3, 0.6, 0.24, 4.3, FU + 0.3, 4.0, m.white);
  for (let i = 0; i < 3; i++) { box(0.42, 0.56, 0.012, 3.87 + i * 0.43, FU + 0.3, 3.875, m.plastic); box(0.012, 0.08, 0.02, 3.87 + i * 0.43 + 0.16, FU + 0.48, 3.865, m.seam, IN, false); }
  { const rat = shade('overloop', 0xffffff, { map: ctex(128, 64, rattanDraw, 3, 1), alphaTest: 0.4, side: THREE.DoubleSide });
    lathe([[0.05, 0.4], [0.15, 0.36], [0.19, 0.22], [0.17, 0.08], [0.12, 0]], 3.0, FU + 2.05, 3.65, rat, IN, 24);
    cyl(0.004, 0.004, 6.35 - (FU + 2.45), 3.0, (6.35 + FU + 2.45) / 2, 3.65, m.black, IN, 6); }

  bake(GROUND); bake(UPPER);
  ALL.visible = false;
  return { group: ALL, ground: GROUND, upper: UPPER, lamps, fire, irPanels };
}
