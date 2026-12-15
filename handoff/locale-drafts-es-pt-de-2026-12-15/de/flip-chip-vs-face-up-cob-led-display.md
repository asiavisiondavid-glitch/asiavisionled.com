---
source_url: https://asiavisionled.com/blog/flip-chip-vs-face-up-cob-led-display
target_lang: de
path: /de/blog/flip-chip-vs-face-up-cob-led-display
source_path: /blog/flip-chip-vs-face-up-cob-led-display
title: "Flip-Chip- vs. Face-Up-COB-LED-Displays: Einkaufsleitfaden 2026"
description: "Flip-Chip- vs. Face-Up-(Wire-Bond-)COB-LED-Displays im Vergleich: Chip-Aufbau, Wärmepfad, Fine-Pitch-Grenzen, Zuverlässigkeit, Kosten und Prüffragen an Hersteller."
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

[Startseite](/) › [Blog](/blog/) › Flip-Chip- vs. Face-Up-COB-LED-Displays: Worauf Einkäufer 2026 achten sollten

# Flip-Chip- vs. Face-Up-COB-LED-Displays: Worauf Einkäufer 2026 achten sollten

*2026-11-10 · Asia Vision · Technologie*

Vor wenigen Jahren lautete die zentrale Frage im COB-Bereich schlicht: „COB oder SMD?“ 2026 sind die Datenblätter weiter. Angebote sprechen heute von *Flip-Chip-COB*, *Face-Up-COB* oder einfach nur *COB* – und erklären den Unterschied nur selten. Messeberichte von der InfoComm 2026 beschrieben den Wandel von COB von einer Premium-Option zur gängigen Fine-Pitch-Wahl, wobei zahlreiche Hersteller Flip-Chip-COB-Wände zeigten. Auch öffentliche Beiträge von LED-Marken auf Leitstand- und Verteidigungsmessen im Oktober und November 2026 stellten „Flip-Chip-COB“ in den Vordergrund. Da die Bezeichnung zunehmend als Verkaufsargument dient, sollten Einkäufer genau wissen, was sich dadurch tatsächlich ändert.

Dieser Leitfaden erläutert die beiden Montagearten eines LED-Chips in einem COB-Modul, wo der Unterschied in realen Projekten relevant ist und wie Sie Herstellerangaben überprüfen. Wenn Sie noch zwischen Verkapselungsverfahren abwägen, beginnen Sie mit unserem [Leitfaden zu COB vs. SMD vs. GOB](/blog/cob-vs-smd-vs-gob-encapsulation) und kehren Sie anschließend hierher zurück, sobald COB in der engeren Auswahl steht.

## Zwei Wege, einen Chip unter COB zu montieren

Jedes COB-Modul folgt demselben Grundprinzip: Ungehäuste LED-Chips werden direkt auf die Leiterplatte (PCB) gesetzt und mit einer durchgehenden Verkapselungsschicht versiegelt, statt einzeln als SMD-Bauteile verpackt zu werden. Der Unterschied liegt darin, wie jeder Chip unter dieser Schicht elektrisch mit der Leiterplatte verbunden wird.

### Face-Up-COB (Wire-Bond / Drahtgebondet)

Bei Face-Up-COB – auch als traditionelles oder Wire-Bond-COB bezeichnet – liegt der Chip mit den Elektroden nach oben. Er wird auf der Leiterplatte befestigt und über feine Bonddrähte, meist aus Gold, mit den Leiterbahnen verbunden. Dies ist das ältere, ausgereifte Verfahren. Anlagen und Lieferketten sind etabliert, sodass die Kosten gut kalkulierbar bleiben. Verschiedene Fachbeiträge zeigen, dass es klassische Fine-Pitch-Anwendungen wie Konferenzräume, Showrooms und Hörsäle im Bereich P1.2 bis P1.5 zuverlässig abdeckt.

### Flip-Chip-COB

Bei Flip-Chip-COB wird der Chip gewendet, sodass seine Elektroden direkt zur Leiterplatte zeigen. Lotkontakte (Solder Bumps) auf der Unterseite verbinden ihn üblicherweise im Reflow-Verfahren unmittelbar mit den PCB-Pads; anschließend folgt die Verkapselung. Bonddrähte entfallen vollständig. Der elektrische Pfad ist kürzer, und die Wärme wird über die Kontakte direkt in die Leiterplatte abgeführt.

Abbildung 1 vergleicht die beiden Strukturen anhand eines einzelnen Emitters.

![Schematischer Querschnitt im Vergleich zwischen Face-Up-Wire-Bond-COB mit Bonddrähten und Flip-Chip-COB mit Lotkontakten (Solder Bumps)](/blog/images/daily-1110/flip-chip-vs-face-up-cob-schematic.webp)
*Abbildung 1. Face-Up- vs. Flip-Chip-COB, rein schematisch und nicht maßstabsgetreu. Aufbau gemäß Fachbeiträgen von MileStrong, AET LED und JYLED.*

## Wo sich der Unterschied an einer realen LED-Wand zeigt

Die bauliche Änderung ist klein, wirkt sich jedoch auf vier Punkte aus, die für Einkäufer spürbar sind.

### 1. Wie fein der Pixelpitch werden kann

Bonddrähte benötigen Platz. Jeder Draht bildet einen Bogen vom Chip zum benachbarten Pad, sodass Pads und Drahtschlaufen bei schrumpfendem Pixelpitch zunehmend Raum beanspruchen. Ohne Drähte ermöglicht Flip Chip eine dichtere Bestückung der Emitter. Hersteller, die beide Verfahren vergleichen, nennen Flip Chip als gängigen Standard unterhalb von etwa P0.9 und verlagern ihre Sub-Millimeter-Produkte zunehmend auf dieses Verfahren. Weitere Herausforderungen dieser Pixeldichte behandelt unser [Leitfaden zur P0.9-Fertigung](/blog/p0-9-sub-1mm-led-display-manufacturing).

### 2. Wärmepfad und Effizienz

Bei Face-Up-COB fließt die Wärme nach unten durch den Chip und die Klebeschicht in die Leiterplatte. Bei Flip Chip zeigt die aktive Seite zur Platine und leitet die Wärme über die Lotkontakte auf kürzerem Weg ab. Anbieter berichten zudem über geringeren elektrischen Widerstand und höhere Lichtausbeute. Ein kühler betriebener Chip altert bei gleicher Helligkeit in der Regel langsamer. Dennoch kann kein Hersteller aus einem „kürzeren Wärmepfad“ ohne Prüfdaten eine konkrete Lebensdauer ableiten: Die endgültige Betriebstemperatur hängt ebenso stark von Leiterplatte, Treiber-ICs, Verkapselungsmaterial und Cabinet ab. Weitere Faktoren im Energiebudget außerhalb des Chips erläutern unser [Treiber-IC-Leitfaden](/blog/led-display-drive-ic-guide) und unser [Energiespar-Leitfaden](/blog/led-energy-saving-guide).

### 3. Ausfallpunkte

Bonddrähte und deren Kontaktstellen können durch Temperaturzyklen, Vibrationen oder mangelhafte Prozesskontrolle beschädigt werden. Hersteller führen Drahtbruch als einen der Defekte an, die Flip Chip ausschließt, da keine Drähte vorhanden sind. Besonders relevant ist das bei Anlagen, die regelmäßig bewegt, mechanisch beansprucht oder täglichen Temperaturwechseln ausgesetzt sind – etwa in der Vermietung und bei Outdoor-COB.

### 4. Kosten und Prozessreife

Flip Chip erfordert präzisere Bestückungsanlagen und stellt höhere Anforderungen an Chip- und Lötqualität. In sämtlichen ausgewerteten Vergleichen lagen die typischen Kosten über denen von drahtgebondetem COB. Face-Up-COB ist daher nicht überholt: Für eine P1.5-Konferenzraumwand kann es die wirtschaftlichere Wahl sein.

| Faktor | Face-Up-COB (Wire-Bond) | Flip-Chip-COB |
| :--- | :--- | :--- |
| Chip-Verbindung | Elektroden oben, Gold- oder ähnliche Bonddrähte | Elektroden unten, Lotkontakte (Solder Bumps) auf PCB |
| Fine-Pitch-Potenzial | Bewährt um P1.2 und gröber | Bevorzugtes Verfahren unterhalb ca. P0.9 |
| Wärmepfad | Länger (über Die-Attach-Schicht) | Kürzer (direkt über Lotkontakte) |
| Drahtbedingte Ausfälle | Möglich (Draht- oder Kontaktbruch) | Keine (keine Bonddrähte) |
| Prozessreife und Kosten | Ausgereift, typischerweise geringere Kosten | Anspruchsvoller, typischerweise höhere Kosten |
| Weiterhin entscheidend | Treiber-IC, PCB, Verkapselung, Kalibrierung, thermisches Cabinet-Design (gilt für beide Verfahren) | Treiber-IC, PCB, Verkapselung, Kalibrierung, thermisches Cabinet-Design (gilt für beide Verfahren) |

Quelle: Zusammenfassung der am Ende dieses Artikels aufgeführten Fachvergleiche.

## Was „Flip-Chip“ allein nicht aussagt

Es liegt nahe, Flip Chip als pauschalen Qualitätsbeweis zu werten – das ist jedoch ein Trugschluss. Wie ein Herstellervergleich deutlich hervorhebt, entscheiden Treiber-ICs, PCB-Materialien, Chip-Qualität, Verkapselung, Kalibrierung, Thermodesign und Fertigungskontrolle weiterhin maßgeblich über Bildqualität und Lebensdauer. Zwei Flip-Chip-Wände können sich untereinander stärker unterscheiden als eine gut gefertigte Face-Up-Wand von beiden.

Drei weitere technische Entscheidungen stehen neben der Chip-Montage und werden häufig damit verwechselt:

- **Common Anode vs. Common Cathode:** Dies betrifft die Stromversorgung der roten, grünen und blauen Emitter. Common Cathode kann Stromverbrauch und Wärmeentwicklung senken, ist aber unabhängig von Flip Chip. Unsere COB ZH nutzt beispielsweise Flip Chip mit *optionaler* Common-Cathode-Architektur – ein Beleg dafür, dass beide Merkmale getrennt zu betrachten sind.
- **Reale vs. virtuelle Pixel:** Einige COB-Produkte bieten einen Virtual-Pixel-Modus zur Erhöhung der effektiven Auflösung. COB Z führt etwa P1.95 und P2.6 mit virtuellem P0.97 und P1.3. Vergleichen Sie stets realen Pixelpitch mit realem Pixelpitch.
- **Oberflächenfinish und Schwarzhomogenität:** Farbe und Mattierung der Verkapselung bestimmen, wie die Wand im ausgeschalteten Zustand sowie in hellen Räumen wirkt. Dies hängt vom Beschichtungsprozess ab, nicht von der Chip-Montage. Wie sich dies steuern lässt, zeigt unser [Leitfaden zu Farbharmonie und Chargenabgleich](/blog/led-display-colour-uniformity-batch-matching).

Abbildung 2 zeigt eine COB-Oberfläche aus nächster Nähe. Auf diese Distanz zählen Verkapselungsfinish und Pixelgleichmäßigkeit ebenso viel wie der Aufbau darunter.

![Nahaufnahme einer LED-Display-Oberfläche mit dichtem Pixelraster](/blog/images/daily-1110/flip-chip-cob-led-surface-closeup.webp)
*Abbildung 2. Nahaufnahme einer Fine-Pitch-LED-Oberfläche. Betrachtungsabstand, Finish und Kalibrierung bestimmen das sichtbare Ergebnis (Bildarchiv Asia Vision).*

## Welche Variante zu Ihrem Projekt passt

Entscheiden Sie anhand der Anwendung – nicht anhand des Etiketts:

- **Konferenzräume, Schulungsräume, Showrooms ab P1.2 und gröber:** Beide Verfahren eignen sich. Vergleichen Sie kalibrierte Muster, Garantiebedingungen und Preis. Drahtgebondetes COB bietet häufig das bessere Preis-Leistungs-Verhältnis.
- **Wände unterhalb P0.9, Leitstände, Broadcast und repräsentative Vorstandsräume:** Flip Chip ist der Standardweg. Kalkulieren Sie den Aufpreis ein und fordern Sie zugleich Daten zu Redundanz und Kalibrierung an.
- **Vermietung und Touring:** Stöße, Transport und tägliche Temperaturwechsel sprechen für eine drahtlose Chip-Montage unter einer robusten COB-Oberfläche. Fragen Sie nach der Schlagfestigkeit und der verwendeten Prüfmethode.
- **Outdoor Fine Pitch:** Hohe Treiberströme, Hitze und Witterung machen Wärmepfad und Abdichtung besonders kritisch. Betrachten Sie Flip Chip als Vorteil, bewerten Sie jedoch zuerst IP-Schutzart und Thermodesign des Moduls.

## So prüfen Sie die Flip-Chip-Angabe eines Lieferanten

Da „Flip-Chip“ heute in vielen Angeboten steht, sollten Sie Belege statt eines bloßen Häkchens in einer Tabelle verlangen:

1. **Chip-Montage je Pixelpitch benennen lassen:** Ein Anbieter kann bei einem Pitch Flip Chip einsetzen und bei einem anderen Face-Up. Lassen Sie die Bauart schriftlich für exakt den angebotenen Pixelpitch bestätigen.
2. **Strukturaufnahme anfordern:** Verlangen Sie ein Mikroskopbild oder einen Querschnitt genau des Moduls, das Sie erhalten – keine allgemeine Marketinggrafik.
3. **Alterungsprotokoll einsehen:** Fragen Sie, wie lange Module vor dem Versand im Alterungstest (Burn-in) laufen und was anschließend geprüft wird. Unser [Leitfaden zur Überprüfung von COB-LED-Display-Herstellern](/blog/cob-led-display-manufacturer-verification) fasst die Prüfpunkte für einen Werksbesuch zusammen.
4. **Reparaturverfahren vereinbaren:** Im Feld erfolgt die COB-Instandsetzung üblicherweise per Modultausch; Reparaturen auf Chip-Ebene finden im Werk bzw. in der Fachwerkstatt statt. Legen Sie die Ersatzmodulmenge vorab fest.
5. **An die Garantie koppeln:** Ein überzeugter Hersteller verankert Pixelfehlergrenzen und Homogenitätszusagen verbindlich im Vertrag.

## Flip-Chip-COB im Portfolio von Asia Vision

Mehrere unserer COB-Produktlinien basieren auf Flip Chip und weisen dies auf den jeweiligen Produktseiten aus:

- [RH-PRO](/products/rh-pro-cob): Flaggschiff-Fine-Pitch-COB mit Flip Chip, P0.78 bis P1.56, Bildwiederholfrequenz ab 7680 Hz, Kontrastverhältnis 25000:1, DCI-P3 ≥ 99 % sowie doppelte Stromversorgung, doppelte Empfangskarten und doppelte Signalpfade für Räume mit höchsten Verfügbarkeitsanforderungen.
- [COB Z](/products/cob-z): COB für die Vermietung im Flip-Chip-Verfahren, P1.95 und P2.6, mindestens 7680 Hz für Kameraanwendungen sowie ein 500×500-mm-Cabinet für Kurven bis ±5° und 90°-Ecken.
- [COB ZH](/products/cob-zh): Touring-Flip-Chip-COB mit 4000 nits, ausgelegt für Windlasten bis 20 m/s, mit optionaler Common-Cathode-Architektur.
- [COB EF](/products/cob-ef): Outdoor-Flip-Chip-COB mit 3000 nits in P1.56 und P1.953.
- [X Series](/products/x-series): Eine Frontservice-Cabinet-Plattform, die Module in COB Flip Chip, Virtual COB, SMD oder GOB aufnimmt.

Abbildung 3 zeigt das RH-PRO-Cabinet, unsere Flip-Chip-Serie für Fine-Pitch-Innenräume.

![RH-PRO Fine-Pitch-COB-LED-Cabinet von Asia Vision in Rückansicht neben dem Frontdisplay](/blog/images/daily-1110/flip-chip-cob-rh-pro-cabinet.webp)
*Abbildung 3. RH-PRO Flip-Chip-COB-Cabinet (Produktbild Asia Vision).*

Jedes System wird mit **3 Jahren Garantie** und **Abgang ab Werk in Shenzhen innerhalb von 18 Tagen nach Auftragsbestätigung** geliefert. Wenn Sie ein Flip-Chip-Angebot mit einem drahtgebondeten Angebot vergleichen, senden Sie uns beide Datenblätter – wir zeigen Ihnen transparent, wo die tatsächlichen Unterschiede liegen.

## Häufige Fragen (FAQ)

### F: Ist Flip-Chip-COB immer besser als Face-Up-COB?
A: Nein. Flip Chip verzichtet auf Bonddrähte, verkürzt den Wärmepfad und erleichtert sehr feine Pixelpitches, ist aber teurer. Ab P1.2 und gröber kann eine sauber gefertigte drahtgebondete COB-Wand das bessere Preis-Leistungs-Verhältnis bieten. Kalibrierung, Treiber-ICs und Thermodesign bleiben ebenso entscheidend wie die Chip-Montage.

### F: Ab welchem Pixelpitch wird Flip Chip erforderlich?
A: Hersteller, die beide Verfahren vergleichen, nennen Flip Chip als üblichen Weg unterhalb von etwa P0.9, wo Bonddrähte und Pads kaum noch Platz lassen. Darüber sind beide Verfahren weit verbreitet.

### F: Verbraucht Flip-Chip-COB weniger Strom?
A: Anbieter beschreiben eine höhere Lichtausbeute und einen kürzeren Wärmepfad. Der tatsächliche Stromverbrauch hängt jedoch zusätzlich von der Treiberarchitektur (z. B. Common Cathode), der eingestellten Helligkeit und dem Bildinhalt ab. Vergleichen Sie stets gemessene typische und maximale Leistungsaufnahme pro Quadratmeter bei gleichem Pitch und gleicher Helligkeit.

### F: Lässt sich ein Flip-Chip-COB-Modul reparieren?
A: Vor Ort erfolgt die Instandsetzung üblicherweise durch einen Modultausch. Reparaturen auf Chip-Ebene werden mit Spezialausrüstung in einer Fachwerkstatt durchgeführt. Vereinbaren Sie Ersatzmodulmengen und RMA-Durchlaufzeiten vor Auftragserteilung.

### F: Ist Common Cathode dasselbe wie Flip Chip?
A: Nein. Common Cathode beschreibt die Art der Stromversorgung der roten, grünen und blauen Emitter; Flip Chip beschreibt die Montageart des Chips. Ein Produkt kann eines von beiden, beides oder keines davon nutzen.

## Quellen
- MileStrong, „Wire-Bond COB vs. Flip-Chip COB: Key Differences in Packaging Technology and Applications“.
- AET LED, „Understanding Traditional vs. Flip-Chip COB LED Technologies“.
- JYLED (szjy-led.com), „Face-Up vs. Flip-Chip COB: What's the Difference?“.
- PTC LED (szptcled.com), „Flip-Chip vs Wire-Bond COB LED Displays: Key Differences“.
- rAVe [PUBS], InfoComm-2026-Berichterstattung zu Flip-Chip-COB-Videowänden; Herstellerberichte zur InfoComm 2026 über den Einzug von COB in den Mainstream.
- Produktseiten von Asia Vision: RH-PRO, COB Z, COB ZH, COB EF, X Series (veröffentlichte Spezifikationen).

## Verwandte Artikel
- [COB-LED-Technologie-Leitfaden 2026: Chip-on-Board vs. SMD](/blog/cob-led-technology-guide)
- [MIP-LED-Display-Verkapselung erklärt: MIP vs. COB vs. SMD](/blog/mip-vs-cob-vs-smd-packaging)
- [Micro-LED vs. COB-LED-Display-Technologie 2026](/blog/led-micro-led-vs-cob-guide)
- [COB dvLED: Was Chip-on-Board für AV-Integratoren verändert](/blog/cob-dvled-for-av-integrators)

Sie stellen eine Fine-Pitch-COB-Wand in die engere Auswahl? Nennen Sie uns Raumgröße, Betrachtungsabstand und gewünschten Pixelpitch. Unser Team empfiehlt Ihnen eine passende Konfiguration und erstellt ein Angebot – oder nutzen Sie unseren [LED-Display-Rechner](/led-display-calculator) für eine erste Einschätzung.

- [Angebot anfordern](/contact)
- [WhatsApp](https://wa.me/8617276665558?text=Hi%20Asia%20Vision%21%20I%27d%20like%20help%20with%20an%20LED%20display%20project.)
