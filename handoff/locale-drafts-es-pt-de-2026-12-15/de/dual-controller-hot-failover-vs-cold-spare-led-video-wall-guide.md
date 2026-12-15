---
title: "Primary/Backup-Dual-Controller-Hot-Failover vs. Einzelprozessor + Cold-Spare-Rack-Architekturen für einsatzkritische LED-Wände | Asia Vision"
meta_description: "Vergleich zwischen aktiven Primary/Backup-Dual-Controller-Hot-Failover-Schleifen und Einzelprozessor-plus-Cold-Spare-Rack-Architekturen für 24/7-Leitstände und Live-Broadcast-LED-Wände mit NovaStar-Standardtopologie und RH-PRO COB Dreifach-Redundanz."
slug: dual-controller-hot-failover-vs-cold-spare-led-video-wall-guide
target_lang: de
path: /de/blog/dual-controller-hot-failover-vs-cold-spare-led-video-wall-guide
source_url: https://asiavisionled.com/blog/dual-controller-hot-failover-vs-cold-spare-led-video-wall-guide
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Formeller B2B-Entwurf auf Deutsch (Sie-Form) für LED-Display- und LED-Wand-Ausschreibungen; Faktenabgleich für NovaStar-Standard, Werksabgang in 18 Tagen nach Auftragsbestätigung, Gründungsjahr 2021 und Autorenprofil David · Co-Founder (+86-172-7666-5558) durchgeführt."
---

# Primary/Backup-Dual-Controller-Hot-Failover vs. Einzelprozessor + Cold-Spare-Rack-Architekturen für einsatzkritische LED-Wände

**Auswahlvergleich** | Aktualisiert: 2026-11-30 | Von David

![Dual-Controller-Hot-Failover vs. Cold-Spare](https://asiavisionled.com/images/blog/batch27/B27-06_hero.webp)

> **Technisches Briefing & Anwendungsbereich**  
> Für 24/7-Leitstände und Live-Broadcast-LED-Wände vergleicht dieser Leitfaden aktive Primary/Backup-Dual-Controller-Hot-Failover-Schleifen mit Einzelprozessor-plus-Cold-Spare-Rack-Architekturen auf Basis der NovaStar-Standardtopologie und der Dreifach-Redundanz der RH-PRO COB Serie.

**Kurze Antwort:** Für 24/7-Leitstände, Notfall-Einsatzzentralen und Live-Broadcast-Studios rechtfertigt ein **Primary/Backup-Dual-Controller-Hot-Failover** seinen **exemplarischen Rack-Controller-CapEx-Index von ~2,15×** immer dann, wenn **selbst ein 3- bis 5-minütiger Bildausfall inakzeptabel ist** – die automatische Umschaltung erfolgt innerhalb eines Einzelbildes (`<20 ms`), ohne die aktive Port-Kapazität zu reduzieren. Umgekehrt spart in unserem **exemplarischen Controller-CapEx-Modell** ein **Einzelprozessor in Kombination mit einem vorkonfigurierten Cold-Spare-Gerät** im Rack (~1,85× gegenüber ~2,15×) rund 15 % der Dual-Controller-Investitionskosten und reicht für Unternehmenslobbys oder Auditorien aus, die einen etwa 3-minütigen manuellen Cat6-Kabelwechsel tolerieren können. Projektübergreifend ist **`NovaStar`** bei Asia Vision die bestätigte Standardmarke für Steuerungssysteme (Colorlight oder Brompton werden ebenfalls unterstützt, sofern sie in Ihren Projektanforderungen und der schriftlichen Proforma-Rechnung festgelegt sind).

Redundanz gehört zu den am häufigsten missverstandenen Positionen in AV-Ausschreibungen. Einkäufer fordern oft „volle Redundanz“, ohne zu präzisieren, ob damit ein **Controller-Hot-Failover auf Rack-Ebene**, ein **geschlossenes Ethernet-Loop-Backup an einem Einzelcontroller** oder eine **Dreifach-Redundanz auf Cabinet-Ebene** (duale Netzteile + duale Empfangskarten + duale Signalpfade) gemeint ist. Werden diese Ebenen verwechselt, bleibt entweder ein Single Point of Failure im Rack bestehen oder Budget wird für ungenutzte Port-Kapazität gebunden.

## 1. Wiederherstellungszeit vs. Rack-CapEx: Drei Redundanzstufen

Wie in unserem [Leitfaden zur Ethernet-Port-Auslastung von NovaStar VX1000 Pro vs. VX16s](https://asiavisionled.com/blog/novastar-vx1000-pro-vs-vx16s-ethernet-port-loading-guide) erläutert, trägt jeder 1-Gbps-Ethernet-Ausgangsport bis zu **650.000 Pixel** bei 8-Bit @ 60 Hz. Wie Sie diese Ports verkabeln, bestimmt sowohl Ihre Wiederherstellungszeit als auch Ihr nutzbares Pixelbudget:

| Rack-Architektur | Geschätzte Wiederherstellungszeit nach Bildausfall | Controller-CapEx-Index | Nutzbare Port-Kapazität | Geeigneter Einsatzbereich |
| :--- | :--- | :--- | :--- | :--- |
| **Einzelcontroller (ohne Ersatzgerät)** | ~2 Stunden – 2 Tage (Versand) | 1,00× | 100 % (6,5 Mio. beim VX1000 Pro) | Unkritische Beschilderung |
| **Einzelcontroller + Cold Spare** | **~3 Minuten** (manueller Wechsel) | ~1,85× | 100 % (oder 50 % bei Loop-Backup) | Unternehmenslobbys, Auditorien |
| **Dual-Controller-Hot-Failover** | **<20 ms (<1 Frame)** | ~2,15× | **100 % auf beiden Geräten** | **24/7-SOC, Broadcast, Verteidigung** |

*Hinweis: CapEx-Multiplikatoren und Wiederherstellungszeiten sind exemplarische Engineering-Modelle. Das tatsächliche Failover-Verhalten hängt von Controller-Firmware, Genlock-/Sync-Konfiguration und der Verteilung der Eingangssignale ab.*

![LED-Steuerungsredundanz: Hot-Failover vs. Cold-Spare-Diagramm](https://asiavisionled.com/images/blog/batch27/B27-06_chart1.webp)
*LED-Steuerungsredundanz: Hot-Failover vs. Cold-Spare-Diagramm*

![Rückseitige Ethernet- und Strom-Daisy-Chain-Verkabelung](https://asiavisionled.com/images/blog/batch27/B27-06_real1.webp)
*Rückseitige Ethernet- und Strom-Daisy-Chain-Verkabelung*

## 2. Die Port-Halbierungs-Rechnung: Einzelgerät-Loop-Backup vs. Dual-Controller-Hot-Failover

Eine häufige Engineering-Falle entsteht, wenn Integratoren ein **geschlossenes Ethernet-Loop-Backup an einem einzelnen Controller** aktivieren (z. B. Ports 1–5 als Primärausgänge und Ports 6–10 als Rücklaufschleifen an einem einzelnen **NovaStar VX1000 Pro**). Zwar schützt dies vor einem durchtrennten Cat6-Kabel, **halbiert jedoch die nutzbare Pixelkapazität**:

- **Einzelner VX1000 Pro mit Loop-Backup:** Sinkt von 6,50 Mio. Pixel auf **3,25 Mio. Pixel** (5 aktive Schleifen × 650.000 Pixel).
- **Einzelner VX16s mit Loop-Backup:** Sinkt von 10,40 Mio. Pixel auf **5,20 Mio. Pixel** (8 aktive Schleifen × 650.000 Pixel) – damit kann ein einzelner VX16s eine native 4K-UHD-LED-Wand (8,29 Mio. Pixel) im Loop-Backup nicht mehr ansteuern!
- **Dual-Controller-Primary/Backup-Hot-Failover:** Zwei synchronisierte Prozessoren (beide erhalten identische gesplittete HDMI-/DP-/SDI-Signale) erhalten **100 % volle Pixelkapazität** (6,50 Mio. bzw. 10,40 Mio. Pixel) *und* schützen gleichzeitig vor Kabelbrüchen sowie vor Hardwareausfällen des Prozessors.

![Nutzbare Pixelkapazität: Einzelgerät-Loop vs. Dual-Controller-Hot-Failover](https://asiavisionled.com/images/blog/batch27/B27-06_chart2.webp)
*Nutzbare Pixelkapazität: Einzelgerät-Loop vs. Dual-Controller-Hot-Failover*

## 3. Den Cabinet-Kreislauf schließen: Warum echte Null-Ausfallzeit RH-PRO COB erfordert

Duale Prozessoren im Rack können eine LED-Wand nicht retten, wenn eine **einzelne Empfangskarte oder ein Netzteil in einem Cabinet** ausfällt – es sei denn, das Cabinet selbst verfügt über interne Redundanz:

- **[RH-PRO COB Serie](https://asiavisionled.com/products/rh-pro-cob):** Die Flaggschiff-Fine-Pitch-COB-Linie von Asia Vision (P0.78 / P0.93 / P1.25 / P1.56, DCI-P3 ≥99 %) bietet **vollständige Dreifach-Redundanz: duale Netzteile, duale Empfangskarten und duale Signalpfade**. Fällt eine Karte oder ein Netzteil aus, bleibt das Bild aktiv und die defekte Komponente wird später im Wartungsfenster getauscht.
- **Richtlinie für Steuerungssysteme:** **NovaStar** ist die bestätigte Standard-Steuerungsplattform von Asia Vision für Indoor-, Outdoor- und Rental-Serien. Sofern Ihre Ausschreibungsunterlagen **Colorlight** oder **Brompton** vorschreiben, integrieren wir diese Systeme gemäß Ihrer schriftlichen Projektspezifikation und Proforma-Rechnung (PI).

![Rückseitige Controller- und HUB-Struktur eines Aluminium-Druckguss-LED-Cabinets](https://asiavisionled.com/images/blog/batch27/B27-06_real2.webp)
*Rückseitige Controller- und HUB-Struktur eines Aluminium-Druckguss-LED-Cabinets*

## 4. Beschaffungs-Checkliste für Redundanz-Architekturen

Bevor Sie die Stückliste (BOM) für Ihr Steuerungs-Rack freigeben:

1. **Ausfalltoleranz in Sekunden quantifizieren:** Ist ein 3-minütiger manueller Wechsel akzeptabel, reduziert ein vorab geflashtes Cold-Spare-Gerät (mit identischen `.rcfgx`-Dateien) die Rack-Komplexität; ist `<1 Frame` Kontinuität zwingend erforderlich, spezifizieren Sie ein aktives Primary/Backup-Hot-Failover.
2. **Videoeingänge und Stromzuführungen doppelt auslegen:** Hot-Failover versagt, wenn beide Controller an einer einzelnen ungepufferten HDMI-Quelle oder einer einzelnen Steckdosenleiste ohne USV hängen; versorgen Sie Primary- und Backup-Controller über getrennte USV-Stromkreise und Dual-Output-Matrix-/DA-Ports.
3. **Redundanz auf Cabinet-Ebene prüfen:** Legen Sie dreifach redundante Cabinet-Anforderungen nur dort fest, wo die gewählte Serie (wie die [RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob)) ausdrücklich duale Netzteile und duale Empfangskarten umfasst.
4. **Lieferzeit und Ersatzteile bestätigen:** Standardprojekte erfolgen mit unserem **Werksabgang in 18 Tagen nach Auftragsbestätigung** ab Shenzhen; kombinieren Sie einsatzkritische LED-Wände mit `3 %–5 %` optionalen kostenpflichtigen Ersatzmodulen aus derselben Produktionscharge sowie Ersatz-Empfangskarten von **NovaStar**.

## Durchgängige Redundanz planen: Von Dual-Power-Cabinets bis zu Glasfaser-Schleifen

Echte 24/7-Verfügbarkeit in einem Leitstand, einem Flugsicherungsturm oder einem Live-Broadcast-Studio erfordert die Beseitigung von **Single Points of Failure** auf jeder Ebene – nicht nur den Kauf eines zweiten Videoprozessors. Eine **Primary/Backup-Dual-Controller-Hot-Failover**-Topologie schützt das LED-Display nur dann zuverlässig, wenn die nachgelagerte Stromversorgung, Signalverteilung und die Cabinet-Empfangskarten gleichermaßen redundant ausgelegt sind:

1. **Duale Netzteile und duale Empfangskarten auf Cabinet-Ebene:** Spezifizieren Sie die [RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob) für einsatzkritische Indoor-Fine-Pitch-Installationen, bei denen duale Netzteile und duale Empfangskarten in jedem Cabinet sicherstellen, dass ein einzelner Netzteil- oder Kartenausfall kein Cabinet-Feld dunkel schaltet.
2. **Geschlossene Cat6A-/Glasfaser-Signalführung:** Verkabeln Sie die Primärports von **NovaStar** (bestätigte Standardmarke bei Asia Vision; Colorlight oder Brompton gemäß Projektspezifikation unterstützt) von Controller A an den Anfang jeder Cabinet-Kette und die Backup-Ports von Controller B an das *entgegengesetzte Ende* genau derselben Kette. Fällt ein RJ45-Patchkabel oder ein Glasfaser-Transceiver mitten in der Reihe aus, kehrt die Datenrichtung automatisch innerhalb eines Einzelbildes um.
3. **Unabhängige USV- und Dual-PDU-Rack-Einspeisungen:** Schließen Sie Primary- und Backup-Controller niemals an denselben Leitungsschutzschalter oder dieselbe einzelne USV-Einheit an. Speisen Sie Controller A über USV-Bus A und Controller B über USV-Bus B ein, damit das Auslösen einer einzelnen PDU niemals beide Prozessoren gleichzeitig abschaltet.

## Typische Ausfallursachen in Redundanzsystemen: Glasfaser-Transceiver, Genlock & Rack-Thermik

Wenn AV-Integratoren eine **Primary/Backup-Dual-Controller-Hot-Failover**-Schleife planen, untergraben drei oft übersehene Fehlerquellen beim Rack-Aufbau die theoretische Verfügbarkeit:

1. **Nicht abgeglichene SFP-Glasfasermodule:** Bei langen Glasfaserstrecken zwischen AV-Rack und Leitstand-LED-Wand müssen Single-Mode- bzw. Multi-Mode-SFP-Wellenlängen zwischen Primary- und Backup-Glasfaserkonvertern von **NovaStar** exakt übereinstimmen, damit Failover-Verbindungen verzögerungsfrei synchronisieren.
2. **Verlust des Genlock-Referenzsignals:** Teilen sich beide Prozessoren einen ungepufferten externen Taktgenerator, der ausfällt, können beide Controller gleichzeitig driften; setzen Sie einen Dual-Output-Sync-Verteilverstärker oder ein redundantes internes Sync-Fallback ein.
3. **Thermische Abluft im Rack:** Werden zwei leistungsstarke Videoprozessoren direkt über Leistungsverstärkern ohne 1HE-Lüftungsabstandshalter oder geordnete Front-to-Back-Luftführung gestapelt, steigen die internen FPGA-Temperaturen und erhöhen das Risiko thermischer Aussetzer im 24/7-Dauerbetrieb.

## Kosten-Nutzen-Matrix für Redundanz nach Anlagenkategorie

| Anlagenkategorie | Empfohlene Steuerungsarchitektur | Passende Cabinet-Hardware | Erwartetes Failover-Verhalten |
| :--- | :--- | :--- | :--- |
| **24/7-Einsatzkritischer NOC / Broadcast** | Primary/Backup **NovaStar** Hot-Failover-Schleife | [RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob) (duales Netzteil & duale Empfangskarte) | Automatische Umschaltung innerhalb eines Einzelbildes ohne Bedienereingriff |
| **Vorstandsraum / Auditorium** | Einzelner **NovaStar**-Prozessor + vorkonfigurierter Cold Spare | [M-PRO](https://asiavisionled.com/products/m-pro) (16:9 Frontservice) | 10–15 Minuten manueller Kabelwechsel im lokalen AV-Rack |
| **Multi-Zone-Sportsbook / Arena** | Duale redundante **NovaStar**-Glasfaserprozessoren + Genlock | [COB Z](https://asiavisionled.com/products/cob-z) / [D-PRO](https://asiavisionled.com/products/d-pro) | Synchronisiertes Loop-Failover über Haupt-LED-Wand und Bandenflächen |

## Inbetriebnahme- und Failover-Testprotokoll vor der Übergabe

Selbst die beste Dual-Controller-Architektur versagt, wenn Betreiber das Failover niemals unter Live-Last testen oder Konfigurationsänderungen nicht zwischen Primary- und Backup-Gerät abgleichen:

- **Synchronisierte `.rcfgx`-Dateien und Preset-Spiegelung:** Immer wenn ein Techniker Helligkeit, Farbtemperatur oder Eingangsfenster-Presets am Primary-Prozessor von **NovaStar** anpasst, muss die identische Konfiguration sofort auf den Backup-Prozessor gespiegelt werden.
- **Abnahmetest durch Live-Kabelzug und Stromabschaltung:** Ziehen Sie während der Inbetriebnahme vor Ort bei laufender 60-Hz-Videowiedergabe physisch das Netzkabel des Primary-Prozessors sowie das Cat6A-Kabel an Port 1 ab, um eine nahtlose Umschaltung ohne sichtbare Schwarzbild-Artefakte nachzuweisen.
- **Cold-Spare-Bereitschaft für unkritische Standorte:** In Unternehmenslobbys oder Auditorien mit [M-PRO](https://asiavisionled.com/products/m-pro), in denen ein manueller Wechsel von 10 bis 15 Minuten vertretbar ist, ermöglicht ein vorkonfigurierter Cold-Spare-Prozessor im AV-Rack zusammen mit `3 %–5 %` optionalen kostenpflichtigen Ersatzmodulen erhebliche CapEx-Einsparungen.
- **Abstimmung auf den Werksabgang in 18 Tagen nach Auftragsbestätigung:** Planen Sie Rack-Aufbau und Steuerungsvorbereitung rund um den bestätigten **Werksabgang in 18 Tagen nach Auftragsbestätigung** aus unserem [Werk in Shenzhen](https://asiavisionled.com/factory) (inklusive 72-Stunden-Burn-in-Alterungstest), zuzüglich See- oder Luftfrachtlaufzeit.

---

## Häufig gestellte Fragen (FAQ)

### Welche Marke ist das Standard-LED-Steuerungssystem von Asia Vision?
NovaStar ist die bestätigte Standardmarke für Steuerungssysteme bei Asia Vision. Wir unterstützen zudem Controller von Colorlight und Brompton, sofern diese in Ihren Projektanforderungen spezifiziert und in der schriftlichen Proforma-Rechnung bestätigt sind.

### Muss ein Cold-Spare-Prozessor vorkonfiguriert sein?
Ja. Fordern Sie bereits während des werksseitigen 72-Stunden-Burn-in-Tests an, dass die identische `.rcfgx`-Cabinet-Mapping- und Helligkeitskalibrierungsdatei sowohl auf das Primary- als auch auf das Cold-Spare-Gerät geflasht wird – zuzüglich einer Archivkopie auf USB –, sodass ein Techniker vor Ort lediglich die Kabel umstecken muss.

### Ist eine Redundanz mit dualem Netzteil und dualer Empfangskarte für jedes Indoor-Cabinet von Asia Vision verfügbar?
Nein. Vollständige Dreifach-Redundanz (duales Netzteil + duale Empfangskarte + dualer Signalpfad) ist ein dediziertes Merkmal unserer Flaggschiff-Serie RH-PRO COB. Bitte bestätigen Sie die genauen Redundanzanforderungen je Serie vor der Bestellung.

### 4. Erfordert NovaStar Hot-Failover eine identische Empfangskarten-Firmware in jedem Cabinet?
Ja. Alle Cabinets in einer Primary/Backup-Redundanzschleife von **NovaStar** müssen mit übereinstimmender Empfangskarten-Firmware und synchronisierten `.rcfgx`-Mapping-Dateien laufen. Asia Vision prüft dies während des 72-Stunden-Burn-in-Tests im Werk vor dem **Werksabgang in 18 Tagen nach Auftragsbestätigung**.

### 5. Wann sollten wir Dual-Controller-Hot-Failover mit RH-PRO COB Cabinets kombinieren?
Kombinieren Sie Dual-Controller-Hot-Failover mit [RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob) immer dann, wenn ein 24/7-NOC, ein Broadcast-Desk oder eine Notfall-Leitstand-LED-Wand selbst einen 5-minütigen Ausfall eines einzelnen Feldes nicht tolerieren kann, da die RH-PRO COB interne Redundanz durch duale Netzteile und duale Empfangskarten in jedem Cabinet bietet. Die Kombination aus Redundanz auf Cabinet-Ebene, **NovaStar**-Dual-Controller-Hot-Failover-Schleifen, Dual-PDU-Rack-Einspeisungen und einem vorab bereitgestellten `3 %–5 %` optionalen kostenpflichtigen Ersatzmodul-Set bietet 24/7-Leitständen einen robusten, einzelfehlertoleranten Betrieb über viele Jahre im Dauerbetrieb. Darüber hinaus stellt die Dokumentation von Failover-Testverfahren, USV-Batteriewechselintervallen und `.rcfgx`-Versionskontrolle in einem dedizierten NOC-Betriebshandbuch sicher, dass Schichttechniker unter Zeitdruck saubere Wiederherstellungsschritte ausführen, ohne Konfigurationsabweichungen zwischen Primary- und Backup-Controller einzuführen. Die Verifizierung von Dual-PDU-Rack-Einspeisungen, abgestimmter SFP-Optik und jährlichen Live-Failover-Übungen gewährleistet eine kontinuierliche 24/7-Verfügbarkeit des LED-Displays in einsatzkritischen Leitständen und Live-Broadcast-Studios. Die Kopplung redundanter **NovaStar**-Controller mit Dual-Power-Cabinets der Serie [RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob) und einem bereitgestellten `3 %–5 %` optionalen kostenpflichtigen Ersatzmodul-Set gibt technischen Leitern volle Betriebssicherheit.

---

**Sie planen eine 24/7-Leitstand- oder Broadcast-LED-Wand?** Teilen Sie Ihre gewünschte Auflösung und Ihre Verfügbarkeits-SLA mit dem [Asia Vision Engineering Team](https://asiavisionled.com/products-v2), um ein geprüftes **NovaStar**-Port-Topologiediagramm und eine Redundanz-Stückliste zu erhalten.

## Quellen und weiterführende Informationen

- [Asia Vision – RH-PRO COB Serie mit vollständiger Redundanz](https://asiavisionled.com/products/rh-pro-cob)
- [Asia Vision – M-PRO 16:9 Indoor-Fine-Pitch-Serie](https://asiavisionled.com/products/m-pro)
- [Asia Vision – Werk in Shenzhen & 72-Stunden-Burn-in-Qualitätssicherung](https://asiavisionled.com/factory)

## Verwandte Artikel

- [LED-Videowand-Prozessor Einkaufsleitfaden 2026](https://asiavisionled.com/blog/led-video-wall-processor-buying-guide-2026)
- [Leitfaden für den Betrieb von LED-Displays in Leitständen](https://asiavisionled.com/blog/led-display-control-room-operations)
- [Leitfaden zur Inbetriebnahme und Abnahme von LED-Displays](https://asiavisionled.com/blog/commissioning-acceptance)

## Über den Autor

**David · Co-Founder** ([+86-172-7666-5558](https://wa.me/8617276665558)) ist Spezialist für Export-Compliance und technische Beschaffung bei [Asia Vision Technology](https://asiavisionled.com/factory), einem 2021 gegründeten Hersteller von LED-Displays mit Sitz in Shenzhen. Er prüft Werksangebote, Bedingungen für Proforma-Rechnungen (PI), technische Einreichungsunterlagen sowie Exportlogistik-Dokumentationen für B2B-Käufer und AV-Systemintegratoren weltweit.

## Projektangebot anfordern

Möchten Sie technische Spezifikationen, Werkslieferzeiten und kaufmännische Konditionen für Ihr nächstes LED-Wand-Projekt verbindlich festlegen? Kontaktieren Sie das [Asia Vision Engineering- & Export-Team](https://asiavisionled.com/contact) mit Ihrem gewünschten Pixelpitch, den Display-Abmessungen, der Installationsumgebung und dem Zielhafen, um innerhalb von 24 Stunden ein detailliertes Werksangebot zu erhalten.

---

### Werksspezifikation und Angebot anfordern

Senden Sie Ihre Wandgröße, den Pixelpitch, den Betrachtungsabstand und die Installationsumgebung an Asia Vision Technology. Die Standardfertigung in unserem 5.000 m² großen Werk in Shenzhen umfasst einen 72-Stunden-Burn-in-Test sowie den Werksabgang in 18 Tagen nach Auftragsbestätigung.

- [Technisches Angebot anfordern](https://asiavisionled.com/contact)
- [Über WhatsApp chatten (+86-172-7666-5558)](https://wa.me/8617276665558)
