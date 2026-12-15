---
source_url: https://asiavisionled.com/blog/led-control-system-guide
target_lang: de
path: /de/blog/led-control-system-guide
source_path: /blog/led-control-system-guide
title: "Leitfaden für LED-Steuerungssysteme: Sendekarten und Empfangskarten"
description: "Praxisleitfaden zu LED-Steuerungssystemen: Sendekarten, Empfangskarten, Videoprozessoren, Pixelkapazität, Redundanz und Mapping für große LED-Wände."
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Formelles B2B-Deutsch (Sie). Hinweis zur Lieferzeit: Im Originaltext steht '15 to 20 working days' (entspricht dem Richtwert Abgang ab Werk 18 Tage nach Auftragsbestätigung); originalgetreu wiedergegeben. Standard-Steuerungssystem bei Asia Vision ist NovaStar. Keine externen Links im Quelltext; Bildpfade auf /blog/images/ umgeschrieben."
---

[Startseite](/) › [Blog](/blog/) › Leitfaden für LED-Steuerungssysteme: Sendekarten und Empfangskarten

# Leitfaden für LED-Steuerungssysteme: Sendekarten und Empfangskarten

*2026-09-30 · Asia Vision · Technologie*

## Welche Aufgabe das Steuerungssystem übernimmt

Hinter jeder LED-Wand arbeitet eine Elektronikkette, die ein Videosignal in Licht umwandelt. Das Steuerungssystem bildet genau diese Kette: Es übernimmt das Bild von einer Signalquelle, zerlegt es in Abschnitte, die jedes Cabinet verarbeiten kann, überträgt diese Abschnitte über eine Datenverbindung und weist jedem Modul exakt zu, welche Pixel zu welchem Zeitpunkt angesteuert werden. Ist das Steuerungssystem falsch ausgelegt, zeigen selbst erstklassige Cabinets Bildrisse (Tearing), Farbabweichungen oder schwarze Rechtecke, sobald ein Segment ausfällt.

Die Kette gliedert sich in drei Hauptstufen. Ein Videoprozessor skaliert, schaltet und kombiniert die eingehenden Quellen. Eine Sendekarte oder Sendeeinheit wandelt das verarbeitete Bild in den seriellen Datenstrom um, den die LED-Wand versteht. Empfangskarten – eine pro Cabinet oder pro Cabinet-Gruppe – dekodieren diesen Datenstrom und steuern die LED-Treiber auf dem Modul an.

Einkäufer behandeln das Steuerungssystem häufig als bloßes Zubehör zu den Cabinets und wählen es zuletzt nach dem Preis aus. Das ist ein Fehler. Das Steuerungssystem bestimmt die maximale Auflösung der Wand, die dauerhaft mögliche Bildwiederholfrequenz, das Verhalten bei einem Signalverlust sowie den Aufwand für ein neues Mapping bei geänderter Anordnung. Dabei handelt es sich um technische Kernentscheidungen, nicht um Nebenkostenpositionen.

Zudem prägt das Steuerungssystem den täglichen Betrieb. Ein sauber abgestimmtes Gespann aus Sendekarte und Empfangskarte unterstützt Fernüberwachung, automatische Helligkeitszeitpläne und Fehlermeldungen bis auf Cabinet-Ebene. Ein schlecht abgestimmtes System lässt den Betreiber im Dunkeln darüber, welches Modul ausgefallen ist und warum.

Dieser Leitfaden führt durch alle Stufen, die relevanten Leistungsgrenzen sowie die Entscheidungen zu Redundanz und Mapping, die über die Betriebssicherheit im Alltag entscheiden.

Abbildung 1 zeigt eine Indoor-LED-Installation.

![Indoor-LED-Installation](/blog/images/b4/led-control-system-guide-0-concert-moment-4.webp)

*Abbildung 1. Indoor-LED-Installation (Asia Vision Bildarchiv).*

## Sendekarten, Empfangskarten und Pixelkapazität

Die entscheidende Grenze einer Sendekarte ist ihre Pixelkapazität: die Gesamtanzahl an Pixeln, die sie bei einer bestimmten Bildwiederholfrequenz und Farbtiefe ansteuern kann. Höhere Bildwiederholfrequenzen und größere Graustufentiefen beanspruchen mehr Bandbreite – eine Karte mit hoher Nennkapazität bei 60 Hz trägt bei 120 Hz oder tiefer Signalverarbeitung daher deutlich weniger Pixel. Vergleichen Sie die Kapazität stets bei der tatsächlich vorgesehenen Betriebs-Bildwiederholfrequenz.

Empfangskarten werden nach der Anzahl ansteuerbarer Pixel und der Anzahl ihrer Datenports bemessen. Eine Karte mit sechzehn Ports kann sechzehn Cabinet-Stränge versorgen, was wichtig ist, wenn eine große LED-Wand mäanderförmig verkabelt wird, um die Kabellängen gleichmäßig zu halten. Die Anzahl der Empfangskarten ist ein wesentlicher Kostentreiber – Verkabelungslayout und Portzahl sollten daher gemeinsam geplant werden.

Für Datenports und Cabinet-Verkabelung gilt eine einfache Regel: Halten Sie jeden Strang gleich lang und mit derselben Anzahl an Cabinets bestückt, damit kein Cabinet unterversorgt oder verzögert angesteuert wird. Ungleichmäßige Stränge führen zu horizontalem Tearing, weil die Cabinets am Ende einer langen Kette ihr Bild später erhalten als jene am Anfang.

Auch Backup-Pfade sollten bereits auf Kartenebene eingeplant werden. Eine Empfangskarte mit zwei Eingängen lässt sich als Ring oder über einen zweiten Pfad von der Sendeseite verkabeln, sodass ein einzelnes beschädigtes Kabel keinen Wandabschnitt dunkel schaltet. Bei einer Veranstaltungsfläche, die jeden Abend im Einsatz ist, stellt diese Ringverkabelung eine günstige Absicherung dar.

Schließlich müssen Sendekarte und Videoprozessor in der Auflösung aufeinander abgestimmt sein. Gibt der Prozessor eine größere Bildfläche aus, als die Sendekarte übertragen kann, verliert der Betreiber entweder Pixel oder muss die Bildwiederholfrequenz absenken. Prüfen Sie das Pixelbudget der gesamten Kette, bevor das Wandlayout final freigegeben wird.

| Stufe | Gerät | Zentrale Grenze | Planungshinweis |
| --- | --- | --- | --- |
| Verarbeitung | Videoprozessor | Anzahl der Eingänge und Layer-Kapazität | Bestimmt, wie viele Fenster kombiniert werden können |
| Übertragung | Sendekarte oder Sendeeinheit | Pixelkapazität bei Ziel-Bildwiederholfrequenz | Kapazität bei realer Frequenz und Farbtiefe vergleichen |
| Empfang | Empfangskarte | Ansteuerbare Pixel und Datenports | Portanzahl bestimmt das Verkabelungslayout der Cabinets |
| Anzeige | Modul und Treiber-IC | Obergrenze für Bildwiederholfrequenz und Graustufen | Treiber auf die Leistung des Steuerungssystems abstimmen |
| Überwachung | Steuerungssoftware | Netzwerkreichweite und Alarmierung | Ermöglicht Fehlermeldungen auf Cabinet-Ebene |

## Videoverarbeitung, Skalierung und Latenz

Der Videoprozessor ist die Schnittstelle zwischen den Signalquellen und der LED-Wand. Er nimmt HDMI-, SDI- oder IP-Streams entgegen, schaltet zwischen ihnen um, skaliert jedes Signal auf die Zielauflösung und kombiniert Ebenen, wenn Bild-in-Bild oder Keying benötigt wird. Ein Prozessor mit zu wenigen Eingängen oder Layern zwingt zum Einsatz eines externen Umschalters, was eine zusätzliche Fehlerquelle und eine weitere Bedienoberfläche im Rack bedeutet.

Die Skalierungsqualität entscheidet darüber, wie sauber nicht-native Quellen dargestellt werden. Ein Laptop mit 1080p an einer 4K-Wand muss hochskaliert werden – ein einfacher Scaler macht Texte unscharf und erzeugt Doppelkonturen an harten Kanten. Ein Prozessor mit hochwertiger Skalierungs-Engine hält Präsentationen gestochen scharf, was ein Publikum im Konferenzraum oder Leitstand als Erstes bemerkt.

Die Latenz ist immer dann kritisch, wenn die Wand interaktiv oder vor Kameras genutzt wird. Wenige Frames Verzögerung bleiben für ein passives Publikum unbemerkt, fallen aber in einer Live-Kameraaufnahme oder einer interaktiven Installation sofort auf, wenn das Bild Bewegungen folgen muss. Fragen Sie nach der Latenz in Frames bei nativer Wandauflösung – nicht nach einer pauschalen Aussage zu „niedriger Latenz“.

Auch das Farbmanagement gehört in den Prozessor. Gammakurven, Farbtemperatur und cabinetbezogene Korrekturen ermöglichen eine gezielte Abstimmung der gesamten LED-Wand statt einer reinen Werkseinstellung. Ein Prozessor, der mehrere kalibrierte Profile speichert, erlaubt den Wechsel zwischen heller Tages- und gedimmter Abendeinstellung ohne manuelle Nachjustierung.

Nicht zuletzt muss der Prozessor steuerbar sein. Netzwerksteuerung, Preset-Abruf und eine API ermöglichen die Einbindung in die Gebäudeautomation oder eine Show-Control-Konsole, sodass die Wand gemeinsam mit dem Raum eingeschaltet wird und keinen eigenen Bediener erfordert.

| Bildwiederholfrequenz | Pixelbudget pro Sendekarte | Optimal geeignet für | Hinweise |
| --- | --- | --- | --- |
| 60 Hz | Höchste Kapazität | Statische Signage, ruhige Inhalte | Geringste Kartenanzahl für eine gegebene Fläche |
| 120 Hz | Etwa die Hälfte der 60-Hz-Kapazität | Allgemeine Video- und Broadcast-Inhalte | Flüssige Bewegungen für die meisten Anwendungen |
| 1.920 Hz | Mittlere Kapazität | Kameraeinsatz im Studio und Vermietung | Basiswert für Außenbereich und Studio |
| 3.840 Hz | Geringere Kapazität | Indoor-Broadcast und Fine Pitch | Verhindert Kameraflimmern im Innenbereich |
| 7.680 Hz und höher | Niedrigste Kapazität | Hochgeschwindigkeits- und Zeitlupenaufnahmen | Für spezialisierte Produktionen |

Abbildung 2 zeigt eine Indoor-LED-Installation.

![Indoor-LED-Installation](/blog/images/b4/led-control-system-guide-1-concert-moment-1.webp)

*Abbildung 2. Indoor-LED-Installation (Asia Vision Bildarchiv).*

## Mapping, Redundanz und Fernüberwachung

Mapping ist der Vorgang, bei dem dem Steuerungssystem mitgeteilt wird, an welcher Position der Gesamtfläche sich jedes einzelne Cabinet befindet. Bei einer einfachen rechteckigen Wand übernimmt die Software das Mapping oft automatisch; bei Sonderformen, gewölbten Wänden oder Säulenverkleidungen erfolgt es manuell auf Basis einer Zeichnung. Eine sauber dokumentierte Wandkarte mit Cabinet-Koordinaten und physischem Layout spart bei jedem Serviceeinsatz Stunden.

Redundanz lässt sich auf drei Ebenen aufbauen. Eine zweite Sendekarte als Hot-Backup übernimmt bei Ausfall der Primärkarte. Eine Ringverkabelung auf Seiten der Empfangskarten hält den Datenfluss trotz eines einzelnen Kabelbruchs aufrecht. Und redundante Stromzuführungen schützen – sofern im Budget vorgesehen – vor dem Auslösen eines einzelnen Leitungsschutzschalters. Welche Ebenen sinnvoll sind, hängt davon ab, wie sichtbar die Wand ist und wie hoch die Kosten eines Ausfalls wären.

Fernüberwachung verwandelt Wartung von reaktiv in planbar. Steuerungssoftware, die Cabinet-Temperatur, Spannung und Signalstatus meldet, lässt Techniker ein nachlassendes Netzteil erkennen, bevor es ausfällt, und erlaubt Betreibern mehrerer Standorte die Kontrolle sämtlicher Wände über ein zentrales Dashboard. Bei einer Vermietungsflotte oder einem Retail-Netzwerk amortisiert sich diese Transparenz schnell.

Firmware und Konfiguration sollten systematisch verwaltet werden. Eine Empfangskarten-Flotte profitiert von einem einheitlichen Firmware-Stand, und jede Ersatzkarte sollte bereits vor der Einlagerung geflasht und passend konfiguriert sein – damit ein Austausch während einer Veranstaltung eine rein mechanische Maßnahme bleibt und unter Zeitdruck keine Konfiguration nötig ist.

Die Dokumentation bildet die letzte Ebene. Halten Sie Pixel-Map, Sendekarten-Kapazität bei Arbeitsfrequenz, Datenport-Belegung und Preset-Liste fest. Diese Unterlagen ermöglichen es einem neuen Techniker oder dem Herstellersupport, einen Fehler zu diagnostizieren, ohne das gesamte System neu analysieren zu müssen.

## Häufige Fragen (FAQ) für Einkäufer

**F: Worin liegt der Unterschied zwischen einer Sendekarte und einer Empfangskarte?**  
A: Die Sendekarte nimmt das verarbeitete Videosignal entgegen und serialisiert es für die Übertragung, während Empfangskarten in den Cabinets sitzen, den Datenstrom dekodieren und die LED-Module ansteuern. Eine Sendekarte versorgt typischerweise zahlreiche Empfangskarten.

**F: Wie viele Pixel kann eine einzelne Sendekarte ansteuern?**  
A: Das hängt von Bildwiederholfrequenz und Graustufentiefe ab. Eine Karte steuert bei 60 Hz die meisten Pixel an und bei 120 Hz, 1.920 Hz sowie 3.840 Hz schrittweise weniger – vergleichen Sie die Kapazität daher stets bei der realen Arbeitsfrequenz der Wand.

**F: Benötige ich einen separaten Videoprozessor?**  
A: Zeigt die LED-Wand lediglich eine einzelne Vollbildquelle, kann eine Sendeeinheit ausreichen. Für mehrere Bildfenster, Keying oder die Skalierung nicht-nativer Quellen lohnt sich ein dedizierter Prozessor mit Layer-Unterstützung im Rack.

**F: Wie wird Redundanz bei einer großen LED-Wand verkabelt?**  
A: Üblicherweise über eine Backup-Sendekarte, eine Ringverkabelung an den Empfangskarten (sodass Daten einen Kabelbruch umgehen) sowie doppelte Stromzuführungen. Wählen Sie die Ausbaustufe nach der Sichtbarkeit und Kritikalität eines Ausfalls.

**F: Kann das Steuerungssystem Fehler automatisch melden?**  
A: Ja. Überwachungssoftware liest Cabinet-Temperatur, Spannung und Signalstatus aus und löst Alarme aus, sodass ein alterndes Netzteil erkannt wird, bevor ein Abschnitt der Wand dunkel bleibt.

**F: Wie lange dauert die Lieferung eines Steuerungssystems?**  
A: Asia Vision liefert LED-Displays inklusive abgestimmter Steuerungshardware in 15 bis 20 Arbeitstagen mit 3 Jahren Garantie und stellt Pixel-Maps sowie Portbelegungspläne mit dem Auftrag bereit.

## Warum Asia Vision Technology?

Asia Vision Technology liefert LED-Displays mit aufeinander abgestimmter Sende- und Empfangshardware (standardmäßig NovaStar), sodass Pixelbudget, Bildwiederholfrequenz und Mapping als ein geschlossenes System ausgelegt sind statt aus unpassenden Einzelteilen zusammengestellt zu werden. Indoor-Wände arbeiten über 3.840 Hz und Outdoor-Wände über 1.920 Hz, mit optionaler Fernüberwachung bis auf Cabinet-Ebene.

Alle Produkte verfügen über CE-, FCC- und RoHS-Zertifizierung und werden in 15 bis 20 Arbeitstagen mit 3 Jahren Garantie geliefert. Wir stellen Pixel-Maps, Cabinet-Koordinaten und firmwareseitig abgeglichene Ersatzkarten bereit, damit Ihre LED-Wand über ihre gesamte Lebensdauer schnell gewartet werden kann.

## Verwandte Artikel

- [Pixelpitch-Leitfaden: P2.6 und P3.9 im Vergleich](/blog/pixel-pitch-p2p6-p3p9-guide)
- [Leitfaden zur Installation von LED-Displays](/blog/led-installation-guide)
- [Leitfaden zur Wartung von LED-Displays](/blog/led-maintenance-guide)
- [COB-LED-Technologie-Leitfaden](/blog/cob-led-technology-guide)

Für diese Anforderung deckt unser Sortiment den Bedarf direkt ab: die [COB Z Vermietungsserie](/products/cob-z) (7.680 Hz Flip Chip) und die [COB ZH Touring-Serie](/products/cob-zh) (abgedichtet, windlastgeprüft).

Weiterführende Lektüre: [Leitfaden für Content-Creation-Software für LED-Displays 2026](/blog/led-content-creation-software-guide)

Weiterführende Lektüre: [Checkliste zur Bewertung von LED-Display-Herstellern 2026](/blog/led-display-manufacturer-evaluation-checklist)

---

- [Angebot anfordern](/contact)
- [WhatsApp](https://wa.me/8617276665558?text=Hi%20Asia%20Vision%21%20I%27d%20like%20help%20with%20an%20LED%20display%20project.)
