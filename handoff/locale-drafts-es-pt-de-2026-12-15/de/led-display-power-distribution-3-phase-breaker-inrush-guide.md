---
source_url: https://asiavisionled.com/blog/led-display-power-distribution-3-phase-breaker-inrush-guide
target_lang: de
path: /de/blog/led-display-power-distribution-3-phase-breaker-inrush-guide
source_path: /blog/led-display-power-distribution-3-phase-breaker-inrush-guide
title: "Stromverteilung & Drehstrom-Lastplanung für LED-Displays: Sicherungsauslegung, NEC-80-%-Derating & Einschaltstrombegrenzung | Asia Vision LED"
description: "Elektrisches Planungshandbuch für kommerzielle LED-Videowände: Berechnung des 400-V-Drehstrom-Leiterstroms, Anzahl der 20-A-Abzweigstromkreise nach NEC 210.20(A) (80-%-Dauerlastregel, 120 V vs. 230 V) sowie gestaffeltes Einschalten zur Vermeidung von Einschaltstrom-Auslösungen."
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Draft only. Pending native review and David approval."
---

# Stromverteilung & Drehstrom-Lastplanung für LED-Displays: Sicherungsauslegung, NEC-80-%-Derating & Einschaltstrombegrenzung

![Rückseitiges Leistungsfach eines Outdoor-LED-Display-Cabinets von Asia Vision mit verifizierten Angaben zu Drehstrom-Leiterstrom und NEC-80-%-Sicherungsderating](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-hero_v1.jpg)
*Zuleitungen und 20-A-Abzweigstromkreise kommerzieller LED-Displays müssen auf 100 % Spitzenlast (Vollweiß) unter Berücksichtigung des 80-%-Dauerlast-Deratings nach NEC 210.20(A) ausgelegt werden (Produktfoto von Asia Vision).*

Eine Installation einer LED-Videowand scheitert bei der Inbetriebnahme selten an defekten LEDs – sie scheitert daran, dass die Elektroplanung den Verteiler nach der „typischen Durchschnittsleistung“ statt nach der **Vollweiß-Spitzenleistung** dimensioniert hat, das **Dauerlast-Derating der Leitungsschutzschalter** nicht berücksichtigt wurde oder sämtliche Schaltnetzteile gleichzeitig zugeschaltet werden, sodass der Hauptschalter durch den kapazitiven Einschaltstrom auslöst.

Auf Basis verifizierter Spitzenleistungsdichten von sieben Display-Plattformen von [Asia Vision Technology](https://asiavisionled.com/) führt dieser Leitfaden durch die exakte Berechnung des Drehstrom-Leiterstroms, die Aufteilung einphasiger 20-A-Abzweigstromkreise nach **NEC 210.20(A)** sowie praxisbewährte Regeln für das gestaffelte SPS-Einschalten (PLC) am Beispiel einer kommerziellen **30-m²-Standard-LED-Wand**.

## Spitzenleistung & 400-V-Drehstrom-Leiterstrom (30-m²-Referenzwand)

Elektrische Zuleitungen und Haupt-Leistungsschalter (MCCBs) müssen stets auf **100 % Spitzenleistung** (Vollweiß-Testbild bei der Kalibrierung oder Notfallbeschilderung) ausgelegt werden – niemals auf 30 %–35 % typische durchschnittliche Videolast. Für eine symmetrische Drehstrom-Sternversorgung (`400 V` Außenleiterspannung, `230 V` Strangspannung gegen Neutralleiter, bei einem konservativ angesetzten Leistungsfaktor für Schaltnetzteile von **PF = 0,90**) gilt:

![Rückseitige Struktur einer geriggten LED-Videowand aus mehreren Cabinets mit geordneten AC-Durchschleifleitungen und Signalverteilung über die Cabinet-Spalten](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-inline-1_v1.jpg)
*Symmetrische AC-Durchschleifketten über die Cabinet-Spalten halten die Drehstromlasten auf L1/L2/L3 innerhalb von ±10 % sowie innerhalb der 20-A-Abzweiggrenzen (Werksfoto von Asia Vision).*

$$I_{\text{Leiter}} = \frac{P_{\text{Spitze}}}{\sqrt{3} \times V_{\text{LL}} \times \text{PF}} = \frac{P_{\text{Spitze}}}{1{,}732 \times 400\text{ V} \times 0{,}90}$$

| Asia Vision Plattform | Spitzenleistungsdichte | 30-m²-Spitzenlast | 400-V-Drehstrom-Leiterstrom (PF 0,90) | Typische Anwendung |
| :--- | :--- | :--- | :--- | :--- |
| **CV-PRO+ Indoor COB** | 200 W/m² | **6,0 kW** | **9,6 A / Phase** | Vorstandsräume & 24/7-Leitstände |
| **CV / X-COB Indoor** | 450 W/m² | **13,5 kW** | **21,7 A / Phase** | Unternehmenslobbys & Broadcast-Studios |
| [**M-PRO**](https://asiavisionled.com/products/m-pro) **/ R-PRO Indoor** | 560 W/m² | **16,8 kW** | **26,9 A / Phase** | Festinstallierte Gewerbe- & Retail-LED-Videowände |
| **D-PRO Common Cathode** | 620 W/m² | **18,6 kW** | **29,8 A / Phase** | Energiesparender Außenbereich mit Frontservice |
| **E / ZH / [COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro)** | 680 W/m² | **20,4 kW** | **32,7 A / Phase** | Touring-Vermietung & Outdoor-COB |
| **EH Outdoor Rental** | 780 W/m² | **23,4 kW** | **37,5 A / Phase** | Hochhelle Outdoor-Bühnen-SMD |
| **A-Series Outdoor (AH4/5)** | 850 W/m² | **25,5 kW** | **40,9 A / Phase** | 5-V-Outdoor-Festinstallationen / Werbetafeln |

![Spitzenleistung (kW) und 400-V-Drehstrom-Leiterstrom (A, PF = 0,90) einer 30-m²-LED-Wand – technisches Datendiagramm 1 von Asia Vision LED Display](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-data-chart-1_v1.jpg)
*Datendiagramm 1: Spitzenleistung (kW) und 400-V-Drehstrom-Leiterstrom (A, PF = 0,90) einer 30-m²-LED-Wand.*

*(Hinweis für nordamerikanische 208-V-Drehstromstandorte: Der Leiterstrom bei `208 V` ist um den Faktor `400 / 208 = 1,92×` höher pro Phase – eine 25,5-kW-Wand der `A-Series` zieht beispielsweise **78,6 A/Phase** bei 208 V Drehstrom gegenüber **40,9 A/Phase** bei 400 V Drehstrom.)*

## Aufteilung von 20-A-Abzweigstromkreisen nach NEC 210.20(A) (80-%-Dauerlastregel)

Da kommerzielle LED-Wände durchgehend **3 Stunden oder länger** betrieben werden, gelten sie normativ als **Dauerlasten**. Nach **NEC Section 210.20(A)** müssen standardmäßige thermisch-magnetische Leitungsschutzschalter mit 80-%-Nennlast mindestens auf **125 % der Dauerlast** ausgelegt werden – ein **20-A-Schalter** darf folglich dauerhaft maximal **16 A** führen (wie von <a href="https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/" rel="nofollow">NOARK Electric</a> und <a href="https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/" rel="nofollow">Schneider Electric</a> im Detail erläutert).

Bei `16 A` Dauerstrom und `PF = 0,90` ergibt sich:

- **Einphasiger 120-V-Stromkreis (20 A):** 16 A × 120 V × 0,90 = **1,728 kW** nutzbar pro Leitungsschutzschalter.
- **Einphasiger 230-V-Stromkreis (20 A):** 16 A × 230 V × 0,90 = **3,312 kW** nutzbar pro Leitungsschutzschalter.

| Asia Vision Plattform (30 m²) | Spitzenlast (kW) | Min. 20-A-Stromkreise @ 120 V | Min. 20-A-Stromkreise @ 230 V |
| :--- | :--- | :--- | :--- |
| **CV-PRO+ (200 W/m²)** | 6,0 kW | **4 Stromkreise** | **2 Stromkreise** |
| **CV / X-COB (450 W/m²)** | 13,5 kW | **8 Stromkreise** | **5 Stromkreise** |
| **M-PRO / R-PRO (560 W/m²)** | 16,8 kW | **10 Stromkreise** | **6 Stromkreise** |
| **D-PRO CC (620 W/m²)** | 18,6 kW | **11 Stromkreise** | **6 Stromkreise** |
| **E / ZH / EH-PRO (680 W/m²)** | 20,4 kW | **12 Stromkreise** | **7 Stromkreise** |
| **EH Outdoor (780 W/m²)** | 23,4 kW | **14 Stromkreise** | **8 Stromkreise** |
| **A-Series AH4/5 (850 W/m²)** | 25,5 kW | **15 Stromkreise** | **8 Stromkreise** |

![Erforderliche 20-A-Abzweigstromkreise für eine 30-m²-Wand: 120 V vs. 230 V (NEC-80-%-Regel) – technisches Datendiagramm 2 von Asia Vision LED Display](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-data-chart-2_v1.jpg)
*Datendiagramm 2: Erforderliche 20-A-Abzweigstromkreise für eine 30-m²-Wand: 120 V vs. 230 V (NEC-80-%-Regel).*

Sofern die örtlichen Elektrovorschriften es zulassen, halbiert die Versorgung großer LED-Wände mit **208 V–240 V** statt 120 V nahezu die Anzahl der Abzweigstromkreise, den Kupferquerschnitt der Zuleitungen und die Baugröße des Verteilerschranks.

## Phasenausgleich im Drehstromnetz & Vermeidung kapazitiver Einschaltstrom-Auslösungen

Zwei abschließende technische Schutzmaßnahmen verhindern Fehlauslösungen am Tag der Inbetriebnahme:

![Geöffnetes rückseitiges Leistungsfach eines D-PRO-Outdoor-LED-Cabinets von Asia Vision mit doppelten Schaltnetzteilen und zentraler Stromverteilerplatine](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-inline-2_v1.jpg)
*Doppelte Schaltnetzteile in einem D-PRO-Cabinet von Asia Vision: Eingangskondensatoren über 60–120 Cabinets erfordern gestaffelte SPS-Schütze (3–5 s Taktung), um Einschaltstrom-Auslösungen zu vermeiden (Produktfoto von Asia Vision).*

1. **Abzweiglasten innerhalb von ±10 % auf L1, L2 und L3 verteilen:** Teilen Sie die Cabinet-Spalten gleichmäßig auf die Phasen auf (bei 6 Abzweigstromkreisen beispielsweise je 2 Stromkreise auf L1, L2 und L3). Stark unsymmetrische Phasen erhöhen den Neutralleiterstrom und können vorgeschaltete Fehlerstrom-Schutzeinrichtungen (RCD) auslösen.
2. **Gestaffelte Einschalt-Schütze einsetzen (3–5 Sekunden Zeitversatz):** Jedes LED-Cabinet enthält ein Schaltnetzteil mit kapazitiven Eingangspuffern. Werden 60–120 Cabinets exakt zur selben Millisekunde zugeschaltet, entsteht eine kurze **Einschaltstromspitze**, die Standard-Leitungsschutzschalter der Charakteristik B/C selbst bei geringem Dauerstrom auslösen kann. Planen Sie einen **mehrstufigen SPS-Stromverteilerschrank (PLC)** ein, der die Ausgangsschütze in 3–4 Gruppen im Abstand von jeweils 3–5 Sekunden zuschaltet – kombiniert mit **Leitungsschutzschaltern der Charakteristik C oder D** sowie eigenen Überspannungsschutzgeräten (SPDs) für Außeninstallationen.

## Häufige Fragen (FAQ)

### 1. Kann der Hauptschalter nach der Durchschnittsleistung (ca. 30 %–35 % der Spitzenleistung) ausgelegt werden?
Nein. Während die Durchschnittsleistung die richtige Grundlage zur Abschätzung der **monatlichen Stromkosten** ist, verlangen Elektrovorschriften und fachgerechte Planung die Dimensionierung von Zuleitungen und Schutzschaltern auf **100 % Spitzenlast**, damit ein Vollweiß-Kalibrierungsbild oder sehr helle Inhalte niemals den Schutzschalter auslösen.

### 2. Wie viele Cabinets lassen sich an einer einzelnen 20-A-PowerCON-/AC-Durchschleifleitung betreiben?
Addieren Sie die Spitzenleistung je Cabinet (`Cabinet-Fläche × Spitzenleistung in W/m²`) und bleiben Sie unter **1.728 W** (120 V) bzw. **3.312 W** (230 V). Bei `EH3.91` im Format 500×500 mm (`0,25 m² × 780 W/m² = 195 W/Cabinet`) begrenzen Sie jede Kette beispielsweise auf **8 Cabinets @ 120 V** bzw. **16 Cabinets @ 230 V** – und überschreiten Sie niemals die zulässige Strombelastbarkeit der verwendeten AC-Steckverbinder.

### 3. Warum vereinfacht der Wechsel von A-Series (850 W/m²) auf CV-PRO+ (200 W/m²) oder D-PRO (620 W/m²) die bauseitige Elektroinstallation?
Eine geringere Spitzenleistungsdichte reduziert direkt die erforderliche Anzahl der Abzweigstromkreise sowie den Zuleitungsquerschnitt. Bei einer 30-m²-Wand an 120 V senkt `D-PRO` die Anzahl der benötigten 20-A-Sicherungen von **15 auf 11**, während `CV-PRO+` im Innenbereich lediglich **4 Stromkreise** benötigt.

### 4. Liefert Asia Vision vorverdrahtete SPS-Stromverteilerschränke zusammen mit LED-Wand-Bestellungen?
Ja. Asia Vision liefert aus unserem [Werk in Shenzhen](https://asiavisionled.com/factory) kundenspezifisch ausgelegte Drehstrom-SPS-Stromverteilerschränke, exakt abgestimmt auf die Spitzenleistung in kW, die örtliche Netzspannung (`120/208 V` oder `230/400 V`) und die gestaffelten Einschaltstufen Ihres LED-Displays.

### Technische Referenzen & Primärquellen
- [Asia Vision Technology](https://asiavisionled.com/) (https://asiavisionled.com/)
- [**M-PRO**](https://asiavisionled.com/products/m-pro) (https://asiavisionled.com/products/m-pro)
- [COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro) (https://asiavisionled.com/products/cob-eh-pro)
- <a href="https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/" rel="nofollow">NOARK Electric</a> (https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/)
- <a href="https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/" rel="nofollow">Schneider Electric</a> (https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/)
- [Werk in Shenzhen](https://asiavisionled.com/factory) (https://asiavisionled.com/factory)

### Verwandte technische Leitfäden
- [Common Cathode vs. Common Anode LED-Displays: Dual-Rail-Spannungsphysik, Spitzenleistung & 5-Jahres-Energieberechnung](/blog/common-cathode-vs-common-anode-led-display-power-voltage-guide)
- [500×500 mm vs. 500×1000 mm Rental-LED-Cabinets: Werkspreisvorteile, Rigging-Übergänge & Flottenkalkulation](/blog/500x500-vs-500x1000-rental-led-cabinet-cost-rigging-guide)
- [Scan-Modus bei LED-Displays erklärt (1/2S bis 1/64S): Multiplex-Tastverhältnis, Helligkeit & Treiber-IC-Abwägungen](/blog/led-display-scan-mode-multiplexing-1-8-1-16-1-32-1-64-guide)

**Über den Autor — Asia Vision Technology Engineering Team**  
Verfasst vom B2B-Systemtechnik-Team bei [Asia Vision Technology](https://asiavisionled.com/) (5.000-m²-Werk für LED-Displays in Shenzhen, Class-10,000-COB-Reinraum, 72-Stunden-Burn-in-Qualitätskontrolle). Alle Leistungsdichten, Cabinet-Geometrien, Scan-Verhältnisse und EXW-Referenzpreise basieren auf verifizierten Werks-Produktionsspezifikationen.

### Technische Zeichnungen & EXW-Angebot ab Werk anfordern
Bereiten Sie bauseitige Elektrozeichnungen für eine geplante LED-Wand vor? Prüfen Sie die exakten Spitzenleistungsdaten in W/m² aller Indoor- und Outdoor-Modelle von Asia Vision auf asiavisionled.com, bevor Sie die Ausführungspläne für die Elektroinstallation freigeben.

- [Per WhatsApp chatten (+86 172 7666 5558)](https://wa.me/8617276665558)
- [Projektangebot anfordern](https://asiavisionled.com/contact)
