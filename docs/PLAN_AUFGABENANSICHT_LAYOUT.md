# Plan: Anordnung der Aufgabenansicht mit großer Tafel (Entwurf, nicht umgesetzt)

> Stand 09.12.2026, Branch `designtest`. Vorschlag von Claude (Technical Lead) für ChatGPT (Creative Director) und Nina (Entscheidung). Die Höhenwerte sind aus dem CSS geschätzt, nicht im Browser gemessen. Betroffen ist nur die Darstellung in `src/ui/Round.tsx`, `src/ui/TaskView.tsx`, `src/ui/Snake.tsx` und `src/index.css`, keine Spiellogik.
>
> **Umgesetzt am 09.12.2026 (Nina: Schritte 1 bis 5, kurze Bildschirme: Schlangenleiste ausblenden), noch ohne Sichtprüfung.** Schritt 6 (kompakter Ziffernblock) ist nicht umgesetzt. Schritt 5 ist als Näherung gelöst: Die Tafelbreite folgt der Resthöhe über `--runde-feste-hoehe` (geschätzt, nicht gemessen), nicht über Flex. Auf Bildschirmen unter 700 Pixel Höhe erscheint die Schlangenleiste nur noch bei einer Reaktion.

## 1. Problem

Die Tafel steht jetzt randlos über die volle Breite und ist das zentrale Element. Die anderen Elemente der Runde haben ihren Platz aber behalten. Auf einem Smartphone mit 390 mal 844 Pixel summiert sich das ungefähr so (geschätzt):

| Element | Höhe heute |
|---|---|
| Kopfzeile (Pause, Treppe, Münzen, Ton) | 62 |
| Schlangenleiste mit Sprechblase (oben festgeklebt) | 96 |
| Futterbalken | 26 |
| Themenzeile (Aufgabentyp und Schuppen) | 36 |
| Tafel (volle Breite 390, Seitenverhältnis 653 zu 599) | 358 |
| Vorlesen-Zeile | 60 |
| Ziffernblock mit Anzeige (drei Tastenreihen) | 260 |
| Denkimpuls-Knopf | 52 |
| Abstände und Rand | 80 |
| **Summe** | **ca. 1030** |

Verfügbar sind 844. Es fehlen also etwa 190 Pixel, die Ansicht scrollt. Auf einem iPhone SE (667) fehlen etwa 360. Die Breite bringt nichts mehr, die Höhe ist die Grenze.

## 2. Zielbild

```
+------------------------------+
| <-Pause  Zahlenstrahl ▮▮▯ 🪙12 🔊|  56  Kopf: Pause, Typ mit Schuppen, Münzen, Ton
+------------------------------+
| [Schlange] "Los, du schaffst |  80  Schlangenleiste, kleiner
|            das!"             |
+------------------------------+
| ▂▃▅▆  ====Futter==== 🐭+2    |  28  Treppe und Futterbalken in einer Zeile
+------------------------------+
|                              |
|        T A F E L             |  Rest  Tafel füllt die übrige Höhe
|   Frage und Bild gemeinsam   |
|                              |
+------------------------------+
| [🔊 Vorlesen] [💡 Denkimpuls] |  52  Werkzeugzeile, eine Reihe statt zwei
+------------------------------+
|  Zahlenfeld / Antworten      |  Daumenzone unten
+------------------------------+
```

## 3. Schritte

1. **Themenzeile in die Kopfzeile.** Der Aufgabentyp und die Schuppen (mit Wort leicht, mittel, knifflig) wandern in die Mitte der Kopfzeile. Die Treppe zieht in die Futterzeile. Spart etwa 36 Pixel. Die Schuppen bleiben mit Wort sichtbar, weil sie die Schwierigkeit erklären (`REWARD_SYSTEM.md`).
2. **Treppe und Futterbalken in eine Zeile.** Beide zeigen Fortschritt. Spart etwa 30 Pixel.
3. **Vorlesen und Denkimpuls nebeneinander** direkt unter der Tafel, mit dem Wort "weniger Futter" als Kurztext. Spart etwa 60 Pixel und rückt beide Bedienelemente an die Tafel, zu der sie gehören.
4. **Schlangenleiste kleiner** (Schlange 8 Prozent der Höhe statt 10, Blase einzeilig). Spart etwa 16 Pixel. Die Reaktionen (frisst, freut sich, wundert sich) bleiben unverändert.
5. **Tafel füllt den Rest.** Statt fester Höhe nimmt die Tafel die Höhe, die nach allen anderen Elementen übrig ist (Flex mit `min-height: 0`), mit Ober- und Untergrenze. Auf großen Geräten ist sie voll breit, auf kleinen schrumpft sie, statt dass die Ansicht scrollt.
6. **Ziffernblock kompakter (optional).** Löschen und Prüfen wandern neben die Anzeige, die Tasten bleiben in zwei Reihen. Spart etwa 60 Pixel. Das berührt die Anordnung der Eingabe. Die Tasten, die Tastatursteuerung und die Antwortprüfung bleiben gleich. Nur mit deiner Freigabe.

Ergebnis (geschätzt, 390 mal 844): Summe etwa 790 bis 850. Die Tafel wird dabei etwa 300 bis 340 Pixel hoch, also weniger als die volle Breite hergibt.

## 4. Grenzen, ehrlich benannt

- **Volle Tafel plus alles andere auf einem kleinen Smartphone passt nicht.** Bei 667 Pixel Höhe wird die Tafel etwa 240 Pixel hoch, die Schreibfläche etwa 150 Pixel. Das ist für lange Fragen und breite Bilder zu klein. Dafür gibt es drei Wege:
  - a) Bei kurzen Bildschirmen scrollen lassen (heute so).
  - b) Bei kurzen Bildschirmen die Schlangenleiste ausblenden und die Sprechblase nur bei Reaktionen einblenden.
  - c) Das Hochformat-Tafel-Asset, das den Platz anders nutzt (zuvor angefragt, wartet auf ChatGPT).
- **Der festgeklebte Schlangenbereich ist der größte freie Posten.** Wer die Tafel wirklich zum Mittelpunkt machen will, kann die Schlange als Reaktion in die Tafel verlegen (Anordnung D im Brainstorming). Das berührt das Feedback-System und braucht eine ausdrückliche Entscheidung.
- Die Reihenfolge Tafel, Werkzeuge, Antworten legt die Antworten in die Daumenzone unten. Das ist beabsichtigt.

## 5. Entscheidungen

1. Schritte 1 bis 5 umsetzen? (Empfehlung: ja.)
2. Schritt 6, den kompakten Ziffernblock? (Empfehlung: erst nach Sichtprüfung der Schritte 1 bis 5.)
3. Für kurze Bildschirme: Weg a, b oder c?
4. Die Schlange in die Tafel verlegen (D)? (Empfehlung: nein, solange das Feedback-System so bleibt.)
