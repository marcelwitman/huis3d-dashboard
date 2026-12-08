// Zonnestand (naar de formules van SunCalc) en een schatting van de opbrengst bij heldere lucht.
const rad = Math.PI / 180, ecl = rad * 23.4397;
const toDays = (d) => d / 864e5 - 0.5 + 2440588 - 2451545;

export function sunPos(date, lat, lon) {
  const d = toDays(+date), M = rad * (357.5291 + 0.98560028 * d);
  const C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const L = M + C + rad * 102.9372 + Math.PI;
  const dec = Math.asin(Math.sin(0) * Math.cos(ecl) + Math.cos(0) * Math.sin(ecl) * Math.sin(L));
  const ra = Math.atan2(Math.sin(L) * Math.cos(ecl), Math.cos(L));
  const H = rad * (280.16 + 360.9856235 * d) + rad * lon - ra, phi = rad * lat;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  return { alt: alt / rad, az: (((az / rad + 180) % 360) + 360) % 360 };
}

// Vermogen in W bij heldere lucht voor een dakvlak (tilt/azimut in graden, azimut vanaf noord).
export function clearSkyPower(date, o) {
  const { alt, az } = sunPos(date, o.lat, o.lon);
  if (alt <= 0) return 0;
  const AM = 1 / Math.max(Math.sin(alt * rad), 0.05);
  const dni = 1000 * Math.pow(0.7, Math.pow(AM, 0.678));
  const t = o.tilt * rad, pa = o.azimuth * rad;
  const n = [Math.sin(pa) * Math.sin(t), Math.cos(t), -Math.cos(pa) * Math.sin(t)];
  const s = [Math.sin(az * rad) * Math.cos(alt * rad), Math.sin(alt * rad), -Math.cos(az * rad) * Math.cos(alt * rad)];
  const cos = Math.max(0, n[0] * s[0] + n[1] * s[1] + n[2] * s[2]);
  const diffuse = 0.1 * dni * (1 + Math.cos(t)) / 2;
  return Math.max(0, (o.peak * (o.efficiency ?? 0.85) * (dni * cos + diffuse)) / 1000);
}

export function daySeries(day, o, stepMin = 10) {
  const d0 = new Date(day); d0.setHours(0, 0, 0, 0);
  const pts = [];
  for (let m = 0; m <= 1440; m += stepMin) { const t = new Date(+d0 + m * 6e4); pts.push([+t, clearSkyPower(t, o)]); }
  return pts;
}

// kWh tussen begin van de dag en 'until'
export function energy(pts, until = Infinity) {
  let wh = 0;
  for (let i = 1; i < pts.length; i++) {
    if (pts[i][0] > until) break;
    wh += ((pts[i][1] + pts[i - 1][1]) / 2) * ((pts[i][0] - pts[i - 1][0]) / 3600e3);
  }
  return wh / 1000;
}

// Maanstand (SunCalc) + verlicht deel; phase 0 = nieuw, 0.5 = vol
export function moonPos(date, lat, lon) {
  const d = toDays(+date);
  const L = rad * (218.316 + 13.176396 * d), M = rad * (134.963 + 13.064993 * d), F = rad * (93.272 + 13.22935 * d);
  const l = L + rad * 6.289 * Math.sin(M), b = rad * 5.128 * Math.sin(F);
  const ra = Math.atan2(Math.sin(l) * Math.cos(ecl) - Math.tan(b) * Math.sin(ecl), Math.cos(l));
  const dec = Math.asin(Math.sin(b) * Math.cos(ecl) + Math.cos(b) * Math.sin(ecl) * Math.sin(l));
  const H = rad * (280.16 + 360.9856235 * d) + rad * lon - ra, phi = rad * lat;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  const SYN = 29.530588853, p = ((((+date - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % SYN) / SYN + 1) % 1;
  return { alt: alt / rad, az: (((az / rad + 180) % 360) + 360) % 360, phase: p };
}
