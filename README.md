# huis3d-dashboard

Home Assistant-kaart (`custom:huis3d-card`): het huis in 3D met kaarten eromheen, plus tabbladen Lichten, Energie, Water, Weer en Zee.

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

## Zonverwachting, kosten en houtkachel
- `solar_forecast` (bovenin `dashboard.json`): sensoren van de Forecast.Solar-integratie. De kaart verdeelt het dagtotaal over de dag met de zonnestand en de bewolking uit de uurverwachting, en zoekt het beste blok van `window_hours` uur (tussen `earliest` en `latest`). Bronnen: `source: fc_tomorrow`, `fc_today` en `wash_best` (chip of kaart; `hide_little: true` verbergt de chip als er minder dan `min_kwh` zon in dat blok zit).
- Energie-tabblad: knop kWh/€ rechtsboven (onthouden per apparaat). Tarieven komen uit de Energie-instellingen van HA (stroom: gemiddelde van normaal en dal), of uit `price_electricity` / `price_gas` op de energiepagina.
- `devices[].energy` + `room`: per verbruiker vandaag, gisteren, deze en vorige maand; apparaten met `room` vormen samen 'Verwarming per kamer'.
- `fireplace` op de energiepagina: `hours` is een History Stats-sensor (tijd 'aan' vandaag, state_class total_increasing), zodat de teller in de langetermijnstatistiek blijft. Besparing = verbruik van `heaters` op hetzelfde uur zonder vuur (gemiddelde van `baseline_days` dagen) min het echte verbruik tijdens het stoken.
- `ir_panels` (bovenaan de config): `{ keuken: sensor.ir_paneel_keuken_vermogen }`. In de binnen-weergave kleurt het IR-paneel warm als het vermogen boven 15 W komt (een switch of climate die aan staat of verwarmt werkt ook).

## Water
- `type: water`: warm water geschat uit het gasverbruik (de ketel stookt alleen tapwater). Liters = m³ gas × 9,77 kWh × rendement ÷ (0,001163 × (gebruikstemp − leidingtemp)).
- `gas_stats` geeft de dagen terug (ook van voor de literteller), `today` is de template-sensor van vandaag; `cold_temp`, `use_temp` en `efficiency` zijn input_numbers die je op het tabblad met −/+ aanpast. `persons` en `shower_lpm` voor per persoon en douchetijd.

## Ruimte
- `type: space`: noorderlichtkans voor Egmond (Kp, OVATION, zonnewind/Bz en bewolking uit de weerverwachting), hemelkaart met Starlinks/ISS, lanceringen (The Space Devs), zichtbare overkomsten (ISS, Tiangong, verse Starlink-treinen), maan, meteorenzwermen en zonnevlammen.
- Alles wordt in de browser opgehaald en per apparaat bewaard (localStorage). CelesTrak levert een set hooguit eens per 2 uur per adres; een tweede apparaat thuis kan dus even op de baangegevens wachten.
- Noorderlicht in het 3D-model: verschijnt 's nachts vanaf ongeveer 20% kans. Voorbeeld forceren: `localStorage.setItem('huis3d-aurora', 80)` (weghalen met `removeItem`). Uitzetten met `aurora: false`.
- Zonnetijdschuif: strook onder de schuif laat zien wanneer de zon op de panelen schijnt (schaduw van dakkapel, schoorsteen, buurhuis en bomen meegerekend). Het buurhuis aan de panelenkant (gespiegeld, direct tegen het onze) staat onzichtbaar in het model en werpt alleen schaduw op de panelen, het dak en de grond.
- Zee: blok Golven (golfhoogte, periode, deining) uit Open-Meteo Marine; `waves: false` om uit te zetten, `wave_latitude`/`wave_longitude` voor een ander punt.

## Wind en zonnepanelen in het 3D-model
- Struiken en het bamboebosje buigen mee met de echte wind: snelheid en vlagen uit `wind_kmh` / `wind_gust` van het Zee-tabblad (anders `wind_speed` / `wind_gust_speed` van de weer-entity), richting uit `wind_bearing`.
- Kleine, verweerde windzak op het dak van het schuurtje: wijst benedenwinds, hangt slap bij windstil en staat recht uit vanaf ~28 km/u.
- Zonnepanelen blijven zwart; bij een goede opbrengst en volle zon trekt er een glinstering over de rij (een paneel in de schaduw glinstert niet).

## Kamers, warmtekaart en media
- Binnen: tik op een kamer (in 3D of op het label) voor een paneel met temperatuur en vocht over 24 uur, verwarming, lampen en media. Instellen per kamer in `rooms`: `temperature`, `humidity`, `climate`, `lights`. Het schuurtje heet daar `berging` en kent ook `door` (deursensor): staat die op `on`, dan draait de schuurdeur in 3D open.
- Bij Binnen gaat het dak van het schuurtje eraf. Wanden, deur en inrichting (stellingkast, koelkast, schappen, tijdritfiets op de trainer) staan in `src/shed.js`.
- Knoppen Warmte en Vocht kleuren de vloeren. Kleurschalen staan in `src/roompanel.js`.
- `media` (bovenin de config): `{ entity, name, room }` per speler; de chip `source: media` opent alle spelers.
- De stekker `keuken_wasmachine` meet de hele stekkerdoos in de keuken en niet de wasmachine; daarom is er geen melding dat de was draait of klaar is.

## Telefoon
- Vegen over het 3D-huis: omhoog/omlaag scrolt de pagina, opzij draait het huis, twee vingers zoomt (alle schermen tot 900 px breed). Naast de ring van de thermostaat scrolt de pagina ook.
- Onder 600 px breed: compacte kamerlabels (naam en temperatuur, bij Vocht de luchtvochtigheid), tekst op Buiten/Binnen en grotere knoppen.
- Staand beeld: `_fitView` in `src/scene.js` kiest de camera-afstand zo dat het huis past, ook tijdens het draaien; `setFree` schuift het huis naar het vrije deel tussen de knoppen en het kamerpaneel.
- Kamerpaneel: aan de bovenrand omhoog vegen maakt het groter, omlaag kleiner en daarna dicht.
