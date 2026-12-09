# FEATURES.md – Funktionsübersicht der Lernapp

> **Zweck:** Diese Datei beschreibt den aktuell im Repository erkennbaren Funktionsumfang. Sie soll als praktische Übersicht für Produktentwicklung und Pflege dienen.
>
> **Stand:** 09.12.2026 · Branch deutsch  
> **Grundlage:** aktueller Quellcode, Tests (233/233), TypeScript-Prüfung und Vercel-Preview-Build vom 09.12.2026 sowie Ninas Funktions-/Abnahmerückmeldungen. Wo eine manuelle Sicht- oder Geräteprüfung fehlt, ist das ausdrücklich angegeben.

## Status-Legende

Es gelten die Statusbegriffe aus [docs/README.md](docs/README.md), Regel 7.

- **Entworfen** – Spezifikation liegt vor, noch nicht im Code.
- **Implementiert** – im aktuellen Quellcode vorhanden. Wo die praktische Prüfung noch fehlt, steht das ausdrücklich dabei.
- **Verifiziert** – die relevante Prüfung wurde tatsächlich ausgeführt und belegt.
- **Offen** – im geprüften Stand nicht oder nur teilweise vorhanden. Teilweise Umsetzungen werden als "Offen (teilweise implementiert)" geführt.
- **Blockiert** – abhängig von einer Entscheidung oder Voraussetzung.

Begriffe wie Schwierigkeit, Lernstand, Kompetenzstern und Entwicklungsstufe sind in [docs/REWARD_SYSTEM.md](docs/REWARD_SYSTEM.md) definiert.

---

## 1. Lerninhalte und Aufgaben

### Lernbereiche

Mathe enthält die Lernfelder A bis D. A bis C umfassen zehn bestehende Aufgabentypen im Zahlenraum bis 100. D „Raum und Form“ umfasst D1–D5 und ist im Code implementiert, mit Generatoren, SVG-Figuren und Tests; Nina bestätigt, dass die Aufgaben funktionieren. Der Lehrwerksabgleich und die manuelle Sicht-/Touch-Prüfung der Figuren, insbesondere der D2-Zählhilfe, bleiben offen. Deutsch enthält das Lernfeld DEV „Verben“ mit DEV1–DEV3. Alle drei Typen sind im Fachkatalog registriert und in der Aufgabenansicht eingebunden. DEV3 ist von Nina visuell abgenommen. DEV1 hat 19 aktive Bildmotive von 20 freigegebenen Lernzielen; „tanzen“ fehlt als eindeutiges Bild. DEV2 ist als Lückensatz implementiert; Sichtprüfung bleibt offen. Die Wort- und Satzlisten sind redaktionelle Entwürfe und noch nicht mit dem konkreten Jo-Jo-Material abgeglichen. D und DEV sind über die Themenkarte erreichbar. Quellen: `docs/ROADMAP_AUFGABENDESIGN.md`, `docs/DEUTSCH_KONZEPT.md` und `docs/MATHE_KLASSE2_THEMEN_UND_GEOMETRIE_IDEEN.md`.

| Bereich | Aufgabentyp | Status |
|---|---|---|
| A – Zahlen verstehen | Zahlwörter lesen und schreiben bzw. Zahlenkarten zuordnen | Implementiert |
| A – Zahlen verstehen | Stellenwerttafel (Zehner und Einer) | Implementiert |
| A – Zahlen verstehen | Zahlenfolgen vorwärts, rückwärts und in Schritten | Implementiert |
| B – Zahlen darstellen | Zahlenbilder mit Zehnerstangen und Einern lesen | Implementiert |
| B – Zahlen darstellen | Zahlenbilder legen | Implementiert |
| B – Zahlen darstellen | Zahlen vergleichen und ordnen | Implementiert |
| C – Zahlen verorten | Zahlen am Zahlenstrahl einordnen | Implementiert |
| C – Zahlen verorten | Markierungen am Zahlenstrahl ablesen | Implementiert |
| C – Zahlen verorten | Vorgänger und Nachfolger | Implementiert |
| C – Zahlen verorten | Nachbarzehner | Implementiert |
| D – Raum und Form | D1 Formen erkennen | Implementiert; SVG-Figuren und Generator vorhanden, Sichtprüfung offen |
| D – Raum und Form | D2 Ecken und Seiten zählen | Implementiert; optionale Zählhilfe im Tipp bei Versuch 2, Touch-Prüfung am Gerät offen |
| D – Raum und Form | D3 Körper erkennen | Implementiert; SVG-Körper und Generator vorhanden, Sichtprüfung offen |
| D – Raum und Form | D4 Flächen, Ecken und Kanten zählen | Implementiert; verdeckte Kanten im Tipp/Lösungsbild, Sichtprüfung offen |
| D – Raum und Form | D5 Lagebeziehungen | Implementiert; Links/Rechts/Zwischen und Verwechslungspaare in knifflig, Sichtprüfung offen |
| DEV – Verben | DEV1 Verb erkennen | Implementiert; 19/20 freigegebene Motive aktiv, Tanzmotiv offen |
| DEV – Verben | DEV2 Schreibweise im Lückensatz | Implementiert; Lückensatz-Visual und Lösungsbild vorhanden, Sichtprüfung offen |
| DEV – Verben | DEV3 Verb im Satz finden | Implementiert und von Nina visuell abgenommen; antippbare Wörter im Satzfluss |

### Aufgabensteuerung und Lernanpassung

- **Implementiert:** Aufgaben werden algorithmisch bzw. zufallsbasiert erzeugt.
- **Implementiert:** Pro Aufgabentyp gibt es einen Lernstand von 0 bis 3 (vier dokumentierte Kompetenzstufen).
- **Implementiert:** Die Aufgabenauswahl gewichtet schwächere Kompetenzen stärker (ungefähr 60 % schwach, 30 % mittel, 10 % stark).
- **Implementiert:** Im gemischten Modus werden die Themenbereiche berücksichtigt.
- **Implementiert:** Es gibt einen gemischten Modus und einen themenspezifischen Modus.
- **Implementiert:** Ein Knobelmodus erzeugt anspruchsvollere Varianten; Buchaufgaben sind dort nicht Teil des Modus.
- **Implementiert:** Nach einem ersten Fehlversuch gibt es einen Hinweis. Nach einem zweiten Fehlversuch wird eine Lösung bzw. Visualisierung gezeigt.
- **Implementiert:** Am Rundenende können bis zu drei Aufgaben wiederholt werden, bei denen zuvor ein Fehler aufgetreten ist. Wiederholungen geben kein zusätzliches Futter, beeinflussen aber den Kompetenzstand.
- **Implementiert:** Pro Aufgabe sind zwei Antwortversuche vorgesehen.

### Buchaufgaben

- **Implementiert:** Es gibt einen Aufgabenbestand mit mehr als 100 Buchaufgaben.
- **Implementiert:** Die Aufgaben beziehen sich auf die im Code hinterlegten Buchseiten 14–15, 16–17 und 20–21.
- **Implementiert:** Buchaufgaben können mit generierten Aufgaben kombiniert werden.
- **Offen (teilweise implementiert):** Für Buch S. 16, Aufgabe 3, und S. 17, Aufgabe 7, sind laut Projektstand nur ähnliche Aufgaben vorhanden.
- **Offen:** Material aus Arbeitsheft S. 8, 9 und 11 ist im geprüften Aufgabenbestand nicht abgedeckt.
- **Hinweis:** Buch- und Seitenangaben sollten bei Änderungen am Aufgabenbestand mit dem tatsächlich verwendeten Schulbuch abgeglichen werden.

### Abgrenzung der Lerninhalte

- **Offen (teilweise implementiert):** Plus- und Minusoperationen kommen vereinzelt innerhalb anderer Aufgabentypen vor.
- **Offen:** Eigene, systematische Lernmodule für Addition und Subtraktion sind im geprüften Stand nicht vorhanden.
- **Offen:** Ein systematischer Zahlenraum über 100 hinaus ist nicht vorhanden.

---

## 2. Schlange und Spielwelt

- **Implementiert:** Die Schlange hat einen Namen, der geändert werden kann.
- **Implementiert:** Es gibt fünf Entwicklungsstufen mit Futter-Schwellen bei 0, 30, 90, 200 und 350 Futter (maßgeblich: `src/logic/config.ts`, `STAGES`).
- **Implementiert:** Richtig beantwortete Aufgaben bringen Futter; dadurch wächst die Schlange.
- **Implementiert:** Fortschrittsanzeige, Gesichtsausdrücke und unterschiedliche Stimmungen.
- **Implementiert:** Die Schlange reagiert auf Antippen.
- **Implementiert:** Es gibt wechselnde Sprechblasen und Animationen.
- **Implementiert:** Fütterungsanimation und Konfetti beim Aufstieg in die nächste Entwicklungsstufe.
- **Implementiert:** Bei längerer Inaktivität verändert sich die Stimmung (hungrig nach etwa 24 Stunden, schlafend nach etwa 48 Stunden).
- **Implementiert:** Richtige und falsche Antworten lösen unterschiedliche Reaktionen aus. Fehler werden spielerisch und ohne Beschämung kommentiert.
- **Implementiert:** Lob wird variiert und nicht nach jeder richtigen Antwort abgespielt.

---

## 3. Terrarium und Shop

- **Implementiert:** Eigenes Terrarium als gestaltbare Umgebung.
- **Implementiert:** Shop mit aktuell 44 Einrichtungsgegenständen.
- **Implementiert:** Drei Preiskategorien (1, 2 oder 3 Münzen); die Summe aller im aktuellen Katalog aufgeführten Kaufpreise beträgt 89 Münzen.
- **Implementiert:** Gegenstände wie Pflanzen, Äste, Steine, Kristalle und Hängematte.
- **Implementiert:** Unterschiedliche Hintergründe.
- **Implementiert:** Vorschau im Shop und Kaufreaktionen mit Sound.
- **Implementiert:** Gekaufte Gegenstände bleiben erhalten und werden aus dem verfügbaren Shop-Angebot entfernt.
- **Implementiert:** Gegenstände werden im Terrarium platziert und können per Drag-and-drop verschoben werden.
- **Implementiert:** Positionen der Gegenstände werden gespeichert.
- **Implementiert:** Die Darstellung unterstützt Vorder- und Hintergrundebenen, sodass Gegenstände vor oder hinter der Schlange liegen können.

---

## 4. Belohnungen und Motivation

- **Implementiert:** Drei geprüfte Lernfelder (Zehner und Einer, Zahlbilder, Zahlenstrahl) mit je fünf Kompetenzsternen. Die Lernfelder D (Raum und Form) und DEV (Deutsch, Verben) laufen als Entwurf nach demselben Muster, ihre Sterne-Kriterien sind für D nicht freigegeben; für DEV hat Nina die fünf Stufen am 09.12.2026 freigegeben (`docs/REWARD_SYSTEM.md`, Abschnitt 4.1). Die Sterne werden nacheinander verdient, aus selbstständig gelösten Aufgaben (erster Versuch richtig) über mehrere Aufgabenarten und mehrere Runden. Es gibt keine Mindestzahl an Spieltagen. Die Kriterien stehen als Startwerte in `CONFIG.kompetenz` und sind fachlich außer für DEV noch nicht freigegeben.
- **Implementiert:** Die Themenkarte zeigt das nächste Ziel mit einer Fortschrittsanzeige aus den gespeicherten Nachweisen und dem Hinweis, was noch fehlt (keine Prozentzahlen).
- **Implementiert:** Abschluss eines Lernfeldes (fünf Sterne): einmaliger Meilenstein mit Feier, Eintrag im Wissensalbum und Pokal im Terrarium. Das Lernfeld bleibt normal spielbar, ohne erneute Sterne oder Auszeichnung. Die Pokal- und Albumgrafik ist ein Platzhalter (`src/ui/pokal.ts`) bis zur freigegebenen Illustration.
- **Implementiert:** Terrarium als Sammlung: Pokale stehen automatisch im Terrarium und lassen sich wie gekaufte Dinge verschieben. Das Wissensalbum bleibt unabhängig von der Platzierung vollständig.
- **Implementiert:** Relikte: freiwillige Expertenaufgaben (fünf kniffelige Aufgaben je Aufgabentyp, vier Treffer im ersten Versuch nötig), erst sichtbar nach dem ersten Lernfeld-Abschluss. Beim ersten Erfolg gibt es Münzen, danach keine mehr. Relikte ändern weder Sterne noch Lernstand, Verlauf oder Futter.
- **Implementiert:** Denkimpuls: freiwilliger Hinweis vor der Antwort. Die Aufgabe zählt weiterhin zum Kompetenznachweis, wenn sie im ersten Versuch richtig gelöst wird, bringt aber nur das Futter eines zweiten Versuchs (leicht und mittel 1 statt 2, knifflig 3 statt 5). Münzen werden nicht gemindert. Maßgeblich ist `docs/REWARD_SYSTEM.md`.
- **Implementiert:** Futter je Aufgabe hängt von der Schwierigkeit ab: leichte und mittlere Aufgaben (Schwierigkeit 1 und 2) bringen 2 Futter im ersten bzw. 1 im zweiten Versuch; knifflige (Schwierigkeit 3) bringen 5 bzw. 3. Nicht gelöste Aufgaben bringen kein Futter.
- **Implementiert:** Eine vollständig abgeschlossene normale Runde bringt zusätzlich 5 Futter, eine Knobelrunde 10 Futter. Drei richtige Antworten hintereinander im ersten Versuch bringen einmal pro Runde zusätzlich 1 Futter.
- **Implementiert:** Es gibt eine Begrenzung auf drei futterbringende Runden pro Tag. Weitere Lernrunden bleiben möglich und aktualisieren weiterhin den Lernstand.
- **Entfernt (25.11.2026):** Wochenziel und Belohnungen für reine Rundenzahl. Es gibt keinen Wochenziel- oder bloßen Rundenzahlbonus. Davon getrennt bleibt das ausdrücklich gewollte Tagesmitbringsel: eine Münze für die erste abgeschlossene Runde eines Kalendertages, unabhängig vom Antwortergebnis. Schon verdiente Münzen und gespeicherte Meilensteine bleiben erhalten.
- **Implementiert:** Münzen kommen aus Kompetenzsternen (eine je Stern), Entwicklungsstufen (eine je überschrittener Entwicklungsschwelle), dem Tagesmitbringsel, Knobelerfolgen und Relikt-Erstabschlüssen.
- **Implementiert:** Eine starke Knobelrunde (mindestens 7 von 10 Aufgaben im ersten Versuch richtig) bringt 2 Münzen, höchstens einmal pro Tag. Die erste starke Knobelrunde bringt zusätzlich einmalig 1 Münze als Meilenstein. Kumulative knifflige Ersttreffer lösen weitere einmalige Meilensteine bei 10, 25 und 50 Treffern aus (1, 2 bzw. 3 Münzen).
- **Implementiert:** Ein erstmals erfolgreich abgeschlossenes Relikt bringt 2 Münzen; Wiederholungen desselben Relikts bringen keine weiteren Münzen.
- **Implementiert:** Bereits erreichte Sterne bleiben erhalten, auch wenn sich der Kompetenzstand später verändert. Altstände behalten ihre bisherigen Sterne (0 bis 3); weitere Sterne brauchen neue Nachweise.
- **Implementiert:** Es gibt keinen Verlust von Wachstum bei Lernpausen und keine aufeinander aufbauende Streak-Pflicht.

---

## 5. Audio und Bedienung

- **Implementiert:** Vorlesen von Aufgaben über die Web Speech API.
- **Implementiert:** Option zum automatischen Vorlesen.
- **Implementiert:** Eigene Soundeffekte über die Web Audio API.
- **Implementiert:** Stummschaltung.
- **Implementiert:** Eigene große Zahlentastatur und große Eingabebereiche.
- **Implementiert:** Fortschrittsanzeige während einer Runde.
- **Implementiert:** Runde pausieren und fortsetzen.
- **Implementiert:** Einführungsablauf mit drei Schritten; kann übersprungen und später erneut geöffnet werden.
- **Implementiert:** Die Schlange erklärt den grundlegenden Spielablauf.
- **Implementiert, Verifizierung offen:** Tastaturbedienbarkeit und Screenreader-Unterstützung sollten insbesondere für Drag-and-drop im Terrarium und alle interaktiven Aufgaben systematisch getestet werden.

---

## 6. Elternbereich und Datenspeicherung

- **Implementiert:** Elternbereich mit einfacher Rechenaufgabe als Zugangsschutz.
- **Implementiert:** Anzeige von Kompetenzen pro Aufgabentyp.
- **Implementiert:** Anzeige der Themensterne sowie zusammengefasster Lern-/Spielwerte.
- **Implementiert:** Anzeige von Testdatum und Countdown.
- **Implementiert:** Schlangennamen ändern.
- **Implementiert:** Lernstand als JSON exportieren und importieren.
- **Implementiert:** Fortschritt zurücksetzen.
- **Implementiert:** Hinweise zu Sicherung und Wiederherstellung.
- **Implementiert:** Speicherung lokal im Browser über `localStorage`.
- **Implementiert:** Die App benötigt für den beschriebenen Lernbetrieb kein Benutzerkonto und keinen eigenen Backend-Dienst.
- **Offen / bewusst nicht enthalten:** Cloud-Synchronisierung und geräteübergreifende Konten.
- **Offen:** Mehrere getrennte Kinderprofile auf einem Gerät.
- **Offen:** Detaillierte zeitliche Lernverlaufsanalyse und historische Fehlerauswertung pro Aufgabe.

---

## 7. Technik

Im geprüften Repository sind unter anderem folgende Technologien erkennbar:

- React 19 und TypeScript
- Vite 8
- Motion für Animationen
- canvas-confetti für Konfetti-Effekte
- Browser-`localStorage` für lokale Datenhaltung
- Web Speech API für Sprachausgabe
- Web Audio API für Soundeffekte
- SVG sowie PNG-/WebP-Grafiken

**Nicht im geprüften Repository gefunden:**

- PWA-Manifest bzw. Service-Worker-basierte Offline-Caching-Lösung
- Serverseitige Datenbank oder Benutzerverwaltung
- Laufzeitintegration einer KI

Daraus folgt: Eine installierbare PWA mit verlässlichem Offline-Caching sollte nicht als bereits vorhandene Funktion beworben werden, solange sie nicht ergänzt und getestet wurde.

---

## 8. Bekannte technische Punkte und Prüfbedarf

### Pause und Fortsetzen einer laufenden Aufgabe

**Behoben (25.11.2026):** Der gespeicherte Rundenstand (`RundenStand.versuch`) enthält jetzt den Versuchszähler. Wird eine Runde nach einem ersten Fehlversuch pausiert und später fortgesetzt, läuft die Aufgabe mit dem zweiten Versuch und dem Tipp weiter. Altstände ohne Feld starten wie bisher beim ersten Versuch. Abgesichert durch Tests in `src/logic/runde.test.ts`; die praktische Prüfung im Browser steht noch aus.

### Dokumentation

- **Erledigt:** Der Einstieg und die Zuständigkeiten stehen in `docs/README.md`. Maßgeblich sind `docs/REWARD_SYSTEM.md` für Produktregeln, `docs/DEUTSCH_KONZEPT.md` für den Deutsch-Umfang, `docs/DESIGN_SYSTEM.md` für die visuelle Sprache, `docs/AUFGABEN_DESIGNSYSTEM.md` für wiederverwendbare Aufgabenmuster und `docs/ROADMAP_AUFGABENDESIGN.md` für den aktuellen Arbeits- und Abnahmestand. `docs/ROADMAP_DESIGN.md` gehört zu einem separaten Design-Branch und ist keine Statusquelle für den Branch `deutsch`.
- **Tests und Build:** Aktueller Stand vom 09.12.2026 auf `deutsch`: `npm test` 233/233 bestanden, `tsc -b` erfolgreich; Vercel Preview für den Code-Stand `d98e61d` READY. Diese Momentaufnahme nicht als dauerhafte CI-Garantie verstehen.

### Repository-Größe

Im geprüften Repository liegen neben den optimierten App-Grafiken weitere ältere bzw. Quelldateien. Das ist nicht automatisch ein Problem für die Laufzeit, kann aber das Repository unnötig groß machen. Vor einem Löschen sollte geprüft werden, ob diese Dateien noch für Gestaltung, Generierung oder Dokumentation gebraucht werden.

---

## 9. Sinnvolle nächste Schritte

Priorisiert nach Zuverlässigkeit und Pflegeaufwand – nicht als Liste vermeintlich fehlender Basisfunktionen:

1. **Hoch:** Pause/Fortsetzen mit Versuchszähler praktisch im Browser prüfen.
2. **Hoch:** Manuelle Sichtprüfung auf dem Smartphone nach jedem Screen; der automatisierte Produktionsbuild ist über GitHub Actions bereits verifiziert.
3. **Mittel:** Aufgabenabdeckung des konkreten Schulbuchs vervollständigen und Seiten-/Aufgabenreferenzen prüfen.
4. **Mittel:** Bedienbarkeit, Barrierefreiheit und Drag-and-drop auf echten Geräten testen.
5. **Nach Bedarf:** Weitere Lerninhalte (z. B. Addition/Subtraktion oder ein größerer Zahlenraum) erst anhand des Lernziels und der Zielgruppe planen.
6. **Nach Bedarf:** PWA/Offline-Caching ergänzen, falls die App zuverlässig ohne Internet und installierbar genutzt werden soll.

---

## 10. Pflege-Regel für diese Datei

Bei jeder größeren Änderung:

1. Neue Funktion hier ergänzen.
2. Status auf **Entworfen**, **Implementiert**, **Verifiziert**, **Offen** oder **Blockiert** setzen.
3. Bei Änderungen an Lernlogik auch die Aufgabentabelle und Belohnungsregeln aktualisieren.
4. Bekannte Einschränkungen nicht als implementierte Funktionen darstellen.
5. Aussagen zu Tests nur dann als erledigt markieren, wenn Tests tatsächlich ausgeführt wurden.

**Diese Datei ist eine Funktionsübersicht, keine Garantie für vollständige manuelle Qualitätssicherung.**

**Maßgebliche Quelle:** [docs/REWARD_SYSTEM.md](docs/REWARD_SYSTEM.md).
Diese Datei beschreibt den Implementierungsstand. Bei Abweichungen
sind die verbindlichen Produktregeln in REWARD_SYSTEM.md maßgeblich.
