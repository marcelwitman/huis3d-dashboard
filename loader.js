// Laadt de nieuwste huis3d-card uit GitHub (via jsDelivr) en ververst het dashboard zodra er een nieuwe versie is.
// Staat in HA als bron (data:-URL), zodat er nooit meer een bestand overgezet hoeft te worden.
const R = 'marcelwitman/huis3d-dashboard', K = 'huis3d-sha';
const latest = async () => {
  const r = await fetch(`https://api.github.com/repos/${R}/commits/main?t=${Math.floor(Date.now() / 60000)}`, { headers: { Accept: 'application/vnd.github.sha' }, cache: 'no-store' });
  if (!r.ok) throw new Error(r.status);
  return (await r.text()).trim();
};
let cur = null;
try { cur = await latest(); localStorage.setItem(K, cur); } catch (e) { cur = localStorage.getItem(K); }
window.HUIS3D_SHA = cur;
window.HUIS3D_BASE = cur ? `https://cdn.jsdelivr.net/gh/${R}@${cur}` : null;
const check = async () => {
  if (document.hidden || location.search.includes('edit=1')) return;
  try { const s = await latest(); window.HUIS3D_CHECK = { at: new Date().toISOString(), same: s === cur }; if (cur && s && s !== cur) location.reload(); }
  catch (e) { window.HUIS3D_CHECK = { at: new Date().toISOString(), error: String(e.message || e) }; }
};
setInterval(check, +(localStorage.getItem('huis3d-poll-ms') || 240000));
document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
try { if (!cur) throw 0; await import(`${window.HUIS3D_BASE}/dist/huis3d-card.js`); }
catch (e) { window.HUIS3D_BASE = null; await import('/local/huis3d-card/huis3d-card.js'); }   // geen internet: lokale kopie
