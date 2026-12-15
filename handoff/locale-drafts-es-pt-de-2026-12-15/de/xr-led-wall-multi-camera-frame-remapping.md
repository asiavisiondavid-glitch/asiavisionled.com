---
source_url: https://asiavisionled.com/blog/xr-led-wall-multi-camera-frame-remapping
target_lang: de
path: /de/blog/xr-led-wall-multi-camera-frame-remapping
source_path: /blog/xr-led-wall-multi-camera-frame-remapping
title: "Multi-Kamera-XR-LED-Wände: Einkaufsleitfaden für Frame Remapping"
description: "Wie Frame Remapping und GhostFrame den Einsatz von zwei oder mehr Kameras vor einer XR-LED-Wand ermöglichen: Bildwiederholfrequenz, Genlock, Belichtungskompromisse und Spezifikation 2026."
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Formelle B2B-Übersetzung ins Deutsche (Sie-Form) gemäß Asia-Vision-Glossar; LED-Wand/LED-Display verwendet; 3 Jahre Garantie und Abgang ab Werk 18 Tage nach Auftragsbestätigung bestätigt; Bildpfade auf /blog/images/ umgeschrieben."
---

[Startseite](/) › [Blog](/blog/) › Multi-Kamera-XR-LED-Wände: Wie Frame Remapping und GhostFrame funktionieren

# Multi-Kamera-XR-LED-Wände: Wie Frame Remapping und GhostFrame funktionieren

2026-11-10 · Asia Vision · XR & Virtual Production

Ein LED-Volume löst viele Probleme, die ein Greenscreen verursacht. Die Darsteller sehen die Welt, in der sie stehen, Reflexionen sind echt und die Aufnahme ist direkt in der Kamera fertiggestellt. Doch getracktes In-Camera-VFX hat eine systembedingte Grenze: Der Hintergrund wird für die Position *einer* getrackten Kamera gerendert. Bewegen Sie eine zweite Kamera in einen anderen Winkel, sieht sie dasselbe Bild – jedoch mit falscher Perspektive. Für Multi-Kamera-Serien, Live-Shows und Broadcast ist diese Einschränkung kostspielig.

Prozessorhersteller bieten dafür inzwischen eine Lösung. Brompton nennt sie **Frame Remapping**, und Megapixel bezeichnet sein Toolset als **GhostFrame**. Beide nutzen die Leistungsreserve der LED-Wand, um mehrere Bilder nacheinander anzuzeigen, sodass jede Kamera nur ihr eigenes Bild aufnimmt. Dieser Leitfaden erklärt, wie das Verfahren funktioniert, welche Anforderungen es an die LED-Wand stellt und welche Kompromisse Sie in Ihrer Planung berücksichtigen sollten, bevor Sie ein Studio buchen. Wenn Sie ein Volume von Grund auf spezifizieren, lesen Sie zunächst unseren [Spezifikationsleitfaden für XR-LED-Wände](/blog/xr-virtual-production-led-wall-spec).

## Warum getracktes XR normalerweise nur eine Kamera bedient

Das Kamera-Tracking aktualisiert die Hintergrundperspektive bei jeder Kamerabewegung und erzeugt so die Illusion eines realen Drehorts. Die eigene Dokumentation von Brompton benennt den Haken: Die Szene wirkt nur für eine Kamera korrekt, da die visuellen Effekte für eine einzelne Kameraposition gerendert werden. Andere Kameras sehen den Hintergrund aus dem falschen Blickwinkel. Produktionen haben dies bisher meist umgangen, indem das Rendering jeweils auf die gerade aktive Live-Kamera umgeschaltet wurde. Das schließt echtes simultanes Drehen aus und macht das Material der nicht aktiven Kamera als Backup-Perspektive unbrauchbar.

## Wie Sub-Frame-Multiplexing funktioniert

Der Trick beruht darauf, dass eine hochwertige LED-Wand deutlich schneller auffrischt, als eine einzelne Kamera benötigt. Der Prozessor nimmt mehrere Bildströme entgegen und zeigt deren Einzelbilder nacheinander an – schneller, als das menschliche Auge sie trennen kann. Jede Kamera ist über Genlock an dieselbe Referenz gekoppelt und phasenversetzt, sodass ihr Shutter nur geöffnet ist, solange ihr eigenes Frame auf der LED-Wand angezeigt wird.

Das Cheat Sheet von Brompton zeigt das Grundbeispiel: Zwei 60-fps-Quellen werden verschachtelt und mit 120 fps dargestellt. Kamera A ist auf die A-Frames getaktet, Kamera B auf die B-Frames. Für Personen am Set erscheinen beide Bilder überlagert. Für jede einzelne Kamera ist jedoch nur das jeweils eigene Bild sichtbar.

Abbildung 1 zeigt dieses Timing.

![Timing-Diagramm zweier 60-fps-Quellen, die auf einer LED-Wand bei 120 fps mit zwei phasenversetzten Kamera-Shuttern verschachtelt werden](/blog/images/daily-1110/xr-frame-remapping-timing-diagram.webp)
*Abbildung 1. Zwei Quellen, eine LED-Wand, zwei Kameras. Beispiel basierend auf dem Brompton Frame Remapping Cheat Sheet (2025); schematische Darstellung des Timings.*

### Was die beiden wichtigsten Toolsets bieten

- **Brompton Frame Remapping** läuft per Firmware-Update auf Tessera-Prozessoren. Laut Brompton arbeitet es mit den Funktionen High Frame Rate und Ultra Low Latency zusammen. Zudem lassen sich einfarbige Frames zwischen die Inhalts-Frames einfügen: Schwarzbilder zur Reduzierung von Bewegungsunschärfe oder blaue bzw. grüne Frames, damit eine zweite Kamera eine Matte für die Postproduktion aufzeichnet. Brompton nennt bis zu „4+ Kameras“ auf einem Volume – abhängig von der Bildwiederholfrequenz der Panels und den Kameraeigenschaften – und nutzt die Funktion ShutterSync, um das LED-Timing an den Kamera-Shutter anzupassen.
- **Megapixel GhostFrame** läuft auf der HELIOS-Prozessorplattform. Die MultiSource-Funktion kann bis zu vier Video-Feeds gleichzeitig darstellen. Megapixel weist darauf hin, dass die Anzahl der Sub-Frame-Slices vom jeweiligen Modul abhängt, weshalb die Dokumentation des Panel-Herstellers erforderlich ist. GhostFrame Chroma und Track ergänzen Chroma-Key-Hintergründe sowie verborgene Tracking-Muster, und die Bildinversion von Megapixel hält diese für Personen am Set unsichtbar.

Auf Seiten der Medienserver erläutert das Benutzerhandbuch von Disguise, dass der Server weiterhin ein reguläres 4K60-Signal ausgibt. Der Prozessor greift für jedes Sub-Frame unterschiedliche Bereiche dieses Eingangsraster ab. In der Praxis werden die Inhalte jeder Kamera in getrennte Bereiche eines Ausgangssignals gepackt, und diese Bereiche müssen exakt mit dem Mapping des Prozessors übereinstimmen.

## Anforderungen an die LED-Wand

### Leistungsreserve bei der Bildwiederholfrequenz

Jede zusätzliche Kamera teilt das Frame in weitere Slices auf, und jedes Slice muss auf der LED-Wand weiterhin als sauberes, vollständiges Bild erscheinen. Deshalb koppeln beide Hersteller die Kamerazahl an die Bildwiederholfrequenz der Panels. Eine Wand, die für eine einzelne Kamera bei 50 oder 60 fps gerade noch flimmerfrei arbeitet, hat keine zeitliche Reserve. Achten Sie auf Panels mit hoher Bildwiederholfrequenz und fordern Sie vom Lieferanten Sub-Frame-Ergebnisse mit dem geplanten Prozessor an. Unser [Einkaufsleitfaden für hohe Bildwiederholfrequenz](/blog/led-display-high-refresh-buying-guide) erläutert, warum der reine Prospektwert nicht ausreicht.

### Die passenden Empfangskarten

Frame Remapping und GhostFrame sind Prozessorfunktionen. Das Panel muss mit Empfangskarten für die jeweilige Prozessorfamilie bestückt oder dafür zertifiziert sein. Dies ist die wichtigste Frage, die vor einer Panel-Bestellung geklärt werden muss. Ein Panel, das an einem Steuerungssystem hervorragend funktioniert, unterstützt den Multi-Kamera-Modus eines anderen Systems möglicherweise überhaupt nicht.

### Helligkeit und Belichtung

Jede Kamera sieht die LED-Wand nun nur während eines Bruchteils jedes Frames. Laut dem Pixotope-Leitfaden zum Kamerawechsel in XR-Workflows sinkt die effektive Belichtungszeit pro Kamera mit steigender Kamerazahl. Bei vier Kameras beträgt sie etwa ein Viertel der normalen Belichtung. Teams gleichen dies durch mehr Licht, eine größere Blende oder mehr Gain aus, und die LED-Wand benötigt ausreichend Helligkeitsreserve, um den Hintergrund korrekt belichtet zu halten. Planen Sie dies gemeinsam mit Ihrer Bildgestaltung (DOP), bevor Sie Objektiv- und Shutter-Einstellungen festlegen.

### Was Personen am Set sehen

Ohne Bildinversion oder eine vergleichbare Verarbeitung sehen Crew und Darsteller eine Überlagerung aller Bildströme. Manche Darsteller empfinden dies als störend, und es verändert das Licht, das die Wand auf Gesichter und Requisiten wirft. Entscheiden Sie frühzeitig, ob diese Überlagerung akzeptabel ist oder ob Sie ein Toolset benötigen, das die zusätzlichen Frames für das Auge unsichtbar macht.

## Über den Film hinaus: Broadcast- und Live-Einsätze

Multi-Kamera-Studios profitieren am stärksten, da ein Broadcast-Set gleichzeitig aus mehreren Perspektiven gefilmt wird. Sub-Frame-Funktionen bieten aber auch bei nur einer Kamera Vorteile: ein verborgenes grünes Frame als Sicherheits-Matte, versteckte Tracking-Marker oder Schwarzbilder zur Reduzierung von Bewegungsunschärfe.

Abbildung 2 zeigt ein typisches Multi-Kamera-Broadcast-Studio mit LED-Flächen.

![Fernsehstudio mit mehreren Broadcast-Kameras vor LED-Videowänden und einem Moderatorenpult](/blog/images/daily-1110/xr-multi-camera-broadcast-studio.webp)
*Abbildung 2. Ein Multi-Kamera-Broadcast-Studio mit LED-Flächen – die Umgebung, in der kameraspezifische Hintergründe den größten Nutzen bringen (Asia Vision Bildarchiv).*

Für studiospezifische Anforderungen über den Multi-Kamera-Betrieb hinaus lesen Sie unseren [Einkaufsleitfaden für Broadcast-Studio-LED-Wände](/blog/broadcast-studio-led-wall-buying-guide).

## Planungs-Checkliste für Multi-Kamera-XR

1. **Bildrate und Kamerazahl.** Halten Sie die Projektbildrate (24, 25, 30, 50 oder 60 fps), die Anzahl der Kameras mit eigener Perspektive sowie deren Shutter-Winkel schriftlich fest.
2. **Synchronisationskette.** Verwenden Sie einen gemeinsamen Referenzgenerator für Kameras, Prozessor und Render-Nodes. Protokollieren Sie die Phaseneinstellungen jeder Kamera, wie es das Ausrichtungsverfahren von Megapixel empfiehlt.
3. **Prozessor und Empfangskarten.** Benennen Sie das Prozessormodell und lassen Sie bestätigen, dass die Empfangskarten der Panels dessen Multi-Kamera-Modus bei Ihrer Bildrate unterstützen.
4. **Render-Kapazität.** Jede Perspektive erfordert ein eigenes Rendering; die Medienserver müssen daher alle Kameras gleichzeitig bedienen können, nicht nur eine.
5. **Lichtbudget.** Legen Sie fest, wie das Team den Belichtungsverlust ausgleicht: über Wandhelligkeit, zusätzliches Licht, Blende oder Gain.
6. **Testtag.** Drehen Sie vor dem Hauptaufbau mit den tatsächlichen Kameras, Objektiven und Shutter-Einstellungen vor einem Teilabschnitt der Wand. Unser [Leitfaden gegen Kameraflimmern bei LED-Displays](/blog/led-display-camera-flicker-guide) listet die Artefakte auf, auf die Sie achten sollten.

## Wo Asia Vision ansetzt

Wir fertigen die LED-Panels; die Multi-Kamera-Funktion liegt in dem Prozessor, den Sie wählen. Für XR-Produktionen sind unsere Hauptplattformen die [E-PRO](/products/e-pro) – ein Vermietungssystem für XR-Film und -Video mit COB- oder SMD-Modulen von P1.953 bis P4.81 – sowie die [COB Z](/products/cob-z), ein Flip-Chip-COB-Panel zur Vermietung mit einer Bildwiederholfrequenz von mindestens 7680 Hz. Für fest installierte Studios bieten wir die Fine-Pitch-COB-Serie [RH-PRO](/products/rh-pro-cob), ebenfalls mit mindestens 7680 Hz sowie doppelter Stromversorgung und doppelten Empfangskarten.

Nennen Sie uns vor der Bestellung die Prozessorplattform Ihres Studios. Wir bestätigen Ihnen schriftlich, welche Empfangskarten-Optionen in den von Ihnen geprüften Panels verbaut werden können. Alle Panels werden mit 3 Jahren Garantie und einem Abgang ab Werk von 18 Tagen nach Auftragsbestätigung geliefert. Unsere [Fallstudie zu einem 17 m × 4 m XR-Volume](/blog/case-xr-virtual-production-led-volume) zeigt einen Einzelkamera-Aufbau, der häufig als Ausgangspunkt für Multi-Kamera-Erweiterungen dient.

## Häufige Fragen (FAQ)

**F: Können zwei Kameras dasselbe LED-Volume mit unterschiedlichen Hintergründen filmen?**  
A: Ja, mit einer Prozessorfunktion wie Brompton Frame Remapping oder Megapixel GhostFrame. Die LED-Wand zeigt die Frames jeder Kamera nacheinander schneller an, als das Auge sie trennen kann, und jede per Genlock synchronisierte Kamera ist phasenversetzt, sodass sie nur ihr eigenes Bild aufnimmt.

**F: Wie viele Kameras unterstützt Frame Remapping?**  
A: Das hängt von der Bildwiederholfrequenz der Panels, der Bildrate und den Kameraeinstellungen ab. Brompton nennt bis zu 4+ Kameras an einem Volume und Megapixel bis zu vier Feeds mit MultiSource; die tatsächliche Grenze wird jedoch durch die Dokumentation des Panel-Herstellers bestimmt.

**F: Wirkt die LED-Wand im Multi-Kamera-Modus für die Kamera dunkler?**  
A: Ja. Jede Kamera sieht die Wand nur während eines Teils jedes Frames, sodass die effektive Belichtung mit jeder zusätzlichen Kamera sinkt. Pixotope nennt für vier Kameras etwa ein Viertel. Teams gleichen dies durch Wandhelligkeit, zusätzliches Licht, Blende oder Gain aus.

**F: Benötige ich spezielle LED-Panels für Frame Remapping?**  
A: Sie benötigen Panels, deren Empfangskarten den Prozessor für diese Funktion unterstützen und die genügend Reserve bei der Bildwiederholfrequenz für die Sub-Frames bieten. Lassen Sie sich beides vor der Bestellung vom Panel-Lieferanten bestätigen.

**F: Können Darsteller am Set die zusätzlichen Bilder sehen?**  
A: Ohne zusätzliche Verarbeitung sehen sie eine Überlagerung aller Bildströme. Megapixel bietet eine Bildinversion an, um Chroma- und Tracking-Frames für Personen am Set unsichtbar zu machen. Planen Sie frühzeitig ein, wie die Darsteller die Wand wahrnehmen.

## Quellen

- Brompton Technology, Produktseite „Frame Remapping“ und Cheat Sheet „Frame Remapping?“ (2025); Produktseite „ShutterSync“.
- Megapixel, Produktseite „GhostFrame“ und „GhostFrame on HELIOS Technology Overview“ (2023).
- Disguise User Guide, „Multi Frame LED Processor Mapping“.
- Pixotope Help Center, „Camera Switching for XR/LED Workflows: A Practical Guide“.
- Produktseiten von Asia Vision: E-PRO, COB Z, RH-PRO (veröffentlichte Spezifikationen).

## Verwandte Artikel

- [Virtual-Production-LED-Leitfaden 2026: Aufbau eines XR-Volumes](/blog/virtual-production-led-guide)
- [Spezifikationsleitfaden für XR-LED-Wände in der Virtual Production 2026](/blog/xr-virtual-production-led-wall-spec)
- [Einkaufsleitfaden für LED-Videowand-Prozessoren 2026](/blog/led-video-wall-processor-buying-guide-2026)
- [Leitfaden für Broadcast-Studio- und Virtual-Production-LED-Displays 2026](/blog/led-studio-broadcast-guide)

Sie planen eine Multi-Kamera-XR-Bühne? Senden Sie uns Ihre Bildrate, Kamerazahl und Prozessorplattform. Wir empfehlen Ihnen passende Panels und bestätigen die Empfangskarten-Optionen vor Ihrer Entscheidung – oder [kontaktieren Sie unser Team](/contact) direkt.

- [Angebot anfordern](/contact)
- [WhatsApp](https://wa.me/8617276665558?text=Hi%20Asia%20Vision%21%20I%27d%20like%20help%20with%20an%20LED%20display%20project.)
