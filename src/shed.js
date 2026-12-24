// Schuurtje van vergrijsd vurenhout (2 x 2 m) tegen de uitbouw aan. Bij 'Binnen' gaan het dak en de bovenkant van de wanden eraf.
// Lokale coördinaten van het huis (gespiegeld in x): lage x = oost (zijpad), hoge x = west (uitbouw), lage z = noord (terras, deur).
import * as THREE from 'three';
import { bake } from './interior.js';
import { buildWindsock } from './windsock.js';

const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85 }, o));
const X0 = 1.555, X1 = 3.555, Z0 = 7.6, Z1 = 9.6, SH = 2.3; // buitenmaten en wandhoogte
const T = 0.06, CUT = 1.05, WCUT = 2.0, FL = 0.1;            // wanddikte, zaaghoogte, hoogte westwand (met schappen), vloer
const DX0 = 2.65, DX1 = 3.45, DH = 2.0;                      // deuropening; scharnier aan de kant van de uitbouw

export function buildShed(parent, plank) {
  const root = new THREE.Group(); parent.add(root);
  const grp = () => { const g = new THREE.Group(); root.add(g); return g; };
  const low = grp(), top = grp(), inner = grp();
  const box = (w, h, d, x, y, z, m, g, cast = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; g.add(o); return o; };
  const wood = (w, h, y0 = 0) => { const t = plank.clone(); t.needsUpdate = true; t.repeat.set(w / 1.2, h / 1.2); t.offset.y = (y0 / 1.2) % 1; return M(0xffffff, { map: t, roughness: 1 }); };
  const cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, blk = M(0x161718, { roughness: 0.6 }), post = M(0x8c877d, { roughness: 1 });

  // ---- wanden: onderste deel blijft staan, bovenste deel hoort bij het dak ----
  const wallX = (x0, x1, z, y0, y1, g) => box(x1 - x0, y1 - y0, T, (x0 + x1) / 2, (y0 + y1) / 2, z, wood(x1 - x0, y1 - y0, y0), g);
  const wallZ = (x, y0, y1, g) => box(T, y1 - y0, Z1 - Z0 - 2 * T, x, (y0 + y1) / 2, cz, wood(Z1 - Z0, y1 - y0, y0), g);
  wallX(X0, DX0 - 0.01, Z0 + T / 2, 0, CUT, low); wallX(X0, DX0 - 0.01, Z0 + T / 2, CUT, SH, top); wallX(DX0, DX1, Z0 + T / 2, DH, SH, top);
  wallX(X0, X1, Z1 - T / 2, 0, CUT, low); wallX(X0, X1, Z1 - T / 2, CUT, SH, top);
  wallZ(X0 + T / 2, 0, CUT, low); wallZ(X0 + T / 2, CUT, SH, top);
  wallZ(X1 - T / 2, 0, WCUT, low); wallZ(X1 - T / 2, WCUT, SH, top);
  // hoekstijl en deurstijlen blijven staan: daar hangt ook het lichtsnoer aan
  box(0.07, SH, 0.07, X0 + 0.005, SH / 2, Z0 + 0.005, post, low); box(X1 - DX1, SH, T + 0.01, (X1 + DX1) / 2, SH / 2, Z0 + T / 2, post, low);
  box(0.05, DH, T + 0.012, DX0 - 0.025, DH / 2, Z0 + T / 2, post, low); box(DX1 - DX0 + 0.05, 0.05, T + 0.012, (DX0 + DX1) / 2 - 0.025, DH + 0.025, Z0 + T / 2, post, low);

  // ---- plat dak: houten boeiboord rondom, zwarte dakbedekking, zinken daktrim ----
  const ov = 0.08, zn = M(0xb9bec2, { metalness: 0.5, roughness: 0.4 });
  box(2 + 2 * ov, 0.16, 2 + 2 * ov, cx, SH + 0.08, cz, wood(2.2, 0.16), top);
  box(2 + 2 * ov + 0.02, 0.03, 2 + 2 * ov + 0.02, cx, SH + 0.175, cz, M(0x1a1b1d, { roughness: 0.85 }), top);
  box(2 + 2 * ov + 0.04, 0.025, 0.04, cx, SH + 0.18, Z0 - ov - 0.01, zn, top, false); box(0.04, 0.025, 2 + 2 * ov + 0.04, X0 - ov - 0.01, SH + 0.18, cz, zn, top, false);
  // terraskant: rotan zonnespiegel naast de deur
  const rot = M(0xb59a72, { roughness: 1 }), MX = 2.05, MY = 1.6, MZ = Z0 - 0.03;
  const mr = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 24), rot); mr.position.set(MX, MY, MZ); top.add(mr);
  const gl = new THREE.Mesh(new THREE.CircleGeometry(0.14, 24), M(0x9fb3c0, { metalness: 0.8, roughness: 0.1 })); gl.position.set(MX, MY, MZ - 0.005); gl.rotation.y = Math.PI; top.add(gl);
  for (let k = 0; k < 28; k++) { const a = (k / 28) * Math.PI * 2, l = k % 2 ? 0.14 : 0.2; const sp = box(0.012, l, 0.012, MX + Math.cos(a) * (0.18 + l / 2), MY + Math.sin(a) * (0.18 + l / 2), MZ, rot, top, false); sp.rotation.z = a - Math.PI / 2; }
  // zijpadkant: raam met zwart kozijn en roedes (6 x 2), bakjes op de vensterbank, vergaarbak met regenpijp
  const WZ = 8.67, WY = 1.52, WW = 1.05, WH = 0.62, fx = X0 - 0.03;
  box(0.02, WH, WW, X0 - 0.005, WY, WZ, M(0x3b4148, { roughness: 0.2, metalness: 0.3 }), top, false);
  for (const s of [-1, 1]) { box(0.06, 0.06, WW + 0.12, fx, WY + s * (WH / 2 + 0.03), WZ, blk, top, false); box(0.06, WH, 0.06, fx, WY, WZ + s * (WW / 2 + 0.03), blk, top, false); }
  for (let i = 1; i < 6; i++) box(0.03, WH, 0.02, fx, WY, WZ - WW / 2 + (i * WW) / 6, blk, top, false);
  box(0.032, 0.02, WW, fx, WY, WZ, blk, top, false);
  const bak = M(0x8a6446, { roughness: 1 }); for (const dz of [-0.25, 0.25]) box(0.16, 0.14, 0.46, X0 - 0.11, WY - WH / 2 - 0.02, WZ + dz, bak, top);
  const pvc = M(0xa9adb0, { roughness: 0.5 }); box(0.14, 0.14, 0.2, X0 - 0.08, 2.18, 7.7, pvc, top);
  const rp = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.1, 10), pvc); rp.position.set(X0 - 0.08, 1.05, 7.7); rp.castShadow = true; top.add(rp);

  // ---- zwarte deur, draait naar buiten open ----
  const door = new THREE.Group(); door.position.set(DX1, 0, Z0 - 0.02); root.add(door);
  const W = DX1 - DX0; box(W, DH - 0.02, 0.045, -W / 2, DH / 2, 0, M(0x141414), door);
  for (const s of [-1, 1]) box(0.04, 0.12, 0.04, -W + 0.08, 1.0, s * 0.04, M(0x9a9ea2, { metalness: 0.7 }), door, false);

  furnish(inner, box);
  for (const g of [low, top, inner]) bake(g);
  const windsock = buildWindsock(root, X0 + 0.18, SH + 0.19, Z0 + 0.2); // op de hoek van het dak (terras/zijpad)

  const S = { root, windsock, k: 0, open: false };
  const show = () => { top.visible = windsock.root.visible = !S.open; inner.visible = S.open || S.k > 0.001; };
  S.setOpen = (on) => { S.open = !!on; show(); };                                                // dak eraf
  S.setDoor = (k) => { S.k = k; door.rotation.y = -1.26 * k; show(); };                           // 0 = dicht, 1 = open
  S.setDoor(0);
  return S;
}

// Inrichting: stellingkast en koelkast (oost), schappen (west), tijdritfiets op de Zwift-trainer met het stuur naar het oosten.
function furnish(G, box) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const cyl = (r, h, x, y, z, m, axis = 'y', seg = 18, r2 = r) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), m); o.position.set(x, y, z); if (axis === 'x') o.rotation.z = Math.PI / 2; if (axis === 'z') o.rotation.x = Math.PI / 2; o.castShadow = o.receiveShadow = true; G.add(o); return o; };
  // balk van a naar b: h = hoogte van het profiel (in het vlak van de fiets), d = dikte
  const bar = (a, b, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(a.distanceTo(b), h, d), m); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V(1, 0, 0), b.clone().sub(a).normalize()); o.castShadow = true; G.add(o); return o; };
  const steel = M(0x9da3a8, { metalness: 0.6, roughness: 0.4 }), board = M(0xb98d5c), white = M(0xeef0f1, { roughness: 0.35 }), dark = M(0x1b1c1f, { roughness: 0.6 });
  const cBlue = M(0x3b6ea5), cRed = M(0xb5443a), cGreen = M(0x5c8a4c), cYel = M(0xd9a83a), cGrey = M(0x7c8288), card = M(0xb08a5a, { roughness: 1 });

  box(X1 - X0 - 2 * T, FL, Z1 - Z0 - 2 * T, (X0 + X1) / 2, FL / 2, (Z0 + Z1) / 2, M(0x8d8a84, { roughness: 1 }), G, false); // betonvloer

  // stellingkast tegen de oostwand; bewust niet hoger, anders zit de fiets vanuit de standaardhoek (oost) verstopt
  const RX0 = X0 + T + 0.01, RX1 = RX0 + 0.3, RZ0 = 8.3, RZ1 = 9.52, rx = (RX0 + RX1) / 2, rz = (RZ0 + RZ1) / 2;
  for (const x of [RX0 + 0.015, RX1 - 0.015]) for (const z of [RZ0 + 0.015, RZ1 - 0.015]) box(0.03, 1.2, 0.03, x, FL + 0.6, z, steel, G);
  const lv = [0.1, 0.58, 1.06].map((y) => FL + y);
  for (const y of lv) { box(0.29, 0.02, RZ1 - RZ0 - 0.07, rx, y, rz, board, G); for (const x of [RX0 + 0.012, RX1 - 0.012]) box(0.012, 0.04, RZ1 - RZ0 - 0.065, x, y - 0.012, rz, steel, G, false); }
  const put = (i, z, w, h, d, m) => box(d, h, w, rx, lv[i] + 0.011 + h / 2, z, m, G);
  put(0, 8.55, 0.36, 0.28, 0.25, cGrey); put(0, 8.95, 0.34, 0.24, 0.25, cBlue); put(0, 9.31, 0.28, 0.3, 0.24, card);
  put(1, 8.52, 0.3, 0.2, 0.24, cRed); put(1, 8.52, 0.12, 0.05, 0.04, dark).position.y = lv[1] + 0.235; put(1, 9.24, 0.4, 0.26, 0.25, card);
  for (const [z, m] of [[8.78, white], [8.93, cGreen]]) { cyl(0.065, 0.17, rx, lv[1] + 0.096, z, m); cyl(0.067, 0.012, rx, lv[1] + 0.187, z, steel); }
  put(2, 8.56, 0.38, 0.17, 0.25, cBlue); put(2, 9.0, 0.32, 0.14, 0.24, cYel); for (const z of [9.24, 9.34, 9.43]) cyl(0.035, 0.18, rx, lv[2] + 0.101, z, z === 9.34 ? cRed : white, 'y', 12);

  // koelkast ernaast, aan de kant van de deur (vriesvak boven)
  { const w = 0.55, d = 0.52, h = 1.25, x = X0 + T + 0.02 + d / 2, z = 7.99, f = x + d / 2;
    box(d, h, w, x, FL + h / 2, z, white, G); const seam = M(0xb9bdc0);
    box(0.03, 0.82, w - 0.01, f + 0.017, FL + 0.45, z, white, G); box(0.03, 0.34, w - 0.01, f + 0.017, FL + 1.06, z, white, G); box(0.012, 0.03, w - 0.01, f + 0.004, FL + 0.875, z, seam, G, false);
    box(0.025, 0.3, 0.025, f + 0.045, FL + 0.66, z + 0.22, steel, G); box(0.025, 0.18, 0.025, f + 0.045, FL + 1.02, z + 0.22, steel, G); }

  // schappen met spullen aan de westwand (boven de fiets)
  const sx = X1 - T - 0.125;
  for (const y of [1.3, 1.68]) { box(0.24, 0.022, 1.5, sx, y, 8.75, board, G); for (const z of [8.15, 8.75, 9.35]) { box(0.2, 0.015, 0.02, sx + 0.015, y - 0.018, z, steel, G, false); box(0.015, 0.14, 0.02, sx + 0.115, y - 0.08, z, steel, G, false); } }
  const on = (y, z, w, h, d, m) => box(d, h, w, sx, y + 0.011 + h / 2, z, m, G);
  on(1.3, 8.2, 0.3, 0.2, 0.2, cGreen); for (const [z, m] of [[8.45, cRed], [8.56, white], [8.67, cYel]]) cyl(0.045, 0.16, sx, 1.391, z, m, 'y', 14); on(1.3, 8.95, 0.34, 0.16, 0.2, cGrey); on(1.3, 9.3, 0.22, 0.24, 0.2, card);
  on(1.68, 8.24, 0.34, 0.2, 0.2, card); on(1.68, 8.66, 0.36, 0.14, 0.2, cBlue);
  { const hm = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0xf2f3f4, { roughness: 0.3 })); hm.scale.set(0.8, 0.95, 1.25); hm.position.set(sx, 1.692, 9.12); hm.castShadow = true; G.add(hm); } // fietshelm
  cyl(0.05, 0.2, sx, 1.791, 9.4, cGreen, 'y', 14);

  // ---- tijdritfiets op de Zwift-trainer; z = Z, stuur naar het oosten (lage x) ----
  { const Z = 8.62, Y = FL + 0.012, wr = 0.33, axY = Y + wr + 0.01;
    box(1.62, 0.012, 0.66, 2.68, FL + 0.006, Z, M(0x202226, { roughness: 1 }), G, false); // trainingsmat
    const fr = M(0x24262b, { roughness: 0.3, metalness: 0.35 }), acc = M(0xd8402f, { roughness: 0.35 }), rub = M(0x101113, { roughness: 0.9 }), carbon = M(0x17181b, { roughness: 0.35, metalness: 0.2, side: THREE.DoubleSide });
    const F = V(2.29, axY, Z), R = V(3.23, axY, Z), BB = V(2.84, Y + 0.27, Z), ST = V(2.965, Y + 0.76, Z), HT = V(2.49, Y + 0.8, Z), HB = V(2.445, Y + 0.65, Z);
    // voorwiel met hoge velg, op een blokje
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(wr - 0.012, 0.013, 8, 48), rub); tyre.position.copy(F); tyre.castShadow = true; G.add(tyre);
    const rim = new THREE.Mesh(new THREE.RingGeometry(wr - 0.1, wr - 0.012, 48), carbon); rim.position.copy(F); rim.castShadow = true; G.add(rim);
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI; bar(V(F.x - Math.cos(a) * 0.235, F.y - Math.sin(a) * 0.235, Z), V(F.x + Math.cos(a) * 0.235, F.y + Math.sin(a) * 0.235, Z), 0.004, 0.004, steel); }
    cyl(0.018, 0.1, F.x, F.y, Z, steel, 'z', 12); box(0.24, 0.03, 0.12, F.x, Y + 0.004, Z, dark, G);
    // frame: aerodynamische, platte buizen
    for (const s of [-1, 1]) { bar(V(F.x, F.y, Z + s * 0.045), V(HB.x, HB.y, Z + s * 0.03), 0.045, 0.012, fr); bar(V(BB.x, BB.y, Z + s * 0.03), V(R.x, R.y, Z + s * 0.055), 0.03, 0.014, fr); bar(V(2.925, Y + 0.6, Z + s * 0.018), V(R.x, R.y, Z + s * 0.055), 0.028, 0.012, fr); }
    bar(HB, HT, 0.07, 0.045, fr); bar(HB.clone().add(V(0, 0.02, 0)), BB, 0.085, 0.04, fr); bar(HT.clone().add(V(0, -0.03, 0)), V(2.945, Y + 0.72, Z), 0.045, 0.036, fr);
    bar(BB, ST, 0.08, 0.034, fr); bar(ST, V(2.99, Y + 0.93, Z), 0.05, 0.024, fr); bar(V(2.53, Y + 0.6, Z), V(2.68, Y + 0.45, Z), 0.05, 0.043, acc);
    // zadel
    { const sd = box(0.25, 0.035, 0.1, 2.97, Y + 0.955, Z, rub, G); sd.rotation.z = -0.04; box(0.1, 0.03, 0.05, 2.83, Y + 0.952, Z, rub, G); }
    // basisstuur met twee ligstuurtjes en armsteunen
    cyl(0.013, 0.4, 2.44, Y + 0.84, Z, dark, 'z', 10); bar(V(2.5, Y + 0.84, Z), V(2.43, Y + 0.84, Z), 0.05, 0.05, dark);
    for (const s of [-1, 1]) { bar(V(2.44, Y + 0.84, Z + s * 0.2), V(2.32, Y + 0.835, Z + s * 0.2), 0.024, 0.024, rub); bar(V(2.52, Y + 0.9, Z + s * 0.06), V(2.21, Y + 0.93, Z + s * 0.05), 0.022, 0.022, dark); bar(V(2.21, Y + 0.93, Z + s * 0.05), V(2.15, Y + 0.99, Z + s * 0.05), 0.022, 0.022, rub);
      box(0.1, 0.02, 0.08, 2.5, Y + 0.925, Z + s * 0.085, rub, G); box(0.02, 0.07, 0.02, 2.47, Y + 0.875, Z + s * 0.06, dark, G); }
    // crank, kettingblad, pedalen en ketting
    cyl(0.1, 0.006, BB.x, BB.y, Z + 0.055, dark, 'z', 28); cyl(0.022, 0.13, BB.x, BB.y, Z, steel, 'z', 12);
    for (const s of [-1, 1]) { const e = V(BB.x - s * 0.14, BB.y - s * 0.09, Z + s * 0.075); bar(V(BB.x, BB.y, Z + s * 0.075), e, 0.026, 0.012, dark); box(0.08, 0.016, 0.06, e.x, e.y, Z + s * 0.115, rub, G); }
    bar(V(BB.x, BB.y + 0.098, Z + 0.055), V(R.x, R.y + 0.045, Z + 0.055), 0.008, 0.006, steel); bar(V(BB.x, BB.y - 0.098, Z + 0.055), V(R.x, R.y - 0.045, Z + 0.055), 0.008, 0.006, steel);
    // trainer in plaats van het achterwiel: vliegwiel, huis en uitgeklapte poten
    cyl(0.045, 0.04, R.x, R.y, Z + 0.055, steel, 'z', 20); cyl(0.15, 0.07, R.x, R.y - 0.03, Z - 0.1, dark, 'z', 32); cyl(0.105, 0.075, R.x, R.y - 0.03, Z - 0.1, M(0xf26a21, { roughness: 0.4 }), 'z', 28);
    box(0.14, 0.26, 0.07, R.x, Y + 0.18, Z - 0.02, dark, G); box(0.1, 0.05, 0.66, R.x + 0.06, Y + 0.03, Z, dark, G); box(0.3, 0.05, 0.08, R.x - 0.1, Y + 0.03, Z, dark, G); }
}
