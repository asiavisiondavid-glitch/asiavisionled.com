---
title: "Asymmetrischer Pixelabstand bei transparenten LED-Displays (P3,91–7,82): Interlaced vs. gestreckte Auflösung und Content-Skalierung – Leitfaden 2026 | Asia Vision"
meta_description: "Technischer Einkaufsleitfaden: Asymmetrischer Pixelabstand bei transparenten LED-Displays (P3,91–7,82) – Interlaced vs. gestreckte Auflösung, NovaStar-Mapping, 90°-Rotation und Content-Skalierung."
slug: asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide
target_lang: de
path: /de/blog/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide
source_url: https://asiavisionled.com/blog/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Maschinelle Entwurfsübersetzung ins formelle B2B-Deutsch (Sie). Terminologie: LED-Display / LED-Wand. Der Quelltext nennt ≥7.000 nits Helligkeit; dieser Wert liegt über dem Outdoor-Standard von 4.000–5.500 cd/m² und ist daher als kundenspezifische Obergrenze / Noch zu bestätigen gekennzeichnet. Autorenangabe auf David · Co-Founder vereinheitlicht. Vor Veröffentlichung fachliche Prüfung erforderlich."
---

![Frontseite eines transparenten LED-Display-Cabinets von Asia Vision mit horizontalen LED-Lichtleisten und offenem, durchsichtigem Rahmen](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/asymmetric-pitch-transparent-led-cabinet-front-hero.jpg)

# Asymmetrischer Pixelabstand bei transparenten LED-Displays (P3,91–7,82): Interlaced vs. gestreckte Auflösung und Content-Skalierung – Leitfaden 2026

Kategorie: Transparente & architektonische LED-Displays

Von David · Co-Founder, Asia Vision Technology | Aktualisiert: 21.11.2026 | 2.260 Wörter

Wenn ein AV-Integrator oder Architekt eine herkömmliche Direct-View-LED-Wand (dvLED) spezifiziert – etwa unsere Indoor-[M-PRO-Serie](https://asiavisionled.com/products/m-pro) oder die Outdoor-COB-Serie EH-PRO –, ist die Pixelmatrix stets symmetrisch. Ein P1,953-Cabinet platziert seine LED-Cluster horizontal wie vertikal im Abstand von 1,953 mm. Es entsteht ein gleichmäßiges Raster quadratischer Pixel, bei dem ein Videobild mit 1920 × 1080 1:1 auf die physische Bildschirmgeometrie abgebildet wird.

Transparente LED-Vorhangfassaden-Displays brechen diese Regel bewusst. Im Datenblatt eines hellen Glasfassaden-Displays – etwa dem Outdoor-P3,91–7,82-Transparent-LED-Display im Druckguss-Aluminiumgehäuse von [Asia Vision Technology](https://asiavisionled.com/) – finden Sie zwei durch einen Bindestrich getrennte Pitch-Angaben: horizontal 3,91 mm / vertikal 7,82 mm (asymmetrischer Pixelabstand im Verhältnis 1:2). Noch auffälliger: Die Auflösungszeile nennt für denselben 1.000 × 500 mm großen Rahmen zwei Betriebsmodi – 256 × 128 (Interlaced) und 256 × 64 (gestreckt) –, dazu den Hinweis, dass das Cabinet **für die Montage um 90° gedreht werden kann**.

Warum verwenden transparente LED-Cabinets rechteckige 1:2-Pixelabstände statt quadratischer Pixel? Wie konfigurieren Sie einen NovaStar-Videoprozessor, damit kreisförmige Markenlogos nicht zu Ovalen verzerrt werden? Und wann sollte der Monteur das Cabinet von 1.000 × 500 mm horizontal montieren und wann um 90° gedreht hochkant? Dieser technische Leitfaden erläutert die optische Rechnung, das Controller-Mapping und die Content-Regeln hinter asymmetrischen transparenten LED-Displays.

> **Technische Kurzübersicht & Umfang**
>
> Technischer Einkaufsleitfaden: Asymmetrischer Pixelabstand bei transparenten LED-Displays (P3,91–7,82): Interlaced vs. gestreckte Auflösung und Content-Skalierung – Leitfaden 2026.

## Verifizierte Spezifikationsbasis: Asia Vision Outdoor-P3,91–7,82-Transparent-Cabinet

| **Spezifikationsparameter** | **Verifizierter Werkswert (Outdoor-Serie P3,91–7,82)** | **Technische und installationsrelevante Bedeutung** |
|---|---|---|
| **Pixelabstand (horizontal × vertikal)** | **3,91 mm (H) × 7,82 mm (V)** (exakter Bruch: 3,90625 × 7,8125 mm) | Der asymmetrische Pitch im Verhältnis 1:2 erhält die horizontale Textschärfe und verdoppelt zugleich den vertikalen Abstand für den Tageslichtdurchlass |
| **Transparenz-Referenz (PI-Spezifikation)** | **55 % / 72 %** Referenzwerte (optische Lichtdurchlässigkeit und netto-strukturelles Öffnungsverhältnis sind getrennt in der Projektzeichnung zu bestätigen) | Erhält das Tageslicht im Innenraum und verringert den Windwiderstand außen, sobald das netto-strukturelle Öffnungsverhältnis verifiziert ist |
| **Physische Pixeldichte** | **32.768 Dots/m²** (256 Dots/m H × 128 Dots/m V) | Gleicht die Erkennbarkeit im Außenbereich ab 10 m Betrachtungsabstand mit der strukturellen Öffnungsfläche aus |
| **Modul- und Cabinet-Abmessungen** | Modul: **B 500 × H 250 mm**; Cabinet: **1.000 × 500 mm** (0,5 m², um 90° drehbar) | Leicht: **≤14,5 kg pro Cabinet** (≤29 kg/m²) im Outdoor-Druckguss-Aluminium |
| **Cabinet-Adressierungsmodi** | **256 × 128 (Interlaced)** oder **256 × 64 (gestreckt)** | Im NovaStar-Controller wählbar, um Video mit quadratischen 1:1-Pixeln oder die nativen physischen Zeilen abzubilden |
| **Helligkeit, Bildwiederholrate und Schutzart** | **≥7.000 nits** (kundenspezifische Obergrenze / Noch zu bestätigen – liegt über dem Outdoor-Standard von 4.000–5.500 cd/m²), **≥7.680 Hz** Bildwiederholrate (<a href="https://www.weylan-d.com/blog/detail/296/" rel="nofollow">FM6373</a> / ICN2153 IC), **IP65** | Ablesbarkeit bei direkter Sonne und flimmerfreie Kameraaufnahme (<a href="https://www.yuchip-led.com/1920hz-vs-3840hz-vs-7680hz/" rel="nofollow">Leitfaden zur Bildwiederholrate</a>) |
| **Stromversorgung und Verbrauch** | **DC 4,5 V ±0,2 V** (100–240 VAC >90 % PFC bzw. 220 VAC >80 %); **800 W/m² max. / 240 W/m² Ø** | Wärmearme 4,5-V-Schiene mit 2 YuanChi-Netzteilen pro Cabinet (siehe unseren [Netzteil-Leitfaden](https://asiavisionled.com/blog/led-power-supply-guide)) |

## Warum transparente LED-Displays einen asymmetrischen (1:2) Pixelabstand verwenden

Bei einem massiven LED-Cabinet (siehe unsere Erläuterung [Was ist eine dvLED-Videowand?](https://asiavisionled.com/blog/what-is-a-dvled-video-wall)) ist die gesamte Fläche mit schwarzem Leiterplatten-Maskenmaterial bedeckt. Bei einem transparenten LED-Cabinet besteht der Bildschirm dagegen aus schmalen, tragenden LED-Lichtleisten, die einen offenen Aluminiumrahmen überspannen; zwischen benachbarten Leisten befinden sich nur Luft und Glas.

Aus diesen Gründen legen Optikingenieure den Pitch asymmetrisch statt symmetrisch aus:

- **Entlang der LED-Lichtleiste (horizontal 3,91 mm)**: Ist ein tragender Leiterplattenstreifen einmal über den Rahmen montiert, verkleinert eine dichtere Anordnung der oberflächenmontierten **NationStar-SMD1921-Lampen (1R1G1B)** *entlang* dieses Streifens den offenen Spalt zwischen den Streifen **nicht**. Deshalb packen die Ingenieure die LEDs mit **3,90625 mm (256 Pixel pro Meter)** eng entlang der Leiste, um die horizontale Auflösung für laufende Schrift und vertikale Kanten zu maximieren.
- **Quer zur LED-Lichtleiste (vertikal 7,82 mm)**: Jede horizontale Leiterplattenleiste blockiert einen Streifen Tageslicht. Würde alle 3,91 mm vertikal eine horizontale Leiste sitzen (256 Leisten pro Meter), blockierten die Leiterplattenstreifen samt wasserdichter Vergussmasse etwa 65 % bis 75 % der Fensterfläche, und die optische Transparenz fiele unter 30 %. Bei einem Leistenabstand von **7,8125 mm (128 Leisten pro Meter)** bleibt die Hälfte der vertikalen Zeilen vollständig offen. Das ermöglicht die **Transparenz-Referenzwerte von 55 % / 72 %** der Beispielspezifikation P3,91–7,82 (unterschieden werden die photometrische optische Lichtdurchlässigkeit über die aktive LED-Streifenöffnung und das netto-geometrische strukturelle Öffnungsverhältnis über das gesamte gerahmte Cabinet; die exakten Projektwerte werden in der Technischen Zeichnung bestätigt) bei einem Cabinet-Gewicht von **≤14,5 kg pro 0,5-m²-Einheit**.
- **Asymmetrie der menschlichen Sehschärfe**: Auf Plätzen, an Schaufensterfronten im Einzelhandel und in Flughafenhallen bewegen sich Fußgänger horizontal durch das Blickfeld und lesen horizontale Textzeilen. Das menschliche Sehsystem reagiert bei einem Betrachtungsabstand von 8 bis 50 Metern deutlich empfindlicher auf horizontale Pixelstufen als auf den vertikalen Zeilenabstand.

![Asymmetrisches P3,91-7,82 transparentes LED-Pixelraster: Vergleich der Interlaced-Adressierung 256x128 mit der nativen gestreckten Auflösung 256x64.](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide-data-chart-1-v1.jpg)

*Abbildung: Asymmetrisches transparentes LED-Pixelraster P3,91–7,82 im Vergleich der Mapping-Modi 256×128 (Interlaced) und 256×64 (gestreckt).*

![Modernes Gewerbegebäude-Atrium mit großen Glaswänden und integrierten LED-Display-Bändern](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/architectural-glass-hall-led-installation.jpg)

*Architektonische Glashallen erfordern ein sorgfältiges Gleichgewicht zwischen LED-Display-Auflösung und Erhalt des natürlichen Tageslichts (Referenzprojekte von Asia Vision).*

## „256 × 128 (Interlaced)“ vs. „256 × 64 (gestreckt)“: Die Cabinet-Auflösung entschlüsselt

Eine der häufigsten technischen Fragen, die unser [Ingenieurteam in Shenzhen](https://asiavisionled.com/factory) von Videoserver-Betreibern erhält, lautet: *„Wenn ein Cabinet P3,91–7,82 mit 1.000 × 500 mm physisch 256 LEDs horizontal mal 64 LEDs vertikal enthält (256 × 64 = 16.384 physische LEDs), warum nennt das Datenblatt sowohl* 256 × 128 (Interlaced) *als auch* 256 × 64 (gestreckt)*?“*

Wer den Unterschied zwischen beiden Modi versteht, vermeidet am Installationstag verzerrtes, vertikal gestauchtes oder gestrecktes Video:

### Modus 1: 256 × 128 (Interlaced / virtuelle Abtastung im Quadratraster)

- **Was der Videoprozessor sieht**: Der sendende Controller (etwa ein <a href="https://www.ledincloud.com/novastar-vx16s/" rel="nofollow">NovaStar VX16s</a> oder <a href="https://oss.novastar.tech/uploads/2025/10/VX1000-Pro-All-in-One-Controller-Specifications-V1.2.0.pdf" rel="nofollow">VX1000 Pro</a>) behandelt das Cabinet von 1.000 × 500 mm (Seitenverhältnis 2:1) als **Pixel-Canvas von 256 × 128** (ebenfalls 2:1!).
- **Warum dies der Standard für 16:9-Video ist**: Da ein Cabinet von 1.000 × 500 mm doppelt so breit wie hoch ist, hat ein virtueller Canvas von 256 × 128 **quadratische 1:1-Pixelproportionen** (1000 ÷ 256 = 3,90625 mm; 500 ÷ 128 = 3,90625 mm). Wenn der Kunde eine Standardausgabe von 1920 × 1080 vom Laptop oder ein Werbevideo ohne spezielle Neuberechnung in den Prozessor einspeist, tastet die Empfangskarte jede zweite vertikale Zeile ab (Interlaced-Zeilenmapping, bei dem gerade und ungerade Zeilen über die 64 physischen LED-Leisten verworfen oder gemischt werden).
- **Ergebnis auf dem Bildschirm**: Kreise bleiben perfekt rund, Markenschriften behalten ihr exaktes Seitenverhältnis, und der Kunde kann sofort Standard-16:9-Content abspielen.
- **Hinweis zum Controller-Port**: Prüfen Sie, ob Ihre NovaLCT-Konfiguration das Cabinet mit 256 × 128 abbildet (32.768 adressierbare Pixel pro Cabinet) oder ob die Zeilenauslassung im Prozessor-Scaler erfolgt.

### Modus 2: 256 × 64 (gestreckt / natives 1:1-Mapping der physischen Pixel)

- **Was der Videoprozessor sieht**: Der Controller bildet die exakte physische LED-Matrix des Cabinets von 1.000 × 500 mm ab – **256 Spalten × 64 Zeilen = 16.384 Pixel pro Cabinet** (ein Pixelanzahl-Verhältnis von 4:1, abgebildet auf einen physischen Cabinet-Rahmen von 2:1).
- **Was passiert bei unskaliertem Video**: Bilden Sie einen Bereich von 256 × 64 Pixeln aus einem Standardvideo mit quadratischen 1:1-Pixeln ohne Skalierung auf ein physisches Cabinet von 1.000 × 500 mm ab, wird ein 64 Pixel hohes Bild physisch über 500 mm Höhe gestreckt – jede Person und jedes runde Logo wirkt **2× höher (vertikal gestreckt)** als normal!
- **So nutzen professionelle Medienserver den Modus 256 × 64**: Zwei Wege machen den Modus 256 × 64 leistungsfähig:

1. **Vollbild-Skalierung im Prozessor**: Stellen Sie den Eingangs-Scaler des NovaStar VX16s oder VX1000 Pro so ein, dass das eingehende 16:9-Video in den gesamten physischen Pixel-Canvas eingepasst wird (beispielsweise bei einer Wand von 20 m × 12 m = 240 m² aus 20 Spalten × 24 Zeilen = 480 Cabinets beträgt die physische Gesamtauflösung 5.120 × 1.536 = 7.864.320 Pixel). Der interne Scaler des Prozessors reduziert die vertikale Achse automatisch um 50 %, sodass die visuelle Geometrie an der Fassade zu 100 % proportional ist, während jeder Ethernet-Port nur **16.384 Pixel pro Cabinet** übertragen muss (30 Cabinets = 491.520 Pixel pro Port an einem einzigen VX16s mit 16 Ports!).
2. **Anamorphes Content-Rendering (Punkt-zu-Punkt)**: Für individuelle 3D-Motion-Graphics rendert das Studio die Videodatei in After Effects oder Cinema 4D mit der exakten physischen Pixelauflösung (5.120 × 1.536) und einem **anamorphen Pixel-Seitenverhältnis von 1:2**. So erhält jede einzelne horizontale LED-Leiste eine eigene, nicht interpolierte Pixelzeile.

![Vorder- und Rückseite eines NovaStar-LED-Videoprozessors zum Skalieren und Zuordnen von Videoquellen auf LED-Cabinets](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/novastar-video-processor-scaling-interface.jpg)

*Ein NovaStar-Videoprozessor übernimmt die Eingangsskalierung, sodass Standard-16:9-Content auf asymmetrischen Pixelmatrizen proportional dargestellt wird (Bildarchiv von Asia Vision).*

## Vergleichstabelle: Interlaced-Workflow (256 × 128) vs. gestreckter Workflow (256 × 64)

| **Workflow-Dimension** | **Modus A: 256 × 128 (Interlaced / Quadratraster-Modus)** | **Modus B: 256 × 64 (gestreckt / physisch-nativer Modus)** |
|---|---|---|
| **Pixel pro Cabinet von 1.000 × 500 mm** | **32.768 adressierbare Pixel** (256 × 128) | **16.384 physische Pixel** (256 × 64) |
| **Pixel-Seitenverhältnis in der Content-Datei** | **1,0 : 1,0 (quadratische Standardpixel)** | **1,0 : 2,0 (anamorph)** oder Skalierung über den Prozessor |
| **Gesamtlast einer 240-m²-Wand (480 Cabinets)** | 15.728.640 virtuelle Pixel (erfordert 2 × VX16s) | **7.864.320 physische Pixel** (passt auf **1 × VX16s** bei 30 Cabinets/Port) |
| **Bester Einsatzfall** | Kleine bis mittlere Wände (unter 100 m²), die unskalierte HDMI-/Laptop-Quellen direkt abspielen | Große Medienfassaden (100–240 m² und mehr) mit Prozessor-Skalierung oder individuellem anamorphem Content |

## Gehäuserotation um 90°: Horizontale vs. vertikale Lichtleisten

Wie in unserem [Leitfaden zu Cabinet-Größen 500×500 vs. 640×480](https://asiavisionled.com/blog/led-display-cabinet-size-guide-2026) dokumentiert, müssen massive LED-Cabinets richtig herum montiert werden, da ihre Outdoor-Sonnenblenden und Entwässerungsöffnungen gerichtet sind.

Das **Outdoor-P3,91–7,82-Transparent-Cabinet (1.000 × 500 mm) im Druckguss-Aluminiumgehäuse** von Asia Vision ist so konstruiert, dass es **für die Montage um 90° gedreht werden kann** (Montage entweder als **B 1.000 × H 500 mm** oder als **B 500 × H 1.000 mm**):

1. **Standard-Horizontalausrichtung (B 1.000 × H 500 mm, horizontale LED-Streifen)**:
   - **Pitch-Ausrichtung**: horizontal 3,91 mm × vertikal 7,82 mm.
   - **Einsatzbereich**: Glasfassaden im Einzelhandel auf Straßenebene, Einkaufszentrum-Atrien ([Leitfaden für Hotellerie und Gastgewerbe](https://asiavisionled.com/blog/led-hotel-hospitality-buying-guide)) und breite Podiumsdisplays, bei denen die Betrachter auf der gegenüberliegenden Straßenseite in flachem oder leicht ansteigendem Winkel stehen und die Riegel der Vorhangfassade alle 1,0 oder 1,5 Meter horizontal verlaufen.
2. **Um 90° gedrehte Vertikalausrichtung (B 500 × H 1.000 mm, vertikale LED-Streifen)**:
   - **Pitch-Ausrichtung**: horizontal 7,82 mm × vertikal 3,91 mm (physische Cabinet-Pixel: 128 × 256).
   - **Einsatzbereich**: Schmale vertikale Glassäulen, gekrümmte zylindrische Türme (bei denen eine Sehnenbreite von 500 mm sich doppelt so gleichmäßig um eine Kurve facettieren lässt wie eine Breite von 1.000 mm) oder hoch gelegene Turmkronen, bei denen die Betrachter vom Gehweg steil nach oben blicken (vertikale Streifen verhindern, dass die Unterkante einer horizontalen Leiste die darüberliegenden LEDs bei steilen Aufwärts-Blickwinkeln abschattet, während horizontal schwenkende Betrachter weiterhin durch die vertikalen Schlitze hindurchsehen).

![Außenfassaden-LED-Display eines Gewerbegebäudes über einer sonnigen Einkaufsstraße in Shanghai](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/outdoor-building-facade-led-shanghai-daylight.jpg)

*Blickwinkel auf Straßenebene und die Ausrichtung der Pfosten-Riegel-Fassade entscheiden, ob ein transparentes Cabinet von 1.000 x 500 mm horizontal montiert oder um 90 Grad gedreht wird (Referenzprojekte von Asia Vision).*

![Optischer Transparenzgrad im Verhältnis zu physischer Pixeldichte und Mindest-Betrachtungsabstand bei verschiedenen transparenten LED-Pitches.](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide-data-chart-2-v2.jpg)

*Abbildung: Zielkonflikte zwischen optischer Transparenz, physischer Pixeldichte (32.768 Dots/m²) und Betrachtungsabstand bei transparenten LED-Fassaden.*

## Treiberarchitektur mit hoher Bildwiederholrate: Warum transparente Displays ≥7.680 Hz benötigen

Weil eine transparente Outdoor-LED-Wand P3,91–7,82 (in der Beispiel-PI mit Transparenz-Referenzwerten von 55 % / 72 % angegeben; die exakte optische Durchlässigkeit und das strukturelle Öffnungsverhältnis werden pro Projektzeichnung bestätigt) hinter den LED-Leisten erhebliche offene Glasfläche lässt, belichten Kameras, die die Fassade filmen (etwa Smartphone-Kameras in einer Einkaufsstraße oder Broadcast-Kameras bei einer Modenschau – siehe unseren [Leitfaden zum Kamera-Flimmern](https://asiavisionled.com/blog/led-display-camera-flicker-guide) und den [Leitfaden für Laufstege](https://asiavisionled.com/blog/led-fashion-runway-guide)) auf helles Tageslicht oder helle Ladenbeleuchtung. Das zwingt die automatische Verschlusszeit der Kamera auf 1/500 s oder 1/1.000 s.

Um schwarze Scanlinien-Balken auf Kameraaufnahmen bei schnellen Tageslicht-Verschlusszeiten zu vermeiden, rüstet Asia Vision die transparente Outdoor-Serie P3,91–7,82 mit schnellen Konstantstrom-Treiber-ICs (**FM6373 / ICN2153** mit integrierter Geisterbild-Unterdrückung) aus, die eine **Bildwiederholrate von ≥7.680 Hz** und **10–16 Bit Graustufen** bei einer Vollsonnen-Helligkeit von **≥7.000 nits** (kundenspezifische Obergrenze / Noch zu bestätigen – über dem Outdoor-Standard von 4.000–5.500 cd/m²) erreichen.

## Häufig gestellte Fragen (FAQ)

**F1: Bedeutet „P3,91–7,82“, dass ich zwischen P3,91 und P7,82 wählen kann, oder sind beide Pitches im selben Cabinet vorhanden?**

Beide Pitches existieren gleichzeitig im selben Cabinet! **3,91 mm** ist der Mittenabstand zwischen den LED-Lampen entlang der Lichtleiste (horizontaler Pitch in der Standardausrichtung), und **7,82 mm** ist der Mittenabstand zwischen benachbarten Lichtleisten (vertikaler Pitch). Zusammen ergeben sie 256 × 128 = **32.768 Dots/m²**.

**F2: Worin besteht der Unterschied zwischen 55 % und 72 % Transparenz im Datenblatt P3,91–7,82?**

Das Beispielangebot für 240 m² Outdoor-Transparent P3,91–7,82 (FOB chinesischer Hafen, Nov. 2026) nennt „Transparenz: 55 % / 72 %“, ohne die photometrische **optische Lichtdurchlässigkeit** (Licht, das durch die aktive LED-Streifenöffnung tritt) vom geometrischen **strukturellen Öffnungsverhältnis** (netto offene Fläche geteilt durch die gesamte montierte Cabinet-Fläche einschließlich Umfangsrahmen und Strom-/Steuerbox) zu trennen. Da beide Kennzahlen unterschiedliche technische Prüfungen bestimmen – Tageslichtmodellierung vs. Windlast-Porosität nach ASCE 7-22 / EN 1991-1-4 –, müssen beide Definitionen und die jeweils geltenden Werte in der unterzeichneten technischen Projektzeichnung bestätigt werden.

**F3: Kann ich das transparente Outdoor-Display P3,91–7,82 an der Gebäudeaußenseite installieren, wo es Regen ausgesetzt ist?**

Ja. Anders als reine Indoor-Transparentdisplays für Glasfenster (Schutzart IP20/IP30) ist die Outdoor-Serie P3,91–7,82 im Druckguss-Aluminiumgehäuse von Asia Vision durchgängig nach **IP65** ausgelegt und arbeitet im Bereich von −20 °C bis +40 °C (10 %–90 % rF, nicht kondensierend) mit wasserdichten Flugsteckern für Strom und Signal und einer Helligkeit von ≥7.000 nits (kundenspezifische Obergrenze / Noch zu bestätigen – über dem Outdoor-Standard von 4.000–5.500 cd/m²). Für windexponierte Gebäudekronen bei Betrachtungsabständen über 15 Metern vergleichen Sie auch unsere **≥IP67 Outdoor-LED-Gitter-Displays P10,4 und P15,625** (1.000 × 1.000 mm).

**F4: Wie werden die transparenten Cabinets von 1.000 × 500 mm für den internationalen Versand verpackt?**

Jedes Druckguss-Aluminium-Cabinet von 1.000 × 500 mm wiegt **≤14,5 kg**. Für Exportaufträge verpackt Asia Vision **6 Cabinets pro transportfertigem Flightcase** (eine Fassade von 240 m² / 480 Cabinets wird beispielsweise in 80 Flightcases verschickt). Das schützt die offenen LED-Streifen vor Gabelstapler- und Seefracht-Vibrationen; hinzu kommen unsere **3 Jahre Garantie**.

**F5: Wie sollte unsere Kreativagentur Content für eine transparente Wand P3,91–7,82 rendern?**

Gestalten Sie Content für maximalen Kontrast auf einem durchsichtigen Display mit **rein schwarzen Hintergründen (RGB 0,0,0)**. Auf einem transparenten LED-Display werden schwarze Pixel vollständig ausgeschaltet und erscheinen als unsichtbares Glas! Vermeiden Sie vollflächig weiße Hintergründe, die das Gebäudeglas verdecken und die maximale Leistung ziehen (800 W/m² gegenüber 240 W/m² bei dynamischer Animation auf schwarzem Hintergrund).

![Transportfertige Flightcases mit LED-Display-Cabinets im Versandbereich des Asia-Vision-Werks in Shenzhen](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/factory-dispatch-flight-cases-packing.jpg)

*Versand per Flightcase im Asia-Vision-Werk in Shenzhen. Transparente Outdoor-Cabinets von 1.000 x 500 mm werden zum Exportschutz zu 6 Einheiten pro Flightcase verpackt (Werksfoto von Asia Vision).*

## Technische Normen & verifizierte Referenzen

- <a href="https://www.weylan-d.com/blog/detail/296/" rel="nofollow">FM6373</a>
- <a href="https://www.yuchip-led.com/1920hz-vs-3840hz-vs-7680hz/" rel="nofollow">Leitfaden zur Bildwiederholrate</a>
- <a href="https://www.ledincloud.com/novastar-vx16s/" rel="nofollow">NovaStar VX16s</a>
- <a href="https://oss.novastar.tech/uploads/2025/10/VX1000-Pro-All-in-One-Controller-Specifications-V1.2.0.pdf" rel="nofollow">VX1000 Pro</a>

## Verwandte technische Leitfäden

- [Outdoor-LED-Gitter vs. transparente vs. massive Fassade – Leitfaden](/blog/outdoor-led-grille-vs-transparent-vs-solid-facade-guide)
- [Indoor-Modul auf Rahmen vs. Druckguss-Cabinet – LED-Leitfaden](/blog/indoor-module-on-frame-vs-die-cast-cabinet-led-guide)
- [Virtueller Pixel vs. physischer Pixel – COB-LED-Einkaufsleitfaden](/blog/virtual-pixel-vs-physical-pixel-cob-led-buying-guide)

## Über den Autor

**David · Co-Founder**

Technische und Exportcompliance-Beratung aus der LED-Display-Fertigung von Asia Vision Technology in Shenzhen (5.000 m²) – mit Schwerpunkt auf COB, SMD, GOB, transparenten Fassaden und der weltweiten Projektabwicklung nach IEC/UL/CE. Kontakt: +86-172-7666-5558

*Hinweis zu den Referenzwerten:* Alle USD/m²-Preise, Verpackungskonfigurationen sowie optischen und elektrischen Angaben in diesem Leitfaden und seinen Diagrammen sind unverbindliche FOB-Richtwerte ab Werk Shenzhen auf Basis beispielhafter Konfigurationen 2026 und stellen kein verbindliches Angebot dar; die endgültigen Spezifikationen, Verpackungsbedingungen und Preise werden projektbezogen in einer schriftlichen Proforma-Rechnung bestätigt.

## Fordern Sie eine Auflösungskarte für Ihre transparente Fassade und einen Beispiel-Videotest an

Die Spezifikation einer transparenten Medienfassade erfordert die Abstimmung von Pfosten-Riegel-Raster der Vorhangfassade, struktureller Eigenlast (≤14,5 kg/Cabinet) und NovaStar-Controller-Skalierung. Vergleichen Sie unsere transparenten und massiven Outdoor-Architekturen anhand unserer [COB-EH-PRO-Serie](https://asiavisionled.com/products/cob-eh-pro), [COB-EF-Serie](https://asiavisionled.com/products/cob-ef) und [D-PRO-Outdoor-Serie](https://asiavisionled.com/products/d-pro), oder **[kontaktieren Sie das Fassaden-Engineering-Team von Asia Vision](https://asiavisionled.com/contact)** mit Ihren Glas-Ansichtszeichnungen, um ein Cabinet-Layout, eine Auflösungskarte für VX16s/VX1000 Pro und ein detailliertes FOB-Angebot zu erhalten.

[Technisches Angebot anfordern](https://asiavisionled.com/contact) | [Per WhatsApp chatten](https://wa.me/8617276665558)
