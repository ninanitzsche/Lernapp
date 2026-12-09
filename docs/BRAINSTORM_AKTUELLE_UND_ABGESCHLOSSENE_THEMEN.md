# Brainstorm: Aktuelle und abgeschlossene Lerninhalte (Entwurf, nicht umgesetzt)

> Stand 09.12.2026, Branch `main`. Vorschlag von Claude (Technical Lead) für ChatGPT (Creative Director) und Nina (Entscheidung). `docs/REWARD_SYSTEM.md` bleibt kanonisch. Zahlen und Aussagen zum Code sind geprüft, die Wirkung auf dem Smartphone nicht.
>
> **Umgesetzt am 09.12.2026 (Nina: Phasen, Lernfeld E zuerst, Mischrunde 80 zu 20), noch ohne Sichtprüfung und ohne Commit:** Phase je Lernfeld im Katalog (A bis C Wiederholung, D und E aktuell, DEV aktuell), neues Lernfeld E "Rechnen bis 100" mit E1, E2, E4, E5 (E3 Rechenstrich reserviert), Hauptrunde und Knobelrunde zu 80 Prozent aus D und E und zu 20 Prozent (bei zehn Aufgaben zwei) aus A bis C, Buchmodus nur aus A bis C, Themenkarte je Fach mit "Jetzt dran" und zugeklapptem "Schon geschafft", Zeile "heute: ..." am Hauptknopf. Sterne, Pokale und Münzen sind unverändert. Für E gilt die globale Sterne-Tabelle (keine eigene fachliche Freigabe). Die Golden-Daten für Mix und Knobel wurden bewusst neu erzeugt, Themen- und Buchrunden sind unverändert.

## 1. Ausgangslage

**Was Nina sagt:** Aktuell gelten nur Raum und Form (Geometrie) und Plus und Minus bis 100. Der Rest ist abgeschlossen, soll in der App aber erhalten bleiben und nicht mehr im Fokus stehen.

**Was der Code heute macht** (geprüft in `src/logic/faecher/mathe.ts`, `deutsch.ts`, `game.ts`):

| Lernfeld | Fach | `imMix` | Heißt: |
|---|---|---|---|
| A Zehner und Einer | Mathe | ja | in "Runde starten", Knobelrunde und Buchmodus |
| B Zahlbilder | Mathe | ja | wie A |
| C Zahlenstrahl | Mathe | ja | wie A |
| D Raum und Form | Mathe | nein | nur über die Themenkarte |
| DEV Verben | Deutsch | nein | nur über die Themenkarte |

Drei Befunde, die für die Entscheidung wichtig sind:

1. **Der große Knopf "Runde starten" übt genau den abgeschlossenen Stoff.** Gemischte Runden, Knobelrunde und Buchmodus ziehen nur aus A bis C. Das aktuelle Thema D ist nur über die Themenkarte erreichbar.
2. **Plus und Minus bis 100 gibt es als Lernfeld noch nicht.** Es steht als Entwurf "Lernfeld E" (E1 bis E5, Arbeitsheft S. 24) in `docs/DEUTSCH_KONZEPT.md`, Abschnitt 12, und ist nicht im Code. Einzelne Rechenaufgaben (zum Beispiel "4 + 70") stecken nur im Typ A2 (Stellentafel).
3. **Zwei verschiedene Begriffe werden leicht vermischt.** "Im Unterricht abgeschlossen" ist eine Entscheidung nach Lehrplan. "Gemeistert" heißt: fünf Sterne und ein Pokal. Ein Kind kann in A bis C erst zwei oder drei Sterne haben, obwohl die Klasse weiter ist. Das Album und die Pokale dürfen dadurch nicht seltsam wirken.

## 2. Grundidee

Ein Lernfeld bekommt eine **Phase**: `aktuell` oder `wiederholung`. Das ist eine Eigenschaft des Lernfelds im Katalog (wie heute `imMix`), nicht Teil des Spielstands. Sterne, Pokale und Münzen bleiben von der Phase unberührt. Die Phase bestimmt nur drei Dinge: was im Mittelpunkt steht, wo etwas auf der Themenkarte liegt und was in gemischten Runden vorkommt.

## 3. Varianten für die Themenkarte

### Variante 1: Zwei Abschnitte je Fach (Empfehlung)

```
Mathe
  Jetzt dran
  +--------------------------+
  | Raum und Form   ★★☆☆☆   |  große Karte
  | Plus und Minus  ☆☆☆☆☆   |  (E, sobald es das gibt)
  +--------------------------+
  Schon geschafft   [ aufklappen v ]
    Zehner und Einer   ★★★☆☆   kleine, ruhige Karte
    Zahlbilder         ★★★★☆
    Zahlenstrahl       ★★☆☆☆
Deutsch
  Jetzt dran
  +--------------------------+
  | Verben          ★☆☆☆☆   |
  +--------------------------+
```

Vorteil: Der Fokus ist sofort klar, nichts verschwindet. "Schon geschafft" ist zugeklappt, spart Platz auf dem Smartphone und ist für ein Kind nicht abwertend.

### Variante 2: Alles sichtbar, aktuelle Themen oben und größer

Keine Aufklappfläche, die abgeschlossenen Karten stehen darunter, kleiner und mit gedämpften Farben. Einfacher zu bauen, dafür länger zu scrollen.

### Variante 3: Zwei Reiter "Jetzt" und "Wiederholen"

Pro Fach ein Umschalter oben. Weniger Scrollen, aber das Kind sieht abgeschlossene Themen nur, wenn es den Reiter wechselt. Für die Neugier ("was hatte ich schon?") schlechter.

## 4. Varianten für den Startbildschirm und die gemischte Runde

| | Beschreibung | Wirkung |
|---|---|---|
| a) 80 zu 20 | Eine Runde besteht zu etwa 80 Prozent aus aktuellen und zu 20 Prozent aus abgeschlossenen Themen, bei zehn Aufgaben also acht und zwei | Fokus bleibt, Altes wird nicht vergessen |
| b) Aufwärmen | Die ersten drei Aufgaben kommen aus einem abgeschlossenen Thema, der Rest aus aktuellen | Feste, verständliche Dramaturgie, leichter Einstieg mit Erfolgserlebnis |
| c) Wiederholung als eigener Knopf | "Runde starten" nur aktuell, daneben ein kleiner Knopf "Wiederholen" | klarste Trennung, aber Wiederholen findet nur statt, wenn das Kind darauf tippt |
| d) Rotation nach Bedarf | Das abgeschlossene Thema mit dem niedrigsten Lernstand oder dem längsten Abstand kommt in die Runde. Die App kennt dafür schon Verlauf und Lernstand | beste Lernwirkung, am meisten Aufwand |

Meine Reihenfolge der Empfehlung: **a) oder b) als Standard, c) als zusätzliche Möglichkeit.**

Dazu eine Zeile am Hauptknopf, die zeigt, was gleich kommt, damit der Fokus sichtbar ist:

```
        [  Runde starten  ]
   heute: Raum und Form, Plus und Minus
```

## 5. Wer legt fest, was "aktuell" ist?

- **Im Katalog fest (Empfehlung für den Anfang).** Eine Zeile pro Lernfeld. Einfach, getestet, kein Eingriff in den Spielstand. Nachteil: Jede Änderung braucht eine neue Version der App.
- **Schalter im Elternbereich.** Nina hakt ab, welche Themen gerade aktuell sind. Flexibel, wenn der Unterricht weiterzieht. Nachteil: neues Feld im Spielstand, Export und Import und Alt-Spielstände müssen es mittragen, mehr Tests.
- **Beides.** Der Katalog liefert den Standard, der Elternbereich überschreibt ihn. Erst nachrüsten, wenn der feste Katalog lästig wird.

## 6. Auswirkungen, die bedacht werden müssen

1. **Golden-Tests.** `golden.test.ts` friert die Aufgabenlisten der Mischrunden ein. Wenn A bis C aus dem Mix gehen und D hineinkommt, ändern sich diese Listen absichtlich. Die Golden-Daten müssen dann neu erzeugt und begründet werden. Das ist beabsichtigt, aber es braucht Ninas Freigabe, weil es das Spielverhalten ändert.
2. **Belohnungen.** `REWARD_SYSTEM.md` ist die kanonische Quelle. Sterne entstehen aus Nachweisen über mehrere Aufgabentypen und Runden. Wenn D mehr in Mischrunden vorkommt, wird D schneller Sterne sammeln. Das ist eine Produktentscheidung. Ich würde es nicht still ändern.
3. **Buchmodus.** Die Buchaufgaben stammen aus den Seiten zu A bis C. Wenn diese Themen abgeschlossen sind, gehört "Aufgaben aus deinem Buch" eher zu Wiederholung. Für D und E gibt es noch kein Material (Seiten fehlen, Entscheidung U9).
4. **Solange E fehlt, besteht "aktuell" nur aus D.** Dann wäre eine gemischte Runde zu 80 Prozent Geometrie. Das kann zu eng sein. Entweder E zuerst bauen (die Vorlage liegt vor) oder eine Übergangsregel festlegen.
5. **Nicht abwerten.** Texte wie "Schon geschafft" oder "Wiederholen" statt "alt" oder "fertig". Der Pokal und das Wissensalbum bleiben sichtbar und zählen weiter.
6. **Nichts sperren.** Abgeschlossene Themen bleiben jederzeit spielbar und bringen weiter Sterne und Münzen. Sonst fühlt sich ein Thema mit zwei von fünf Sternen wie eine Sackgasse an.

## 7. Empfehlung

1. Phase im Katalog (`aktuell` oder `wiederholung`), zunächst fest.
2. Themenkarte nach Variante 1: je Fach "Jetzt dran" und "Schon geschafft" (zugeklappt).
3. Gemischte Runde nach 4a oder 4b, mit der Zeile "heute: ..." am Hauptknopf.
4. Lernfeld E (Plus und Minus bis 100) als nächstes Mathe-Modul bauen, damit "aktuell" mehr als ein Thema hat.
5. Sterne, Pokale und Münzen unverändert lassen.
6. Elternbereich-Schalter später, falls der feste Katalog stört.

## 8. Entscheidungen für Nina

1. Welche Lernfelder sind zurzeit aktuell? (Nach deiner Aussage: Raum und Form, Plus und Minus bis 100. Deutsch Verben auch?)
2. Variante für die Themenkarte (1, 2 oder 3)?
3. Verhältnis in der gemischten Runde (80 zu 20, Aufwärmen oder getrennt)?
4. Soll Lernfeld E jetzt gebaut werden, bevor die Phasen umgestellt werden?
5. Dürfen sich dadurch die Mischrunden und Golden-Tests ändern?
