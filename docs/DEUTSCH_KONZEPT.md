# Deutsch als zweites Fach: Konzept und Entscheidungsvorlage

**Aktueller Stand (09.12.2026, Branch deutsch):** Die Fach-Plug-in-Schicht und das Lernfeld DEV „Verben“ sind implementiert. DEV1 mit Bildstimuli, DEV2 als Lückensatz und DEV3 als Inline-Wortauswahl sind im Aufgabenrenderer registriert. Nina hat DEV3 visuell abgenommen; DEV1 und DEV2 sind implementiert, ihre manuelle Sichtprüfung bleibt offen. Bei DEV1 ist aktuell genau ein Lernziel ohne geeignetes Produktionsbild: „tanzen“. Die zwölf als zurückgestellt gelisteten Dateien sind bereits im Repository vorhanden; elf davon sind zusätzliche Varianten, keine fehlenden Dateien. Mathe D1–D5 ist implementiert und die Aufgaben funktionieren nach Ninas Rückmeldung; die D2-Zählhilfe ist technisch eingebunden und erscheint erst im Tipp des zweiten Versuchs. Details und Nachweise: docs/ROADMAP_AUFGABENDESIGN.md. Automatisierte Tests (233/233), TypeScript und Produktionsbuild sind für den Stand vom 09.12.2026 belegt. Die Wort- und Satzlisten bleiben redaktionelle Entwürfe bis zur späteren fachlichen Freigabe bzw. zum Jo-Jo-Abgleich.

## 1. Auftrag (Nina, 07.12.2026)

- Deutsch kommt parallel zu Mathe in die App, als eigener Fachbereich mit gemeinsamer Schlange.
- Bereiche: Rechtschreiben, Wortarten und Grammatik, Lesen und Verstehen, Schreibschrift (Umsetzbarkeit offen).
- Absoluter Fokus: Verben (sie sind gerade im Unterricht) und bestimmte/unbestimmte Artikel.
- Ursprünglicher Startauftrag vom 07.12.2026; die Umsetzung wurde später ausdrücklich freigegeben (siehe Abschnitte 14 und 15 sowie docs/ROADMAP_AUFGABENDESIGN.md).

## 2. Quellenlage

Grundlage ist der Rahmenlehrplan Deutsch Berlin-Brandenburg, Fachteil C (amtliche Fassung 2023), Kapitel "Themen und Inhalte" auf dem Bildungsserver Berlin-Brandenburg. Für Berlin gilt er ab 01.08.2024, unterrichtswirksam beginnend mit den Jahrgangsstufen 1 bis 3.

Quelle: https://bildungsserver.berlin-brandenburg.de/rlp-online/c-faecher/deutsch/themen-und-inhalte

Geprüft wurden nur die Seiten "Deutsch" und "Themen und Inhalte". Nicht geprüft: "Kompetenzen und Standards" und die Hinweise zur Schulanfangsphase. Die Zuordnung unten ist daher eine Einordnung der Wissensbestände, keine Prüfung der Standards.

Wichtige Befunde aus dem Plan:

- Für die Jahrgangsstufen 1/2 sind die Niveaustufen A/B oder C vorgesehen, "je nach Lernentwicklung".
- **Verben** (Grundform, Personalform, Zeitform: Präsens, Präteritum, Perfekt, Futur) und **bestimmter/unbestimmter Artikel** stehen im Plan in der Liste der Niveaustufe C. Dort stehen auch Einzahl/Mehrzahl, Doppelkonsonant, Umlaut, Zwielaut, Wortfamilie, Wortstamm, Silbentrennung, Nomenprobe, verlängern, ableiten, Aussage-, Frage-, Aufforderungssatz, Komma, Ausrufezeichen und wörtliche Rede.
- In Niveaustufe A/B stehen Selbstlaut, Mitlaut, Silbenbogen, Großschreibung/Kleinschreibung, Nomen, ABC, Druckschrift/Schreibschrift, Punkt und Fragezeichen.
- Das passt zu Mathe: Berlin führt die Schulanfangsphase mit "Niveaustufen A, B, in Teilen C". Verben und Artikel sind also ein Stufe-C-Thema, das zu Klasse 2 passen kann, aber nicht muss (siehe DE-1).
- Der Plan nennt "Schreibschrift" nur als Begriff. Welche Schulschrift gilt, steht dort nicht (siehe DE-2).

## 3. Vorschlag: Lernfelder im Fach Deutsch

Reihenfolge nach deiner Priorität. Die Aufgabentypen sind erste Ideen, keine Festlegung.

| Lernfeld (Arbeitsname) | Inhalte aus dem Plan | Mögliche Aufgabentypen |
|---|---|---|
| Verben | Verb erkennen, Grundform, Personalform (Zeitformen vorerst nicht, DE-9) | Verb im Satz antippen. Verb unter Wörtern wählen. Personalform wählen (ich laufe, du läufst). Grundform zuordnen. |
| Nomen und Artikel | Nomen, Großschreibung, bestimmter/unbestimmter Artikel, Einzahl/Mehrzahl | Nomen antippen. der/die/das wählen. der oder ein (bestimmt oder unbestimmt) unterscheiden. Einzahl und Mehrzahl zuordnen. |
| Rechtschreiben | Doppelkonsonant, Umlaut, Silben, Grundwortschatz, verlängern/ableiten | Wort aus Buchstabenkarten legen. Richtige Schreibweise wählen. Silben ordnen. Fehlenden Buchstaben ergänzen. |
| Lesen und Verstehen | Leseflüssigkeit, kurze Texte, W-Fragen | Kurzer Text mit Auswahlfragen. Passendes Bild zum Satz. |
| Schreibschrift | siehe 5 | offen, nicht empfohlen als Eingabe |

Verben und Artikel sind zwei getrennte Lernfelder, weil ein gemeinsamer Stern sonst Verb- und Artikelkönnen vermischt. Das ist dieselbe Begründung wie bei der Entscheidung für Lernfeld D in Mathe.

## 4. Technische Voraussetzungen – historischer Ausgangsstand (am Code geprüft, 07.12.2026)

**Hinweis:** Dieser Abschnitt beschreibt den Stand vor der später freigegebenen Fach- und DEV-Implementierung. Aussagen wie „kein Fachbegriff im Code“ oder „keine Eingabe für Wörter im Satz“ sind historische Bestandsbefunde und keine Beschreibung des aktuellen Branches.

Was schon trägt:

- Lernfelder stehen zentral in `LERNFELDER` (`src/logic/tasks.ts`). Records, Sterne, Pokale, Album, Elternbereich und Meilensteine laufen über `TOPICS` und `jeLernfeld`. Ein neues Lernfeld bricht dadurch nichts. Die Einführung von D hat gezeigt, dass Altstände mit 0 Sternen laden.
- Die Eingabearten `choice` (Auswahl) und `cards` (Karten legen) existieren und können für Wörter und Buchstaben genutzt werden.
- Die Prüfung lädt Antworten als Zahl, Zahlenliste oder Textliste (`Response`), das reicht für Wort-Aufgaben.

Was fehlt oder zu entscheiden ist:

1. **Kein Fachbegriff im Code.** Es gibt nur Lernfelder, kein "Fach". Gemischte Runden, Knobelrunden, Buchmodus und Tagesaufgaben wählen aus allen Lernfeldern mit `imMix: true` (`MIX_TOPICS`, `MIX_TYPES` in `game.ts`). Deutsch-Lernfelder müssten entweder mit `imMix: false` laufen (wie D, also nur über die Themenkarte) oder es braucht ein Feld `fach` in `LERNFELDER` und fachbezogene Mischrunden. Das ist ein Umbau am Spielkern und muss mit unveränderten Golden-Tests nachgewiesen werden.
2. **Münzen hängen an allen Sternen.** `shop.ts` (Zeile 96) summiert die Sterne über alle `TOPICS`. Deutsch-Sterne würden automatisch Münzen bringen. Das ist eine Produktentscheidung (DE-4), die `REWARD_SYSTEM.md` berührt.
3. **Sterne-Kriterien dürfen nicht erfunden werden.** `REWARD_SYSTEM.md` verlangt fachliche Freigabe je Lernfeld, bevor Schwellen festgelegt werden. Für Deutsch gibt es noch keine.
4. **Jedes Lernfeld braucht einen Pokal.** Pokal, Album-Eintrag und Relikte (fünf knifflige Aufgaben je Aufgabentyp) gehören zu jedem Lernfeld. Die Pokalmotive sind Sache des Creative Directors (ChatGPT). Vier neue Lernfelder bedeuten vier Motive.
5. **Eingabe und Visuals.** Es gibt keine Eingabe "Wort im Satz antippen" und kein Visual für Sätze. Beides wäre neu (`Input` und `Visual` in `tasks.ts`, Darstellung in `TaskView.tsx`). Freie Tastatureingabe für Rechtschreibung würde ich nicht verwenden, weil Autokorrektur, Wortvorschläge und die Handytastatur die Aufgabe verfälschen. Buchstabenkarten sind robuster.
6. **Inhalte sind Daten, keine Generatoren.** Mathe erzeugt Aufgaben aus Zahlen. Bei Verben und Rechtschreibung geht das nur begrenzt: Unregelmäßige Formen (laufen, er läuft) und Ausnahmen brauchen eine geprüfte Wortliste. Das ist Redaktionsarbeit und die größte Aufwandsposition.
7. **Texte und Urheberrecht.** Für "Lesen und Verstehen" brauchen wir eigene Kurztexte. Auszüge aus Kinderbüchern oder Lehrwerken dürfen wir nicht einfach übernehmen. Für Wortlisten kommt das Praxismaterial "Grundwortschatz" des LISUM in Frage (eine seriöse Quelle), die Lizenz müsste vorher geprüft werden.
8. **Benennung und Speicher.** Der Speicherschlüssel ist `mathe-schlange-v1`, der App-Titel "Nico's Snake App". Der Speicherschlüssel darf nicht umbenannt werden, sonst gehen Spielstände verloren. Ob sich der Name der App ändert, ist offen (DE-8).
9. **Elternbereich.** `Parent.tsx` listet alle Lernfelder automatisch. Mit Deutsch sollte er nach Fach gruppiert werden.
10. **Vorlesen.** Leseanfänger können Aufgabenstellungen oft noch nicht sicher lesen. Eine Vorlesefunktion (Browser-Sprachausgabe) hängt stark vom Gerät ab und muss getestet werden (DE-7).

## 5. Schreibschrift und Druckschrift

Ninas Wunsch (09.12.2026): Druckschrift und Schreibschrift einander zuordnen oder entschlüsseln, möglichst als Spiel. Dazu Infografiken zur Schreibschrift und die Möglichkeit, ein Bild der eigenen Umsetzung hochzuladen.

Schreibschrift ist eine Handlung mit Stift. Eine Bildschirmaufgabe kann sie nicht ersetzen. Das **Lesen und Zuordnen** ist dagegen gut machbar.

### 5.1 Spielideen (Vorschläge)

| Spiel | Ablauf | Technik |
|---|---|---|
| Paare finden | Memory: Wort in Druckschrift und dasselbe Wort in Schreibschrift. | Neue Eingabeart "Paare", einfach. |
| Geheimbotschaft | Die Schlange schickt eine Botschaft in Schreibschrift. Das Kind legt das Wort aus Buchstabenkarten in Druckschrift. | Vorhandene Eingabe `cards`. |
| Wort und Bild | Wort in Schreibschrift lesen, das passende Bild wählen. | `choice` plus Bilder (Motive vom Creative Director). |
| Buchstaben-Jagd | Welcher Schreibschrift-Buchstabe ist das "a" aus der Druckschrift? | `choice`. |

Das passt zum Ton der Schlange (Geheimpost, lustige Sprüche) und braucht keine neue Logik im Sternsystem.

### 5.2 Voraussetzungen für diese Spiele

- Die Schreibschrift kommt **nicht als Schriftart** in die App, sondern als Wortkarten-Bilder, die ChatGPT nach Prompts erzeugt (Entscheidung Nina, 09.12.2026), siehe 10.3 und `docs/CHATGPT_PROMPTS_LERNBILDER.md`. Damit entfällt die Schriftlizenz.
- Wir zeichnen Buchstaben nicht selbst nach. Schulschriften haben festgelegte Formen und Verbindungen. Eine selbst erfundene Buchstabenform würde dem Kind etwas Falsches beibringen.

### 5.3 Infografiken zur Schreibschrift

Machbar als SVG-Komponenten im Designsystem, zum Beispiel Schreibweg eines Buchstabens mit Startpunkt und Richtung. Voraussetzung ist eine verlässliche Vorlage, die zur Schulschrift der Klasse passt (Schreiblehrgang oder Material der Schule). Ohne Vorlage entwerfe ich keine Buchstabenformen. Die Gestaltung läge beim Creative Director.

### 5.4 Foto der eigenen Schrift hochladen: nicht so empfohlen

Ich rate vom Foto-Upload in der gewünschten Form ab, aus drei Gründen:

1. **Speicher.** Die App speichert den gesamten Spielstand im Browser-Speicher (`localStorage`, Schlüssel `mathe-schlange-v1`). Dieser Speicher ist typischerweise auf wenige Megabyte begrenzt (je nach Browser). Fotos würden ihn schnell füllen. Wenn der Speicher voll ist, kann auch der Spielstand nicht mehr gespeichert werden. Das gefährdet die Nutzerdaten.
2. **Kein Server.** Die App hat keinen Server. Ein Foto würde nirgends hingehen und nicht ausgewertet werden. Eine automatische Prüfung der Handschrift gibt es nicht.
3. **Datenschutz.** Eine Auswertung über einen externen KI-Dienst würde Fotos eines Kindes versenden. Das würde ich nicht ohne bewusste Entscheidung der Eltern tun.

Machbare Alternativen, geordnet nach Aufwand:

- **Ohne Foto:** Die Aufgabe heißt "Schreibe das Wort auf Papier", das Kind tippt "Fertig", Eltern bestätigen im Elternbereich. Kein Speicherproblem, keine Datenschutzfrage.
- **Mit Foto, nur lokal:** Fotos werden in einem eigenen Browser-Speicher (IndexedDB) abgelegt, nur im Elternbereich sichtbar, mit Löschfunktion und Größenbegrenzung. Sterne dürfen nicht davon abhängen. Der Export (JSON) würde die Fotos nicht enthalten, solange das nicht extra gebaut wird.

Entscheidung dazu: DE-11.

## 6. Entscheidungen und offene Fragen

### 6.1 Entscheidungsstand 09.12.2026 (Nina)

| Nr | Entscheidung | Folgerung und Hinweis |
|---|---|---|
| DE-1 | Ja. Orientierung genau am Rahmenlehrplan: Verben, Artikel, Nomen, bestimmte/unbestimmte Artikel. | Lernfelder Verben sowie Nomen und Artikel stehen vorn. Ob weitere Inhalte der Stufe C dazukommen, bleibt offen. |
| DE-2 | Druckschrift und Schreibschrift zuordnen, gern als Spiel. Infografiken und Foto-Upload gewünscht. Schulschrift: **Schulausgangsschrift (SAS)**, bestätigt von Nina am 09.12.2026. | Spiele und Infografiken siehe 5.1 und 5.3. Foto-Upload siehe 5.4. Die Schrift wird nicht als Schriftart geliefert, sondern als Bild über ChatGPT-Prompts (Nina, 09.12.2026), siehe 10.3 und `docs/CHATGPT_PROMPTS_LERNBILDER.md`. |
| DE-3 | Getrennt. | Deutsch läuft wie D nur über die Themenkarte (`imMix: false`). Mischrunden bleiben Mathe. |
| DE-4 | Ja, Deutsch-Sterne bringen Münzen. | Laut `shop.ts` (Zeile 96) zählt die Summe der Sterne über alle Lernfelder zu den verdienten Münzen. Vier Deutsch-Lernfelder mit je fünf Sternen brächten bis zu 20 Münzen zusätzlich, ungefähr eine Verdopplung gegenüber heute. Die Shop-Preise sind auf Mathe ausgelegt. Das ist umsetzbar, sollte aber im Praxistest beobachtet und in `REWARD_SYSTEM.md` festgehalten werden, bevor es live geht. |
| DE-5 | Die fünf Sternkriterien für das Lernfeld Verben sind freigegeben. | Siehe Abschnitt 7; die technische Verifikation bleibt offen. |
| DE-6 | Jo-Jo (Cornelsen). Fotos von Unterrichtsmaterial liegen vor (09.12.2026). | Abgleich der Aufgabenformate siehe Abschnitt 10. Genauer Titel und Ausgabe der Deutsch-Hefte sind noch offen. |
| DE-7 | Ja, wie in Mathe. | Siehe 6.2. |
| DE-8 | Später. | Speicherschlüssel bleibt unverändert. |
| DE-9 | Keine Zeitformen im aktuellen Umfang. | Grundform und Personalform sind als spätere Lerninhalte vorgemerkt und werden erst nach Abgleich mit dem Unterrichtsmaterial konkretisiert. |
| DE-10 | Ja, aber später. | Pokalmotive folgen nach den Aufgaben. |

### 6.2 Vorlesen (DE-7)

**Implementiert:** Die gemeinsame Aufgabenansicht `TaskView.tsx` bietet den Vorlesen-Knopf und den Schalter „immer“ für die Browser-Sprachausgabe (`src/ui/stimme.ts`, Schlüssel `mathe-schlange-vorlesen`). Damit ist die Funktion auch für Deutsch-Aufgaben verfügbar. Die gerätespezifische Aussprache von Umlauten und Buchstaben ist noch nicht geprüft. Die folgenden fachlichen Leitplanken bleiben gültig:

- Bei "Lesen und Verstehen" darf der Text nicht automatisch vorgelesen werden, weil Lesen das Lernziel ist. Vorgelesen würde nur die Frage.
- Bei Rechtschreibaufgaben darf die Sprachausgabe nicht die Lösung verraten, etwa durch Vorlesen der Auswahlwörter.
- Buchstaben und Umlaute werden von Browser-Stimmen teils schlecht gesprochen. Das muss auf dem Gerät getestet werden.

Der Schalter könnte für beide Fächer gemeinsam gelten.

### 6.3 Neue offene Frage

| Nr | Frage | Vorschlag |
|---|---|---|
| DE-11 | Foto der Schreibschrift: ohne Foto mit Elternbestätigung, oder mit Foto nur lokal im Elternbereich? | Entschieden (Nina: "ist ok"): zuerst ohne Foto, mit Elternbestätigung. Fotos später und nur lokal, falls gewünscht. |
| DE-12 | Soll das Fach-System mandantenunabhängig sein, sodass Fächer ohne Probleme hinzugefügt werden können, und so nah wie möglich an Mathe bleiben? | Ja (Nina, 09.12.2026). Umsetzungsvorschlag in Abschnitt 11. Ich lese "mandantenunabhängig" so: Der Spielkern kennt kein konkretes Fach, jedes Fach ist ein Modul. Falls gemeint war, dass mehrere Kinder oder Klassen getrennt arbeiten, ist das ein eigenes Thema. |

### 6.4 Ursprüngliche Vorschläge vom 07.12.2026 (zur Nachvollziehbarkeit)

| Nr | Frage | Vorschlag | Wer entscheidet |
|---|---|---|---|
| DE-1 | Gehört Stufe C (Verben, Artikel) für euch in Klasse 2? | Ja in Teilen, wie bei Mathe U1. Mit Lehrwerk abgleichen. | Nina |
| DE-2 | Welche Schulschrift nutzt die Schule? | Erst klären, dann entscheiden. | Nina |
| DE-3 | Dürfen Mathe und Deutsch in einer gemeinsamen Tagesrunde gemischt werden? | Nein. Zuerst getrennt, Deutsch nur über die Themenkarte (`imMix: false`). | Nina |
| DE-4 | Bringen Deutsch-Sterne Münzen? | Ja, damit beide Fächer gleich wirken. Ändert die Münzmenge insgesamt. Muss in `REWARD_SYSTEM.md` stehen. | Nina |
| DE-5 | Sternkriterien für DEV | Fachlich freigegeben; Zahlenwerte in `CONFIG.kompetenz` abgeglichen, automatisierte Prüfung noch offen. | Nina / Claude |
| DE-6 | Welches Deutsch-Lehrwerk und Arbeitsheft nutzt die Klasse? | Titel nennen, dann Abgleich wie U9 bei Mathe. | Nina |
| DE-7 | Vorlesefunktion für Aufgabentexte? | Erst als Test, nicht als Pflicht. | Nina |
| DE-8 | Name der App und Startbildschirm mit zwei Fächern | Später. Erst die Logik, dann der Name. Speicherschlüssel bleibt. | Nina, ChatGPT |
| DE-9 | Werden Zeitformen in Klasse 2 schon unterrichtet? | Erst nach Lehrwerk, sonst weglassen. | Nina |
| DE-10 | Pokalmotive je Deutsch-Lernfeld | Creative Director liefert. | ChatGPT |

## 7. Freigegebene Sternkriterien für das Lernfeld Verben (DE-5)

Nina hat die folgenden fünf Kompetenzstufen am 09.12.2026 ausdrücklich freigegeben. Sie gelten verbindlich für das Lernfeld **DEV – Verben** und nicht automatisch für spätere Deutsch-Lernfelder. Die Mechanik bleibt die gemeinsame Fünf-Sterne-Logik aus `kompetenz.ts` und `config.ts`.

| Stern | Schwierigkeit | Erforderliche Aufgabentypen | Treffer im ersten Versuch | Abgeschlossene Runden |
|---|---|---:|---:|---:|
| 1 | leicht | mindestens 2 von 3 | 4 | 2 |
| 2 | leicht | alle 3 | 6 | 3 |
| 3 | mittel | mindestens 2 von 3 | 5 | 3 |
| 4 | mittel | alle 3 | 8 | 4 |
| 5 | mittel | alle 3 | 14 | 6 |

**Verbindliche Auslegung:**

- Die Sterne werden nacheinander verdient; höhere Sterne setzen alle vorherigen voraus.
- Treffer zählen nur, wenn die Aufgabe im ersten Antwortversuch richtig gelöst wurde.
- Der Denkimpuls bleibt gemäß `REWARD_SYSTEM.md` zulässig und schließt einen Kompetenznachweis nicht aus. Das ist von einem zweiten Antwortversuch oder einer angezeigten Lösung zu unterscheiden.
- Die geforderte Zahl unterschiedlicher Aufgabentypen muss in den abgeschlossenen Runden nachgewiesen sein.
- Knifflige Aufgaben sind freiwilliger Bonus und keine Voraussetzung für einen der fünf Sterne.
- Die drei vorhandenen Typen DEV1–DEV3 sind die Grundlage für diese Kriterien.
- Für weitere Deutsch-Lernfelder werden eigene fachliche Kriterien festgelegt; diese Tabelle wird nicht automatisch übertragen.

Die fachliche Einstufung der Aufgaben in leicht, mittel und knifflig muss je Typ dokumentiert werden. Bei DEV1–DEV3 werden dafür klare, kindgerechte und eindeutige Inhaltsregeln verwendet. Die Zahlenwerte in `CONFIG.kompetenz` wurden am 09.12.2026 per Quelltextabgleich geprüft und stimmen mit der Tabelle überein. Die Konfiguration ist derzeit global und gilt damit technisch für alle Lernfelder. Die fachliche Freigabe hier bezieht sich auf DEV; für andere oder künftige Lernfelder werden keine abweichenden Kriterien unterstellt. Automatisierte Tests und Laufzeitverhalten bleiben zu prüfen.

## 8. Umsetzungsstand statt ursprünglicher Reihenfolge

Die ursprünglich vorgeschlagene Reihenfolge ist durch Ninas spätere Freigaben überholt. Der aktuelle Stand lautet:

1. **Fach-Schicht:** umgesetzt in src/logic/fach.ts, src/logic/faecher/ und src/logic/tasks.ts; Vertragstest in src/logic/faecher.test.ts.
2. **Lernfeld DEV – Verben:** DEV1, DEV2 und DEV3 sind registriert und im gemeinsamen TaskView tatsächlich eingebunden. DEV3 ist von Nina visuell abgenommen.
3. **DEV1-Bilder:** 19 von 20 freigegebenen Verben haben ein aktives, zugeordnetes Bild. Für „tanzen“ fehlt ein eindeutiges Produktionsmotiv. Die elf weiteren zurückgestellten Dateien sind bereits vorhanden und zusätzliche Varianten.
4. **Mathe D – Raum und Form:** D1–D5 sind implementiert. Die Zählhilfe für D2 ist in FigurenReihe integriert und wird erst bei Versuch 2 angezeigt.
5. **Gemeinsames Aufgaben-Designsystem:** Die tatsächlich verwendeten Muster sind in docs/AUFGABEN_DESIGNSYSTEM.md konsolidiert.

Offen bleiben insbesondere die visuelle QA von DEV1/DEV2 und Mathe D auf schmalen Viewports, die Touch-Prüfung der D2-Zählhilfe am Gerät, der Jo-Jo-Abgleich sowie spätere Inhalte außerhalb des aktuellen MVP.
## 9. Einordnung zu Mathe

Mathe D1–D5 ist inzwischen im Code implementiert und nach Ninas Rückmeldung funktional nutzbar. Die Generatoren und Figurenvisuals sind in src/logic/faecher/mathe.ts, src/logic/raumform.ts, src/ui/Figuren.tsx und src/ui/Visuals.tsx eingebunden. Die D2-Zählhilfe ist Bestandteil des zweiten Versuchs (Tipp), nicht der ersten Darstellung. Nina hat sie bisher noch nicht bewusst gesehen; deshalb bleibt ihre praktische Sicht- und Touch-Prüfung offen.

Der Abgleich von Lernfeld D mit dem konkreten Jo-Jo-Material ist weiterhin offen, blockiert aber nicht den aktuellen Funktionsstand. Die Fach- und Aufgabenarchitektur ist so angelegt, dass weitere Lernfelder als Fachmodule ergänzt werden können.
## 10. Abgleich mit dem Schulmaterial (Fotos vom 09.12.2026)

Nina hat neun Fotos von Unterrichtsmaterial geschickt. Ausgewertet wurden nur Aufgabenformat und Niveau. Aufgaben, Texte und Zeichnungen aus Jo-Jo und den Kopiervorlagen werden nicht übernommen, wir bauen die Formate mit eigenen Wörtern, Sätzen und Bildern nach.

### 10.1 Was die Fotos zeigen und welcher App-Typ dazu passt

| Material | Inhalt | Passender App-Typ | Hinweis |
|---|---|---|---|
| Verben-Blätter "Was machen die Kinder?" und "Was machen die Tiere?" | Wortbank mit Verben in der Grundform (zum Beispiel schlafen, essen, lesen, tragen, weinen, frieren, hüpfen, summen, quaken, fliegen). Zu jedem Bild das passende Verb aufschreiben. | **V4 "Was macht ...?"**: Bild zeigen, Verb aus Wortkarten wählen (`choice` oder `cards`). | Bestätigt, dass die **Grundform** Unterrichtsstoff ist. Die Blätter zeigen keine Personalform (ich laufe, du läufst). V3 Personalform ist dadurch eine Arbeitsannahme und sollte erst später kommen. Die Bilder brauchen eigene Motive (Creative Director). |
| Verben-Blätter, Schreibweise | Verben stehen klein. Auf einem Blatt steht ein Verb großgeschrieben. | **V5 Verb oder Nomen**: Groß- und Kleinschreibung entscheiden. | Passt zu Nomen und Artikel und ist gut per Tippen zu üben. |
| Lesespur "Die Wichtel sind da!" | Zwölf Sätze lesen, jeweils eine Figur im Bild finden, Buchstabe in die Lösungsleiste eintragen, am Ende ergibt sich ein Lösungswort. | **L1 Lesespur**: Satz lesen, Bild wählen. Jeder Treffer schaltet einen Buchstaben frei, am Ende steht das Lösungswort. | Passt gut zur Spielidee und zum Humor der Schlange (Lösungswort als Geheimwort). Neu wäre nur die Buchstabenleiste als Anzeige. Die Aufgaben selbst bleiben einzelne Auswahlaufgaben. |
| Lesespur "Übernachtung" | Kurze Sätze ("Lena liebt ihren Teddy."), Schlafsack-Bilder zuordnen, Buchstabe, Lösungswort. | wie L1 | Die Sätze enthalten Verben (liebt, schläft, liest, schmeckt). Das Lernfeld Verben und die Lesespur lassen sich verbinden. |
| Schreibschrift-Seiten (M m, T t) | Buchstabe mit Schreibweg und Pfeilen, Nachspuren auf Lineatur, danach Wörter und kurze Sätze ("Oma mit Nina"). | Spiele aus 5.1, Infografiken aus 5.3. | Die Schreibwege (Startpunkt, Richtung, Reihenfolge) sind genau das, was eine Infografik zeigen müsste. |

### 10.2 Beobachtung zu Mathe (außerhalb dieses Konzepts)

Die Mathe-Blätter (Jo-Jo Mathe SB 2, S. 48, KV 15, und eine Arbeitsheftseite "Addieren und subtrahieren bis 100 (II)") behandeln das Addieren und Subtrahieren zweistelliger Zahlen ohne Zehnerübergang, mit Zahlbildern und Rechenstrich. Ein Suchlauf im Code nach "addier", "subtrah" und "Rechenstrich" findet keinen Treffer. Die Lernfelder A bis D decken Zahlen, Zahlbilder, Zahlenstrahl und Raum und Form ab, aber kein Rechnen. Ein Lernfeld "Rechnen bis 100" wäre also ein Kandidat für Mathe. Das ist eine eigene Entscheidung und hier nur notiert.

### 10.3 Schulschrift: Schulausgangsschrift (SAS), Umsetzung über Bilder

**Entscheidung (Nina, 09.12.2026):** Die Schriftlizenz wird ausgeklammert. Die Schreibschrift wird von ChatGPT mit Prompts erzeugt, die Claude schreibt, damit es modern und spielerisch wirkt statt trocken. Die Prompts stehen in `docs/CHATGPT_PROMPTS_LERNBILDER.md`.

Das hat zwei Folgen, die ich ausdrücklich festhalte:

- **Abweichung von der Designregel.** Sonst stehen Texte nie in Bildern. Bei der Schreibschrift ist die Schrift selbst der Lerninhalt, deshalb ist das eine bewusste Ausnahme des Projektinhabers. Das richtige Wort und der Alternativtext stehen trotzdem immer in den App-Daten, die Antwortlogik hängt nicht am Bild.
- **Qualitätsrisiko.** Bildgeneratoren zeichnen Schreibschrift oft ungenau, Buchstaben können verwechselbar oder falsch verbunden sein. Ein falsch geformter Buchstabe lehrt das Falsche. Deshalb werden ganze Wörter als Karten erzeugt, nicht Einzelbuchstaben, und jede Karte wird gegen das Heft geprüft, bevor sie in die App kommt. Wenn ChatGPT die Schrift wiederholt falsch erzeugt, stoppen wir die Schreibschrift-Spiele, bis es eine verlässliche Quelle gibt.

Hintergrund der Recherche (09.12.2026), falls die Schriftart später doch gewünscht ist: Die Schulausgangsschrift gibt es als Schriftart zum Beispiel bei der Medienwerkstatt, im 4teachers-Shop, als "Bienchen" von Peter Wiegel und als "SAS 2014" der Allianz für die Handschrift. Nach den Lizenzseiten der Medienwerkstatt, wie die Suchergebnisse sie wiedergeben, ist das Einbetten in eine App nicht erlaubt und bräuchte eine schriftliche Sondervereinbarung. Den vollständigen Lizenztext konnte ich nicht selbst abrufen. Für "Bienchen SAS" nennen Drittseiten (eduki, 1001fonts) die SIL Open Font License, ältere Quellen eine andere Lizenz. Maßgeblich wäre die Lizenzdatei im Download von Peter Wiegel, die ich nicht geprüft habe. Die OFL würde Webfont-Einbettung erlauben.

Quellen: [Schulschriften Download (Medienwerkstatt)](https://www.medienwerkstatt-online.de/products/fonts/schriftdl?fid_SFG1=), [Lizenzbestimmungen Schulschriften (Medienwerkstatt)](http://www.medienwerkstatt-online.de/products/fonts/Schulschriften-Lizenzbestimmungen.php), [Bienchen (Peter Wiegel)](http://www.peter-wiegel.de/Bienchen.html), [SIL Open Font License](https://openfontlicense.org/), [Jo-Jo Sprachbuch Arbeitsheft in Schulausgangsschrift (Cornelsen)](https://www.cornelsen.de/produkte/jo-jo-sprachbuch-arbeitsheft-in-schulausgangsschrift-2-jahrgangsstufe-9783060831128).

## 11. Fach-Plug-in-Architektur (DE-12, ursprünglicher Vorschlag; Umsetzung siehe Abschnitt 14)

Ziel (Nina): so nah wie möglich an Mathe, der Spielkern unabhängig von einem konkreten Fach, neue Fächer ohne Probleme hinzufügbar.

### 11.1 Heutiger Stand (am Code geprüft)

- `src/logic/tasks.ts` enthält die Lernfelder (`LERNFELDER`), die Aufgabentypen (`TASK_TYPES`), die Zuordnung (`TOPIC_OF`), die Namen (`TYPE_NAMES`), die Generatoren (`GENERATORS`) und die Eingabe- und Anzeigearten (`Input`, `Visual`).
- Der übrige Code (Sterne, Meilensteine, Relikte, Shop, Album, Elternbereich) arbeitet über `TOPICS`, `TASK_TYPES` und `jeLernfeld` und kennt kein Fach. Das ist schon heute fast fachunabhängig.
- Fachlich fest verdrahtet sind nur die Listen in `tasks.ts`, die Generatoren und die Fall-Unterscheidungen für Eingabearten (`checkAnswer`, `correctResponse` in `tasks.ts`, `Eingabe` in `TaskView.tsx`).
- Lernfeld-IDs sind gespeicherte Daten (`sterneErreicht`, Meilenstein-IDs wie `stern-D-1` und `lernfeld-D`, Pokal-IDs). Die IDs A bis D von Mathe dürfen sich nicht ändern. In `meilensteine.ts` und `relikte.ts` habe ich kein Zerlegen der IDs gefunden, `shop.ts` schneidet nur den Pokal-Vorsatz ab. Neue IDs müssen eindeutig sein. Vor der Umsetzung prüfe ich das nochmal gezielt.

### 11.2 Vorschlag

1. **Ein Modul je Fach** unter `src/logic/faecher/` (`mathe.ts`, `deutsch.ts`). Jedes Modul beschreibt seine Lernfelder, Aufgabentypen, Namen und Generatoren in derselben Form, wie sie heute in `tasks.ts` stehen.
2. **Der Kern baut seine Listen aus den Modulen.** `LERNFELDER`, `TASK_TYPES`, `TOPIC_OF`, `TYPE_NAMES` und `GENERATORS` behalten ihre Namen. Dadurch bleibt der übrige Code unverändert (kleinste zusammenhängende Änderung). Mathe wird dabei nur verschoben, nicht verändert.
3. **Fach-Feld an jedem Lernfeld**, damit Themenkarte, Mischrunden und Elternbereich nach Fach gruppieren können.
4. **Neue Lernfeld-IDs für Deutsch** mit festem Fach-Vorsatz, zum Beispiel `DEV` für Verben. Die bestehenden IDs A bis D bleiben.
5. **Neue Eingabe- und Anzeigearten nur bei Bedarf**, jeweils mit einem Eintrag in den bestehenden Fall-Unterscheidungen. TypeScript meldet fehlende Fälle beim Übersetzen. Eine vollständig offene Registry für Eingabearten wäre sauberer, ist aber mehr Umbau und nicht nötig, solange nur drei bis vier Arten dazukommen. Voraussichtlich neu: Wortkarten mit Bildern (`bilder`), Satz mit antippbaren Wörtern (`woerter`), Paare (`paare`).
6. **Inhalte als Daten, nicht im Code.** Wortlisten und Sätze stehen in eigenen Dateien, die Generatoren ziehen daraus über den Zufallsgenerator. Dadurch bleiben `taskFromSeed`, Golden-Tests und Pausenstand erhalten.
7. **Gemeinsam bleibt:** Schlange, Futter, Münzen, Terrarium, Pokale, Album, Relikte, Elternbereich. Fachbezogen sind: Lernfelder, Themenkarte, Aufgaben, Sterne je Lernfeld.

### 11.3 Fach-Vertragstest (damit Fächer "ohne Probleme" dazukommen)

Ein einziger Test läuft über alle registrierten Fächer und prüft:

- Lernfeld-IDs und Aufgabentyp-IDs sind eindeutig.
- Jedes Lernfeld hat mindestens drei Aufgabentypen (sonst greift die Sterne-Regel falsch, siehe 7).
- Jeder Typ erzeugt für alle drei Stufen gültige Aufgaben, und die richtige Antwort wird akzeptiert.
- Kein Typ eines Fachs mit `imMix: false` taucht in Mischrunden auf.
- Ein Altstand ohne das neue Fach lädt mit 0 Sternen.
- Die Mathe-Golden-Tests bleiben unverändert grün.

### 11.4 Was ein neues Fach trotzdem braucht

Auch mit dieser Schicht bleibt Arbeit, die nicht im Code liegt: fachliche Freigabe der Sterne-Kriterien, Pokalmotive je Lernfeld, geprüfte Inhalte und der Abgleich mit dem Lehrwerk, ein Eintrag in `REWARD_SYSTEM.md` und das Dokument des Fachs. Die Schicht senkt den technischen Aufwand, nicht den inhaltlichen.

## 12. Mathe ergänzen: Lernfeld "Rechnen bis 100" (Vorschlag)

Auslöser sind die Mathe-Blätter vom 09.12.2026 (Jo-Jo Mathe SB 2, S. 48, KV 15, Arbeitsheft S. 24 "Addieren und subtrahieren bis 100 (II)"). Der Code hat bisher kein Lernfeld für Rechnen (Suchlauf ohne Treffer, siehe 10.2). Der Rahmenlehrplan nennt unter Zahlen und Operationen Operationsvorstellungen und Rechenstrategien (zum Beispiel Zerlegungsstrategien und schrittweises Rechnen), siehe `docs/MATHE_KLASSE2_THEMEN_UND_GEOMETRIE_IDEEN.md`, Abschnitt 2.1.

**Stand 09.12.2026: E1, E2, E4 und E5 sind im Code (`src/logic/rechnen.ts`), E3 (Rechenstrich) ist reserviert und noch nicht gebaut.** Stufen sind Arbeitsannahme, nicht freigegeben. E ist aktuell und Teil der Hauptrunde (Nina, 09.12.2026, siehe `docs/BRAINSTORM_AKTUELLE_UND_ABGESCHLOSSENE_THEMEN.md`).

Arbeitsname: **E "Rechnen bis 100"**. Das ist der nächste freie Buchstabe nach A bis D, die bestehenden IDs bleiben.

| Typ | Aufgabe | Eingabe | Aus dem Blatt |
|---|---|---|---|
| E1 Plusaufgaben | 23 + 14 = ? | `number` (vorhanden) | Aufgabenfelder 3 und 4 |
| E2 Rechenschritte | 23 + 14: erst 23 + 10 = 33, dann 33 + 4 = ? | `pair` (vorhanden) | "Ich notiere die Rechenschritte" |
| E3 Rechenstrich | Sprünge +10 und +4 vom Startpunkt, Zwischenzahl und Endzahl bestimmen | neue Anzeige `rechenstrich` mit Bögen, Eingabe `pair` | Aufgabe "Löse mit dem Rechenstrich" |
| E4 Zahlbild zur Aufgabe | Zahlbild zeigen, passende Aufgabe oder Ergebnis wählen | `choice`, Anzeige `zahlbilder` (vorhanden) | "Welches Zahlbild gehört zu welcher Aufgabe?" |
| E5 Minusaufgaben | 56 - 40 = ? | `number` | Arbeitsheft S. 24 |

Stufen als Arbeitsannahme: leicht nur Zehner addieren (23 + 20), mittel Zehner und Einer ohne Zehnerübergang (23 + 14), knifflig größere Zahlen mit Rechenschritten. Zehnerübergang gehört laut Blatttitel noch nicht dazu. Ob und wann die Klasse ihn macht, ist offen.

Technische Hinweise:

- Alle Ergebnisse bleiben im Zahlenraum bis 100. Das sichern bisher `inRange` in `tasks.ts` und `hard.test.ts`. Das Blatt zeigt auch 100 - 15, das passt.
- Die Aufgaben müssen testbar "ohne Zehnerübergang" erzeugt werden (die Einer der beiden Zahlen ergeben zusammen höchstens 9). Dafür braucht es einen Eigenschaftstest.
- Wie bei D würde das Lernfeld zunächst mit `imMix: false` starten. Sonst ändern sich die gemischten Runden und Golden-Tests der bestehenden Lernfelder.
- Abgleich mit dem Lehrwerk ist hier erstmals sofort möglich: Das Lehrwerk ist bekannt (Jo-Jo Mathe), und die Seiten liegen vor. Für Raum und Form fehlen noch Inhaltsverzeichnis und Seiten (U9).

Das passt zur Fach-Schicht aus Abschnitt 11: E wäre das erste Lernfeld, das als Modul im Fach Mathe ergänzt wird, ohne den Kern zu verändern.

## 13. Offene Punkte (aktualisiert 09.12.2026)

| Nr. | Offen / nächster Schritt | Status und Auswirkung |
|---|---|---|
| 1 | Schreibschrift-Wortkarten in Schulausgangsschrift (SAS) | Spätere Erweiterung. Jede Karte muss gegen das Unterrichtsheft geprüft werden. Kein Teil des aktuellen DEV-MVP. |
| 2 | Rahmenlehrplan-/Deutsch-Grundlage | Erledigt: Nina hat bestätigt, dass Rahmenlehrplan und geliefertes Material genügen; Deutsch ist ebenfalls Jo-Jo. |
| 3 | Jo-Jo-Mathe: Inhaltsverzeichnis und Seiten zu Raum und Form | Von Nina auf später verschoben; Lehrwerksabgleich D bleibt offen. |
| 4 | Lernfeld E „Rechnen bis 100“ | Von Nina grundsätzlich befürwortet, aber noch nicht umgesetzt. Zehnerübergang muss vor Aufgabenproduktion geklärt werden. |
| 5 | Fach-Plug-in-Schicht | Implementiert; Fach-Vertragstest vorhanden. |
| 6 | Historische Design-Branch-Integration | Die Doku-Historie zur Integration von design/luminous-fantasy-adventure bleibt bestehen. Der zusätzliche Branch design/phase2-visual-foundation ist ein separater Arbeitsstrang und nicht Teil des aktuellen deutsch-Arbeitsumfangs. |
| 7 | Pokalmotive, App-Name und spätere Fachinhalte | Zurückgestellt; keine Blockade für DEV1–DEV3 oder D1–D5. |
| 8 | DEV1-Bilder | 19/20 aktive Motive; nur „tanzen“ fehlt als eindeutiges Produktionsmotiv. Elf weitere Dateien sind vorhanden, aber zusätzliche Varianten. |
| 9 | Vorlesen für Deutsch | Die gemeinsame Vorlesefunktion ist in der Aufgabenansicht vorhanden. Aussprache von Umlauten und Buchstaben muss auf Ninas Gerät geprüft werden. |
| 10 | Münzbilanz Deutsch | Deutsch-Sterne werden in die gemeinsame Stern-/Münzlogik einbezogen. Praxisauswirkung nach Nutzung beobachten; keine Änderung an Belohnungsregeln ohne gesonderte Freigabe. |
| 11 | Mathe D – visuelle Abnahme | Aufgaben sind implementiert und laut Nina funktional. Sichtprüfung auf Smartphone/Tablet/Desktop sowie D2-Touchprüfung bleiben offen. |
| 12 | Dokumentation und Promptbasis | Die aktuelle Aufgaben-Roadmap, das Aufgaben-Designsystem und die DEV1-Promptvorgaben sind im Branch deutsch vorhanden. |
| 13 | DEV-Inhalte | Wort- und Satzlisten sind eigene Entwürfe. Fachliche Schlussfreigabe und Jo-Jo-Abgleich bleiben offen; dies blockiert die technische/visuelle Weiterentwicklung nicht. |

## 14. Umsetzungsstand Fach-Schicht (09.12.2026)

Nina hat die Fach-Schicht freigegeben ("passt") und verlangt, auf `design/luminous-fantasy-adventure` aufzusetzen.

**Branch.** Beim Prüfen der Lage ist mir ein Fehler aus meiner ersten Auskunft aufgefallen: Ich hatte "3 vor, 8 hinter" angegeben. Richtig ist das Gegenteil. `matheaufgaben` hat 8 Commits, die der Design-Branch nicht hat, und fehlen 3 Doku-Commits des Design-Branchs (Nico-Spezifikation). Ich habe `origin/design/luminous-fantasy-adventure` lokal in `deutsch` gemergt (Commit `5af790b`, nur drei Doku-Dateien, keine Konflikte). Der Design-Branch selbst, `matheaufgaben` und `main` wurden nicht verändert, nichts wurde gepusht.

**Was geändert wurde (Implementiert):**

- `src/logic/fach.ts` (neu): Typen für Fach-Katalog und Generator.
- `src/logic/faecher/mathe.ts` (neu): Katalog (Lernfelder A bis D, 15 Aufgabentypen, Namen) und Generatoren von Mathe, mit `satisfies`-Prüfung auf Vollständigkeit.
- `src/logic/faecher/index.ts` (neu): Liste aller Fächer. Ein neues Fach trägt sich hier in zwei Zeilen ein.
- `src/logic/zahlenraum.ts` (neu): Generatoren für A bis C, aus `tasks.ts` verschoben. Der Code ist byte-identisch bis auf `export` und eine Zeile in `make` (siehe unten).
- `src/logic/tasks.ts`: leitet `Topic`, `TaskType`, `LERNFELDER`, `TASK_TYPES`, `TOPIC_OF`, `TYPE_NAMES` und `GENERATORS` aus den Katalogen ab. Alle bisherigen Exporte behalten Namen und Form. Neu sind `FAECHER` und `FachId`, und jedes Lernfeld trägt ein Feld `fach`.
- `src/logic/faecher.test.ts` (neu): Fach-Vertragstest, 10 Tests für alle Fächer.

**Einzige inhaltliche Änderung am verschobenen Code:** `make` in `zahlenraum.ts` setzt das Lernfeld aus dem ersten Buchstaben der Typ-ID und liest `TOPIC_OF` nicht mehr aus `tasks.ts`. Das vermeidet einen Zirkelimport zur Laufzeit. Der Vertragstest prüft, dass beides übereinstimmt (ein Gegentest mit absichtlich falschem Lernfeld hat ihn fehlschlagen lassen).

**Verifiziert (tatsächlich ausgeführt):**

- `npm test`: 201 Tests, 201 bestanden, 0 fehlgeschlagen (vorher 191, dazu 10 neue). Die Golden-Tests laufen unverändert grün.
- `tsc -b`: keine Fehler.
- Jede der Dateien `tasks.ts`, `zahlenraum.ts`, `faecher/mathe.ts`, `faecher/index.ts` lässt sich einzeln als Einstieg laden (Zirkelprüfung).

**Nicht ausgeführt:**

- `vite build`: in meiner Umgebung nicht möglich (Rolldown-Binärdatei für diese Plattform fehlt in `node_modules`). Muss auf dem Mac laufen.
- Sichtprüfung der Oberfläche: nicht gemacht. Es wurde keine Oberfläche geändert, aber ohne Build ist das nicht belegt.

**Bewusst nicht Teil dieses Schritts:** Kein Deutsch-Lernfeld, keine neuen Eingabearten, kein Fach-Umschalter in der Oberfläche, keine Gruppierung nach Fach im Elternbereich, keine Änderung an Sternen, Münzen oder Spielständen. Dieser Schritt ist als `f946427` auf `deutsch` committet (Stand 09.12.2026, nicht gepusht).

## 15. Aktueller Umsetzungsstand Lernfeld Verben (09.12.2026)

**Status:** Implementiert; DEV3 von Nina visuell abgenommen. DEV1 und DEV2 sind implementiert, ihre manuelle Sichtprüfung in der laufenden App bleibt offen. Der aktuelle, feinere Aufgabenstatus steht in docs/ROADMAP_AUFGABENDESIGN.md.

### 15.1 Fach- und Lernfeldregistrierung

- Fach deutsch ist in src/logic/faecher/deutsch.ts registriert.
- Lernfeld DEV „Verben“ ist mit imMix: false über die Themenkarte erreichbar.
- DEV1–DEV3 sind im Fachkatalog registriert und über die gemeinsame Aufgabensteuerung erreichbar.
- Generatoren liegen in src/logic/verben.ts; Wort- und Satzdaten in src/logic/verbenDaten.ts.
- Die gemeinsamen Aufgabenrenderer behandeln die Eingabearten und Visuals tatsächlich: TaskView.tsx rendert die Eingabe, VisualView in Visuals.tsx rendert bild und luecke.

### 15.2 DEV1 – Verb erkennen mit Bild

- Der aktive Bildpool liegt in src/logic/verbenBilder.ts; er enthält 19 von 20 freigegebenen Lernzielen.
- VisualView rendert visual.kind === 'bild' über VerbBildKarte; die Komponente lädt die Bilddatei aus public/images/verben/ und eine der vier Pergamenttafeln aus public/images/hintergruende/.
- Die 19 aktiven Zuordnungen sind in VERB_BILDER registriert. Der Test src/logic/verbenBilder.test.ts prüft Zuordnung, Dateien, Alt-Texte und Seed-Stabilität.
- „Tanzen“ bleibt ohne eindeutiges Bild aus dem aktiven Pool. Das vorhandene Bild a_06_tanzenHuepfen_junge.webp zeigt eher eine Sprungpose und ist nicht geeignet.
- Die elf übrigen zurückgestellten Dateien sind bereits im Repository vorhanden. Sie sind zusätzliche Varianten und keine fehlenden Pflichtdateien der freigegebenen 20er-Serie.
- **Noch offen:** ein eindeutiges Tanzmotiv als Produktionsasset sowie Sichtprüfung der Bildgröße, Tafel und Antwortoptionen auf Smartphone.

### 15.3 DEV2 – Schreibweise im Lückensatz

- Der Generator erzeugt einen Satz mit einer Lücke im Satzinneren und zwei Schreibweisen derselben Lösung.
- visual.kind === 'luecke' wird in src/ui/Visuals.tsx über LueckenSatz gerendert; die Lücke erhält die CSS-Regeln .luecke in src/index.css.
- Das Lösungsbild füllt die Lücke mit der korrekten Form.
- Die Regelerklärung steht im Hinweis bei Versuch 2, nicht redundant im Prompt.
- Die Satzkarte nutzt dieselbe helle Oberflächenfamilie wie DEV3. Die Lücke ist als klare Unterstreichung gestaltet. Eine zusätzliche Dekoration ist derzeit nicht nötig; die Aufgabe soll die Schreibweise und nicht eine dekorative Oberfläche in den Vordergrund stellen.
- **Noch offen:** Sichtprüfung von Satzkarte, Lücke, Optionen, Hinweis und Lösungsbild auf Smartphone; prüfen, ob Hinweis und Rückmeldung im tatsächlichen Ablauf klar getrennt bleiben.

### 15.4 DEV3 – Verb im Satz finden

- input.kind === 'woerter' wird über WoerterSatz als natürlicher Inline-Satz mit einzeln antippbaren Wörtern gerendert.
- Das Wort wird sofort über den vorhandenen Index ausgewertet; der Satzpunkt ist nicht antippbar.
- Nina hat DEV3 als fertig und visuell passend bestätigt. DEV3 gilt damit aus Produktsicht als abgenommen.

### 15.5 Fachliche und technische Grenzen

- Wort- und Satzlisten sind eigenständige Entwürfe, nicht aus Jo-Jo übernommen. Der genaue Titel und die Ausgabe des Deutsch-Materials können später nachgereicht werden.
- Grundform und Personalform als eigene Aufgabentypen, Zeitformen, Nomen/Artikel als separates Lernfeld, Rechtschreiben, Lesen und Schreibschrift gehören nicht zum aktuellen DEV-MVP.
- Die fünf Sternkriterien für DEV sind freigegeben und durch Tests gegen die Konfiguration abgesichert. Sie gelten nicht automatisch für andere Lernfelder.
- Automatisierter Stand vom 09.12.2026: npm test 233/233 bestanden, tsc -b erfolgreich; der Vercel-Preview-Build für den aktuellen Code-Stand war READY. Diese Prüfungen ersetzen keine manuelle Sichtprüfung der noch offenen Typen.


## 16. Lernfelder Nomen, Artikel und Wortarten (Entwurf, 15.12.2026)

Auslöser: Ninas Wunsch, dass "Was sind Nomen", "Was sind Verben" und "Was sind bestimmte und unbestimmte Artikel" in den Deutschteil kommen, im gleichen Stil und mit Spaß. Nachträglich kamen Wahr-oder-falsch-Aussagen und das Einordnen einzelner Wörter in Nomen, Verb oder Adjektiv dazu. Verben (DEV) gab es schon. Branch `deutsch`, Stand nicht committet, nicht gepusht.

**Neue Lernfelder** (alle `imMix: false`, nur über die Themenkarte, DE-3), je genau drei Aufgabentypen, damit die Sternlogik wie bei DEV greift:

| Lernfeld | Typ | Aufgabe |
|---|---|---|
| DEN Nomen | DEN1 | Nomen unter Verben und kleinen Wörtern wählen |
| | DEN2 | Nomen im Satz antippen (Eingabeart `woerter`) |
| | DEN3 | Welches Nomen ist ein Tier, eine Pflanze, ein Ding oder ein Mensch? Alle Optionen sind Nomen, die Großschreibung hilft nicht |
| DEA Artikel | DEA1 | der, die oder das? |
| | DEA2 | ein oder eine? (unbestimmter Artikel) |
| | DEA3 | Artikel im Satz antippen. Leicht: ein Artikel im Satz. Ab mittel: der bestimmte oder der unbestimmte Artikel von zweien |
| DEW Wortarten | DEW1 | Einzelnes Wort: Nomen, Verb oder Adjektiv? |
| | DEW2 | Wahr oder falsch. Leicht und mittel: Aussage über ein Wort. Knifflig: Regel-Aussage |
| | DEW3 | Nomen, Verb oder Adjektiv im Satz antippen |

**Dateien:** `nomenDaten.ts`, `nomen.ts`, `artikelDaten.ts`, `artikel.ts`, `wortartenDaten.ts`, `wortarten.ts`, `faecher/deutsch.ts`, Elterntipps in `lernstand.ts`, Tests in `nomenArtikel.test.ts`. Neue Eingabearten oder Oberflächen gibt es nicht, es werden `choice` und `woerter` genutzt. Die Tipps nach dem ersten Fehlversuch sind im Schlangenton gehalten, bei DEN1 gibt es drei Varianten.

**Fachliche Leitplanken:** Nur Nominativ (keine Formen wie den, dem, einen). Kein "Das ist ..." (dort ist "Das" ein Fürwort). Sätze haben je Aufgabe genau eine richtige Antwort und keine Eigennamen. Bei DEN3 sind falsche Kategorien eingeschränkt, damit es nie zwei vertretbare Antworten gibt (Mensch und Tier, Baum und Ding kommen nicht zusammen vor). Das Geschlecht der Nomen folgt dem Duden.

**Abweichungen von bisherigen Entscheidungen, die Nina bestätigen muss:**

1. **Adjektive** waren bisher bewusst nicht im Umfang (Q-011, offen). Auf Ninas Wunsch sind sie jetzt in DEW. Sie sind außerhalb von DEW nicht verwendet.
2. **Sternkriterien:** DE-5 gilt ausdrücklich nur für DEV. `CONFIG.kompetenz` ist technisch global, die neuen Lernfelder bekommen also dieselben fünf Stufen (Tabelle in Abschnitt 7), weil jedes genau drei Typen hat. Das ist ein Vorschlag und **nicht freigegeben**. Nina muss die Tabelle für DEN, DEA und DEW bestätigen oder ändern.
3. **Münzen (DE-4):** Drei weitere Lernfelder mit je fünf Sternen bringen bis zu 15 Münzen zusätzlich. Das ist im Praxistest zu beobachten.
4. DEN3 (Tier, Pflanze, Ding, Mensch) ist ein Vorschlag und steht nicht im Rahmenlehrplan-Auszug aus Abschnitt 2.

**Geprüft (ausgeführt, 15.12.2026):** `npm test` 254 von 254 bestanden (vorher 241), `tsc -b` ohne Fehler. Sieben bestehende Testdateien erwarteten genau die bisherigen Lernfelder. Dort wurden nur `DEN`, `DEA` und `DEW` ergänzt, wie damals bei D und E.

**Nicht geprüft:** `vite build`, Sichtprüfung der Themenkarte mit vier Deutsch-Lernfeldern auf Smartphone, Tablet und Desktop, Vorlesen bei Umlauten, Abgleich mit Jo-Jo. Die Wort- und Satzlisten sind Entwürfe und warten auf Ninas fachliche Freigabe. Pokalmotive je Lernfeld (DE-10) fehlen weiterhin, es gilt der Platzhalter.

**Tempo (Wunsch Nina, 15.12.2026: "schneller zu schweren Aufgaben"):** Für alle Deutsch-Lernfelder (DEV, DEN, DEA, DEW) gilt ein eigenes Tempo in `CONFIG.fachTempo`. Stufe 2 wird nach einer abgeschlossenen Runde und einem ersten Erfolg im Typ freigeschaltet (Mathe: nach drei Runden). Die normale Runde hat zwei leichte und acht mittlere Aufgaben (Mathe: vier und sechs). Die Knobelrunde, die Sternkriterien (Abschnitt 7) und Mathe bleiben unverändert, die Mathe-Golden-Tests laufen unverändert grün. Das ändert die Freischaltung von DEV und muss in `REWARD_SYSTEM.md` nachgeführt werden, sobald Nina das bestätigt hat.

**Geprüft (15.12.2026):** `npm test` 256 von 256, `tsc -b` ohne Fehler. Zwei neue Tests in `stufen.test.ts`.

**Tempo, Ergänzung (Nina, 15.12.2026: "nur schneller die schweren Aufgaben"):** Deutsch stellt knifflige Aufgaben (Stufe 3) jetzt auch in normalen Runden, nicht nur in der Knobelrunde. Bedingung: mindestens zwei abgeschlossene Runden und Lernstand 2 im Aufgabentyp, also schon ein erster Treffer bei einer mittleren Aufgabe. Die normale Deutsch-Runde läuft dann 2 leicht, 4 mittel, 4 knifflig (`CONFIG.fachTempo.deutsch`). Mathe bekommt in normalen Runden weiterhin nie knifflige Aufgaben. Knifflige Aufgaben geben mehr Futter (Stufe 3: 5 statt 2 beim ersten Versuch) und zählen für die Sterne, weil Nachweise "mindestens auf Stufe" gelten. Das berührt `REWARD_SYSTEM.md` (Knobelrunde als bewusste Wahl) und ist von Nina zu bestätigen. `npm test` 257 von 257, `tsc -b` ohne Fehler.

**Bestätigt (Nina, 15.12.2026):** Sternkriterien für DEN, DEA und DEW (gleiche Tabelle wie DEV), das schnellere Tempo und die knifflige Stufe in normalen Runden. Eingetragen in `REWARD_SYSTEM.md`, Abschnitt 4.2. Offen bleiben die fachliche Freigabe der Wort- und Satzlisten, Sichtprüfung, `vite build` und die Pokalmotive.

**Fachliche Freigabe (Nina, 15.12.2026):** Die Wort- und Satzlisten für DEN, DEA und DEW sind fachlich freigegeben. Die Verben-Listen (`verbenDaten.ts`) waren nicht Gegenstand dieser Freigabe und gelten weiter als Entwurf, bis Nina sie ausdrücklich bestätigt.

**Fokus auf die Wortart (Nina, 15.12.2026: "er sagt: das ist zu leicht", "gehört das gerade zu Nomen oder Verben?", "er soll das selbst zuordnen"):**

1. Die Kopfzeile der Runde zeigt bei Deutsch-Aufgaben jetzt das Lernfeld fett vor dem Aufgabentyp, zum Beispiel "**Nomen:** Nomen im Satz finden". Nur Text in der bestehenden Kopfzeile (`Round.tsx`), keine neue Oberfläche. Mathe ist unverändert. Das Design ist Sache des Creative Directors und sollte von ChatGPT noch gesichtet werden.
2. Selbst zuordnen muss das Kind im Lernfeld Wortarten (DEW), dort verrät nichts die Wortart. Neu: DEW1 knifflig ordnet ein Wort **in einem Satz** zu (auch gebeugte Formen wie "hungrige").

**Selbst zuordnen im Lernfeld Nomen (Nina, 15.12.2026, umgesetzt):** DEN1 stellt ab Stufe 2 auch Adjektive als Optionen neben Verben und kleine Wörter, das Kind trennt das Nomen also selbst von Verb und Adjektiv (Stufe 1 bleibt bei Verben). DEN2 knifflig nimmt zusätzlich die Sätze mit Adjektiv aus `wortartenDaten.ts` ("Der hungrige Frosch quakt"). Die Aufgabentypen bleiben je Lernfeld drei, die Sterne-Tabelle gilt unverändert. Nicht geändert: Artikel (DEA) und Verben (DEV), weil dort die Frage nach der Wortart nicht gemischt ist und die Verben-Listen noch nicht freigegeben sind. `npm test` 258 von 258, `tsc -b` ohne Fehler.
