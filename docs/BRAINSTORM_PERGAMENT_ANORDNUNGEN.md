# Brainstorm: Pergamenttafel für alle Aufgaben (Entwurf, nicht freigegeben)

> Stand 09.12.2026, Branch `designtest`. Das ist ein Vorschlag von Claude (Technical Lead) zur Diskussion mit ChatGPT (Creative Director) und Nina (Entscheidung). Bindend bleiben `DESIGN_SYSTEM.md` und `REWARD_SYSTEM.md`.
>
> **Umgesetzt (noch ohne Sichtprüfung und Freigabe):** Frage und Bild stehen bei jeder Aufgabe außer DEV1 gemeinsam auf der großen Tafel (Entscheidung Nina: das Bild gehört zur Frage). Eingaben zum Antippen, zum Beispiel der Zahlenstrahl in C1, bleiben darunter. Regeln in `src/logic/tafel.ts`. **Nicht umgesetzt:** C (breite Tafel) und G (Rückmeldung auf Pergament), weil beide ein neues, breites Tafel-Asset ohne eingemalte Schlange brauchen. D, E und F bleiben Ideen.

## 1. Ausgangslage

Die Pergamenttafel kommt heute nur in DEV1 vor: ein Holzrahmen mit Wegweiser, links sitzt eine Schlange, rechts liegt eine helle Schreibfläche. Technisch ist sie ein Hintergrundbild (653 mal 599 Pixel, quadratisch), die Schreibfläche ist per CSS auf den Bereich von 33 % bis 94 % der Breite und 12 % bis 86 % der Höhe gelegt.

Das setzt drei Grenzen, die jede Anordnung beachten muss:

1. **Die Schreibfläche ist klein und fast quadratisch.** Bei 420 Pixel Tafelbreite bleiben etwa 250 mal 250 Pixel. Ein Zahlenstrahl von 0 bis 100, drei Zahlbilder nebeneinander, die Figurenreihe aus D5 und lange Sätze (DEV2, DEV3) passen dort nicht ohne Verlust.
2. **Die Schlange ist ins Bild eingebrannt.** Zusammen mit der `RundenSchlange` oben gibt es dann zwei Schlangen. Ob die gemalte Schlange der kanonischen Nico-Referenz entspricht, ist offen (Übergabe 3.5).
3. **Nur Hochformat-Platz.** Die Aufgabenansicht passt in die Bildschirmhöhe. Die Tafel darf höchstens etwa 38 % der Höhe belegen.

## 2. Drei Flächenrollen (der rote Faden)

Das Designsystem trennt bereits Hintergrund, Inhaltsfläche und Aktion. Ich schlage vor, daraus drei feste Rollen zu machen, damit nicht alles gleich aussieht:

| Rolle | Fläche | Wofür |
|---|---|---|
| Bühne | Szenenbild mit Schleier | Atmosphäre, nie Inhalt |
| Denkfläche | Pergamenttafel | Die Frage und das, worüber nachgedacht wird |
| Karte | Dunkelgrünes Glas | Navigation, Status, Texte außerhalb der Aufgabe |

Antworten bleiben cremefarbene Knöpfe und Karten, wie heute. Die Tafel ist dann das eine Wiedererkennungsmerkmal der Aufgaben: Wo Pergament liegt, wird gedacht.

## 3. Anordnungen

Alle Skizzen zeigen ein Smartphone im Hochformat. `[Schlange]` ist die gemalte Schlange der Tafel.

### A. Tafel trägt das Bild (Stand DEV1, auf Mathe übertragen)

Frage in der weißen Karte, das Bild liegt auf der Tafel, Antworten darunter.

```
+--------------------------------+
| Welche Zahl zeigt das Bild?    |
+--------------------------------+
|  +-------------------------+   |
|  |[Schlange]  +---------+  |   |
|  |            |  Bild   |  |   |
|  |            +---------+  |   |
|  +-------------------------+   |
|   [ 12 ] [ 21 ] [ 31 ]         |
+--------------------------------+
```

Passt für: A2 (Stellentafel), D1, D2, D3, D4 (je eine Figur oder ein Körper).
Vorteil: kleinster Eingriff, die Logik der Aufgabenansicht bleibt gleich. Nachteil: Frage und Bild sind getrennt.

### B. Tafel trägt die Frage

Der Aufgabentext steht auf dem Pergament (statt in der weißen Karte). Das Bild liegt auf einer Karte darunter. Der Vorlesen-Knopf sitzt am Wegweiser.

```
+--------------------------------+
|  +-------------------------+   |
|  |[Schlange] Wie viele     |   |
|  |  Ecken hat das Dreieck? |   |
|  |  (Vorlesen)             |   |
|  +-------------------------+   |
|  +-------------------------+   |
|  |        Dreieck          |   |
|  +-------------------------+   |
|   [ 2 ] [ 3 ] [ 4 ]            |
+--------------------------------+
```

Passt für: alle Typen mit kurzem Text (A1, A3, C3, C4, B3, D1 bis D4, DEV1).
Vorteil: Die Frage ist das Zentrum, so wie die Tafel eine Frage "stellt". Nachteil: Lange Aufgabentexte brauchen kleinere Schrift, und das Lesen hat Vorrang, deshalb nur bis etwa 60 Zeichen.

### C. Breite Tafel trägt alles

Eine zweite, breite Tafel im Querformat (Schlange kleiner, Schreibfläche über die ganze Breite). Frage oben, Bild darunter, alles auf Pergament.

```
+--------------------------------+
|  +-------------------------+   |
|  | Setze die Zahl 63 auf   |   |
|  | den Zahlenstrahl.       |   |
|  | 0 --|--|--|--|--|-- 100  |   |
|  |                [Schlange]|  |
|  +-------------------------+   |
|   (Zahlenfeld)                 |
+--------------------------------+
```

Passt für: C1, C2 (Zahlenstrahl), B1, B2 (Zahlbilder), D5 (Reihe), DEV2, DEV3 (Sätze).
Vorteil: löst das Platzproblem für alles Breite und entspricht Übergabe 3.6. Nachteil: Neue Bildassets sind nötig (breite Variante), und die Bedienelemente (Zahlenstrahl ziehen) liegen auf einem bemalten Hintergrund. Das müsste ChatGPT mit dem Kontrast absichern.

### D. Schlange und Frage verschmelzen

Die Tafel ersetzt die obere `RundenSchlange`. Die Schlange auf der Tafel reagiert statt der separaten Schlange (frisst, freut sich, wundert sich).

```
+--------------------------------+
| <-Pause  ###..  🪙 12          |
|  +-------------------------+   |
|  |[Schlange]  Frage ...    |   |
|  +-------------------------+   |
|   Bild auf Karte               |
|   [Antworten]                  |
+--------------------------------+
```

Vorteil: spart Höhe, nur eine Schlange. Nachteil: groß. Die Reaktionen laufen heute über die echten Nico-Bilder (`RundenSchlange`, `SchlangenBild`) und müssten auf eine gemalte Schlange umgebaut werden. Das berührt das Feedback-System und widerspricht der Regel "visuelle Aufgabe ist keine Erlaubnis für funktionale Änderungen". Nur mit ausdrücklicher Freigabe.

### E. Eine Tafel pro Thema

Vier vorhandene Tafeln, je Thema eine feste: zum Beispiel Wegweiser für Geometrie, Kristalle für Zahlen, Ast mit Blättern für Deutsch, Eichel für Pause und Ergebnis. Das Kind erkennt am Rahmen, in welchem Lernfeld es ist.

Vorteil: Orientierung ohne zusätzlichen Text, kostet keine neuen Assets. Nachteil: Die Zuordnung ist eine Designentscheidung (ChatGPT, Nina).

### F. Antworten als Zettel an der Tafel

Bei Auswahlaufgaben hängen die Antworten als kleine Zettel unten an der Tafel.

```
|  +-------------------------+   |
|  | Frage                   |   |
|  +--[ 12 ]--[ 21 ]--[ 31 ]-+   |
```

Vorteil: Frage und Antwort bilden eine Einheit. Nachteil: Die Touch-Ziele (mindestens 48 Pixel, Designsystem) und die Lesbarkeit werden eng. Ich rate ab, solange die Tafel so klein ist.

### G. Tafel nur für die Rückmeldung

Nicht die Aufgabe, sondern der Moment danach liegt auf dem Pergament. "Das schauen wir uns an" und das Lösungsbild erscheinen wie auf eine Schriftrolle geschrieben. "Richtig!" bekommt die goldene Tafel.

```
+--------------------------------+
|  +-------------------------+   |
|  |  Das schauen wir uns an |   |
|  |  [ Lösungsbild ]        |   |
|  |  Erklärung              |   |
|  +-------------------------+   |
|        ( Weiter )              |
+--------------------------------+
```

Passt für: alle Typen. Vorteil: Der Moment ist ruhig und ein Ersatz für die jetzige Rückmeldungskarte, ohne den Arbeitsbereich zu verändern. Passt zu "falsche Antworten bleiben humorvoll und nicht beschämend". Nachteil: Die Rückmeldung braucht mehr Platz als die Schreibfläche (Lösungsbild plus Erklärung), also eher die breite Tafel.

## 4. Zuordnung nach Aufgabentyp (nach den Typbeschreibungen im Code)

| Typ | Inhalt | Beste Anordnung | Warum |
|---|---|---|---|
| A1, A3, C3, C4 | kurzer Text, Zahlfeld | B | Frage ist der Inhalt |
| A2 | Stellentafel | A | Tabelle passt in die Schreibfläche |
| B1, B2 | Zahlbilder | C | mehrere Bilder nebeneinander |
| B3 | Karten ordnen | B | Karten liegen auf der Bühne darunter |
| C1, C2 | Zahlenstrahl | C | braucht Breite |
| D1 bis D4 | eine Figur | A oder B | Figur passt auf die Tafel |
| D5 | Reihe von Dingen | C | Reihe braucht Breite |
| DEV1 | Illustration | A (Stand) | bereits umgesetzt |
| DEV2, DEV3 | Satz | C | lange Sätze |
| alle | Rückmeldung | G | ruhiger Moment |

## 5. Prüfung gegen die Standardfalle

Der Reflex wäre, alles in gleiche dunkle Glaskarten zu stecken. Die Dreiteilung in Bühne, Denkfläche und Karte verhindert das, weil jede Rolle anders aussieht und eine Bedeutung hat. Geändert gegenüber meinem ersten Gedanken: Ich wollte erst die Tafel auf allen Aufgaben fest einsetzen. Das fällt weg, weil die Schreibfläche zu klein ist. Stattdessen entscheidet der Aufgabentyp (siehe Tabelle).

## 6. Meine Empfehlung

1. **B für kurze Aufgaben, A für einzelne Figuren, G für die Rückmeldung.** Diese drei passen in die vorhandene Tafel und brauchen keine neuen Assets.
2. **Eine zweite, breite Tafel ohne eingebrannte Schlange** für C. Ohne Schlange vermeidet das die Doppelung und die Frage nach der Nico-Treue.
3. **D nicht umsetzen**, solange das Feedback-System so bleibt, wie es ist.
4. **E als Idee aufheben**, bis ChatGPT die Zuordnung der Tafeln zu Themen festlegt.
5. Vor dem Umbau eine **Sichtprüfung der Szenen** auf dem Smartphone. Die Tafel lag bisher auf ruhigem Grund, jetzt liegt sie auf einem weichgezeichneten Waldbild. Der Rand der Tafel könnte mit dem Bild konkurrieren.

## 7. Offene Fragen für ChatGPT und Nina

- Soll die Tafel auch in Mathe erscheinen, oder bleibt sie ein Deutsch-Merkmal?
- Dürfen Mathe-Aufgaben eine Tafel ohne Schlange bekommen (neues Asset)?
- Wird eine breite Variante erzeugt (Übergabe 3.6)?
- Soll die Zuordnung Tafel zu Thema (E) gelten?
