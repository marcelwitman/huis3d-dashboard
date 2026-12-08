# huis3d-dashboard

Home Assistant-kaart (`custom:huis3d-card`): het huis in 3D met kaarten eromheen, plus tabbladen Lichten, Energie, Weer en Zee.

## Hoe het bijwerken werkt
- `dist/huis3d-card.js` is de gebouwde kaart (`npm install && npm run build`).
- `dashboard.json` bevat de indeling (kaarten, lampen, ruimtes). Persoonlijke dingen staan hier niet in maar in de HA-config.
- In HA staat `loader.js` als bron (zie `loader.datauri.txt`). Die haalt de nieuwste commit op `main` op via jsDelivr en ververst het dashboard binnen ongeveer 4 minuten na een push (en direct als de app weer op de voorgrond komt).
- Zonder internet valt de loader terug op `/local/huis3d-card/huis3d-card.js` en de laatst bewaarde indeling.

## Kaart in HA
```yaml
type: custom:huis3d-card
remote: true                 # indeling uit dashboard.json
subtitle: ...                # lokale sleutels gaan voor
page_overrides:
  energy: { notes: ... }     # aanvulling per tabblad
```
