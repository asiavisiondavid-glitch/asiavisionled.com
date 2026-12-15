---
source_url: https://asiavisionled.com/blog/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide
target_lang: de
path: /de/blog/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide
source_path: /blog/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide
title: "16-stufige automatische Dimmung, Nachtabsenkung & PWM-Graustufen bei Outdoor-LED-Displays (2026) | Asia Vision LED"
description: "16-stufige Lux-zu-Nit-Dimmkurven für 7.000-cd/m²-Outdoor-LED-Wände, kommunale Nachtabsenkung und 10–16-Bit-Graustufenerhalt mit FM6373/ICN2153."
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Formelle B2B-Übersetzung (Sie-Form) gemäß Glossar. Kaputte HTML-Tabellenzeilen aus dem englischen Original (Stufe 1 und Controller-Zeile) wurden sauber als gültige Markdown-Tabellen wiederhergestellt. Hinweis: Die genannten >=7.000 cd/m² beziehen sich auf die zitierten 240-m²-Outdoor-Grille-/Transparent-Referenzkonfigurationen (Standard-Outdoor-Bereich von Asia Vision: 4.000–5.500 cd/m²)."
---

# 16-stufige automatische Dimmung, Nachtabsenkung & PWM-Graustufen bei Outdoor-LED-Displays (2026)

Eine digitale Außenwerbeanlage (DOOH) oder eine großflächige Gebäudemedienfassade muss alle 24 Stunden zwei gegensätzliche optische Anforderungen erfüllen:

1. **Um 13:00 Uhr bei direkter Sonneneinstrahlung (`80.000 bis 100.000 Lux`)**: Das LED-Display muss **`5.000 bis ≥7.000 cd/m²` (nits)** kalibrierten 6500K-Weißabgleich liefern, damit Inhalte gegenüber dem hellen Tageshimmel nicht verwaschen wirken.
2. **Um 22:00 Uhr bei städtischem Nachtumgebungslicht (`unter 20 Lux`)**: Kommunale Baugenehmigungen und Verkehrssicherheitsbehörden verlangen, dass exakt dasselbe LED-Display auf **`150 bis 350 cd/m²`** abdimmt – also auf lediglich **2,1 % bis 5,0 %** seiner Spitzenleuchtdichte am Tag.

Während eine grundlegende [Übersicht zu Helligkeitssensoren für LED-Displays](https://asiavisionled.com/blog/led-display-brightness-sensor-guide) erklärt, wie eine externe Photodiode die Umgebungsbeleuchtung in Lux misst, erfordert die Planung einer 240-m²-Außenfassade, die kommunale Lichtimmissionsprüfungen ohne sichtbares Farbbanding bei Nacht besteht, drei aufeinander abgestimmte Hardwarespezifikationen:

- **Eine 16-stufige (oder stufenlose 0–100 %) Lux-zu-Nit-Dimmkurve**, umgesetzt über einen `NovaStar VX1000 Pro`- oder `VX16S`-Controller.
- **PWM-Treiber-ICs mit Ghosting-Unterdrückung (`FM6373 / ICN2153`)**, die selbst bei Dimmung auf 4 % Ausgangsleistung eine **10-Bit- bis 16-Bit-Graustufentiefe** und eine **Bildwiederholfrequenz von `≥3.840 Hz` bis `≥7.680 Hz`** aufrechterhalten.
- **Hocheffiziente PFC-Netzteile (`über 90 % Wirkungsgrad` bei `DC 4.5V` oder `5.0V`)**, die die Nachtdimmung direkt in eine **Senkung der laufenden Stromkosten (OPEX) um 55 % bis 70 %** übersetzen.

Auf Basis der verifizierten Outdoor-Spezifikationen von Asia Vision – darunter unsere 240-m²-Architektur-Grille-Serien P10.4 / P15.625 (Beispiel-FOB-China-Port-Grille-Angebote für 240 m², Nov. 2026), unsere 240-m²-Outdoor-Transparent-Druckguss-Serie P3.91–7.82 (`Beispiel-FOB-Transparent-Angebot für 240 m², Nov. 2026`) sowie unsere geschlossenen Cabinet-Serien [D-PRO Series](https://asiavisionled.com/products/d-pro), [S Series](https://asiavisionled.com/products/s-series) und COB EH-PRO Series – bietet dieser Leitfaden den vollständigen Praxisüberblick für 2026 zu automatischer Dimmung und Graustufenqualität bei niedriger Helligkeit.

## 1. Warum 7.000-Nit-Outdoor-LED-Displays ohne mehrstufige Dimmkurve an kommunalen Nachtgrenzwerten scheitern

Bleibt ein für ≥7.000 cd/m² ausgelegtes Outdoor-LED-Display nach Sonnenuntergang auf 100 % oder 50 % Helligkeit, treten zwei Probleme sofort auf:

- **Blendung im Straßenverkehr & Genehmigungsentzug**: Nachts adaptiert das menschliche Auge auf skotopisches/mesopisches Sehen (`1–10 cd/m²` Straßen-Hintergrundleuchtdichte). Eine Werbetafel mit `3.500–7.000 cd/m²` führt zu physiologischer Blendung bei herannahenden Verkehrsteilnehmern und verstößt gegen städtische Lichtimmissionsvorgaben (die nächtliche Leuchtdichten typischerweise auf **`150–300 cd/m²` in gemischten Gewerbe-/Wohngebieten** und **`300–500 cd/m²` in stark beleuchteten Innenstadt- und Unterhaltungszonen** begrenzen).
- **Wärme- und Energieverschwendung**: Der Betrieb einer 240-m²-Wand nahe der Weiß-Spitzenleistung zieht bis zu `800 W/m²` (`192 kW` Gesamtspitzenlast), während eine sauber kalibrierte 16-stufige Dimmkurve die 24-Stunden-Durchschnittsleistung auf **`240–350 W/m²`** (`57,6–84,0 kW` Durchschnitt) senkt.

![Schwarzes 500x500x90mm Outdoor-COB-LED-Cabinet in seitlicher Schrägansicht mit schlankem Druckguss-Aluminiumgehäuse](/blog/images/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide/eh-pro-cob-outdoor-cabinet-side-profile-90mm.jpg)
*Seitenprofil eines EH-PRO 500 × 500 × 90 mm Outdoor-COB-Cabinets für straßenseitige Geschäftsfronten (Asia Vision Produktfoto).*

![Vorder- und Rückseite eines NovaStar LED-Videoprozessors zur Skalierung und Zuordnung von Videosignalen auf LED-Cabinets](/blog/images/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide/novastar-v1260h-processor.jpg)
*Ein NovaStar-Videoprozessor übernimmt Eingangsskalierung und Signalverteilung an die LED-Wand. Prozessor und Treiber-ICs bestimmen gemeinsam die Graustufenleistung bei geringer Helligkeit (Asia Vision Bildarchiv; NovaStar ist ein Partner-Controller-Hersteller).*

## 2. Referenz-Dimmkurve mit 16 Stufen von Umgebungs-Lux zu Nits (Basis: 7.000 cd/m²)

In den technischen Spezifikationen von Asia Vision für `Beispiel-FOB-P10.4-Grille-Angebot für 240 m² (Nov. 2026)` (Outdoor P10.4 Grille) und `Beispiel-FOB-P15.625-Grille-Angebot für 240 m² (Nov. 2026)` (Outdoor P15.625 Grille) bietet das Steuerungssystem eine **16-stufige Helligkeitsregelung (`Brightness Adjustment: 16 levels`)** in Kombination mit `≥7.000 cd/m²` Weißabgleich-Helligkeit und einem `NovaStar VX1000PRO`-Prozessor.

Die folgende Tabelle zeigt, wie Inbetriebnahmeingenieure die 16 diskreten Dimmstufen auf Umgebungsbeleuchtungsstärke (Lux), Ziel-Leuchtdichte (cd/m²), prozentuale Aussteuerung und geschätzte durchschnittliche Videoleistungsaufnahme pro Quadratmeter abbilden (auf Basis der verifizierten `≤800 W/m²` Weiß-Spitzenleistung und `240–350 W/m²` dynamischem Videodurchschnitt):

| Dimmstufe (1–16) | Umgebungsbeleuchtung (Lux am Sensor) | Typische Himmels- / Standortbedingung im Außenbereich | Ziel-Weißabgleich (cd/m² / nits) | % der 7.000-cd/m²-Spitzenleistung | Geschätzte Ø Videoleistung (W/m², 30 % APL) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Stufe 16 (Max.)** | `≥80.000 Lux` | Direkte sommerliche Mittagssonne auf Süd-/Westfassade | **`7.000 cd/m²`** | `100,0 %` | `320 – 350 W/m²` (`≤800 W/m²` bei 100 % Weiß) |
| **Stufe 15** | `60.000 – 79.999 Lux` | Helles klares Tageslicht, hoher Sonnenstand | **`6.300 cd/m²`** | `90,0 %` | `290 – 315 W/m²` |
| **Stufe 14** | `45.000 – 59.999 Lux` | Diesiger Sonnenschein / leichte hohe Bewölkung | **`5.600 cd/m²`** | `80,0 %` | `260 – 285 W/m²` |
| **Stufe 13** | `30.000 – 44.999 Lux` | Helle Bewölkung / verschattete innerstädtische Straßenschlucht | **`4.900 cd/m²`** | `70,0 %` | `230 – 255 W/m²` |
| **Stufe 12** | `20.000 – 29.999 Lux` | Mittelstark bewölkter Tag | **`4.200 cd/m²`** | `60,0 %` | `200 – 225 W/m²` |
| **Stufe 11** | `12.000 – 19.999 Lux` | Stark bewölkt / Schatten am späten Nachmittag | **`3.500 cd/m²`** | `50,0 %` | `175 – 195 W/m²` |
| **Stufe 10** | `7.000 – 11.999 Lux` | Vor Sonnenuntergang / regnerischer Tageshimmel | **`2.800 cd/m²`** | `40,0 %` | `145 – 165 W/m²` |
| **Stufe 9** | `3.500 – 6.999 Lux` | Goldene Stunde / frühe bürgerliche Dämmerung | **`2.100 cd/m²`** | `30,0 %` | `115 – 135 W/m²` |
| **Stufe 8** | `1.500 – 3.499 Lux` | Sonnenuntergang / Stadionflutlicht in der Dämmerung | **`1.540 cd/m²`** | `22,0 %` | `95 – 110 W/m²` |
| **Stufe 7** | `600 – 1.499 Lux` | Bürgerliche Dämmerung / hell beleuchteter Verkehrsknotenpunkt | **`1.050 cd/m²`** | `15,0 %` | `75 – 90 W/m²` |
| **Stufe 6** | `250 – 599 Lux` | Späte Dämmerung / hell beleuchtete Einkaufspromenade | **`700 cd/m²`** | `10,0 %` | `60 – 72 W/m²` |
| **Stufe 5** | `100 – 249 Lux` | Nächtliches Gewerbe- und Unterhaltungsviertel | **`490 cd/m²`** | `7,0 %` | `48 – 58 W/m²` |
| **Stufe 4** | `40 – 99 Lux` | Städtische Hauptverkehrsstraße / Autobahn bei Nacht | **`350 cd/m²`** | `5,0 %` | `42 – 50 W/m²` |
| **Stufe 3 (Nachtabsenkung)** | `15 – 39 Lux` | Kommunale Grenze zwischen Gewerbe- und Wohngebiet | **`245 cd/m²`** | `3,5 %` | `36 – 44 W/m²` |
| **Stufe 2 (Nachtabsenkung)** | `5 – 14 Lux` | Strenge Wohngebiets- / Dark-Sky-Schutzzone | **`175 cd/m²`** | `2,5 %` | `32 – 38 W/m²` |
| **Stufe 1 (Min.)** | `Unter 5 Lux` | Nächtlicher Eco-Standby (`00:00 – 05:00`) | **`120 cd/m²`** | `1,7 %` | `28 – 35 W/m²` |

![Großes Outdoor-LED-Display auf einem öffentlichen Platz bei Tageslicht mit Live-Übertragung, umgeben von Bäumen und Fußgängern](/blog/images/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide/outdoor-led-screen-public-square-daylight.jpg)
*Ein Outdoor-LED-Display auf einem öffentlichen Platz bei vollem Tageslicht. Dieselbe LED-Wand muss mittags klar lesbar bleiben und nachts zur Einhaltung der Grenzwerte abdimmen, ohne Graustufen bei geringer Helligkeit zu verlieren (Asia Vision Referenzarchiv).*

> **Technisches Datendiagramm 1**
>
> ![Datendiagramm der 16-stufigen automatischen Lux-zu-Nit-Dimmkurve von 7.000 nits bei Mittagssonne bis zur nächtlichen Grenzwert-Leuchtdichte](/blog/images/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide-data-chart-1-v1.jpg)
> *Diagramm 1: 16-stufige Referenz-Dimmkurve (Umgebungs-Lux zu Nit) für ein 7.000-cd/m²-Outdoor-LED-Display von direkter Mittagssonne bis zur kommunalen Nachtabsenkung (Asia Vision Daten 2026).*

## 3. Graustufenverlust bei niedriger Helligkeit: Warum die Wahl des Treiber-ICs (`FM6373 / ICN2153`) nachts entscheidend ist

Hier liegt eine typische Falle für Erstkäufer von DOOH-Systemen: **Nahezu jedes Outdoor-LED-Display wirkt bei 100 % Helligkeit (`7.000 nits`) im Werk brillant – doch preisgünstige Systeme brechen optisch ein, sobald sie nachts auf Stufe 3 (`245 nits`, `3,5 %` Helligkeit) heruntergedimmt werden.**

### Was passiert bei einfachen Konstantstrom-Treiber-ICs unter 10 % Helligkeit?

Dimmt ein herkömmlicher Treiber-IC eine LED-Wand von 100 % auf 3,5 %, indem er lediglich das Tastverhältnis der Pulsweitenmodulation (PWM) ohne interne Hochfrequenz-Taktvervielfachung beschneidet, treten drei Effekte auf:

1. **Verlust an Graustufen-Bittiefe**: Der Verlust von 4 bis 5 Bit effektiver PWM-Auflösung reduziert ein 14-Bit-Display (`16.384` Abstufungen pro RGB-Kanal) auf 8 Bit oder 9 Bit (`256 bis 512` Abstufungen). Dunkle Abendhimmel-Verläufe, Hauttöne und Hintergründe von Premiummarken zerfallen in fleckige, abgestufte Farbsprünge (Posterisierung).
2. **Einbruch der Bildwiederholfrequenz & Kameraflimmern**: Werden die PWM-Pulse bei 3,5 % Helligkeit schmaler, sinkt bei günstigen ICs die effektive Bildwiederholfrequenz. Die Folge sind sichtbares Flimmern für das menschliche Auge und starke schwarze Scan-Streifen auf Smartphone-Videos (siehe unseren [Leitfaden zu Kameraflimmern bei LED-Displays](https://asiavisionled.com/blog/led-display-camera-flicker-guide)).
3. **Farbtemperaturverschiebung & Ghosting**: Parasitäre Kapazitäten auf den Zeilen- und Spaltenleitungen der Leiterplatte erzeugen ein schwaches Nachleuchten („Ghosting“) oder verschieben neutrales 6500K-Weiß bei niedrigen Strömen in Richtung Rot- oder Grünstich.

### Wie Asia Vision 10–16-Bit-Graustufen bei Nacht erhält

In unserer `Beispiel-FOB-Transparent-Spezifikation für 240 m² (Nov. 2026)` für das Outdoor-Transparent-System P3.91–7.82 (Druckguss-Aluminium-Cabinet 1.000 × 500 mm) kombiniert Asia Vision `SMD1921`-LEDs von NationStar mit **`FM6373 / ICN2153` PWM-Treiber-ICs inklusive integrierter Ghosting-Unterdrückung, `10–16 Bit` Graustufentiefe und einer Bildwiederholfrequenz von `≥7.680 Hz`**:

| Optische & elektrische Kennzahl | Einfacher Standard-Konstantstrom-IC | Asia Vision Outdoor Grille (240 m² FOB China Port Beispielangebote, Nov. 2026) | Asia Vision Outdoor Transparent (240 m² FOB China Port Beispielangebot, Nov. 2026) |
| :--- | :--- | :--- | :--- |
| **Treiber-IC-Architektur** | Einfacher Konstantstrom-Latch-IC | Hochfrequenz-Outdoor-PWM-IC | **`FM6373 / ICN2153` mit Ghosting-Unterdrückung** |
| **Bildwiederholfrequenz** | `1.920 Hz` (fällt bei niedriger Helligkeit ab) | **`≥3.840 Hz`** (50–60 Hz Bildrate) | **`≥7.680 Hz`** |
| **Graustufen-Bittiefe** | `12–13 Bit` Peak / `8 Bit` bei 5 % Dimmung | `14–16 Bit` über **16 Dimmstufen** | **`10–16 Bit`** gleichmäßiger Erhalt bei niedriger Helligkeit |
| **Weißabgleich-Leuchtdichte** | `5.500–6.500 cd/m²` | **`≥7.000 cd/m²`** | **`≥7.000 nits`** |
| **DC-Spannungsschiene & PFC** | `DC 5.0V` ohne PFC (`~78 %` Wirkungsgrad) | `DC 5.0V` YuanChi Outdoor-Netzteil | **`DC 4.5V ±0.2V`** (`über 90 %` Wirkungsgrad, PFC `100–240 VAC`) |
| **24-Stunden-Ø Leistungsaufnahme** | `380–450 W/m²` | **`≤350 W/m²`** (`≤800 W/m²` Spitzenlast) | **`240 W/m²`** (`800 W/m²` Spitzenlast) |
| **Enthaltener Master-Controller** | Einfache Sendeeinheit | **`NovaStar VX1000PRO`** (`\$1.500` laut PI) | **`NovaStar VX16S`** (`\$3.000` laut PI) |
| **Standard-Werksgarantie** | 1–2 Jahre marktüblich | **3 Jahre** | **3 Jahre** |

## 4. Jährliche Stromkosteneinsparung bei 240 m²: Statische 70 % Helligkeit vs. 16-stufige automatische Dimmung

Automatische Dimmung ist nicht nur eine behördliche Auflage – sie ist der größte Hebel zur Senkung der laufenden Betriebskosten (OPEX) einer großen Außenwerbetafel (zur Netzteilauslegung siehe unseren [Leitfaden zu LED-Netzteilen](https://asiavisionled.com/blog/led-power-supply-guide)).

Vergleichen wir den jährlichen Stromverbrauch einer **240-m²-Außenmedienfassade** bei **18 Betriebsstunden pro Tag (`06:00 bis 24:00 Uhr`, `6.570 Stunden/Jahr`)** und einem gewerblichen Stromtarif von **`\$0,16 / kWh`**:

1. **Szenario A — Unkalibrierte feste 70 % Helligkeit (ohne Lichtsensor)**:
   - Das LED-Display läuft dauerhaft mit hoher Helligkeit bei durchschnittlich **`350 W/m²`** tagsüber und abends.
   - Stündliche Leistungsaufnahme der Wand: `240 m² × 0,350 kW/m² = 84,0 kW`.
   - Jährlicher Energieverbrauch: `84,0 kW × 6.570 Stunden = 551.880 kWh/Jahr`.
   - **Jährliche Stromkosten**: `551.880 kWh × \$0,16 = \$88.300,80 / Jahr`.
2. **Szenario B — 16-stufige automatische Dimmkurve + `DC 4.5V` PFC (`240 m² FOB Transparent- / P10.4-Grille-Beispielangebote, Nov. 2026`)**:
   - **Direkte Sonneneinstrahlung (5 Std./Tag, Stufen 14–16)**: `310 W/m² × 5 Std. = 1,55 kWh/m²/Tag`.
   - **Bewölkt / Morgen / Spätnachmittag (7 Std./Tag, Stufen 9–13)**: `190 W/m² × 7 Std. = 1,33 kWh/m²/Tag`.
   - **Abend & Nachtabsenkung (6 Std./Tag, Stufen 3–6, `245–700 nits`)**: `52 W/m² × 6 Std. = 0,312 kWh/m²/Tag`.
   - **Gewichtete 24-Stunden-Durchschnittsleistung**: `(1,55 + 1,33 + 0,312) kWh ÷ 18 Std. = 0,1773 kW/m²` (**`177,3 W/m²`**).
   - Gewichtete stündliche Wandleistung: `240 m² × 0,1773 kW/m² = 42,55 kW`.
   - Jährlicher Energieverbrauch: `42,55 kW × 6.570 Stunden = 279.554 kWh/Jahr`.
   - **Jährliche Stromkosten**: `279.554 kWh × \$0,16 = \$44.728,64 / Jahr`.
   - **Verifizierte jährliche Netto-OPEX-Einsparung**: **`272.326 kWh/Jahr` eingespart = `\$43.572,16` Einsparung pro Jahr** (`\$130.716` allein innerhalb der **3-jährigen Standardgarantie**).

![Innenansicht eines weißen Outdoor-LED-Cabinets mit geöffnetem Netzteilfach, zwei Netzteilen, grüner HUB-Platine und farbcodierter Verkabelung](/blog/images/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide/d-pro-outdoor-cabinet-interior-power-compartment.jpg)
*Blick in ein D-PRO Outdoor-Cabinet: Das geöffnete Netzteilfach enthält Netzteile, HUB-Platine sowie die Strom- und Signalverkabelung (Asia Vision Produktfoto).*

> **Technisches Datendiagramm 2**
>
> ![Datendiagramm zum Vergleich des jährlichen Stromverbrauchs und der kWh-Einsparungen einer 240-m²-Outdoor-LED-Wand mit 16-stufiger automatischer Dimmung gegenüber fester 70-%-Helligkeit](/blog/images/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide/outdoor-led-16-level-auto-dimming-curfew-pwm-grayscale-guide-data-chart-2-v1.jpg)
> *Diagramm 2: Vergleich des jährlichen Stromverbrauchs und der Energieeinsparung eines 240-m²-Outdoor-LED-Displays bei fester 70-%-Helligkeit versus 16-stufiger automatischer Dimmung (Asia Vision Berechnungsmodell 2026).*

## 5. Regeln für die Inbetriebnahme vor Ort: Dual-Lichtsensoren, Abtastverzögerung & Fallback-Zeitpläne

Bei der Einrichtung der 16-stufigen automatischen Dimmtabelle für eine [D-PRO](https://asiavisionled.com/products/d-pro)-, [S Series](https://asiavisionled.com/products/s-series)- oder Outdoor-Grille-Wand sollten Sie folgende vier technischen Schutzmaßnahmen einhalten:

1. **Lichtsensor abgeschirmt von Eigenstreulicht und Fahrzeugscheinwerfern montieren**: Positionieren Sie den Umgebungslichtsensor oben an der Cabinet-Konstruktion mit derselben Himmelsrichtung wie die LED-Fläche und schützen Sie ihn mit einer `30°`-Blende, sodass vorbeifahrende Fahrzeugscheinwerfer oder benachbarte Leuchtreklamen den Sensor nachts nicht fälschlich auf `5.000 nits` hochregeln.
2. **Abtastintervall von 30 bis 60 Sekunden einstellen**: Der Controller darf nicht augenblicklich auf eine vorbeiziehende Wolke oder einen Blitz reagieren. Konfigurieren Sie die Software NovaStar LCT / VMP so, dass die Lux-Messwerte über **45 bis 60 Sekunden** gemittelt werden, bevor zwischen den 16 Helligkeitsstufen gewechselt wird.
3. **Verbindliche astronomische Zeitplan-Obergrenze programmieren (Fail-Safe-Nachtabsenkung)**: Wird ein Sensorkabel durch Vögel oder Unwetter beschädigt, fällt ein unkonfigurierter Prozessor nachts unter Umständen auf 80 % oder 100 % Helligkeit zurück. Programmieren Sie im `NovaStar VX1000 Pro` / `VX16S` stets eine **verbindliche zeitgesteuerte Obergrenze**, sodass das Display zwischen `20:00 und 06:00 Uhr` unabhängig vom Sensorstatus niemals über **Stufe 4 (`350 cd/m²`) oder Stufe 3 (`245 cd/m²`)** hinausgeht.
4. **Gamma bei niedriger Helligkeit während des 72-Stunden-Burn-in im Werk prüfen**: Fordern Sie im [Werk von Asia Vision in Shenzhen](https://asiavisionled.com/factory) im Rahmen Ihrer Vorversandinspektion einen 10-minütigen Videotest bei **3 % (`~210 nits`), 5 % (`~350 nits`) und 100 % (`≥7.000 nits`)** Helligkeit an, um vor dem Verpacken sicherzustellen, dass im Dunkelbereich keinerlei Farbstich auftritt.

## Häufige Fragen (FAQ)

**F1: Verlängert das nächtliche Abdimmen eines Outdoor-LED-Displays von 7.000 nits auf 250 nits die Lebensdauer von 100.000 Stunden?**
Ja – deutlich. Der Lichtstromrückgang von LEDs und die Alterung der Silikonvergussmasse werden exponentiell von der Sperrschichttemperatur bestimmt. In den Grille-Spezifikationen von Asia Vision (`240 m² FOB P10.4 Grille Beispielangebote, Nov. 2026`) hält die 16-stufige Dimmkurve die Durchschnittsleistung unter `≤350 W/m²` (bzw. `240 W/m²` beim `240 m² FOB Transparent-Beispielangebot, Nov. 2026`), senkt die nächtliche Sperrschichttemperatur um `18 °C bis 25 °C` und unterstützt eine Betriebslebensdauer von 75.000 bis 100.000 Stunden (MTBF ≥5.000 Stunden).

**F2: Warum benötigt unser COB EH-PRO Outdoor-Display nur 3.500 cd/m², während SMD-Werbetafeln 7.000 cd/m² erfordern?**
Die wahrgenommene Tageslichtlesbarkeit hängt vom **Kontrastverhältnis (`Leuchtdichte ÷ reflektiertes Umgebungslicht`)** ab, nicht allein von der reinen Leuchtdichte. Diskrete SMD-LEDs mit hellem Gehäuse reflektieren einen Teil des einfallenden Sonnenlichts und benötigen daher 5.500–7.000+ cd/m², um bei direkter Sonne ein Kontrastverhältnis von 15:1 zu erreichen. Unsere [COB EH-PRO Outdoor Series](https://asiavisionled.com/products/cob-eh-pro) (`P1.5625 / P1.953`, `500 × 500 × 90 mm`, `IP65`) nutzt eine tiefschwarze, matte Flip-Chip-COB-Oberfläche mit einem **Kontrastverhältnis von `≥10.000:1`** und erzielt so bei 3.500 cd/m² eine gestochen scharfe Lesbarkeit im halbüberdachten Außenbereich und unter Vordächern – bei geringerem Stromverbrauch.

**F3: Sind der Lichtsensor und der NovaStar-Controller durch die 3-Jahres-Garantie von Asia Vision abgedeckt?**
Ja. Bei Bestellung als schlüsselfertiges Outdoor-Komplettpaket von Asia Vision (einschließlich unserer [D-PRO, S Series sowie Outdoor-Grille- und Transparent-Wände](https://asiavisionled.com/products/d-pro) mit `NovaStar VX1000PRO` oder `VX16S`) ist die gesamte Signalkette durch unsere **3 Jahre Standardgarantie** abgedeckt und wird bereits während des 72-stündigen Alterungstests im Werk vorkonfiguriert.

## Technische Quellen & Prüfstandards

- Technische Stücklisten (BOMs), Proforma-Rechnungen und Qualitätskontrollprotokolle 2026 von Asia Vision Technology aus dem 5.000 m² großen Werk in Shenzhen ([Werksübersicht](https://asiavisionled.com/factory)).
- Protokoll für den 72-stündigen kontinuierlichen Alterungstest (Burn-in) und die Weißabgleich-Kalibrierung (3 Jahre Standardgarantie).
- Referenzdokumentationen der Partner für Steuerungssysteme und Komponenten: verifizierte Spezifikationen von NovaStar und NationStar.

## Verwandte Produkte & Fachleitfäden von Asia Vision

- [Übersicht zu Helligkeitssensoren für LED-Displays](https://asiavisionled.com/blog/led-display-brightness-sensor-guide)
- [D-PRO Series](https://asiavisionled.com/products/d-pro)
- [S Series](https://asiavisionled.com/products/s-series)
- [Leitfaden zu Kameraflimmern bei LED-Displays](https://asiavisionled.com/blog/led-display-camera-flicker-guide)
- [Leitfaden zu LED-Netzteilen](https://asiavisionled.com/blog/led-power-supply-guide)
- [Werk in Shenzhen](https://asiavisionled.com/factory)

---

**Asia Vision LED Engineering & Solutions Team** — Veröffentlicht von unserem Fertigungs- und Pre-Sales-Engineering-Team in Shenzhen (5.000 m² Werk, 8 IC-Linien und 7 automatisierte SMT-Linien, Reinraum der Klasse 10.000 für COB). Alle Spezifikationen, Leistungsbudgets und Packverhältnisse stammen aus verifizierten Werksstücklisten 2026 und sind durch unsere 3 Jahre Standardgarantie abgesichert.

*Hinweis zu Referenzwerten:* Sämtliche USD/m²-Preisangaben, Verpackungskonfigurationen sowie optischen und elektrischen Werte in diesem Leitfaden und den Diagrammen sind unverbindliche FOB-Referenzwerte ab Werk Shenzhen auf Basis von Beispielkonfigurationen 2026 und stellen kein verbindliches kommerzielles Angebot dar; endgültige Spezifikationen, Verpackungsbedingungen und Preise werden projektbezogen in einer schriftlichen Proforma-Rechnung bestätigt.

---

## Angebot für normgerechte Outdoor-LED-Displays & Leistungsanalyse anfordern

Benötigen Sie Unterlagen für ein kommunales Lichtimmissions-Genehmigungsverfahren oder eine exakte 24-Stunden-kWh-Betriebskostenrechnung für eine geplante Außenwerbetafel oder Medienfassade? [Kontaktieren Sie das Engineering-Team von Asia Vision](https://asiavisionled.com/contact) mit Ihrem Standort, der Wandgröße und den lokalen Nachtgrenzwerten. Wir erstellen ein vollständiges technisches Angebot inklusive 16-stufiger Lux-zu-Nit-Dimmtabelle, FM6373 / ICN2153 Graustufenspezifikation und 3 Jahren Standardgarantie.

[Technisches Angebot anfordern](https://asiavisionled.com/contact) | [Per WhatsApp chatten](https://wa.me/8617276665558)
