// Windzak op het dak van het schuurtje: klein, verweerd roestrood en grijs gestreept, wijst met de wind mee (benedenwinds)
// en hangt slap bij weinig wind; bij ~28 km/u (15 knopen) staat hij helemaal recht uit.
import * as THREE from 'three';

const SEG = 5, LEN = 0.4, R0 = 0.055, R1 = 0.03;

export function buildWindsock(parent, x, y, z) {
  const root = new THREE.Group(); root.position.set(x, y, z); parent.add(root);
  const metal = new THREE.MeshStandardMaterial({ color: 0x6f7378, metalness: 0.4, roughness: 0.6 });
  const PH = 0.7;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.015, PH, 8), metal);
  pole.position.y = PH / 2; pole.castShadow = true; root.add(pole);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), metal); cap.position.y = PH + 0.02; root.add(cap);
  // draaipunt bovenaan de mast; de zak ligt langs +z
  const yaw = new THREE.Group(); yaw.position.y = PH - 0.02; root.add(yaw);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R0, 0.005, 6, 20), metal); ring.position.z = 0.02; yaw.add(ring);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 6), metal); arm.rotation.x = Math.PI / 2; arm.position.z = -0.0; yaw.add(arm);
  const mats = [0xa8694a, 0xb9b3a6].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, side: THREE.DoubleSide }));
  const segs = []; let prev = yaw, z0 = 0.02;
  for (let i = 0; i < SEG; i++) {
    const g = new THREE.Group(); g.position.z = z0; prev.add(g);
    const ra = R0 + (R1 - R0) * (i / SEG), rb = R0 + (R1 - R0) * ((i + 1) / SEG), L = LEN / SEG;
    const geo = new THREE.CylinderGeometry(rb, ra, L, 14, 1, true); geo.rotateX(Math.PI / 2); geo.translate(0, 0, L / 2);
    const m = new THREE.Mesh(geo, mats[i % 2]); m.castShadow = true; g.add(m);
    segs.push(g); prev = g; z0 = L;
  }
  const sock = { root, yaw, segs, ph: Math.random() * 6, droop: 1.2, yawNow: null };
  // dir = benedenwindse richting in de lokale coördinaten van root.parent (x, z), kmh = gemiddelde wind, gf = vlagerigheid 0..1.5
  sock.tick = (t, dt, dir, kmh, gf) => {
    const target = Math.atan2(dir.x, dir.z);
    if (sock.yawNow == null) sock.yawNow = target;
    let d = target - sock.yawNow; d = Math.atan2(Math.sin(d), Math.cos(d));
    // kleine zwaai om de richting (meer bij vlagen), en rustig naar de nieuwe richting draaien
    const wob = (0.05 + 0.12 * gf) * Math.sin(t / 700 + sock.ph) + 0.04 * Math.sin(t / 230 + sock.ph * 2);
    sock.yawNow += d * Math.min(1, dt * 1.5);
    yaw.rotation.y = sock.yawNow + wob * Math.min(1, kmh / 10);
    // vulling: 0 = slap, 1 = recht uit; vlagen blazen hem even voller
    const gust = 1 + gf * 0.35 * Math.max(0, Math.sin(t / 1300 + sock.ph) * Math.sin(t / 470));
    const fill = Math.max(0, Math.min(1, (kmh * gust) / 28));
    const target2 = 1.45 * (1 - fill) * (1 - fill) + 0.03; // totale doorbuiging (rad) over de lengte
    sock.droop += (target2 - sock.droop) * Math.min(1, dt * 2);
    const flap = (0.02 + 0.06 * fill) * Math.min(1, kmh / 8);
    segs.forEach((g, i) => {
      g.rotation.x = (sock.droop / SEG) * (i ? 1 : 1.6) + flap * Math.sin(t / (90 + 40 * i) + i * 1.3 + sock.ph);
      g.rotation.y = flap * 0.6 * Math.sin(t / (130 + 30 * i) + i);
    });
  };
  return sock;
}
