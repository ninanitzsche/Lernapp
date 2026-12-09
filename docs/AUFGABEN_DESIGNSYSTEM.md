# Aufgaben-Designsystem

> **Geltungsbereich:** Gemeinsame Interaktions- und Oberflächenregeln für DEV1–DEV3 und Mathe D1–D5.
> **Arbeitsbranch:** `deutsch`
> **Stand:** 09.12.2026
> **Verbindliche visuelle Grundlage:** [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
> **Aufgabenstatus und Abnahme:** [ROADMAP_AUFGABENDESIGN.md](./ROADMAP_AUFGABENDESIGN.md)

Dieses Dokument konsolidiert die tatsächlich vorhandenen Muster. Es ist kein Auftrag, alle Aufgaben gleich aussehen zu lassen oder ohne konkreten Nutzen neue Komponentenabstraktionen einzuführen.

## 1. Gemeinsamer Aufgabenaufbau

Die Aufgabenansicht folgt einem gemeinsamen Ablauf:

1. **Aufgabenaufforderung:** kurze, handlungsorientierte Frage in der Aufgaben-Kopfzeile.
2. **Vorlesen:** vorhandener Vorlesen-Knopf und optionales automatisches Vorlesen über die gemeinsame Aufgabenansicht.
3. **Visueller Stimulus:** nur wenn die Aufgabe ein Visual benötigt; er steht vor der Eingabe.
4. **Eingabe:** die zum Lernziel passende Antwortkomponente.
5. **Hinweis:** erscheint bei Versuch 2, getrennt vom Aufgabentext.
6. **Rückmeldung und nächster Schritt:** bleiben Teil des übergeordneten Spielablaufs; Aufgabenkomponenten erfinden keine eigene Belohnungs- oder Bewertungslogik.

**Code-Ort:** `src/ui/TaskView.tsx` ist der gemeinsame Renderer für Prompt, Vorlesen, Hinweis, Visual und Eingabe. Die Zuordnung der visuellen Stimuli erfolgt über `VisualView` in `src/ui/Visuals.tsx`; die Eingabe wird anhand von `Task.input.kind` gerendert.

## 2. Gemeinsame visuelle Bausteine

| Muster | Implementierung | Verwendung |
|---|---|---|
| Aufgabenfläche und Prompt | `.aufgabe`, `.aufgabe-kopf`, `.aufgabe-text` in `src/index.css` | Alle Aufgaben |
| Hinweis | `.hinweis` in `src/index.css`, Anzeige in `TaskView.tsx` bei Versuch 2 | Alle Aufgaben mit Tipp |
| Primäre und sekundäre Aktionen | `.knopf`, Varianten in `src/index.css` | Antwortoptionen, Prüfen, Vorlesen |
| Helle Satzkarte | `.satzkarte`, `.satztext` in `src/index.css` | DEV2 und DEV3 |
| Geometrieformen | `Figur`, `FigurenReihe` in `src/ui/Figuren.tsx` | Mathe D1–D5 |
| Visuelle Aufgabenverteilung | `VisualView` in `src/ui/Visuals.tsx` | Gemeinsamer Visual-Dispatcher |

Die gemeinsame Satzkarte ist bewusst eine wiederverwendbare Oberfläche. Die Darstellung innerhalb der Karte unterscheidet sich nach Lernziel: DEV2 hat eine sichtbare Schreib-Lücke; DEV3 stellt Wörter als Inline-Schaltflächen dar.

## 3. Antwortmuster und fachliche Unterschiede

| Antwortmuster | Code / Komponente | Verhalten | Eingesetzt in |
|---|---|---|---|
| Einzelauswahl | `choice` / `Auswahl` in `TaskView.tsx` | Auswahl aus Antwortoptionen; bestehender Prüfablauf | DEV1, DEV2, D3, D5 |
| Inline-Wortauswahl | `woerter` / `WoerterSatz` in `TaskView.tsx` | Ein Wort direkt im Satz antippen; sofortige Auswertung über Wortindex | DEV3 |
| Zahlenantwort | `number` / `ZahlEingabe` und `Ziffernblock` | Eigener Zahlenblock, keine mobile Systemtastatur erforderlich | D2, D4 |
| Figurenwahl | `figuren` / `FigurenKarten` | Große Figurenkarten; Auswahl und danach Prüfen | D1 sowie D3 in der entsprechenden Stufe |
| Weitere bestehende Eingaben | `pair`, `order`, `build`, `line`, `cards` | Je nach Aufgabenart | Bestehende Mathe-Aufgaben |

**Vereinheitlichungsregel:** Gleiche Bedienmuster sollen gleich funktionieren. Unterschiedliche Lernhandlungen dürfen unterschiedliche Eingabeabläufe behalten. Insbesondere bleibt die sofortige Auswertung in DEV3 erhalten; Figuren- und Zahlenaufgaben behalten ihren vorhandenen Prüfen-Schritt. Diese Entscheidung entspricht Q-009 in der Aufgaben-Roadmap.

## 4. Visuals und fachbezogene Mini-Stile

| Lernbereich | Stimulus | Gestaltungsregel |
|---|---|---|
| DEV1 – Verb erkennen | Einzelillustration auf Pergamenttafel | Handlung eindeutig; Bild enthält keinen Text und keine Antwortoptionen. Die Pergamenttafel gehört derzeit nur zu DEV1. |
| DEV2 – Schreibweise im Lückensatz | Satzkarte mit unterstrichener Lücke | Der Satz bleibt lesbar; die Lücke sitzt im Satzinneren. Optionen bleiben echte UI-Elemente. |
| DEV3 – Verb im Satz finden | Satzkarte mit antippbaren Wörtern | Natürlicher Textfluss, Wortreihenfolge bleibt erhalten, Umbruch zwischen Wörtern. |
| D1 – Formen erkennen | Ebene SVG-Formen in Figurenkarten | Klare Kontur und neutrale Füllung; keine perspektivische Verzerrung ebener Formen. |
| D2 – Ecken und Seiten zählen | SVG-Figur; optionale interaktive Zählhilfe | Zählhilfe erst beim Tipp im zweiten Versuch; Antwort bleibt Zahlenfeld. |
| D3 – Körper erkennen | SVG-Körperdarstellung | Silhouette und Flächen durch zurückhaltende Schattierung unterscheiden. |
| D4 – Körpermerkmale zählen | SVG-Würfel/Quader | Verdeckte Kanten gestrichelt nur im Tipp und Lösungsbild; Eckenmarkierung im entsprechenden Lösungsbild. |
| D5 – Lagebeziehungen | SVG-Figurenreihe | Leserichtung von links nach rechts; Links/Rechts aus Kindperspektive. |

Fachbezogene Bildsprachen bleiben erlaubt. Das gemeinsame Designsystem vereinheitlicht Lesbarkeit, Bedienung und Zustände – nicht die fachliche Symbolik. Für Geometrie bleibt die Darstellung neutral und mathematisch eindeutig; Fantasy-Dekoration darf keine zusätzlichen Ecken, Kanten oder Flächen vortäuschen.

## 5. Zustände

| Zustand | Gemeinsame Regel |
|---|---|
| Neutral | Ruhige Fläche, klare Kontur, keine unnötigen Hervorhebungen |
| Fokus | Sichtbarer, kontrastreicher `:focus-visible`-Ring |
| Aktiv / gedrückt | Rückmeldung über vorhandene Pressed- bzw. Active-Regeln |
| Ausgewählt | Auswahl muss neben Farbe auch über Kontur, Form oder Symbol erkennbar sein |
| Richtig / falsch | Bestehende Rückmeldung des Spielablaufs; nicht durch jede Eingabekomponente separat erfinden |
| Deaktiviert | Vorhandene Disabled-Variante mit klar erkennbarer Nicht-Verfügbarkeit |
| Hinweis | Separater Hinweisbereich, nicht als zweite Aufgabenstellung formulieren |

## 6. Responsive und zugängliche Bedienung

- Smartphone-Hochformat ist die primäre Referenz; schmale Breiten dürfen Text und Antwortflächen nicht abschneiden.
- Touch-Ziele sollen mindestens 44 px, nach Möglichkeit 48 px oder größer sein. Die D2-Zählhilfe hat eigene SVG-Trefferflächen und eine Mindesthöhe der Figur.
- Satzumbrüche erfolgen an sinnvollen Wortgrenzen; einzelne Wörter werden nicht auseinandergerissen.
- Tastaturfokus bleibt sichtbar. Interaktive SVG-Zählpunkte unterstützen Enter und Leertaste.
- Zustände dürfen nicht allein über Farbe kommuniziert werden.
- Globale Reduced-motion-Regeln bleiben maßgeblich.
- Vorlesefunktion und Textinhalte müssen getrennt bleiben: Ein Hinweis darf die Lösung nicht vorwegnehmen.

## 7. Implementierungsgrenzen

- Gemeinsame Darstellung gehört in vorhandene gemeinsame Komponenten und CSS-Regeln, wenn dadurch echte Duplikation vermieden wird.
- Fachliche Generatoren und Daten bleiben in ihren jeweiligen Modulen.
- Keine neue generische Komponentenarchitektur nur für eine theoretische spätere Aufgabe.
- Keine Änderung an Antwortprüfung, Sternen, Futter, Münzen oder Spielständen im Rahmen reiner Designkonsolidierung.
- Neue Eingabe- oder Visual-Arten werden in den Typen in `src/logic/tasks.ts`, im Renderer und in Tests vollständig ergänzt.

## 8. Tatsächlicher Stand und offene Abnahme

**Im Code vorhanden und zugeordnet:** gemeinsamer Aufgabenrenderer, Satzkarte, Lückensatz-Visual, Inline-Wortauswahl, Pergament-Bildvisual, Figuren-SVGs, D2-Zählhilfe, Hinweisdarstellung sowie die Antwortmuster der bestehenden Aufgaben.

**Wichtig zur D2-Zählhilfe:** Sie ist nicht permanent sichtbar. `TaskView.tsx` übergibt `zaehlhilfe` nur bei `attempt === 2` und `task.type === 'D2'`. Sie erscheint also erst nach einem ersten Fehlversuch zusammen mit dem Tipp. Für Ecken- bzw. Seitenfragen werden die passenden Trefferflächen aktiviert. Der Zähler zeigt „Markierte Ecken/Seiten: X von N“. Die Antwort wird weiterhin im Zahlenfeld eingegeben.

**Noch nicht als vollständig verifiziert markieren:** tatsächliche Sichtprüfung aller Aufgaben auf kleinen Smartphone-Viewports, Touch- und Fokusprüfung der D2-Zählhilfe am Gerät, Tablet/Desktop sowie abschließende Screenshot-Dokumentation. Die Funktionsprüfung und die visuelle Abnahme sind getrennte Nachweise; Details und Status stehen in der Aufgaben-Roadmap.

## 9. Pflege

Bei neuen Aufgaben wird zuerst geprüft, ob ein vorhandenes Antwort- oder Visualmuster passt. Nur wenn das Lernziel es verlangt, wird ein neues Muster eingeführt. Danach werden Code, Tests, dieses Dokument und die Aufgaben-Roadmap gemeinsam aktualisiert.
