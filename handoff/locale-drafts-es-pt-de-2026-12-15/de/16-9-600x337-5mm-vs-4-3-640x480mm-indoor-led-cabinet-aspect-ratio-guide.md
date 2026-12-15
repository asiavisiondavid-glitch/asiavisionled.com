---
title: "600×337,5 mm (16:9) vs. 640×480 mm (4:3) Indoor-LED-Cabinets (2026) | Asia Vision LED"
meta_description: "Vergleich von 600×337,5 mm (16:9 M-PRO & COB CV-PRO) vs. 640×480 mm (4:3 R-PRO) Druckguss-Indoor-LED-Cabinets: native 1080p/4K-Raster, Wandtiefe und Scaler-Berechnung."
slug: 16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide
target_lang: de
path: /de/blog/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide
source_url: https://asiavisionled.com/blog/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Formelle B2B-Übersetzung (Sie) ins Deutsche. Alle Bildpfade auf /blog/images/ umgeschrieben. Autor auf David · Co-Founder (+86-172-7666-5558) vereinheitlicht; Werksangaben (8 IC-Linien + 7 SMT-Linien, Reinraum Class 10,000, 3 Jahre Garantie) bestätigt."
---

# 600×337,5 mm (16:9) vs. 640×480 mm (4:3) Indoor-Druckguss-LED-Cabinets: Native 1080p/4K-Raster, Scaler-Pixel-Mapping und M-PRO vs. R-PRO Leitfaden 2026

*Veröffentlicht am 21.11.2026 · Indoor Fine-Pitch LED · Lesezeit: 11 Min.*

**Von David · Co-Founder**

![Breite Indoor-Fine-Pitch-LED-Wand flächenbündig in einer gewerblichen Halle installiert](/blog/images/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide/indoor-16-9-vs-4-3-die-cast-cabinet-boardroom-hero.jpg)
*Eine Indoor-Fine-Pitch-LED-Wand in einer gewerblichen Halle. Ein 16:9-Cabinet bildet 1080p- und 4K-Inhalte nativ ab, während ein 4:3-Cabinet die in diesem Leitfaden erläuterte Seitenverhältnis-Berechnung erfordert (Asia Vision Projektarchiv).*

Sobald ein AV-Integrator beschließt, eine Indoor-Fine-Pitch-LED-Wand mit CNC-gefrästen Aluminium-Druckguss-Cabinets statt mit vor Ort montierten Profilrahmen zu realisieren, folgt unmittelbar die nächste architektonische Entscheidung: **Soll das Projekt auf Cabinets im Format `600 × 337,5 mm` (Seitenverhältnis 16:9) oder `640 × 480 mm` (Seitenverhältnis 4:3) standardisiert werden?**

Beide Bauformen sind bewährte Arbeitspferde im Indoor-Produktportfolio von Asia Vision:

- **`600 × 337,5 mm` (Native 16:9-Cabinet-Plattform)**: Eingesetzt bei unserer [M-PRO Indoor Fine-Pitch SMD-Serie](https://asiavisionled.com/products/m-pro) (`600 × 337,5 × 39 mm`, `4,7 kg`), der [COB CV-PRO Flip-Chip-Serie](https://asiavisionled.com/products/cob-cv-pro) (`600 × 337,5 × 31 mm`, `4,5 kg`) sowie der [COB EF-Serie](https://asiavisionled.com/products/cob-ef).
- **`640 × 480 mm` (4:3-Plattform für Universalmodule)**: Eingesetzt bei unserer [R-PRO Indoor Fixed SMD-Serie](https://asiavisionled.com/products/r-pro) (`640 × 480 × 61 mm`, `6,8 kg`), die sechs universelle Indoor-LED-Module im Format `320 × 160 mm` in einem internen Raster von `2 Spalten × 3 Zeilen` aufnimmt.

Während eine allgemeine [Übersicht zu LED-Display-Cabinet-Größen](https://asiavisionled.com/blog/led-display-cabinet-size-guide-2026) diese Abmessungen auf übergeordneter Ebene vorstellt, benötigen Systemintegratoren für CAD-Ansichten und EDID-Tabellen von Videoprozessoren die exakte ganzzahlige Berechnung. Im Folgenden finden Sie den vollständigen technischen Vergleich zu nativem 1:1-Pixel-Mapping für 1080p/4K, Umrechnungsformeln von 4:3 auf 16:9, Wandaufbau- und Überstandstiefen nach Bauvorschriften/ADA (`31–39 mm` vs. `61 mm`) sowie zur Ersatzmodullogistik.

## 1. Warum es zwei Indoor-Druckguss-Standards gibt: Broadcast-16:9 vs. universelle 320×160-mm-Lieferketten

Jede Indoor-LED-Cabinet-Abmessung wird durch die Größe der auf der Vorderseite montierten PCB-Module bestimmt:

1. **Die `600 × 337,5 mm` (16:9) Architektur ([M-PRO](https://asiavisionled.com/products/m-pro) & [COB CV-PRO](https://asiavisionled.com/products/cob-cv-pro))**:
   - Speziell entwickelt für moderne Broadcast-, HDMI/DisplayPort- und UC-Konferenzsysteme (`Microsoft Teams` / `Zoom`) mit **16:9-Breitbild-Timings** (`1920 × 1080` FHD und `3840 × 2160` 4K UHD).
   - Da `600 mm ÷ 337,5 mm = 1,7778` (`16 ÷ 9`) ergibt, erzeugt jede quadratische Matrix aus `N × N` Cabinets (`4×4`, `5×5`, `6×6`, `8×8`, `10×10`) automatisch ein exaktes **physisches 16:9-Seitenverhältnis**.
   - Bei der [M-PRO-Serie](https://asiavisionled.com/products/m-pro) nimmt das Cabinet vier vertikale Streifenmodule im Format **`150 × 337,5 mm`** auf. Bei der [COB CV-PRO-Serie](https://asiavisionled.com/products/cob-cv-pro) werden Flip-Chip-COB-Module im Format **`300 × 168,75 mm`** (bzw. `150 × 168,75 mm`) verbaut.
2. **Die `640 × 480 mm` (4:3) Architektur ([R-PRO](https://asiavisionled.com/products/r-pro))**:
   - Entwickelt rund um das volumenstärkste standardisierte Indoor-LED-Modul Chinas: das **`320 × 160 mm` Modul (Seitenverhältnis 2:1)**.
   - Durch die Anordnung von **2 Spalten à `320 mm` (`640 mm` Breite)** mal **3 Zeilen à `160 mm` (`480 mm` Höhe)** in einem einzigen Druckgussrahmen entsteht ein `640 × 480 mm` Cabinet (`640 ÷ 480 = 1,3333`, also **Seitenverhältnis 4:3**) mit `0,3072 m²` Fläche pro Cabinet (im Vergleich zu `0,2025 m²` bei einem `600 × 337,5 mm` Cabinet).

![Rückseite eines CV-PRO 600×337,5 mm Aluminium-Druckguss-Cabinets mit präzisen Eckwinkeln und verrippter Rückwand](/blog/images/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide/cv-pro-cabinet-rear-corner-brackets.jpg)
*Rückseite eines COB CV-PRO 600 × 337,5 mm Cabinets – ein natives 16:9-Druckgussgehäuse für Vorstandsräume und Leitstellen mit geringem Betrachtungsabstand (Asia Vision Produktfoto).*

## 2. Technischer Direktvergleich: M-PRO vs. COB CV-PRO vs. R-PRO

| Spezifikationsparameter | COB CV-PRO (600 × 337,5 mm) | M-PRO (600 × 337,5 mm) | R-PRO (640 × 480 mm) |
| :--- | :--- | :--- | :--- |
| **Cabinet-Abmessungen (B × H × T)** | **`600 × 337,5 × 31 mm`** | **`600 × 337,5 × 39 mm`** | **`640 × 480 × 61 mm`** |
| **Natives Cabinet-Seitenverhältnis** | **16:9** (`1,7778 : 1`) | **16:9** (`1,7778 : 1`) | **4:3** (`1,3333 : 1`) |
| **Fläche pro Cabinet** | `0,2025 m²` | `0,2025 m²` | `0,3072 m²` (`51,7 %` größer pro Panel) |
| **Modulabmessungen (B × H)** | `300 × 168,75 mm` / `150 × 168,75 mm` | `150 × 337,5 mm` (4 Stk./Cabinet) | **`320 × 160 mm`** (6 Stk./Cabinet) |
| **Verfügbare Pixelabstände** | `P0.9375 / P1.25 / P1.5625 / P1.875` | `P1.25 / P1.56 / P1.87` | `P1.25 / P1.53 / P1.86 / P2 / P2.5` |
| **Kapselungstechnologie** | Full Flip-Chip Common-Cathode **COB** (`IP65` Front) | Fine-Pitch **SMD** (GOB optional) | Indoor **SMD** (`SMD1515 / SMD2121`, GOB optional) |
| **Cabinet-Gewicht** | **`4,5 kg/Cabinet`** (`~22,2 kg/m²`) | **`4,7 kg/Cabinet`** (`~23,2 kg/m²`) | **`6,8 kg/Cabinet`** (`~22,1 kg/m²`) |
| **Kontrastverhältnis & Helligkeit** | `10.000 : 1` / `600–1.000 cd/m²` | `≥8.000 : 1` / `800 cd/m²` | `5.000 : 1` / `500–800 cd/m²` |
| **Bildwiederholrate & Betrachtungswinkel** | `3.840–7.680 Hz` / `170° (H) × 170° (V)` | `≥3.840 Hz` / `160° (H) × 140° (V)` | `≥3.840 Hz` / `160° (H) × 140° (V)` |
| **Max. / Durchschn. Leistungsaufnahme** | `335 W/m²` max. / `135 W/m²` durchschn. (Common Cathode) | `≤420 W/m²` max. / `150–180 W/m²` durchschn. | `540–800 W/m²` max. / `180–300 W/m²` durchschn. |
| **Wartungszugang** | 100 % Frontservice | 100 % Frontservice | Front- & Rückseitenservice |
| **Standard-Werksgarantie** | **3 Jahre** | **3 Jahre** | **3 Jahre** |

![Vorderseite eines M-PRO Indoor-Fine-Pitch-SMD-LED-Cabinets mit gleichmäßiger dunkler Pixelfläche auf weißem Hintergrund](/blog/images/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide/m-pro-smd-indoor-cabinet-front-pixel-face.jpg)
*Vorderseitige Pixelfläche eines M-PRO Indoor-Fine-Pitch-Cabinets im Format 600 × 337,5 mm (16:9) (Asia Vision Produktfoto).*

> **Technisches Datenblatt-Diagramm 1**
>
> ![Diagramm zum Vergleich der nativen 1080p- und 4K-Cabinet-Rasterzahlen für 600×337,5 mm 16:9-Cabinets vs. 640×480 mm 4:3-Indoor-LED-Cabinets](/blog/images/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide-data-chart-1-v1.jpg)
> *Diagramm 1: Natives ganzzahliges 16:9-Cabinet-Raster-Mapping (600 × 337,5 mm M-PRO & COB CV-PRO) gegenüber der 4:3-Seitenverhältnis-Skalierung (640 × 480 mm R-PRO) (Asia Vision Engineering-Daten 2026).*

## 3. Ganzzahlige 1080p- und 4K-Rasterberechnung auf 600×337,5-mm-Cabinets

Wenn in einer Leitstelle oder einem Vorstandskonferenzraum Windows-/macOS-Tabellenkalkulationen, CAD-Zeichnungen, Bloomberg-Terminals oder SCADA-Telemetrie dargestellt werden (siehe unseren [Leitfaden für LED-Displays in Konferenzräumen](https://asiavisionled.com/blog/led-display-conference-room-size-guide)), führt eine nicht-ganzzahlige Videoskalierung zu unscharfen 1-Pixel-Schriftlinien.

Da `600 mm` und `337,5 mm` exakte Vielfache der binären Pixelabstände (`0,9375 mm`, `1,25 mm`, `1,5625 mm`, `1,875 mm`) sind, bildet jedes einzelne `600 × 337,5 mm` Cabinet einen exakten ganzzahligen Teiler von `1920 × 1080`:

| Pixelabstand (600 × 337,5 mm Cabinet) | Auflösung pro Cabinet (B × H Pixel) | Exaktes Cabinet-Raster für natives 1080p (1920 × 1080) | Native 1080p-Wandgröße (B × H, Diagonale) | Exaktes Cabinet-Raster für natives 4K UHD (3840 × 2160) | Native 4K-Wandgröße (B × H, Diagonale) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P0.9375** ([COB CV-PRO](https://asiavisionled.com/products/cob-cv-pro)) | **`640 × 360` Dots** | **`3 × 3` Cabinets** (9 Stk.) | `1,80 × 1,0125 m` (`81,3"`, `1,82 m²`) | **`6 × 6` Cabinets** (36 Stk.) | `3,60 × 2,025 m` (`162,6"`, `7,29 m²`) |
| **P1.25** ([M-PRO](https://asiavisionled.com/products/m-pro) / [CV-PRO](https://asiavisionled.com/products/cob-cv-pro)) | **`480 × 270` Dots** | **`4 × 4` Cabinets** (16 Stk.) | `2,40 × 1,35 m` (`108,4"`, `3,24 m²`) | **`8 × 8` Cabinets** (64 Stk.) | `4,80 × 2,70 m` (`216,8"`, `12,96 m²`) |
| **P1.5625** ([M-PRO P1.56](https://asiavisionled.com/products/m-pro) / [CV-PRO](https://asiavisionled.com/products/cob-cv-pro)) | **`384 × 216` Dots** | **`5 × 5` Cabinets** (25 Stk.) | `3,00 × 1,6875 m` (`135,5"`, `5,06 m²`) | **`10 × 10` Cabinets** (100 Stk.) | `6,00 × 3,375 m` (`271,0"`, `20,25 m²`) |
| **P1.875** ([M-PRO P1.87](https://asiavisionled.com/products/m-pro) / [CV-PRO](https://asiavisionled.com/products/cob-cv-pro)) | **`320 × 180` Dots** | **`6 × 6` Cabinets** (36 Stk.) | `3,60 × 2,025 m` (`162,6"`, `7,29 m²`) | **`12 × 12` Cabinets** (144 Stk.) | `7,20 × 4,05 m` (`325,2"`, `29,16 m²`) |

Bei jeder dieser vier Matrizen arbeitet Ihr Videocontroller (standardmäßig NovaStar, z. B. `NovaStar V6`, `VX1000 Pro` oder `VX16S`) im unskalierten 1:1-Pixel-zu-Pixel-Modus: Jedes eingehende HDMI-Pixel wird exakt einem physischen RGB-Pixel auf der LED-Wand zugeordnet.

## 4. Wie 640×480-mm-(4:3)-Cabinets auf 16:9-Wände abgebildet werden – und wann Custom EDID erforderlich ist

Lässt sich mit `640 × 480 mm` (4:3) [R-PRO-Cabinets](https://asiavisionled.com/products/r-pro) eine physische 16:9-LED-Wand bauen? **Ja – vorausgesetzt, das Verhältnis von Cabinet-Spalten zu Cabinet-Zeilen entspricht `4 : 3`**:

`Physisches Seitenverhältnis = (Spalten ÷ Zeilen) × (640 mm ÷ 480 mm) = (Spalten ÷ Zeilen) × (4 ÷ 3)`

- **`4 Spalten × 3 Zeilen` (12 Cabinets)**: `2.560 mm × 1.440 mm` (`3,6864 m²`) → `2.560 ÷ 1.440 = 1,7778` (**exaktes physisches 16:9-Seitenverhältnis**, `115,6"` Diagonale).
- **`8 Spalten × 6 Zeilen` (48 Cabinets)**: `5.120 mm × 2.880 mm` (`14,7456 m²`) → `5.120 ÷ 2.880 = 1,7778` (**exaktes physisches 16:9-Seitenverhältnis**, `231,2"` Diagonale).
- **`6 Spalten × 4 Zeilen` (24 Cabinets)**: `3.840 mm × 1.920 mm` (`7,3728 m²`) → `3.840 ÷ 1.920 = 2,000` (**2:1-Ultrabreitbild-Seitenverhältnis**, häufig genutzt für Dual-Window-Videokonferenzen oder gewerbliche Lobbys).

![Rückseite eines schwarzen Druckguss-LED-Cabinets mit zentralem HUB-Board, grüner Receiving Card, Netzteil, Verkabelung und einem unten rechts montierten LED-Modul](/blog/images/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide/die-cast-cabinet-rear-hub-board-psu.jpg)
*Rückseite eines Druckguss-LED-Cabinets mit montiertem HUB-Board, Receiving Card, Netzteil und Verkabelung; unten rechts ist ein Modul eingesetzt (Foto bereitgestellt von David, 18.11.2026).*

### Die Besonderheit nicht-ganzzahliger Auflösungen bei 320×160-mm-Modulen (P1.86 und P1.53)

Selbst wenn ein `4 × 3`- oder `8 × 6`-Raster aus `640 × 480 mm` Cabinets ein exaktes physisches 16:9-Format erreicht, entspricht die **Pixelzahl** nicht automatisch `1920 × 1080` oder `3840 × 2160`:

- **R-PRO P2.0 (`320 × 240 Dots` pro Cabinet)**: Eine `8 × 6`-Wand (`5,12 × 2,88 m`) ergibt **`2.560 × 1.440` Pixel (natives QHD / 1440p)**; ein `6 × 4,5`-Äquivalent ist ohne Halbcabinets nicht realisierbar.
- **R-PRO P1.25 (`512 × 384 Dots` pro Cabinet)**: Eine `4 × 3`-Wand (`2,56 × 1,44 m`) ergibt **`2.048 × 1.152` Pixel** – `128 Pixel` breiter und `72 Pixel` höher als `1920 × 1080`.
- **R-PRO P1.86 (`344 × 258 Dots` pro Cabinet)**: Wie in der technischen Indoor-P1.86-Spezifikation von Asia Vision (`AV-Q-202610027-001`, bei der jedes `320 × 160 mm` SMD1515-Modul `172 × 86 Dots` bei `288.906 Dots/m²` auflöst) verifiziert, löst ein einzelnes `640 × 480 mm` Cabinet **`344 × 258` Dots** auf. Eine `6 × 4`-Wand (`3,84 × 1,92 m`, `7,37 m²`) ergibt **`2.064 × 1.032` Dots**, während eine `8 × 6`-Wand (`5,12 × 2,88 m`, `14,75 m²`) **`2.752 × 1.548` Dots** erreicht.

Um eine R-PRO-LED-Wand mit `2.048 × 1.152` oder `2.752 × 1.548` Pixeln sauber von einem Standard-1080p/4K-Laptop oder Medienserver anzusteuern, stehen zwei Optionen zur Verfügung:

1. **Option A (Custom EDID / Punkt-zu-Punkt)**: Programmieren Sie die Eingangs-EDID Ihres NovaStar-Prozessors (`Nova V6` mit `3,9 Mio. Pixel` Kapazität oder `VX1000 Pro` mit `6,5 Mio. Pixel` Kapazität) exakt auf die Wandauflösung (`2.048 × 1.152 @ 60 Hz`), damit der Quell-PC gestochen scharfen nativen Text rendert.
2. **Option B (Vollbild-Scaler-Anpassung)**: Speisen Sie ein Standard-`1920 × 1080`-Signal ein und aktivieren Sie den integrierten Scaler des Prozessors – ideal für Videowiedergabe, Digital Signage und Hotellobbys (siehe unseren [Hotel- & Hospitality-LED-Einkaufsleitfaden](https://asiavisionled.com/blog/led-hotel-hospitality-buying-guide)).

![Rückseite eines Indoor-LED-Moduls mit PCB, Treiber-ICs, HUB75-Anschluss und magnetischen Befestigungspunkten](/blog/images/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide/module-pcb-back-driver-ic-and-magnetic-mounts.jpg)
*Rückseite eines Asia Vision Indoor-LED-Moduls mit Treiber-ICs, Strom-/Datenstecker und magnetischen Gewindepunkten zur Rahmenbefestigung (Asia Vision Produktfoto).*

> **Technisches Datenblatt-Diagramm 2**
>
> ![Diagramm zum Vergleich von Cabinet-Tiefe, Gewicht und durchschnittlicher Leistungsaufnahme bei M-PRO, COB CV-PRO und R-PRO](/blog/images/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide/16-9-600x337-5mm-vs-4-3-640x480mm-indoor-led-cabinet-aspect-ratio-guide-data-chart-2-v1.jpg)
> *Diagramm 2: Vergleich von Cabinet-Bautiefe (31–39 mm vs. 61 mm), Wandtiefe und Leistungsaufnahme bei den Indoor-Druckguss-Serien M-PRO, COB CV-PRO und R-PRO (Asia Vision Spezifikationen 2026).*

## 5. Wandtiefe (`31–39 mm` vs. `61 mm`) und architektonische Nischenplanung

Bei der flächenbündigen Montage einer Indoor-dvLED-Wand an einer Flurwand, einer Trockenbauwand im Konferenzraum oder einem Flughafenterminal ohne tiefe bauliche Aussparung gilt:

- [**COB CV-PRO (`600 × 337,5 × 31 mm`)**](https://asiavisionled.com/products/cob-cv-pro) und [**M-PRO (`600 × 337,5 × 39 mm`)**](https://asiavisionled.com/products/m-pro) sind **36 % bis 49 % schlanker** als das **`61 mm` tiefe [R-PRO (`640 × 480 × 61 mm`)](https://asiavisionled.com/products/r-pro)**. In Kombination mit flachen Wandhalterungen hält ein `31–39 mm` flaches 16:9-Cabinet strenge **100-mm-(4-Zoll)-Überstandsgrenzen nach ADA/Flurvorschriften** problemlos ein – bei 100 % magnetischem Frontservice.
- Umgekehrt spielt [**R-PRO (`640 × 480 × 61 mm`)**](https://asiavisionled.com/products/r-pro) seine Stärken bei großformatigen gewerblichen LED-Wänden (`10 m² bis 60 m²+` in Auditorien, Flagship-Stores, Kirchen oder Messehallen) in **P1.86, P2.0 oder P2.5** aus:
  - Da jedes `640 × 480 mm` Cabinet **`0,3072 m²`** statt `0,2025 m²` abdeckt, benötigt eine `14,75 m²`-Wand lediglich **48 R-PRO-Cabinets** statt **73 Cabinets** im Format `600 × 337,5 mm` – das reduziert die Anzahl der Cabinet-Verbindungen, Strom-Brückenkabel und die Montagezeit um **34 %**.

## 6. Checkliste für die Beschaffungsentscheidung: Wann 600×337,5 mm vs. 640×480 mm spezifizieren?

- **Spezifizieren Sie `600 × 337,5 mm` (16:9 [M-PRO](https://asiavisionled.com/products/m-pro) oder [COB CV-PRO](https://asiavisionled.com/products/cob-cv-pro))**, wenn:
  - Ihre Anwendung ein **Vorstandsraum, eine Leitstelle, ein Broadcast-Studio oder ein Hörsaal** ist, der exaktes unskaliertes 1:1-Pixel-Mapping für `1920 × 1080` oder `3840 × 2160` in `P0.9375`, `P1.25`, `P1.5625` oder `P1.875` verlangt.
  - Sie ein **ultraschlankes `31 mm`- oder `39 mm`-Cabinet-Profil** für Aufputz-Wandhalterungen ohne tiefe Wandnische benötigen.
  - Sie **Common-Cathode Flip-Chip COB (`COB CV-PRO`)** einsetzen möchten, um die durchschnittliche Leistungsaufnahme auf **`135 W/m²`** (`335 W/m²` max.) zu senken – was die Kühllast der Klimaanlage reduziert und Lüftergeräusche eliminiert.
- **Spezifizieren Sie `640 × 480 mm` (4:3 [R-PRO](https://asiavisionled.com/products/r-pro))**, wenn:
  - Sie eine **mittelgroße bis große gewerbliche LED-Wand (`10 m²+`) in `P1.53`, `P1.86`, `P2.0` oder `P2.5`** realisieren, bei der eine um 34 % reduzierte Cabinet-Anzahl (`0,3072 m²/Panel`) die Hardware- und Montagekosten pro Quadratmeter senkt.
  - Ihre bauliche Öffnung ein **kundenspezifisches Nicht-16:9-Band, eine quadratische Säule oder eine 4:3-/2:1-Bühnenfläche** ist oder Sie standortübergreifend universelle **`320 × 160 mm`**-Module bevorraten möchten.

## Häufig gestellte Fragen (FAQ)

### F1: Warum wird mein 600×337,5 mm P1.56-Cabinet mit 384×216 Pixeln angegeben, obwohl 600 ÷ 1,56 gleich 384,6 ergibt?

In der LED-Branche ist **„P1.56“** bei einem `600 × 337,5 mm` 16:9-Cabinet die Kurzform für den exakten mathematischen Bruch `1,5625 mm` (`25 ÷ 16 mm`). Die Division `600 mm ÷ 1,5625 mm` ergibt exakt **`384` horizontale Pixel**, und `337,5 mm ÷ 1,5625 mm` ergibt exakt **`216` vertikale Pixel** – sodass ein `5 × 5`-Cabinet-Raster millimetergenau und pixelgenau `1920 × 1080` entspricht. Ebenso steht „P1.87“ für `1,875 mm` (`320 × 180` Pixel pro Cabinet) und „P0.93“ für **`0,9375 mm`** (`640 × 360` Pixel pro Cabinet).

### F2: Kann ich 600×337,5 mm und 640×480 mm Cabinets in derselben LED-Wand kombinieren?

Nein. Abgesehen von inkompatiblen physischen Abmessungen, Eckverriegelungspositionen und Cabinet-Tiefen (`31–39 mm` vs. `61 mm`) unterscheiden sich auch die Pixelabstände (`P1.5625 / P1.875` vs. `P1.538 / P1.860`) und die Scan-Konfigurationen der Receiving Cards. Standardisieren Sie jede LED-Wand grundsätzlich auf eine einzige Cabinet-Familie und Produktionscharge (siehe unseren [Qualitätssicherungsprozess im Werk Shenzhen](https://asiavisionled.com/factory)).

### F3: Welche Garantie und Ersatzteile sind bei M-PRO, COB CV-PRO und R-PRO Indoor-Cabinets enthalten?

Alle drei Indoor-Druckguss-Serien sind durch die **3-jährige Standard-Werksgarantie** von Asia Vision abgesichert und durchlaufen vor dem Versand einen obligatorischen 72-stündigen Vollwand-Burn-in-Alterungstest im Werk (Standard-Lieferzeit: Werksabgang in 18 Tagen nach Auftragsbestätigung). Jede Lieferung enthält Ersatzmodule, Netzteile und Receiving Cards aus derselben Charge, damit jeder spätere Modultausch im Frontservice exakt zur ursprünglichen Farbtemperatur- und Helligkeitskalibrierung passt.

## Technische Quellen & Prüfstandards

- Asia Vision Technology Engineering-Stücklisten (BOMs) 2026, Proforma-Rechnungen und Werk-QS-Protokolle aus unserem 5.000 m² großen Werk in Shenzhen ([Werksübersicht](https://asiavisionled.com/factory); gegründet 2021, ISO 9001:2015-zertifiziert, 8 IC-Linien + 7 SMT-Linien, Reinraum Class 10,000).
- 72-Stunden-Dauer-Burn-in-Alterungstest & Weißabgleich-Kalibrierungsprotokoll (3 Jahre Standardgarantie).
- Partner-Controller- und Komponenten-Referenzdokumentation: verifizierte Spezifikationen von NovaStar und NationStar.

## Verwandte Asia Vision Produkte & Technische Leitfäden

- [M-PRO Indoor Fine-Pitch SMD-Serie](https://asiavisionled.com/products/m-pro)
- [COB CV-PRO Flip-Chip-Serie](https://asiavisionled.com/products/cob-cv-pro)
- [COB EF-Serie](https://asiavisionled.com/products/cob-ef)
- [R-PRO Indoor Fixed SMD-Serie](https://asiavisionled.com/products/r-pro)
- [Übersicht zu LED-Display-Cabinet-Größen](https://asiavisionled.com/blog/led-display-cabinet-size-guide-2026)
- [Leitfaden für LED-Displays in Konferenzräumen](https://asiavisionled.com/blog/led-display-conference-room-size-guide)

**Über den Autor**

**David · Co-Founder** bei Asia Vision Technology (Kontakt: +86-172-7666-5558). Alle Spezifikationen, Leistungsbudgets und Packverhältnisse stammen aus den verifizierten Werksstücklisten 2026 unserer 5.000 m² großen Fertigungsstätte in Shenzhen (8 IC-Linien + 7 SMT-Linien, Reinraum Class 10,000, 3 Jahre Garantie, Werksabgang in 18 Tagen nach Auftragsbestätigung).

---

### Fordern Sie Ihre individuelle 16:9- oder 4:3-CAD-Ansicht & Pixel-Mapping-Kalkulation an

Sind Sie unsicher, ob ein `600 × 337,5 mm`-Raster ([M-PRO](https://asiavisionled.com/products/m-pro) / [COB CV-PRO](https://asiavisionled.com/products/cob-cv-pro)) oder ein `640 × 480 mm`-Raster ([R-PRO](https://asiavisionled.com/products/r-pro)) optimal in Ihre architektonische Öffnung passt? [Kontaktieren Sie das Engineering-Team von Asia Vision](https://asiavisionled.com/contact) mit Ihren Wandmaßen und dem Betrachtungsabstand. Innerhalb von 24 Stunden erhalten Sie einen direkten CAD-Cabinet-Layoutvergleich, die exakte Pixelauflösungstabelle, eine Leistungs-/BTU-Wärmeberechnung sowie ein FOB-/DDP-Angebot mit 3 Jahren Standardgarantie.

- [Engineering-Angebot anfordern](https://asiavisionled.com/contact)
- [Auf WhatsApp chatten (+86-172-7666-5558)](https://wa.me/8617276665558)
