# Deutsch als zweites Fach: Konzept und Entscheidungsvorlage

Status: Entwurf zur Abstimmung (Branch `deutsch`, abgezweigt von `matheaufgaben`, 07.12.2026, aktualisiert 09.12.2026 mit Ninas Entscheidungen, siehe Abschnitt 6). Stand 09.12.2026: Die Fach-Schicht (Abschnitt 14) und ein erster Entwurf des Lernfelds Verben (Abschnitt 15) sind im Code. Inhalte sind nicht freigegeben, keine Roadmap-Aufgabe ist abgehakt.

## 1. Auftrag (Nina, 07.12.2026)

- Deutsch kommt parallel zu Mathe in die App, als eigener Fachbereich mit gemeinsamer Schlange.
- Bereiche: Rechtschreiben, Wortarten und Grammatik, Lesen und Verstehen, Schreibschrift (Umsetzbarkeit offen).
- Absoluter Fokus: Verben (sie sind gerade im Unterricht) und bestimmte/unbestimmte Artikel.
- Erst Konzept, kein Code.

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

## 4. Technische Voraussetzungen (am Code geprüft, 07.12.2026)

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

In Mathe gibt es schon Vorlesen über die Browser-Sprachausgabe (`src/ui/stimme.ts`): einen Schalter "Auto-Vorlesen" (`TaskView.tsx`, Schlüssel `mathe-schlange-vorlesen`) und einen Vorlesen-Knopf. Das lässt sich für Deutsch übernehmen. Drei Einschränkungen, die ich vor der Umsetzung klären würde:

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

## 8. Vorgeschlagene Reihenfolge

1. **Offene Punkte klären:** Lehrwerk (DE-6), Schulschrift (DE-2), Foto-Frage (DE-11). Lehrwerk sichten und Verben- und Artikel-Aufgaben dagegen prüfen.
2. **Fach-Schicht** (erledigt am 09.12.2026, siehe Abschnitt 14) nach Abschnitt 11: Fach-Module, Fach-Vertragstest, alle bestehenden Tests unverändert grün. Das ist ein eigener Schritt und erst nach Freigabe.
3. **Lernfeld Verben** mit zwei bis drei Aufgabentypen und geprüfter Verbliste.
4. **Nomen und Artikel.**
5. **Rechtschreiben.**
6. **Lesen und Verstehen** und, falls gewünscht, Schreibschrift lesen.

Ich rate davon ab, Schritt 3 vor Schritt 2 zu beginnen. Sonst entsteht Deutsch als Sonderfall im Mathe-Code und muss später umgebaut werden.

## 9. Einordnung zu Mathe

Lernfeld D ist noch nicht mit dem Lehrwerk abgeglichen und die Figuren sind visuell ungeprüft. Wenn Deutsch jetzt parallel dazukommt, verteilt sich die Redaktionsarbeit (Lehrwerk-Abgleich, Sichtprüfung, Wortlisten) auf zwei Fächer. Der Vorschlag: Mathe D erst stabilisieren und Deutsch zunächst auf das Lernfeld Verben begrenzen, bis der Aufwand für Inhalte realistisch eingeschätzt ist.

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

## 11. Fach-Plug-in-Architektur (DE-12, Vorschlag)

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

## 13. Offene Punkte (Stand 09.12.2026)

| Nr | Offen | Wer | Blockiert |
|---|---|---|---|
| 1 | Schreibschrift-Wortkarten: ChatGPT erzeugt sie nach `docs/CHATGPT_PROMPTS_LERNBILDER.md`, Nina prüft jede Karte gegen das Heft | Nina, ChatGPT | Schreibschrift-Spiele und Infografiken |
| 2 | Entfällt (Nina, 09.12.2026): Es genügt der Rahmenlehrplan und das gelieferte Material. Deutsch ist ebenfalls Jo-Jo. | Nina | |
| 3 | Jo-Jo-Mathe: Inhaltsverzeichnis und Seiten zu Raum und Form. Nina: später. | Nina | Abgleich Lernfeld D (U9) |
| 4 | Lernfeld E "Rechnen bis 100": Nina hat zugestimmt (09.12.2026). Offen: Ob die Klasse den Zehnerübergang schon übt. Umsetzung noch nicht gestartet. | Nina | Zehnerübergang-Aufgaben |
| 5 | Erledigt (09.12.2026): Fach-Schicht freigegeben und umgesetzt, siehe Abschnitt 14 | Nina, Claude | |
| 6 | Erledigt (09.12.2026): `deutsch` setzt auf `design/luminous-fantasy-adventure` auf (Merge, siehe Abschnitt 14). Offen bleibt, ob `deutsch` später in den Design-Branch übernommen wird. | Nina | Design und Lernfelder auf einem Stand |
| 7 | Sterne-Kriterien für Nomen (DEN) und Artikel (DEA), Pokalmotive (DE-10), App-Name (DE-8) | Nina, ChatGPT | Sterne für DEN/DEA bleiben bis zur Freigabe deaktiviert |
| 8 | Bildmotive für "Was macht ...?" und Lesespur | ChatGPT (Creative Director) | Bildaufgaben. Ohne Bilder sind Wortkarten und Satzlücken möglich. |
| 9 | Vorlesen für Deutsch: Test auf dem Gerät (Umlaute, Buchstaben) | Claude, Nina am Gerät | Vorlesen in Deutsch |
| 10 | Münzbilanz beobachten und `REWARD_SYSTEM.md` ergänzen | Claude, Nina | Livegang von Deutsch |
| 11 | Mathe D: Sichtprüfung der Figuren, Tablet und Desktop, `vite build`, D1-Hinweis, Doku-Widerspruch in Abschnitt 9.5 | Nina, Claude | Stabilität von Lernfeld D |
| 12 | Erledigt (09.12.2026): `DEUTSCH_KONZEPT.md` und `CHATGPT_PROMPTS_LERNBILDER.md` sind auf `deutsch` committet (`7813e22`) | Nina | |
| 13 | Lernfeld Verben (DEV): Wort- und Satzlisten fachlich freigeben, Sichtprüfung und `vite build` auf dem Mac, Klärung, ob Sätze mit Verb in der Personalform zum Stand der Klasse passen (Abschnitt 15) | Nina, Claude | Livegang von Deutsch |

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

## 15. Umsetzungsstand Lernfeld Verben (09.12.2026, Implementierungsentwurf)

Nina hat die Umsetzung beauftragt ("setze um") und als Umfang die Typen "Verb erkennen", "Verb oder Nomen" und die Eingabe im Satz gewählt. Dazu der Wunsch, auch Wörter mit Schlangen- und Reptilienbezug zu nutzen. Stand: Branch `deutsch`, Commit `806a104`, nicht gepusht, nicht in den Design-Branch übernommen.

**Implementiert (Entwurf):**

- Fach `deutsch` (`src/logic/faecher/deutsch.ts`), Lernfeld `DEV` "Verben", `imMix: false`. Deutsch ist nur über die Themenkarte erreichbar (DE-3).
- `DEV1` Verb erkennen (Auswahl, `choice`), `DEV2` Schreibweise im Lückensatz (Auswahl, `choice`, mit dem neuen Visual `luecke`; Verb klein, Nomen groß; Stand 09.12.2026), `DEV3` Verb im Satz finden (Eingabeart `woerter`). Die fachliche und gestalterische Weiterentwicklung der drei vorhandenen Typen ist Gegenstand von `ROADMAP_AUFGABENDESIGN.md`.
- Generatoren in `src/logic/verben.ts`, Inhalte als Daten in `src/logic/verbenDaten.ts` (eigene Wörter und Sätze, nicht aus Jo-Jo übernommen, mit Schlangen- und Reptilienwörtern wie zischen, Schildkröte, Gecko, Terrarium). Die Daten sind als Entwurf markiert.
- Drei Elterntipps in `src/logic/lernstand.ts`.
- Die Stufen: leicht (kurze Sätze, wenige Optionen), mittel, knifflig (längere Sätze, bei DEV1 mehr kleine Wörter als Optionen, bei DEV2 und DEV3 längere Sätze). DEV2 hat immer zwei Optionen (richtige und vertauschte Schreibweise). Leicht fragt nur Verben, ab mittel kann auch ein Nomen fehlen.

**Noch nicht umgesetzt bzw. nicht Teil des aktuellen Aufgaben-MVP:** Grundform und Personalform als eigene Lerninhalte/Aufgabentypen (werden für eine spätere Erweiterung vorgemerkt und erst nach Abgleich mit dem Unterrichtsmaterial konkretisiert), bildgestützte DEV1-Variante (Motive und Prompts brauchen Ninas Freigabe, siehe `ROADMAP_AUFGABENDESIGN.md`), Nomen und Artikel als eigenes Lernfeld, Rechtschreiben, Lesen, Schreibschrift, Pokalmotive, Fach-Gruppierung in Themenkarte und Elternbereich sowie Vorlesetest auf dem Gerät. Die Sternkriterien für DEV sind freigegeben. Ihre Übereinstimmung mit `CONFIG.kompetenz` ist seit dem 09.12.2026 per Test gesichert (`src/logic/verben.test.ts`). Die Lückensatz-Darstellung von DEV2 und die Inline-Darstellung von DEV3 sind implementiert, aber noch nicht in der laufenden App geprüft.

**Fachliche Leitplanken:** DEV3 erkennt ein Verb in einem Satz; das Kind soll es finden, nicht beugen. Die Sätze und Wortlisten sind eigene Entwürfe und werden redaktionell geprüft. Grundform und Personalform sind als spätere Lerninhalte vorgemerkt, werden aber erst nach Abgleich mit dem Unterrichtsmaterial in konkrete Aufgaben übersetzt. Für den aktuellen MVP übernimmt ChatGPT die redaktionelle Vorprüfung; ungeklärte oder mehrdeutige Fälle werden nicht als sichere Lernaufgabe ausgegeben.

**Geprüft (ausgeführt):** `npm test` (209 von 209 bestanden), `tsc -b` ohne Fehler. Neue Tests in `src/logic/verben.test.ts` prüfen die Daten (Verben klein, Nomen groß, keine Doppelten) und die Aufgaben (genau eine richtige Option, Satzlänge je Stufe, richtige Antwort wird akzeptiert).

**Änderung an bestehenden Tests (benannt):** Sieben Testdateien erwarteten genau die Lernfelder A bis D. Dort wurde nur `DEV: 0` bzw. `DEV: []` ergänzt, wie damals beim Lernfeld D (`f86145f`). Der Satz aus 11.3, die Mathe-Golden-Tests blieben unverändert, gilt deshalb nur für ihre Inhalte, nicht für die Form der Spielstandobjekte.

**Nicht geprüft:** `vite build`, Sichtprüfung der Themenkarte mit zwei Fächern, Darstellung der antippbaren Wörter auf Smartphone, Tablet und Desktop, Verhalten der Sprachausgabe bei Umlauten.


## 16. Ergänzung: spielbare Übungsfelder Nomen und Artikel (15.12.2026)

Auf Wunsch von Nina wurden auf `main` zwei zusätzliche Deutsch-Lernfelder mit je drei Aufgabentypen ergänzt. Sie sind direkt über „Themen und Buch“ → „Deutsch“ → „Jetzt dran“ spielbar. Beide bleiben aus gemischten Runden ausgeschlossen (`imMix: false`).

**Nomen (DEN)**

- `DEN1` – Nomen zwischen Verben und anderen Wörtern erkennen (Auswahl).
- `DEN2` – Das Nomen in einem kurzen Satz antippen.
- `DEN3` – Die Großschreibung eines Nomens in einem Lückensatz anwenden.

**Artikel (DEA)**

- `DEA1` – Den bestimmten Artikel der/die/das zum Nomen auswählen.
- `DEA2` – Den unbestimmten Artikel ein/eine auswählen.
- `DEA3` – Im kurzen Zusammenhang vom unbestimmten zum bestimmten Artikel wechseln („Ein Hund kommt. Der Hund bleibt stehen.“).

**Didaktische Grenzen:** Die Wortlisten sind eigene Beispieldaten, keine aus dem Lehrwerk übernommenen Aufgaben. Nomen werden mit ihrem grammatischen Artikel gelernt; das grammatische Geschlecht wird nicht aus dem biologischen Geschlecht abgeleitet. Es gibt keine unbestimmte Mehrzahl und noch keine Fälle oder Deklinationstabellen. Alle drei Schwierigkeitsstufen erzeugen Aufgaben mit denselben klaren Lernzielen und variierter Satz-/Auswahlkomplexität.

**Belohnung:** DEN und DEA sind spielbare Übungsfelder, aber ihre Sternvergabe ist vorerst deaktiviert. Die freigegebenen DEV-Sternkriterien werden nicht übernommen. Es gibt für diese Felder daher noch keine Kompetenzsterne, Sternmünzen oder Pokale. Die Sternkriterien müssen separat fachlich festgelegt und in `REWARD_SYSTEM.md` freigegeben werden.

**Technik:** Die vorhandenen Eingabearten `choice` und `woerter` sowie die vorhandene Lückendarstellung werden wiederverwendet; keine neue UI-Eingabeart wurde eingeführt. Neue Module: `src/logic/wortarten.ts` und `src/logic/wortarten.test.ts`. Die Tests prüfen Aufgaben in allen drei Schwierigkeitsstufen, eindeutige Auswahloptionen und die Zuordnung der Artikel.
