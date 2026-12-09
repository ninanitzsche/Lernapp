# Roadmap Aufgaben- und Interaktionsdesign

> **Projekt:** Nico's Snake App  
> **Arbeitsbranch:** `deutsch`  
> **Stand:** 09.12.2026  
> **Status:** DEV3 ist von Nina visuell abgenommen. DEV1 und DEV2 sind implementiert; DEV1 hat 19 aktive Bilder für 20 Lernziele, wobei „tanzen“ als einziges Motiv fehlt. Die zwölf zurückgestellten Dateien sind bereits vorhanden; elf davon sind zusätzliche Varianten. Mathe D1–D5 ist implementiert und laut Nina funktional. Die D2-Zählhilfe ist eingebunden und erscheint erst im Tipp bei Versuch 2. Gemeinsame Aufgabenmuster sind in AUFGABEN_DESIGNSYSTEM.md konsolidiert. `npm test` (233/233), `tsc -b` und der Vercel-Produktionsbuild für Code-Commit `d98e61d` sind erfolgreich. Manuelle Sicht-/Touch-QA für DEV1, DEV2 und Mathe D bleibt offen. Der aktuelle Stand und die Grenzen der Abnahme sind in EPIC-01 bis EPIC-06 dokumentiert.  
> **Schutzregel:** `main` bleibt unangetastet. Kein Merge ohne ausdrückliche Freigabe von Nina.

Diese Datei ist der verbindliche Aufgaben- und Anforderungs-Tracker für die Überarbeitung der Deutsch-Aufgaben DEV1–DEV3 und der Mathe-Aufgaben D1–D5. Sie hält fest, **was umgesetzt wird, was ausdrücklich nicht umgesetzt wird, wer wofür verantwortlich ist und woran die Abnahme erkennbar ist**.

Die Checkboxen werden nur nach tatsächlicher Umsetzung und Prüfung gesetzt. Ein Konzept, ein Mock-up oder ein erfolgreicher Build allein erfüllt keine vollständige Abnahme.

## 1. Verbindliche Arbeitsweise

### 1.1 Rollen

| Rolle | Verantwortung |
|---|---|
| Nina – Product Owner | Letzte Entscheidungsinstanz, fachliche Freigaben und Abnahme der sichtbaren Ergebnisse |
| ChatGPT – Creative Director / UX Lead | Anforderungen strukturieren, UX-Entscheidungen treffen, Interaktions- und Visual-Konzepte, Prompt-Vorschläge, Bildassets nach Promptfreigabe, Design-Dokumentation und visuelle Qualitätsprüfung |
| Claude Code – Technical Lead / Implementierung | Technische Bestandsaufnahme, Implementierung, Integration der Assets, Tests, TypeScript, Build und technische Fehlerbehebung |

ChatGPT entscheidet innerhalb des freigegebenen Umfangs selbstständig über sinnvolle UX-Details und Reihenfolge. Produktregeln, Lernlogik oder Umfang werden dadurch nicht stillschweigend verändert.

### 1.2 Statusmodell

- **Offen:** Noch nicht begonnen oder noch nicht umgesetzt.
- **In Arbeit:** Bearbeitung läuft; Abnahmekriterien sind noch nicht vollständig erfüllt.
- **Blockiert:** Eine konkrete Voraussetzung fehlt. Der Grund steht direkt an der Aufgabe.
- **Implementiert:** Im Branch vorhanden, aber noch nicht vollständig geprüft.
- **Verifiziert:** Umsetzung und alle zugehörigen Prüfungen sind erfolgreich; erst dann wird die Checkbox gesetzt.
- **Zurückgestellt:** Bewusst nicht Teil des aktuellen Umfangs.

### 1.3 Definition of Done (DoD)

Ein Arbeitspaket ist erst abgeschlossen, wenn alle zutreffenden Punkte erfüllt sind:

- [ ] Die Anforderung ist in dieser Roadmap eindeutig beschrieben.
- [ ] Das UX-Konzept / der Entwurf entspricht den freigegebenen Anforderungen.
- [ ] Die Implementierung ist im Zielbranch vorhanden.
- [ ] Fachliche Inhalte und Antwortlogik sind auf Eindeutigkeit geprüft.
- [ ] Automatisierte Tests sind ergänzt oder bestehende passende Tests nachweislich erfolgreich.
- [ ] TypeScript-Prüfung und Produktionsbuild sind erfolgreich.
- [ ] Die tatsächliche Darstellung wurde in der App geprüft – mindestens auf einem schmalen Smartphone im Hochformat.
- [ ] Relevante Zustände wurden geprüft: Standard, Auswahl, richtig, falsch, Hinweis und deaktiviert, soweit vorhanden.
- [ ] Tablet/Desktop wurden geprüft, sofern das Layout davon betroffen ist.
- [ ] Dokumentation und Asset-Katalog entsprechen dem realen Stand.
- [ ] Die Änderungen sind sinnvoll und nachvollziehbar committet.

Ein nicht zutreffender Punkt wird mit Begründung dokumentiert, nicht kommentarlos übersprungen.

### 1.4 Änderungs- und Wahrheitsregel

1. Produktregeln stehen in `docs/REWARD_SYSTEM.md`.
2. Fachliche Inhalte und der vereinbarte Deutsch-Umfang stehen in `docs/DEUTSCH_KONZEPT.md`.
3. Diese Roadmap ist die Quelle für Aufgaben, Reihenfolge, Zuständigkeiten und Umsetzungsstatus.
4. Gemeinsame visuelle Regeln stehen im zentralen Designsystem und werden dort nach Abschluss der Designarbeit konsolidiert.
5. Der Code beschreibt den tatsächlichen Implementierungsstand, darf aber nicht stillschweigend eine Produktentscheidung ersetzen.

Wird eine Abweichung zwischen Dokumentation und Code gefunden, wird sie sichtbar gemeldet. Nina entscheidet, welche Seite gelten soll; anschließend wird die unterlegene Seite angeglichen. Es darf keine zweite, widersprüchliche Wahrheit bestehen bleiben.

### 1.5 Bildgenerierung: verbindliches Freigabegate

**Vor jeder Bildgenerierung werden die geplanten Motive und Prompts Nina gezeigt.** Eine knappe Stichpunktliste reicht aus. Sie enthält mindestens:

- Motiv und Lernziel: Was soll das Kind im Bild erkennen?
- Handlung / geometrischer Sachverhalt: Was passiert oder was wird gezeigt?
- Bildaufbau und Perspektive.
- Stil und Verhältnis zur übrigen App bzw. zum Mini-Stil des Lernfelds.
- Wichtige Ausschlüsse: Was darf nicht erscheinen oder missverständlich sein?
- Geplantes Format und Einsatzort.

Erst nach Sichtung und Freigabe der Prompt-Ideen wird das Bild erzeugt. Keine Bildgenerierung auf Basis eines nur intern angenommenen Motivs. Generierte Bilder sind **Einzelassets**, keine fertigen App-Screenshots. Text, Antwortoptionen und Bedienelemente bleiben echte UI.

---

## 2. Verbindliche Entscheidungen und Requirements

Die folgenden IDs dienen der Rückverfolgbarkeit. Sie werden in den Arbeitspaketen referenziert.

| ID | Entscheidung / Requirement | Status |
|---|---|---|
| DEC-001 | Aktueller Umfang: die drei vorhandenen Deutsch-Aufgabentypen DEV1, DEV2 und DEV3 weiterentwickeln. | Freigegeben |
| DEC-002 | Grundform und Personalform werden als spätere Lerninhalte vorgemerkt. Konkrete Aufgabenformate erst nach Abgleich mit Unterrichtsmaterial festlegen. | Freigegeben – spätere Phase |
| DEC-003 | DEV1 erhält passende Illustrationen. Vor jeder Bildgenerierung werden Motivideen und Prompts in Stichpunkten vorgelegt. | Freigegeben |
| DEC-004 | DEV2 wird als Lückensatz mit Auswahl der passenden Schreibweise gestaltet. Keine doppelte Erklärung im Aufgabentext und im separaten Hinweis. | Freigegeben |
| DEC-005 | DEV3 bleibt im aktuellen Umfang. Die Wörter eines Satzes werden als natürlich lesbarer, zusammenhängender Satz dargestellt; das Zielwort wird angetippt. | Freigegeben |
| DEC-006 | Für DEV3 bleibt die aktuelle fachliche Aufgabe zunächst: genau ein Verb im Satz finden. Keine Mehrfachauswahl weiterer Wortarten im MVP. | Freigegeben |
| DEC-007 | Die fünf Sternkriterien für DEV gelten wie in Abschnitt 3 dokumentiert. | Freigegeben |
| DEC-008 | Mathe D1–D5 wird gestalterisch weiterentwickelt. Mathematische Stimuli müssen neutral, korrekt, klar und eindeutig erkennbar bleiben. | Freigegeben |
| DEC-009 | Wiederverwendbare Interaktionsmuster werden fachübergreifend eingesetzt. Ein Lernfeld darf trotzdem einen eigenen konsistenten Mini-Stil haben. | Freigegeben |
| DEC-010 | Bilder werden als eigenständige Assets produziert, nicht als generierte Screenshots. | Freigegeben |
| DEC-011 | Die Reihenfolge wird durch ChatGPT innerhalb des Umfangs festgelegt. Die gewählte Reihenfolge ist Arbeitsorganisation und ändert nicht den vereinbarten Umfang. | Freigegeben |
| DEC-012 | Die Arbeit erfolgt auf Branch `deutsch`; `main` bleibt unangetastet. | Freigegeben |
| DEC-013 | Der genaue Titel und die Ausgabe des Jo-Jo-Materials werden später nachgereicht. Die aktuellen Arbeitspakete starten mit den bereits vorhandenen Entwürfen und werden dadurch nicht blockiert. | Freigegeben |
| DEC-014 | Die aktuelle App bleibt in ihrer visuellen Identität schlangenspezifisch. Fachbezogene Mini-Stile dürfen variieren, aber die App wird im aktuellen Umfang nicht zu einer generischen Lernwelt umgestaltet. Andere Tier- und Umgebungswelten für weitere Fächer sind spätere Produktentwicklung. | Freigegeben |

### 2.1 Aktueller MVP-Umfang

**Enthalten:**

- DEV1 – Verb erkennen, künftig mit passender Illustration.
- DEV2 – richtige Schreibweise im Satzkontext wählen, als Lückensatz.
- DEV3 – Verb in einem Satz finden, mit natürlicher Inline-Wortdarstellung.
- Mathe D1–D5 – visuelle und interaktive Gestaltung der fünf bestehenden Aufgabentypen.
- Wiederverwendbare Aufgabenoberflächen, Zustände und Interaktionsregeln.
- Dokumentation, Asset-Prompts, Asset-Produktion nach Freigabe, Integration und Qualitätsprüfung.

**Nicht enthalten (bewusst zurückgestellt):**

- Eigene Aufgabentypen für Grundform und Personalform. Die Inhalte sind vorgemerkt, aber Unterrichtsmaterial muss zuerst abgeglichen werden.
- Zeitformen.
- Nomen und Artikel als neues Lernfeld.
- Weitere Wortarten in DEV3 oder Mehrfachauswahl mehrerer Wörter.
- Neue Deutsch-Lernfelder wie Rechtschreiben, Lesen oder Schreibschrift.
- Änderung der bestehenden Futter-, Münz-, Wachstums- oder Reliktlogik.
- Änderungen an Mathe A–C.
- Allgemeiner Fachwechsel / neue Navigation, sofern nicht als gesonderter Auftrag freigegeben.
- Merge nach `main`.

---

## 3. Freigegebene Sternkriterien – Lernfeld DEV Verben

Die fachlichen Kriterien wurden von Nina am 09.12.2026 freigegeben und sind in `docs/REWARD_SYSTEM.md` sowie `docs/DEUTSCH_KONZEPT.md` festgehalten.

| Stern | Schwierigkeit | Aufgabentypen | Treffer im ersten Versuch | Abgeschlossene Runden |
|---|---|---:|---:|---:|
| 1 | leicht | mindestens 2 von 3 | 4 | 2 |
| 2 | leicht | alle 3 | 6 | 3 |
| 3 | mittel | mindestens 2 von 3 | 5 | 3 |
| 4 | mittel | alle 3 | 8 | 4 |
| 5 | mittel | alle 3 | 14 | 6 |

Zusätzliche Regeln:

- Sterne werden zwingend nacheinander verdient.
- Treffer zählen bei richtiger Lösung im ersten Antwortversuch.
- Der Denkimpuls bleibt gemäß der allgemeinen Produktregel zulässig und schließt einen Kompetenznachweis nicht aus.
- Die geforderte Aufgabentyp-Vielfalt und Rundenzahl müssen ebenfalls erfüllt sein.
- Knifflige Aufgaben sind freiwilliger Bonus und keine Voraussetzung für einen Stern.
- Diese Kriterien gelten nur für DEV. Andere Lernfelder benötigen eigene fachliche Freigaben.
- Die technische Übereinstimmung mit `src/logic/config.ts` und `src/logic/kompetenz.ts` ist durch die Tests `DEV-Sterne: ...` in `src/logic/verben.test.ts` gesichert (Lauf vom 09.12.2026 erfolgreich). Die Konfiguration gilt weiterhin global für alle Lernfelder.

---

## 4. Umsetzungsreihenfolge und Arbeitspakete

Die Reihenfolge priorisiert zunächst die Satzinteraktion, danach die beiden weiteren Deutsch-Aufgabentypen und anschließend Mathe D. Wiederverwendbare Regeln werden währenddessen angewendet und nach den Aufgabenpaketen als Designsystem konsolidiert.

### EPIC-00 – Anforderungen und Bestand absichern

**Ziel:** Vor Änderungen den Ist-Zustand und die Schutzgrenzen kennen.

**Status:** Implementierungsbestand und Test-Baseline aktualisiert. DEV3 ist von Nina visuell abgenommen; DEV1/DEV2 und Mathe D sind im Code vorhanden. Am 09.12.2026 liefen 233/233 Tests und TypeScript erfolgreich; der Vercel-Preview-Build für Code-Commit d98e61d war READY. Die manuelle Sichtprüfung von DEV1, DEV2 und Mathe D sowie die Touch-Prüfung der D2-Zählhilfe bleiben offen.  
**Verantwortlich:** ChatGPT (UX-Anforderungen), Claude Code (Code-Bestand).

- [x] DEC-001 bis DEC-014 aus dem Gespräch in dieser Roadmap festhalten.
- [x] Sternkriterien in `DEUTSCH_KONZEPT.md` und `REWARD_SYSTEM.md` als freigegeben dokumentieren.
- [x] DEV1–DEV3-Codebestand geprüft: Generatoren, Antwortmodell, Eingabe-Komponente, Wort-/Satzdaten und zugehörige Tests gelesen.
- [x] DEV3 in der laufenden App visuell geprüft und von Nina abgenommen.
- [ ] DEV1 und DEV2 in einer laufenden Preview tatsächlich visuell prüfen (Smartphone-Hochformat); Quellcodeprüfung allein gilt nicht als Sichtprüfung. DEV3 ist von Nina separat visuell abgenommen.
- [x] Aktuelle Mathe-D1–D5-Implementierung, Visuals und Antwortmodelle prüfen: `src/logic/raumform.ts`, `src/ui/Figuren.tsx`, `src/ui/Visuals.tsx`, `src/logic/tasks.ts`, `src/logic/faecher/mathe.ts` und `src/logic/raumform.test.ts` gelesen. D1/D3 verwenden Figurenkarten, D2/D4 Zahlenantworten mit SVG-Stimuli, D5 eine Lageauswahl mit Figurenreihe. Keine Code- oder Aufgabenänderung vorgenommen.
- [x] Vorhandene Bildassets, Bildreferenzen und Designvorlagen inventarisieren: Geometrieformen sind SVG-Komponenten (`src/ui/Figuren.tsx`), Zahlenvisuals liegen in `src/ui/Visuals.tsx`; DEV3 nutzt Text/Inline-Wortbuttons. DEV1 hat inzwischen das Bild-Visual `bild` (siehe EPIC-02). `docs/PHASE2_ASSETKATALOG.md`, `docs/PHASE2_NICO_REFERENZ.md`, `docs/DESIGN_SYSTEM.md` und `docs/CHATGPT_PROMPTS_LERNBILDER.md` wurden geprüft. Die DEV1-Bilder (31) und Pergamenttafeln (4) sind inzwischen integriert (Asset-Katalog 4a); Promptvorschläge sind keine Freigabe. Die Charakter-/Terrarium-Assets sind Bestand und nicht als Aufgabenstimuli umzudeuten.
- [x] Bestehende Tests und Golden-Tests als Regression-Baseline erfassen: `src/logic/golden.test.ts` samt Fixture, `verben.test.ts`, `raumform.test.ts`, `faecher.test.ts`, `kompetenz.test.ts`, `lernfeld.test.ts`, `meilensteine.test.ts` und `shop.test.ts` inventarisiert. Die Golden-Fixture schützt deterministische Aufgabenlisten und Altspielstand-Migration. Testlauf am 09.12.2026: 233 von 233 bestanden (Golden-Test deckt nur A bis C ab, für D und DEV gibt es keinen).
- [x] Aktuelle Werte in `src/logic/config.ts` mit den freigegebenen DEV-Sternkriterien vergleichen: Zahlenwerte stimmen überein; die Konfiguration ist derzeit global.
- [x] Kompetenztests geprüft und gezielt ergänzt: `src/logic/kompetenz.test.ts` enthält nun Assertions für die fünf exakt freigegebenen DEV-Schwellen, die Reihenfolge, die drei Aufgabentypen, leichte vs. mittlere Nachweise und die Rundenzahl. Der irreführende Kommentar in `src/logic/config.ts` wurde präzisiert: Freigabe gilt ausschließlich für DEV; die globale technische Verwendung wird ausdrücklich benannt. Keine Zahlenwerte oder Laufzeitlogik geändert. Testlauf am 09.12.2026 erfolgreich.
- [x] Für jedes Arbeitspaket die betroffenen Dateien und technischen Abhängigkeiten ergänzt (siehe Datei-/Abhängigkeitsmatrix direkt unter diesem Epic).

**Datei- und Abhängigkeitsmatrix (Bestandsaufnahme, keine Änderungsliste):**

| Paket | Zentrale Dateien | Tests / Abhängigkeiten |
|---|---|---|
| DEV1 | `src/logic/verben.ts`, `src/logic/verbenDaten.ts`, `src/logic/tasks.ts`, `src/ui/TaskView.tsx` | `src/logic/verben.test.ts`, `src/logic/verbenBilder.test.ts`; Bildzuordnung in `src/logic/verbenBilder.ts` |
| DEV2 | `src/logic/verben.ts`, `src/logic/verbenDaten.ts`, `src/ui/TaskView.tsx` | `src/logic/verben.test.ts`; Lückensatz umgesetzt (Visual `luecke`) |
| DEV3 | `src/logic/verben.ts`, `src/logic/verbenDaten.ts`, `src/logic/tasks.ts`, `src/ui/TaskView.tsx`, `src/index.css` | `src/logic/verben.test.ts`; bestehendes Antwortmodell `woerter`, `onSubmit(index)` |
| Mathe D1–D5 | `src/logic/raumform.ts`, `src/ui/Figuren.tsx`, `src/ui/Visuals.tsx`, `src/logic/tasks.ts`, `src/logic/faecher/mathe.ts` | `src/logic/raumform.test.ts`, `src/logic/faecher.test.ts`; vorhandene SVG-Formen und Eingabearten `figuren`, `choice`, `number` |
| Gemeinsame Kompetenz-/Spielregeln | `src/logic/config.ts`, `src/logic/kompetenz.ts`, `src/logic/game.ts`, `src/logic/shop.ts` | `kompetenz.test.ts`, `lernfeld.test.ts`, `meilensteine.test.ts`, `shop.test.ts`, `golden.test.ts`; Reward-Regeln in `docs/REWARD_SYSTEM.md` |

**Prüfgrenze:** Die Code- und Dokumentationsprüfung erfolgte auf Branch `deutsch`. Nina hat DEV3 inzwischen visuell abgenommen; diese Abnahme ersetzt die zuvor offene DEV3-Sichtprüfung. Die manuelle Prüfung von DEV1 und DEV2 auf Smartphone-Hochformat sowie gegebenenfalls Tablet/Desktop steht noch aus. `npm test` (233/233), `tsc -b` und der Vercel-Produktionsbuild für Code-Commit d98e61d sind erfolgreich. Diese Nachweise ersetzen keine manuelle Sichtprüfung.

**Abnahmekriterien:**

- Der tatsächliche Ist-Zustand ist von geplanten Änderungen getrennt dokumentiert.
- Keine bestehende Lern- oder Belohnungslogik wird als Teil eines Designpakets unbeabsichtigt verändert.
- Die betroffenen Dateien und Tests sind bekannt.

### EPIC-01 – DEV3: Verb im Satz finden

**Status: Von Nina visuell abgenommen.** Implementierung und Satzdarstellung sind fertig; keine weitere Gestaltungsarbeit vorgesehen. Tablet/Desktop-Regression bleibt Teil der übergreifenden QA, nicht ein offener DEV3-Designauftrag.

**Priorität:** 1  
**Ziel:** Die bestehende Auswahl eines Wortes wird als natürlich lesbarer Satz statt als Raster einzelner Wortbuttons dargestellt.  
**Verantwortlich:** ChatGPT (UX), Claude Code (Implementierung).



**Bestandsaufnahme (Codeprüfung, 09.12.2026):**

- DEV1 nutzt das Visual bild mit Pergamenttafel. 19 von 20 freigegebenen Lernzielen sind aktiv bebildert; nur „tanzen“ fehlt als eindeutiges Motiv. Alle 31 gelieferten Bilddateien liegen im Repository. Die zwölf zurückgestellten Dateien sind bereits vorhanden; elf davon sind Zusatzvarianten, nicht fehlende Assets.
- DEV2 rendert einen Satz mit Lücke über LueckenSatz und das Visual luecke. Die Aufgabenaufforderung ist neutral; die Regel steht im Tipp bei Versuch 2. Das Lösungsbild füllt die Lücke mit der korrekten Form.
- DEV3 nutzt input.kind woerter und WoerterSatz: jedes Wort ist inline antippbar, genau ein Index ist korrekt, der Satzpunkt ist nicht antippbar. Nina hat die Darstellung visuell abgenommen.
- Gemeinsame Darstellung und Eingabemuster sind in docs/AUFGABEN_DESIGNSYSTEM.md dokumentiert; die Code-Zuordnung steht dort.
- Die automatisierten Tests prüfen Generatoren, Antwortlogik, Bildzuordnung, D1–D5 und die D2-Trefferflächen. Der aktuelle Lauf vom 09.12.2026: 233/233 bestanden; TypeScript und Vercel-Produktionsbuild für d98e61d erfolgreich.
- Wort- und Satzlisten sind weiterhin redaktionelle Entwürfe und noch nicht mit der konkreten Jo-Jo-Ausgabe abgeglichen. Dieser Abgleich ist gemäß DEC-013 für den aktuellen Start nicht blockierend.

**Prüfstatus nach Implementierung (09.12.2026):** Die DEV3-Komponente und Styles sind auf deutsch committet. Nina hat die Darstellung in ihrer Preview geprüft und mit „Super, fertig“ abgenommen. Die technische Pipeline ist im aktuellen Code-Stand zusätzlich durch 233/233 Tests, TypeScript und den READY-Vercel-Build für d98e61d belegt. DEV3 gilt aus Produktsicht als abgenommen. Eine separate Tablet/Desktop-Regression ist nicht dokumentiert und bleibt Teil der späteren Gesamt-QA.

**UX-Anforderungen:**

- Der Satz liest sich von links nach rechts als zusammenhängender Satz.
- Wörter behalten natürliche Abstände und Satzzeichen.
- Jedes Wort ist einzeln antippbar, ohne dass der Satz wie eine gewöhnliche Button-Matrix aussieht.
- Der ausgewählte Zustand ist eindeutig sichtbar und auch bei kleinen Smartphone-Displays gut bedienbar.
- Die Eingabe bleibt bei genau einem gesuchten Verb.
- Die Aufgabenstellung erklärt knapp, was zu tun ist; sie verrät nicht die Lösung.
- Hinweis und Rückmeldung bleiben getrennte, klar erkennbare Zustände.
- Der Satz bleibt auch bei Zeilenumbrüchen gut lesbar und die Wortreihenfolge bleibt eindeutig.
- Die Darstellung respektiert Touch-Bedienung, Fokus und zugängliche Beschriftungen.

**Festgelegtes Zielbild / Wireframe DEV3:**

```text
┌──────────────────────────────────────────────┐
│ Tippe das Verb im Satz an.                   │  Aufgabenprompt
├──────────────────────────────────────────────┤
│                                              │
│  Die   Schlange   zischt   im   Terrarium.    │  Satzkarte
│                ↑                             │
│       jedes Wort einzeln antippbar           │
│                                              │
└──────────────────────────────────────────────┘
```

**Verbindliche Interaktionsdetails für den Entwurf:**

- Der Satz steht in einer eigenen hellen Satzfläche, linksbündig und in gut lesbarer Schrift.
- Die Wörter werden als semantisch echte Buttons direkt im Textfluss gerendert (Inline-Flow), nicht als Flex- oder Grid-Karten. Zwischen den Wörtern bleibt normaler Wortabstand.
- Ein Wort bleibt als Einheit zusammen; Zeilenumbrüche erfolgen zwischen Wörtern. Die Satzreihenfolge bleibt erhalten.
- Der Punkt am Satzende wird als normaler, nicht antippbarer Satztext ergänzt. Der Antwortindex bezieht sich weiterhin ausschließlich auf das Wort.
- Die gesamte Wortfläche ist antippbar. Zielgröße mindestens 44 px in der Höhe; die Schrift bleibt deutlich größer als Fließtext.
- Neutraler Zustand: Textfarbe auf heller Fläche, keine dauerhaften Button-Hintergründe oder Schatten pro Wort.
- Fokuszustand: klarer, kontrastreicher Fokusrahmen für Tastaturbedienung.
- Aktivierung: das angetippte Wort wird direkt über das bestehende `onSubmit(index)` ausgewertet. Kein zusätzlicher „Prüfen“-Schritt und keine Mehrfachauswahl.
- Richtig/falsch und der zweite Versuch bleiben in der bestehenden Rückmelde- und Hinweislogik. Diese Logik wird in diesem Arbeitspaket nicht neu erfunden.
- Bei schmalen Viewports darf der Satz auf mehrere Zeilen umbrechen; einzelne Wörter dürfen nicht auseinandergerissen werden.

**Abgrenzung:** Die UX-Spezifikation ist umgesetzt und die Darstellung wurde von Nina visuell abgenommen. Tablet/Desktop-Regression bleibt Teil der übergreifenden QA.

**Arbeitsschritte:**

- [x] Bestehende `woerter`-Eingabe im Code untersucht: Antwort ist ein einzelner Wortindex; `WoerterSatz` rendert aktuell jedes Wort als `knopf gross` innerhalb der allgemeinen `.auswahl`-Flexbox.
- [x] DEV3-Darstellung in der laufenden App von Nina visuell geprüft und abgenommen.
- [x] Zielzustand als Wireframe und Interaktionskonzept festgelegt (siehe oben).
- [x] Inline-Verhalten für Wort, Leerraum, Satzzeichen, Umbruch und Auswahl definiert (siehe oben).
- [x] Verhalten bei Tipp auf falsches Wort und richtiges Verb festlegen: Jeder Wort-Tipp wird sofort mit seinem vorhandenen Index über `onSubmit(index)` ausgewertet; die bestehende Rückmeldung und der zweite Versuch bleiben unverändert.
- [x] Implementierung im vorhandenen Antwortmodell umsetzen; keine Mehrfachauswahl einführen. `WoerterSatz` rendert jetzt eine helle Satzkarte mit Inline-Wortbuttons; der abschließende Punkt ist nicht antippbarer Text.
- [x] Einen zusätzlichen Datentest ergänzen, der sicherstellt, dass Satzzeichen nicht Teil der antippbaren Wortdaten sind und der Zielwortindex gültig bleibt.
- [x] TypeScript-Prüfung und Vite-Produktionsbuild über Vercel Preview erfolgreich (Commit `dcfffabe`).
- [x] Automatisierte Tests ausgeführt: Beim ersten Lauf war ein Designsystem-Test rot (`.wort-im-satz` nutzte `padding: 2px 3px`). Behoben mit `padding: 0 var(--space-1)`. Danach `npm test` 214 von 214 bestanden, `tsc -b` ohne Fehler (nicht-visuelle Prüfung).
- [x] Smartphone-Darstellung von Nina visuell abgenommen.
- [ ] Separate Tablet/Desktop-Regression im Rahmen der Gesamt-QA prüfen.
- [ ] Screenshots und Dokumentation aktualisieren.

**Abnahmekriterien:**

- Ein Satz wird als zusammenhängender Text wahrgenommen, nicht als Wort-Raster.
- Das richtige Wort kann zuverlässig einzeln ausgewählt werden.
- Genau ein Zielwort ist pro Aufgabe korrekt.
- Falsche Auswahl, richtige Auswahl, Hinweis und Rückmeldung funktionieren.
- Keine Regression der bestehenden DEV3-Antwortprüfung.
- Build, TypeScript und relevante Tests erfolgreich.

**Explizit nicht Teil von DEV3:** Nomen, Adjektive oder andere Wortarten markieren; mehrere Wörter auswählen; Satzglieder bestimmen.

### EPIC-02 – DEV1: Verb erkennen mit Illustration

**Priorität:** 2  
**Ziel:** Die Aufgabe erhält eine Illustration, die eine Handlung klar zeigt und die Auswahl der passenden Verbform unterstützt.  
**Verantwortlich:** ChatGPT (Motivkonzept, Prompts, Assets), Claude Code (Asset-Einbindung und UI).

**Status:** 19/20 freigegebene Lernziele sind aktiv bebildert und technisch eingebunden. Die zwölf in der Assetliste „zurückgestellt“ genannten Dateien sind nicht fehlende Dateien: alle liegen bereits unter public/images/verben/ vor. Elf davon sind zusätzliche Varianten, die für die erste 20er-Serie nicht benötigt werden. Das einzige offene Lernziel ist „tanzen“; das vorhandene Tanz-/Sprungbild ist nicht eindeutig genug. Eine neue Produktion für dieses eine Motiv benötigt die vereinbarte Motiv-/Promptfreigabe. Die Nutzerbitte „zwölf fehlende Dateien“ ist mit diesem Inventar nicht deckungsgleich und muss vor einer unnötigen Doppelproduktion geklärt werden.

**UX- und Inhaltsanforderungen:**

- Das Bild zeigt eine klare, konkrete Handlung, nicht nur ein Tier oder Objekt.
- Die Handlung ist visuell eindeutig und passt zu genau einer passenden Verboption.
- Das Bild ersetzt nicht die eigentliche Wortauswahl; Optionen bleiben echte UI-Elemente.
- Bild und Wortauswahl sind auf Smartphone im Hochformat gut lesbar.
- Keine Schrift, Beschriftungen oder Antwortoptionen in das Bild rendern lassen.
- Kein dekorativer Hintergrund darf die Handlung verdecken oder mehrere Interpretationen erzeugen.
- Die Illustrationen folgen verbindlich der gemeinsamen Art Direction aus docs/DESIGN_SYSTEM.md: hochwertige stilisierte 3D-Fantasy-Spielgrafik, plastische Figuren, räumliche Tiefe, warme Lichtführung, konsistente Materialqualität und gezielte biolumineszente Akzente. Kein abweichender DEV1-Mini-Stil.
- Schlangen- und Reptilienbezug darf genutzt werden, sofern er das Lernziel unterstützt.
- Nico bleibt der zentrale, bereits implementierte Schlangenbegleiter und darf selbst Handlungen ausführen (z. B. „Die Schlange zischt“); menschliche Figuren dürfen andere Situationen darstellen (z. B. „Emma isst einen Apfel“).
- Junge und Mädchen kommen gleichwertig und vielfältig vor; Hauttöne, Haarstrukturen und Erscheinungsbilder variieren. Tätigkeiten werden nicht stereotyp nach Geschlecht verteilt.
- Nico muss seiner kanonischen Referenz und Schlangen-Anatomie entsprechen; Kinder sind Lernmotiv-Figuren, keine neuen Maskottchen oder Fachwelten.

**Prompt-Freigabe – Pflicht vor jeder Bildgenerierung:**

- [x] Vorhandene Motivliste übernehmen: 20 freigegebene Verben aus `docs/CHATGPT_PROMPTS_LERNBILDER.md` (12 Kinderhandlungen: lesen, schlafen, essen, weinen, lachen, tanzen, tragen, sitzen, niesen, frieren, schwitzen, schreiben; 8 Tierhandlungen: hüpfen/Frosch, summen/Biene, quaken/Frosch oder Ente, fliegen/Vogel, tauchen/Wal, piepsen/Küken, muhen/Kuh, blöken/Schaf).
- [x] Promptvorgaben übernehmen und an das verbindliche `docs/DESIGN_SYSTEM.md` angleichen: hochwertige stilisierte 3D-Fantasy-Spielgrafik, warme Lichtführung, räumliche Tiefe und gezielte biolumineszente Akzente; Einzelmotiv ohne Text, quadratisch 1024 × 1024.
- [x] Figurenentscheidung ergänzt: Der Junge aus der ersten Bildstudie bleibt als wiederkehrende Lernmotiv-Figur; ein Mädchen kommt gleichwertig hinzu. Die Figuren werden vielfältig und frei von stereotypen Zuordnungen gestaltet. Sie sind keine Maskottchen und verändern nicht Nicos Schlangenwelt.
- [x] Nina hat am 09.12.2026 ausdrücklich bestätigt, dass die hier dokumentierten Motivideen und Promptvorgaben freigegeben sind. Diese Freigabe ist in `docs/CHATGPT_PROMPTS_LERNBILDER.md` festgehalten.
- [ ] Fehlendes Produktionsmotiv „tanzen“ nach bestätigtem Einzelprompt erzeugen und auf Eindeutigkeit, Qualität und Stil-Konsistenz prüfen. Die elf vorhandenen Zusatzdateien werden nicht als fehlend behandelt.
- [x] Bestandsprüfung der 31 gelieferten Verb-WebP-Dateien abgeschlossen: 19 aktive Zuordnungen und zwölf zurückgestellte, aber physisch vorhandene Dateien. Die zurückgestellten Dateien sind nicht automatisch Produktionslücken.
- [ ] Das neue Tanzmotiv nach Erzeugung auf Eindeutigkeit, Qualität, Anatomie und Stil-Konsistenz prüfen.
- [ ] Freigegebene Einzelassets mit Dateinamen, Format, Abmessungen und Einsatzort dokumentieren.

**Implementierung und Prüfung:**

- [x] Visual `bild` im Aufgabensystem ergänzt (`tasks.ts`, `Visuals.tsx`: `VerbBildKarte`, `index.css`: `.pergament`). Implementiert, nicht visuell geprüft.
- [x] Bilddarstellung responsiv: Seitenverhältnis bleibt erhalten, Höhe der Tafel auf 38 % der Fensterhöhe begrenzt (`width: min(100%, 420px, calc(38dvh * 1.09))`), `object-fit: contain`. Nicht auf Smartphone geprüft.
- [x] Alternativtext je Bild hinterlegt (`verbenBilder.ts`). Er beschreibt die Szene, nennt aber das Verb nicht (Abschnitt 5.1); ein Test prüft das.
- [x] Tests für Asset-Zuordnung und Aufgabeninhalt ergänzt (`src/logic/verbenBilder.test.ts`, 7 Tests): Dateien vorhanden, jede Bilddatei zugeordnet, Verb in `VERBEN`, kein Nomen aus dem Bild als Option, alle Bilder und Tafeln kommen vor, gleiche Seed gleiches Bild.
- [x] Entscheidungen Nina (09.12.2026): DEV1 fragt nur Verben mit Bild (Vorschlag A aus Q-006); die Pergamenttafel wechselt je Aufgabe reproduzierbar (aus dem Rng gezogen); bei mehrdeutigen Motiven wird ein Verb festgelegt (tanzen, niesen, singen, schwimmen).
- [x] Aufgabentext von DEV1 bleibt „Welches Wort ist ein Verb?“ (Nina, 09.12.2026: Verb und Adjektiv müssen getrennt bleiben, der Satz aus 4b „sagt, was auf dem Bild passiert“ würde auch auf Adjektive passen und ist verworfen). Die Bildbeschreibung steht nur im Tipp.
- [x] Die vier mehrdeutigen Motive (tanzen, niesen, singen, schwimmen) sind von Nina bestätigt (09.12.2026).
- [x] Sechs Verben ergänzt, die nur über Bilder vorkommen (niesen, schwitzen, piepen, muhen, blöken, liegen); `VERBEN` bleibt die Hauptliste, `VERB_BILDER` bestimmt den DEV1-Pool.
- [ ] Pergamenttafel nur in DEV1 verwendet; Einsatz in DEV2 und DEV3 offen (Fläche der Tafel ist schmal, langer Satz müsste auf Smartphone geprüft werden).
- [ ] Smartphone-Sichtprüfung und Ladeverhalten prüfen (Bilder nur 302 Pixel breit, Wirkung auf hochauflösenden Displays offen).
- [x] TypeScript (`tsc -b`) und Tests (`npm test`, 233 von 233) erfolgreich am 09.12.2026. Vercel-Produktionsbuild für Code-Commit d98e61d war READY.

**Abnahmekriterien:**

- Das Motiv macht die gemeinte Handlung ohne zusätzliche Erklärung erkennbar.
- Bild und Aufgabe passen fachlich zusammen.
- Die richtige Antwort ist eindeutig; Distraktoren sind plausibel, aber nicht ebenfalls korrekt.
- Das Bild ist ein separates Asset und kein Screenshot.
- Die Promptfreigabe ist vor der Generierung dokumentiert.

### EPIC-03 – DEV2: Schreibweise im Lückensatz

**Status:** Implementiert. Die Lückensatz-Visualisierung, Satzkarte, unterstrichene Lücke und das gefüllte Lösungsbild sind im gemeinsamen Visual-Renderer eingebunden. Der bestehende ruhige Stil ist für das Lernziel ausreichend; keine zusätzliche Dekoration wird ohne sichtbaren Mehrwert ergänzt. Manuelle Sichtprüfung bleibt offen.

**Priorität:** 3  
**Inhaltsstatus:** Satz- und Wortlisten bleiben ein redaktioneller Entwurf; die Implementierung ist vorhanden. 
**Ziel:** Die bisherige isolierte Auswahl zur Groß-/Kleinschreibung wird als Satzlücke mit Antwortoptionen umgesetzt.  
**Verantwortlich:** ChatGPT (Aufgaben- und UX-Konzept), Claude Code (Implementierung).

**UX-Anforderungen:**

- Ein kurzer, natürlicher Satz enthält eine Lücke an der Stelle des Zielworts.
- Das Kind wählt die passende Schreibweise aus klaren Optionen.
- Beispielstruktur: „Der Gecko ___ auf den Ast.“ mit den Optionen „klettert“ / „Klettert“.
- Die Lücke liegt im Satzinneren, sodass die Groß-/Kleinschreibung nicht nur durch Satzanfang oder Satzzeichen vorgegeben ist.
- Der Aufgabentext bleibt neutral und knapp.
- Keine in den Aufgabentext eingebettete Erklärung wie „Das Wort ist ein Verb“.
- Ein separater Hinweis erscheint nur bei Bedarf und wiederholt nicht die Aufgabenstellung.
- Sätze müssen grammatisch korrekt und inhaltlich eindeutig sein.
- Fälle, in denen beide Schreibweisen je nach Kontext korrekt sein könnten, werden ausgeschlossen.
- Antwortoptionen bleiben echte UI-Elemente.

**Arbeitsschritte:**

- [x] Bestehende DEV2-Daten und Aufgabenlogik geprüft (isolierte Wortauswahl, Erklärung im Aufgabentext auf Stufe 1).
- [x] Lückensatz-Darstellung und neutrale Aufgabenformulierung umgesetzt: Der Aufgabentext lautet "Welche Schreibweise passt in die Lücke?", die Lücke zeigt `LueckenSatz` (neues Visual `luecke` in `tasks.ts`, `ui/Visuals.tsx`, Stil `.luecke` in `index.css`). Im Lösungsbild steht das Lösungswort in der Lücke.
- [x] Regeln für eindeutige Satzkontexte umgesetzt und per Test gesichert: Die Lücke liegt nie am Satzanfang, Eigennamen sind nie die Lücke, leicht fragt nur Verben (klein), ab mittel kann auch ein Nomen (groß) fehlen. Pro Aufgabe sind genau zwei Optionen (richtige Schreibweise und dasselbe Wort mit vertauschtem Anfangsbuchstaben), genau eine ist richtig.
- [x] Satz- und Wortlisten redaktionell geprüft (Claude, 09.12.2026, Abschnitt 4f, keine Korrektur nötig). Die Sätze stammen aus den DEV3-Daten (eigene Entwürfe); fachliche Freigabe durch Nina und Abgleich mit dem Jo-Jo-Material stehen aus.
- [x] Hinweis überarbeitet: Die Regel steht nur im Tipp (zweiter Versuch), der Aufgabentext erklärt nichts (Test `DEV2: Der Aufgabentext erklärt nichts ...`).
- [x] Tests für richtige/falsche Schreibweise, Lücke, Namen und Stufen ergänzt (`src/logic/verben.test.ts`).
- [ ] Prüfen, dass Tipp/Hinweis und Rückmeldung nach der Antwort in der laufenden App nicht doppelt informieren.
- [ ] Smartphone-Sichtprüfung durchführen (Lücke, Optionen, Lösungsbild).
- [ ] Screens aktualisieren.

**Abnahmekriterien:**

- Das Kind versteht die Aufgabe ohne eingebettete Lösungserklärung.
- Pro Lückensatz gibt es genau eine richtige Option.
- Die Groß-/Kleinschreibung ist aus dem Satzkontext eindeutig.
- Der separate Hinweis ist hilfreich, aber nicht redundant.
- Tests, TypeScript und Build erfolgreich.

### EPIC-04 – Mathe D1–D5: Visuelle Aufgaben gestalten

**Priorität:** 4  
**Ziel:** Die fünf bestehenden Aufgabentypen des Lernfelds „Raum und Form“ erhalten eine klare, konsistente und kindgerechte visuelle Darstellung.  
**Verantwortlich:** ChatGPT (Visual-Konzept und Prompts), Claude Code (Integration).

**Übergreifende Anforderungen:**

- Mathematische Objekte sind geometrisch korrekt und eindeutig.
- Lernstimuli bleiben neutral und klar; Fantasy-Atmosphäre darf die Erkennbarkeit nicht beeinträchtigen.
- Keine unnötigen Dekorationen, die als mathematische Merkmale missverstanden werden können.
- Kontrast, Perspektive und Größenverhältnisse unterstützen die Aufgabe.
- Für die fünf Aufgabentypen gilt ein konsistenter Mini-Stil.
- Vor jeder erforderlichen Bildgenerierung werden Motiv und Prompt-Stichpunkte Nina vorgelegt.

**D1 – Formen erkennen**

- [x] Ebene Formen als eigene SVG-Figuren implementiert und im Aufgabenrenderer eingebunden.
- [x] Generator und Antwortauswahl mit Tests abgesichert.
- [ ] Visuell prüfen, ob alle Varianten ohne perspektivische Verzerrung und mit klaren Unterscheidungsmerkmalen erscheinen.

**D2 – Ecken und Seiten zählen**

- [x] Figur und Zählhilfe implementiert: interaktive SVG-Trefferflächen für Ecken/Seiten, Markierungszustand und Zähler „X von N“.
- [x] Zählhilfe ist tatsächlich eingebunden: TaskView übergibt sie nur bei Versuch 2 (nach einem ersten Fehlversuch) und abhängig vom Prompt für Ecken oder Seiten; die Antwort bleibt im Zahlenfeld.
- [x] Mindestfigurhöhe und Trefferflächen sind über ZAEHLHILFE_MASSE zentral definiert; automatisierte Größen-/Regeltests vorhanden.
- [ ] Sicht- und Touch-Prüfung am Smartphone durchführen. Nina hat die Zählhilfe bisher noch nicht bewusst gesehen; sie ist nicht in der ersten Aufgabenansicht sichtbar.

**D3 – Körper erkennen**

- [x] Kugel, Würfel und Quader als SVG-Visuals und Auswahlkarten implementiert und eingebunden.
- [x] Verdeckte Kanten werden nur im Tipp des zweiten Versuchs bzw. im Lösungsbild ergänzt.
- [x] Generator- und Antwortlogiktests vorhanden.
- [ ] Silhouette, Perspektive und Flächenkontrast visuell prüfen.

**D4 – Flächen, Ecken und Kanten**

- [x] Würfel-/Quaderdarstellung, sichtbare und verdeckte Kanten implementiert; verdeckte Kanten sind gestrichelt und erscheinen nur im Tipp des zweiten Versuchs sowie im Lösungsbild.
- [x] Im Lösungsbild der Ecken-Aufgabe werden alle acht Ecken markiert.
- [x] Aufgabengenerator und Zahlenwerte je Stufe durch Tests abgesichert.
- [ ] Visuell prüfen, dass Linien und Markierungen nicht als zusätzliche Flächen/Kanten missverstanden werden.

**D5 – Links, rechts und zwischen**

- [x] Figurenreihe und Antwortoptionen implementiert; die Perspektive ist aus Sicht des Kindes vor dem Bildschirm definiert.
- [x] „Zwischen“ nutzt zwei Bezugspunkte; die Tests sichern die eindeutige Position und Antwort ab.
- [x] Knifflige Aufgaben enthalten eines der freigegebenen Verwechslungspaare (Kreis/Kugel, Quadrat/Würfel oder Quadrat/Quader); Test vorhanden.
- [ ] Visuell prüfen, dass Reihenfolge, Abstände und räumliche Beziehungen auf schmalen Viewports eindeutig bleiben.

**Gemeinsame Abnahmekriterien D1–D5:**

- Jede Aufgabe prüft den vorgesehenen mathematischen Inhalt und nichts unbeabsichtigt anderes.
- Die Darstellung ist auf Smartphone gut erkennbar.
- Es gibt keine fachlich falschen oder mehrdeutigen Visuals.
- Alle fünf Typen sind in leicht, mittel und knifflig mit korrekten Stimuli abgedeckt.
- Tests, TypeScript, Build und visuelle Prüfung erfolgreich.

### EPIC-05 – Wiederverwendbares Aufgaben-Designsystem konsolidieren

**Status: Dokumentiert und gegen den Code abgeglichen (09.12.2026).** Das kanonische Dokument docs/AUFGABEN_DESIGNSYSTEM.md beschreibt gemeinsame Struktur, Stimuli, Eingabemuster, Zustände, Responsive-Regeln und die bewussten fachlichen Unterschiede. Die vorhandenen gemeinsamen Komponenten/CSS-Bausteine wurden zugeordnet; eine unnötige generische Code-Abstraktion wurde bewusst nicht eingeführt. Finale Screenshot-QA bleibt in EPIC-06.

**Priorität:** 5  
**Ziel:** Die in DEV1–DEV3 und D1–D5 bewährten Interaktionsmuster in einem gemeinsamen Designsystem dokumentieren, statt für jede Aufgabe eine Sonderlösung zu bauen.  
**Verantwortlich:** ChatGPT (UX-System), Claude Code (Komponentenabgleich).

**Zu dokumentierende Muster:**

- Aufgabenüberschrift und knappe Handlungsaufforderung.
- Visueller Stimulus: Illustration, geometrisches Objekt, Satz oder Zahlendarstellung.
- Antwortmuster: Auswahl, Inline-Wortauswahl, Lückensatz und weitere bereits vorhandene Eingabearten.
- Zustände: neutral, fokussiert, ausgewählt, richtig, falsch und deaktiviert.
- Hinweisbereich: getrennt vom Prompt, nur bei Bedarf, ohne redundante Erklärung.
- Rückmeldung nach Antwort und Übergang zur nächsten Aufgabe.
- Schwierigkeitshinweis und Fortschrittsdarstellung.
- Responsive Verhalten und Touch-Zielgrößen.
- Lesbarkeit, Kontrast, Fokus und Reduced Motion.

**Leitprinzip:** Wiederverwendbare Interaktionsregeln bedeuten nicht, dass alle Lernfelder gleich aussehen müssen. Ein Lernfeld kann einen eigenen konsistenten Mini-Stil haben (z. B. eine Bildsprache für Verben oder eine zurückhaltende Sternbild-/Formensprache für Geometrie), solange die Interaktion verständlich und die mathematische bzw. sprachliche Aussage eindeutig bleibt.

**Arbeitsschritte:**

- [x] Gemeinsame Muster aus den abgeschlossenen DEV- und D-Aufgaben extrahieren.
- [x] Komponenten- und Zustandsmatrix dokumentieren.
- [x] Designsystem-Regeln und Beispiele aktualisieren.
- [x] Prüfen, welche Muster tatsächlich wiederverwendet werden und welche bewusst fachbezogen bleiben.
- [x] Keine unnötige Abstraktion oder generische Komponentenarchitektur einführen.
- [x] Dokumentation gegen den realen Code und die tatsächlich vorhandenen Komponenten abgleichen.
- [ ] Finale Screenshots und visuelle Gesamt-QA sind separat in EPIC-06 offen.

**Abnahmekriterien:**

- Die wiederverwendbaren Muster sind dokumentiert und im Code nachvollziehbar.
- Fachbezogene Mini-Stile bleiben möglich.
- Keine Aufgabe benötigt ohne sachlichen Grund eine eigene, abweichende Bedienlogik.
- Design-Dokumentation und Implementierung stimmen überein.

### EPIC-06 – Asset-Produktion, Integration und Gesamt-QA

**Priorität:** 6  
**Ziel:** Freigegebene Visuals als eigenständige, produktionsfähige Assets integrieren und die gesamte Aufgabenstrecke prüfen.  
**Verantwortlich:** ChatGPT (Art Direction/Assets), Claude Code (Integration/Optimierung), Nina (Abnahme).

**Arbeitsschritte:**

- [ ] Freigegebene Prompt-Ideen und finale Motive im Asset-Katalog dokumentieren.
- [ ] Einzelassets mit stabilen Dateinamen und eindeutiger Verwendung ablegen.
- [ ] Transparenz, Zuschnitt, Auflösung, Dateigröße und Format prüfen.
- [ ] Bilder für die tatsächlichen UI-Flächen optimieren.
- [ ] Ladeverhalten und Layout-Stabilität prüfen.
- [ ] DEV1–DEV3 und D1–D5 in echten App-Ansichten kontrollieren.
- [ ] Smartphone-Hochformat auf kleinen und großen Viewports prüfen.
- [ ] Tablet und Desktop prüfen.
- [ ] Touch, Tastaturfokus und Reduced Motion prüfen.
- [ ] Lernabläufe und bestehende Spielstände auf Regressionen prüfen.
- [ ] Finale Screenshots und Prüfergebnisse dokumentieren.
- [ ] Offene Punkte und bekannte Einschränkungen ausdrücklich festhalten.

**Abnahmekriterien:**

- Alle freigegebenen Assets sind einzeln eingebunden und im Asset-Katalog dokumentiert.
- Die Aufgaben sind fachlich korrekt, lesbar und visuell konsistent.
- Es gibt keine unbeabsichtigten Änderungen an Belohnungs- oder Speicherlogik.
- Automatisierte und manuelle Prüfungen sind dokumentiert.
- Nina kann die fertigen Aufgaben in der Preview abnehmen.

---

## 4a. Offene Fragen und To-dos (Stand 09.12.2026)

Dieser Abschnitt sammelt, was Claude Code nicht allein entscheiden darf oder noch nicht prüfen konnte. Erledigte Punkte werden hier abgehakt, die Entscheidung wird in Abschnitt 2 als DEC-Eintrag übernommen.

### An ChatGPT (UX/Creative Direction)

| ID | Frage | Betrifft | Status |
|---|---|---|---|
| Q-001 | Sind gestrichelte verdeckte Kanten bei Würfel und Quader in D4 die gewünschte Darstellung? Alternativen: durchgezogene Kanten, Transparenz-Ansicht, Ecken-Markierungen. | EPIC-04 D4 | Entschieden (Nina, 09.12.2026): sichtbare Linien durchgezogen, verdeckte Kanten gestrichelt, gestrichelt erst bei Hinweisanfrage (Tipp). Umgesetzt, nicht verifiziert. |
| Q-002 | Sollen die verdeckten Kanten auch in D3 (Körper erkennen) erscheinen oder nur in D4? Aktuell nur D4. | EPIC-04 D3/D4 | Entschieden: ebenfalls erst bei Hinweisanfrage, gilt für D3 und D4. Umgesetzt (Tipp im zweiten Versuch und Lösungsbild), nicht verifiziert. |
| Q-003 | Soll die Lösung von D4 (Lösungsbild nach falscher Antwort) die Ecken oder Kanten farbig oder nummeriert markieren? Aktuell nur das Bild ohne Markierung. | EPIC-04 D4 | Entschieden: ja, wenn ohne großen Aufwand. Umgesetzt für D4: Lösungsbild zeigt verdeckte Kanten gestrichelt, bei der Frage nach Ecken sind alle acht Ecken markiert. Kanten und Flächen werden nicht nummeriert. Nicht verifiziert. |
| Q-004 | D2 zeigt die Figur ohne Markierungen. Soll ein optionaler Zählhilfe-Modus eingeplant werden? | EPIC-04 D2 | Entschieden: ja. Die Zählhilfe erscheint nur im Tipp (zweiter Versuch). Eck-Trefferflächen haben mindestens 44 px Durchmesser, Seiten-Trefferflächen mindestens 44 px Breite; die Figur ist dafür mindestens 112 px hoch. Der Zähler zeigt „X von N“. Die Antwort bleibt im Zahlenfeld. Automatisierte Größenprüfung ergänzt; echte Touch-Prüfung auf dem Smartphone steht noch aus. |
| Q-005 | D5 zeigt Kreis und Kugel in derselben Auswahlmenge. Ist das für Klasse 2 eindeutig genug, oder sollen 2D- und 3D-Figuren in D5 nicht gemischt werden? | EPIC-04 D5 | Entschieden: Verwechslungspaare gehören in D5. Umgesetzt für knifflig: die Reihe enthält immer Kreis+Kugel, Quadrat+Würfel oder Quadrat+Quader (Test ergänzt). Leicht und mittel bleiben zufällig und können solche Paare enthalten. Nicht verifiziert. |
| Q-006 | DEV1: Freigabe der Motivliste in Abschnitt 4b (Auswahl, Anzahl, Stil) vor jeder Bildgenerierung. | EPIC-02 | Entschieden: Maßgeblich ist die freigegebene 20er-Liste aus `CHATGPT_PROMPTS_LERNBILDER.md` §8.1. Aktuell sind 19 Motive aktiv. V06 „tanzen“ bleibt offen, weil `a_06_tanzenHuepfen_junge.webp` eher einen Sprung als einen Tanz zeigt; das Bild wird nicht verwendet und ein Ersatz erst nach Ninas Promptfreigabe generiert. V13 nutzt `b_09` als „hüpfen“, V16 `b_05` als „fliegen“, V17 als „tauchen“, V18 als „piepsen“. Zwölf Dateien bleiben zurückgestellt. |
| Q-007 | DEV2: redaktionelle Prüfung der Satz- und Wortlisten (Entwurf in `verbenDaten.ts`). | EPIC-03 | Entschieden: umsetzen. Redaktionelle Prüfung durch Claude durchgeführt, Ergebnis in Abschnitt 4f. Fachliche Freigabe durch Nina und Abgleich mit dem Jo-Jo-Material bleiben offen. |
| Q-008 | DEV2/DEV3: Soll ein Satz mit Eigenname am Satzanfang (z. B. „Mia ...") in DEV3 weiter vorkommen, obwohl Großschreibung dort kein Verbhinweis sein darf? | EPIC-01 | Entschieden (Nina, 09.12.2026): Die Sätze mit Eigennamen am Anfang bleiben drin. Keine Änderung am Code. |
| Q-009 | Auswahl und Inline-Wortauswahl werten sofort beim Tippen aus, Figurenkarten und Ziffernblock haben einen Prüfen-Schritt. Bleibt das fachbezogen oder soll vereinheitlicht werden (Abschnitt 4d)? | EPIC-05 | Entschieden: kann so bleiben. Die unterschiedlichen Muster (sofortige Auswertung bzw. Prüfen-Schritt) bleiben fachbezogen bestehen. |

### An Nina (Product Owner)

| ID | Frage | Status |
|---|---|---|
| Q-101 | Titel und Ausgabe des Jo-Jo-Materials nachreichen (DEC-013), damit Wort- und Satzlisten abgeglichen werden können. | Offen |
| Q-102 | Abnahme der Preview auf dem Smartphone für DEV2, DEV3 und D4. | Offen |
| Q-103 | Soll `deutsch` mit den bisher uncommitteten Änderungen jetzt committet werden? | Entschieden (Nina, 09.12.2026): Umsetzung und Commits direkt auf `deutsch` freigegeben. Kein Merge nach `main`. |

### Technische To-dos (Claude Code)

- [ ] Produktionsbuild lokal oder per Vercel-Preview für die Änderungen vom 09.12.2026 (DEV2 Lückensatz, D4 verdeckte Kanten). In der Sandbox ist `vite build` nicht lauffähig (fehlende native Bindung); `npm test` (221 von 221) und `tsc -b` sind erfolgreich. Der Produktionsbuild gilt für alle Änderungen nach Commit `0ac5a45`, nicht nur für DEV2 und D4.
- [ ] Sichtprüfung Smartphone-Hochformat für DEV2, DEV3 und D4 (benötigt laufende Preview).
- [ ] Mathe D1–D5 und DEV1–DEV3: Regression-Baseline und Bestandsinventur abschließen (EPIC-00). Stand: Code-Inventur und Baseline in Abschnitt 4c dokumentiert; Sichtprüfung offen (Checkliste in 4e).
- [x] Test ergänzen, der die Zahlen der Mathe-Aufgaben absichert (erledigt 09.12.2026: D1 Prompt gegen Karte, D2 Ecken und Seiten, D3 Körper gegen Beschreibung, D4 6/8/12 je Stufe, Eingabeart je Typ und Stufe stabil). Nicht abgedeckt: die Geometrie der SVG-Punkte selbst (Viereck konvex), da `Figuren.tsx` im Node-Testlauf nicht ladbar ist; per Handrechnung geprüft, nicht automatisiert.
- [x] Asset-Einbindung für DEV1: 31 Dateien vorhanden; 19 eindeutige Motive aktiv, 12 Dateien zurückgestellt. V06 „tanzen“ ist als fehlendes Bildziel dokumentiert (09.12.2026). (Visual `bild`, Alt-Text, Zuordnung, Tests); offen bleibt die Sichtprüfung. Platzhalterbilder gibt es nicht, es sind die von Nina gelieferten Bilder.
- [ ] D3/D4 in `docs/DESIGN_SYSTEM.md` und `FEATURES.md` nachführen (Q-001 bis Q-004 sind entschieden; Eintrag erst nach Abnahme der Sichtprüfung).

---

## 4b. DEV1: Motivliste als Entwurf (Prompt-Freigabegate, nichts generiert)

**Status:** Entwurf zur Prüfung durch Nina und ChatGPT. Es wurde kein Bild erzeugt (Abschnitt 1.5). Auswahlkriterium: Das Verb ist als einzelne Handlung eindeutig abbildbar, und ähnliche Verben (laufen, hüpfen, springen) stehen nicht zusammen in einer Aufgabe.

**Gemeinsame Vorgaben für alle Motive (Vorschlag):**

- Format: quadratisch, Einzelasset, später als WebP abgelegt; Hintergrund ruhig, nicht handlungsrelevant.
- Perspektive: Seitenansicht, Figur vollständig sichtbar, Handlung im Mittelpunkt.
- Stil: ein einheitlicher Mini-Stil für DEV1, freundliche flache Illustration mit klarer Kontur, passend zur Schlangenwelt, aber ohne neon-giftigen Glow.
- Ausschlüsse: keine Schrift, keine Zahlen, keine Antwortoptionen, keine zweite erkennbare Handlung, keine Personen mit Gesicht in Nahaufnahme, keine Elemente, die ein Distraktor-Verb ebenfalls beschreiben könnte.

| Nr. | Verb | Motiv und Handlung | Lernziel | Mögliche Verwechslung, die ausgeschlossen werden muss |
|---|---|---|---|---|
| M1 | schlafen | Schlange eingerollt mit geschlossenen Augen, ruhige Haltung, Mond im Hintergrund (kein „Z“ oder anderer Text im Bild) | Verb als Tätigkeit erkennen | „liegen“, „sitzen“ |
| M2 | schwimmen | Schlange im Wasser, Kopf über der Wasseroberfläche, Wellenlinien | Verb erkennen | „baden“ (nur im Teich, ohne Badewanne und Badesachen darstellen) |
| M3 | klettern | Gecko an einem Ast, eine Pfote greift nach oben | Verb erkennen | „laufen“, „sitzen“ |
| M4 | fliegen | Vogel im Flug mit ausgebreiteten Flügeln vor Himmel | Verb erkennen | „springen“, „hüpfen“ |
| M5 | lesen | Kind oder Schlange mit offenem Buch, Blick aufs Buch | Verb erkennen | „schreiben“ (kein Stift im Bild) |
| M6 | essen | Schlange mit Apfel oder Maus vor dem Maul, Mund geöffnet | Verb erkennen | „trinken“ (kein Glas, keine Flüssigkeit) |
| M7 | singen | Frosch mit offenem Maul und Notensymbolen (keine Buchstaben) | Verb erkennen | „quaken“ (daher nur eines der beiden Verben in der Aufgabe verwenden) |
| M8 | tanzen | Zwei Figuren in Drehbewegung auf einer Wiese | Verb erkennen | „springen“, „hüpfen“ |

**Brainstorm (Q-006, Nina: Claude brainstormt, ChatGPT setzt um; Stand 09.12.2026).** Alles Vorschläge, nichts davon ist freigegeben oder generiert.

*Weitere Motive für einen Pool von 14 bis 16 Bildern:*

| Verb | Motividee | Hinweis zur Eindeutigkeit |
|---|---|---|
| malen | Kind oder Gecko mit Pinsel vor einer Staffelei | Pinsel in der Hand, Farbe sichtbar; kein Buch oder Stift im Bild (sonst „schreiben“) |
| trinken | Schildkröte oder Schlange am Wassernapf, Kopf gesenkt | Kein Essen im Bild (sonst „essen“) |
| laufen | Kind rennt mit schwingenden Armen, beide Füße nie gleichzeitig am Boden | Kein Hindernis (sonst „springen“) |
| springen | Frosch in der Luft über einem Stein | Deutlich vom Boden gelöst, kein Wasser (sonst „schwimmen“) |
| summen | Biene im Flug mit kleinen Notensymbolen | Nur eines von „summen“ und „singen“ im Pool, sonst Verwechslung |
| lachen | Kind mit offenem Mund und zusammengekniffenen Augen, Tränen der Freude vermeiden | Nicht mit „weinen“ vermischbar halten (keine Tränen) |
| häuten | Schlange neben ihrer abgestreiften, blassen Haut | Haut klar als leere Hülle erkennbar |
| baden | Kind in der Badewanne mit Schaum | Nicht gleichzeitig „schwimmen“ im Pool, sonst Verwechslung |

*Verwechslungsgruppen, aus denen höchstens ein Verb im Bildpool stehen sollte:* laufen, springen, hüpfen; singen, summen, quaken; essen, trinken; schwimmen, baden; lesen, schreiben, malen. Das gilt vor allem, falls später Verben als Distraktoren genutzt werden.

*Konzeptfrage (an ChatGPT):* DEV1 stellt heute die Frage „Welches Wort ist ein Verb?“ mit einem Verb und Nomen bzw. kleinen Wörtern als Optionen. Mit einem Bild muss der Aufgabentext festgelegt werden, zum Beispiel „Welches Wort sagt, was auf dem Bild passiert?“. Wichtig: Steht das Tier auch als Nomen in den Optionen (z. B. „Frosch“), beschreibt es ebenfalls das Bild. Vorschlag: Nomen-Distraktoren nie aus dem Bildmotiv ziehen.

*Verben ohne eindeutiges Bild (zischen, züngeln, weinen, frieren, rufen ...):* Vorschlag A: DEV1 zieht nur aus Verben mit Bild (eigener Pool), die übrigen Verben bleiben in DEV2 und DEV3 in Sätzen. Vorschlag B: In knifflig gibt es Aufgaben ohne Bild. Vorschlag A ist technisch einfacher und vermeidet gemischte Darstellung; die Entscheidung liegt bei ChatGPT und Nina.

*Prompt-Vorlage (zur Freigabe, nicht ausgeführt):* Motiv in einem Satz; Handlung als einzelne Pose; Seitenansicht, Figur vollständig; quadratisch; ruhiger einfarbiger heller Hintergrund; freundliche Kontur, wenige flache Farben; keine Schrift, Zahlen oder Zusatzobjekte, die ein anderes Verb nahelegen.

*Technische Übergabe an ChatGPT für spätere Integration:* Dateien als eigenständige WebP-Einzelassets, quadratisch (Vorschlag 512 mal 512 Pixel), Dateigröße möglichst unter 60 kB, Namen nach dem Schema `verb-<grundform>.webp` unter `public/images/verben/`. Claude Code integriert und ergänzt Alt-Text und Test auf vollständige Zuordnung, sobald freigegebene Dateien vorliegen.

**Offene Punkte zur Motivliste:**

- Motive sind Vorschläge; Anzahl und Auswahl entscheidet Nina bzw. ChatGPT (Q-006).
- Verben ohne eindeutiges Bild (zischen, züngeln, häuten, weinen im Detail) bleiben in DEV1 zunächst ohne Illustration oder werden nur im Bild mit sehr klarer Handlung aufgenommen. Das Verhalten für Verben ohne Bild muss vorab festgelegt werden, damit keine Aufgabe ohne Bild neben solchen mit Bild steht.
- Der Lernumfang bleibt: genau ein Verb unter den Optionen (DEC-003, `genDEV1`).
- Nach Freigabe: Dateinamen, Abmessungen und Einsatzort werden im Asset-Katalog (`docs/PHASE2_ASSETKATALOG.md`) dokumentiert.

## 4c. Bestandsinventur (Codestand 09.12.2026, keine Sichtprüfung)

**Regression-Baseline:** Aktueller Lauf nach den DEV1- und D2-Korrekturen: `npm test` 233 von 233 bestanden, `npm run build` (inkl. `tsc -b` und `vite build`) erfolgreich. Golden-Test (`golden.test.ts`, Fixture `golden.fixture.json`) deckt Aufgabenlisten für Mix-, Knobel-, Buch- und Themenrunden ab; D und DEV sind nicht im Mix.

**Bildassets (`public/images`):** Logo (`logo.webp`, `logo/`), Schlangen-Stufen und Gefühlszustände (`snake/app`), Shop-Objekte (`snake/app/shop`) sowie Aufgabenbilder. DEV1 hat 31 gelieferte Verb-WebP und vier Pergamenttafeln; 19 eindeutige Motive sind aktiv, zwölf Dateien zurückgestellt. Das Lernziel „tanzen“ bleibt ohne Bild, weil das vorhandene Jungenmotiv eher einen Sprung zeigt. DEV2/DEV3 nutzen Text-UI; Geometrie wird als SVG-Komponente (`src/ui/Figuren.tsx`) gezeichnet.

**Betroffene Dateien je Arbeitspaket:**

| Paket | Logik | Darstellung | Tests |
|---|---|---|---|
| EPIC-01 DEV3 | `verben.ts`, `verbenDaten.ts` | `TaskView.tsx` (`WoerterSatz`), `index.css` (`.satzkarte`, `.satztext`, `.wort-im-satz`) | `verben.test.ts`, `designSystem.test.ts` |
| EPIC-02 DEV1 | `verben.ts`, `verbenDaten.ts`, `verbenBilder.ts` | `Visuals.tsx` (`bild`), `index.css` (`.pergament`, `.verbbild`) | `verben.test.ts`, `verbenBilder.test.ts` |
| EPIC-03 DEV2 | `verben.ts`, `tasks.ts` (Visual `luecke`) | `Visuals.tsx` (`LueckenSatz`), `index.css` (`.luecke`) | `verben.test.ts` |
| EPIC-04 D1–D5 | `raumform.ts` | `Figuren.tsx`, `Visuals.tsx`, `TaskView.tsx` (`FigurenKarten`), `index.css` (`.figur*`) | `raumform.test.ts` |
| EPIC-05 Designsystem | | `docs/DESIGN_SYSTEM.md` | `designSystem.test.ts` |

## 4d. Zustandsmatrix der Aufgabenmuster (Ist-Stand aus dem Code)

| Muster | Komponente | Genutzt von | Antwortart | Ausgewählt | Deaktiviert |
|---|---|---|---|---|---|
| Auswahlknöpfe | `Auswahl` (`.auswahl`, `.knopf.gross`) | DEV1, DEV2, D3 (leicht, mittel), D5 | `choice`, sofortige Auswertung beim Tippen | kein eigener Zustand, Antwort wird sofort abgegeben | nein |
| Figurenkarten | `FigurenKarten` (`.figurenkarte`) | D1, D3 (knifflig) | `figuren`, Auswahl und dann Prüfen | `.gewaehlt` mit dickerer Kontur und Haken (nicht nur Farbe) | Prüfen-Knopf ohne Auswahl |
| Ziffernblock | `Ziffernblock` | D2, D4 | `number`, Eingabe und dann Prüfen | aktives Feld `.anzeige.aktiv` | Prüfen-Knopf ohne Eingabe |
| Inline-Satz | `WoerterSatz` (`.wort-im-satz`) | DEV3 | `woerter`, sofortige Auswertung beim Tippen | kein eigener Zustand | nein |
| Lückensatz | `LueckenSatz` (`.luecke`) plus `Auswahl` | DEV2 | `choice` | Lücke gefüllt im Lösungsbild (`.luecke.gefuellt`) | nein |
| Tipp | `.hinweis` in `TaskView` | alle Typen | erscheint nur im zweiten Versuch (`attempt === 2`) | | |
| Tipp-Zusätze in Mathe D | `FigurenReihe` (`verdeckt`, `zaehlhilfe`) | D2 (Zählhilfe), D3 und D4 (gestrichelte verdeckte Kanten) | nur im Tipp (zweiter Versuch) | D2: markierte Ecken bzw. Seiten (`.zaehl-punkt.markiert`, `.zaehl-seite.markiert`) | |
| Lösungsbild | `LoesungsBild` in `Visuals.tsx` | Aufgaben mit Zahlen- oder Figurenvisual | | | |

**Noch nicht geprüft:** Richtig-/Falsch-Rückmeldung und Übergang zur nächsten Aufgabe (liegen in `Round.tsx`), Fokuszustand der Wort-Buttons, Reduced-Motion-Verhalten der neuen Elemente (global gilt `prefers-reduced-motion` in `index.css`). Diese Zeilen vor der Konsolidierung in EPIC-05 ergänzen.

**Auffälligkeit zur Prüfung (Q-009, an ChatGPT):** Auswahl und Inline-Wortauswahl werten sofort beim Tippen aus, Figurenkarten und Ziffernblock haben einen Prüfen-Schritt. Beide Muster sind bewusst vorhanden; EPIC-05 muss festlegen, ob das fachbezogen bleibt oder vereinheitlicht werden soll.

## 4e. Checkliste Sichtprüfung (Smartphone-Hochformat)

Zu prüfen in der Vercel-Preview, mindestens bei 360 px und 390 px Breite, danach Tablet und Desktop. Ergebnis je Zeile mit Datum und Prüfer eintragen.

| Aufgabe | Standard | Auswahl | Richtig | Falsch + Tipp | Lösungsbild | Fokus (Tastatur) |
|---|---|---|---|---|---|---|
| DEV1 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| DEV2 (Lücke, Optionen) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| DEV3 (Satz, Umbruch bei langen Sätzen) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| D1 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| D2 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| D3 (leicht, mittel, knifflig) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| D4 (verdeckte Kanten gut erkennbar, Strichstärke) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| D5 (fünf Figuren in einer Zeile) | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

Zusätzlich prüfen: Tipp wiederholt nicht den Aufgabentext (DEV2), Satzzeichen und Wortumbrüche (DEV3), Figuren ohne Verzerrung und gut erkennbar (D1 bis D5), Touch-Ziele mindestens 44 px, Reduced Motion, vorhandene Spielstände laden ohne Fehler.

## 4f. Redaktionelle Prüfung der Wort- und Satzlisten (Q-007, Claude, 09.12.2026)

Geprüft wurden `VERBEN`, `NOMEN`, `KLEINWOERTER`, `NAMEN` und `VERB_SAETZE` in `verbenDaten.ts` sowie die Generatoren `genDEV1` bis `genDEV3` in `verben.ts`. Das ist eine redaktionelle Vorprüfung, keine fachliche Freigabe und kein Abgleich mit dem Jo-Jo-Material.

**Ergebnis: keine inhaltlichen Korrekturen nötig.** Alle 29 Sätze sind grammatisch korrekt, haben genau ein Verb und sind kindgerecht. Es gibt keine doppelten Wörter in den Verb- und Nomenlisten. Die Satzlängen passen zu den Stufen (kurz 11, mittel 10, lang 8 Sätze).

**Beobachtungen zur Entscheidung (ohne Änderung am Code):**

1. **Großbuchstaben verraten das Verb in DEV1 (Korrektur der ersten Fassung dieses Punkts).** Vorher: Stufe 1 hatte ein kleines Verb neben zwei großen Nomen (Verb eindeutig erkennbar, gewollt), Stufe 2 zwei kleine Wörter (Verb oder ein Kleinwort), Stufe 3 vier kleine Wörter. Stufe 3 war damit bereits unkritisch, nur Stufe 2 war knapp. Q-010 ist umgesetzt: Stufe 2 hat jetzt ein Nomen und zwei Kleinwörter (drei kleine Wörter, vier Optionen), Stufe 3 bleibt bei vier kleinen Wörtern (fünf Optionen). Adjektive als zusätzliche kleine Distraktoren wurden nicht eingeführt, weil das ein neuer Inhalt wäre.
2. **Eigennamen am Satzanfang.** 8 von 29 Sätzen beginnen mit einem Eigennamen (siehe Q-008: Sätze bleiben bewusst unverändert).
3. **Wenige Sätze für leichte Stufe.** Es gibt nur 11 kurze Sätze für DEV2 und DEV3 in Stufe 1; Wiederholungen kommen schnell. Mehr Sätze sollten erst nach Abgleich mit dem Jo-Jo-Material (Q-101) ergänzt werden, damit nichts doppelt erarbeitet wird.
4. **Kontextfreie Tiere.** „Das Krokodil schwimmt im Teich“ ist zoologisch ungewöhnlich, aber kindgerecht und eindeutig; bei Bedarf „im Wasser“ verwenden.
5. **DEV2 „Am Morgen ...“.** „Morgen“ ist als Lücke eindeutig, weil „Am“ davorsteht; das Wort „morgen“ klein existiert zwar, passt hier aber nicht. Kein Eingriff nötig.
6. **Verben nicht in der Verbliste.** Die Sätze nutzen „bellt“ und „gähnt“; „bellen“ und „gähnen“ stehen nicht in `VERBEN` und tauchen daher nie in DEV1 auf. Unkritisch, aber relevant für den späteren Bildpool (Abschnitt 4b).

| ID | Frage | Betrifft | Status |
|---|---|---|---|
| Q-010 | Sollen in DEV1 Stufe 2 und 3 mehr kleingeschriebene Wörter vorkommen, damit die Großschreibung nicht verrät, was das Verb ist? | EPIC-02 | Entschieden (Nina: „klingt gut, passe das an“) und umgesetzt: Stufe 2 mit drei kleinen Wörtern, Stufe 3 unverändert; Test ergänzt. Offene Folgefrage Q-011: Sollen Adjektive als kleine Distraktoren aufgenommen werden? |
| Q-011 | Sollen Adjektive (z. B. „groß“, „schnell“) als zusätzliche kleingeschriebene Distraktoren in DEV1 aufgenommen werden? Das wäre ein neuer Inhalt und ist bisher nicht Teil des DEUTSCH_KONZEPT. | EPIC-02 | Offen |

---

## 4g. Realitätsabgleich der Roadmap (09.12.2026)

Diese Prüfung dokumentiert den historischen Code-/Dokumentabgleich vom 09.12.2026. Die damaligen offenen Punkte zu Build und Asset-Integration wurden später weiterbearbeitet; der aktuelle Stand ist in Abschnitt 4h und der Fortschrittsübersicht dokumentiert.

| Aussage | Befund |
|---|---|
| DEV3 ist auf `deutsch` committet | Bestätigt. `git log origin/deutsch..HEAD` ist leer, die DEV3-Commits `ab59840` bis `1fedacc` liegen auch auf `origin/deutsch`. |
| DEV3 rendert Inline-Wortbuttons, Punkt nicht antippbar, 44 px Höhe, Fokusrahmen | Bestätigt im Code (`WoerterSatz`, `.wort-im-satz` mit `min-height: 44px` und `:focus-visible`; Punkt mit `aria-hidden`). Breite der Wortfläche ist nicht auf 44 px garantiert. |
| Vercel-Preview | Deployment für den aktuellen Code-Stand `d98e61d` ist READY; die Preview ist durch Vercel SSO geschützt. Ein anonymer HTTP-Aufruf wird auf den SSO-Login umgeleitet. |
| DEV2-Lückensatz implementiert | Bestätigt im Code und in den Tests; auf `deutsch` committet. |
| Sternkriterien DEV stimmen mit `config.ts` überein | Bestätigt durch die Tests `DEV-Sterne: ...`; die Konfiguration gilt global. |
| Mathe D1–D5: Zahlen, Antworten und Auswahl sind korrekt | Per Test bestätigt (D1 Prompt gegen Karte, D2 Ecken und Seiten, D3, D4 mit 6, 8, 12). Die SVG-Geometrie (Viereck konvex) wurde nur von Hand nachgerechnet. |
| Verdeckte Kanten, Ecken-Markierung, Zählhilfe (D2 bis D4) | Im Code vorhanden und mit `tsc` geprüft. Per Test nicht abgedeckt, weil `Figuren.tsx` im Node-Testlauf nicht lädt. Nicht visuell geprüft. |
| D5 Verwechslungspaare | Bestätigt durch Test (300 Seeds, alle drei Paare kommen vor). |
| DEV1-Anpassung (Q-010) | Bestätigt durch Test: Stufe 1 hat 1, Stufe 2 hat 3, Stufe 3 hat 4 kleingeschriebene Optionen. |
| `npm test` und `tsc -b` | Aktueller Lauf: 233 von 233 bestanden; `tsc -b` und `vite build` erfolgreich (siehe 4h). |
| Produktionsbuild (`vite build`) | Erfolgreich mit `npm run build` (siehe 4h). |
| Sichtprüfung Smartphone, Tablet, Desktop | Nicht gelaufen. Checkliste in 4e. |

**Gefundene Abweichungen und was damit passiert ist:**

1. `FEATURES.md` sagte, die DEV-Sternkriterien seien nicht freigegeben. Das widersprach `REWARD_SYSTEM.md` (Abschnitt 4.1, Freigabe durch Nina am 09.12.2026). Angeglichen an die Freigabe; die Kriterien für Mathe A bis D bleiben als nicht freigegeben vermerkt.
2. In der Roadmap stand bei EPIC-01, `npm test` sei nicht ausgeführt worden, zwei Zeilen darunter, er sei erfolgreich gelaufen. Der erste Satz ist korrigiert.
3. Die Fortschrittsübersicht nannte EPIC-04 „nicht begonnen“, obwohl Teile umgesetzt sind; EPIC-00-Punkte waren offen, obwohl Inventur und Baseline vorliegen. Beides angepasst.
4. Mein eigener Befund 1 in 4f war zu pauschal (Stufe 3 war nie kritisch). Korrigiert.
5. Testzahlen in der Roadmap (214, 219) sind auf den aktuellen Stand 221 gesetzt, historische Einträge im Änderungsprotokoll bleiben als Stand zum jeweiligen Zeitpunkt stehen.

**Commitstand:** Die zuvor uncommitteten Änderungen wurden auf Ninas Auftrag direkt auf `deutsch` committet. Die Creative-Direction-Anpassungen für DEV1 und D2 folgten als weitere Commits. `main` wurde nicht verändert; es gab keinen Merge.

**Aktueller Stand der Zählhilfe:** Die alten 14er-Trefferflächen wurden ersetzt. Die interaktive D2-Figur ist mindestens 112 px hoch; Eckziele haben 20 SVG-Einheiten Radius, Seitenziele 40 SVG-Einheiten Strichbreite. Bei der Mindesthöhe ergeben beide mindestens 44,8 px. Der Zähler zeigt die Markierungen als „X von N“, prüft aber weiterhin nicht selbst, ob die Markierungen fachlich richtig gesetzt wurden. Die tatsächliche Bedienbarkeit muss in der Preview auf einem Smartphone bestätigt werden.

---

## 4h. Verifikation nach Creative-Direction- und D2-Anpassungen (09.12.2026)

**Ausgangsstand der damaligen Sandbox-Prüfung:** Branch `deutsch`, Commit `071bc2079decbf44626bde59cf78701ed25610c1`. Der spätere Code-Stand `d98e61d` wurde zusätzlich von Vercel gebaut und mit READY bestätigt; seitdem hinzugekommene Änderungen in diesem Arbeitsstrang sind Dokumentationsänderungen.

- `npm ci`: erfolgreich.
- `npm test`: **233 von 233 Tests bestanden**, 0 fehlgeschlagen.
- `npm run build`: erfolgreich; `tsc -b` und `vite build` abgeschlossen, 470 Module transformiert.
- Ausgeführt in einer frischen Vercel-Sandbox mit Checkout des Branches `deutsch`; kein lokaler Lauf auf Ninas Gerät.

**Noch offen:** Sichtprüfung der DEV1-Bildschärfe und Motiv-Eindeutigkeit in der tatsächlichen Pergamentfläche; Smartphone-Touchtest der D2-Zählhilfe (Ecken und Seiten einzeln treffen, auch bei zwei Figuren); Fokusbedienung per Tastatur. Die automatisierte Größenprüfung belegt die geometrische Mindestfläche von 44,8 px, nicht das reale Touchverhalten auf jedem Gerät.

**Nach dem Ausschluss des Tanzmotivs erneut ausgeführt:** `npm test` weiterhin 233/233 erfolgreich; `npm run build` erneut erfolgreich (TypeScript + Vite, 470 Module).

## 5. Inhaltliche Leitplanken und redaktionelle Qualität

ChatGPT übernimmt für den aktuellen Umfang die redaktionelle Vorprüfung der Wortlisten, Sätze und Aufgabenformulierungen. Das ersetzt keine spätere Abstimmung mit dem Unterrichtsmaterial, verhindert aber, dass offensichtlich mehrdeutige oder sprachlich fehlerhafte Beispiele in die App gelangen. Der genaue Titel und die Ausgabe des Jo-Jo-Materials sind noch offen; gemäß DEC-013 blockiert das die Arbeit mit den vorhandenen Entwürfen nicht.

### 5.1 DEV1 – Wort- und Bildzuordnung

- Die Handlung muss eindeutig erkennbar sein.
- Verben müssen zur gezeigten Handlung passen.
- Distraktoren dürfen nicht ebenfalls das Bild korrekt beschreiben.
- Reptilien- und Schlangenbezug ist willkommen, aber kein Selbstzweck.
- Keine Bildtexte, die die richtige Antwort verraten.

### 5.2 DEV2 – Groß-/Kleinschreibung

- Satzkontexte müssen genau eine Schreibweise verlangen.
- Keine isolierten Wörter ohne Kontext, wenn dadurch mehrere Deutungen möglich sind.
- Keine doppelten Hinweise.
- Grammatik und Bedeutung müssen kindgerecht und korrekt sein.

### 5.3 DEV3 – Verben im Satz

- Pro Aufgabe genau ein gesuchtes Verb.
- Satz muss natürlich und verständlich sein.
- Satzlänge und Wortschatz müssen zur Schwierigkeit passen.
- Die Aufgabe prüft das Erkennen des Verbs, nicht die Beugung.
- Keine Sätze, die ohne Zusatzwissen mehrere vertretbare Zielwörter haben.

### 5.4 Grundform und Personalform – spätere Erweiterung

- Beide Inhalte bleiben im Backlog.
- Konkrete Aufgabenformate werden erst nach Sichtung des Unterrichtsmaterials festgelegt.
- Zeitformen sind nicht Bestandteil dieser Vormerkung.
- Keine zusätzlichen Typen oder Sternschwellen in den aktuellen DEV-MVP aufnehmen.

---

## 6. Backlog – bewusst zurückgestellt

| ID | Thema | Warum zurückgestellt | Wiederaufnahmebedingung |
|---|---|---|---|
| BL-001 | Grundform als eigener Aufgabentyp | Aktuelle drei Typen zuerst fertigstellen | Unterrichtsmaterial abgeglichen |
| BL-002 | Personalform als eigener Aufgabentyp | Unterrichtsmaterial und Lernstand noch nicht abgeglichen | Unterrichtsmaterial abgeglichen |
| BL-003 | Weitere Wortarten in DEV3 markieren | Mehrfachauswahl wäre eine Änderung des Antwortmodells und nicht MVP | Eigenständige Produktentscheidung |
| BL-004 | Nomen und Artikel | Eigenes Lernfeld mit eigenen Inhalten und Sternkriterien | Separater Konzept- und Freigabeschritt |
| BL-005 | Zeitformen | Von Nina aktuell nicht freigegeben | Neue fachliche Entscheidung |
| BL-006 | Vorlesefunktion im Deutschbereich | Geräteabhängigkeit und Aussprache müssen separat getestet werden | Separater Testauftrag |
| BL-007 | Neue Deutsch-Fächer und Lernfelder | Nicht Teil der aktuellen Aufgabenüberarbeitung | Fachkonzept und Requirements erstellt |

---

## 7. Fortschrittsübersicht

| Arbeitspaket | Status | Abnahme |
|---|---|---|
| EPIC-00 Anforderungen und Bestand | In Arbeit | Code-Bestand, Asset-Inventar, aktuelle Baseline (233 von 233) und Dateiliste dokumentiert; DEV3 visuell abgenommen; Sichtprüfung DEV1/DEV2/Mathe D offen |
| EPIC-01 DEV3 | Visuell abgenommen | Nina hat DEV3 visuell abgenommen; Tests und Produktionsbuild erfolgreich; weitere Geräteprüfung offen |
| EPIC-02 DEV1 | Implementiert, Bildlücke dokumentiert | 31 Bilder und 4 Tafeln eingebunden; 19 eindeutige Motive aktiv. Die zwölf zurückgestellten Dateien sind vorhanden, elf davon Zusatzvarianten. V06 „tanzen“ bleibt bis zu einem geeigneten freigegebenen Bild aus dem Pool. 233 Tests und Vercel-Produktionsbuild auf Code-Stand `d98e61d` erfolgreich; Sichtprüfung offen. |
| EPIC-03 DEV2 | Implementiert | Lückensatz umgesetzt, Tests und Produktionsbuild erfolgreich, redaktionelle Vorprüfung ohne Befund; Smartphone-Sichtprüfung offen |
| EPIC-04 Mathe D1–D5 | Implementiert, visuelle QA offen | D1–D5 implementiert; D2-Zählhilfe ist eingebunden und erscheint im Tipp bei Versuch 2. Geometrie- und Größen-Tests vorhanden; 233 Tests und Vercel-Produktionsbuild auf Code-Stand `d98e61d` erfolgreich. Smartphone-Sichtprüfung und Touch-Abnahme offen. |
| EPIC-05 Designsystem | Dokumentiert | Gemeinsame Muster in `docs/AUFGABEN_DESIGNSYSTEM.md` konsolidiert und gegen den Code abgeglichen; finale Screenshots bleiben EPIC-06. |
| EPIC-06 Assets und Gesamt-QA | Offen | Abhängig von Freigaben und Implementierung |

### Änderungsprotokoll

| Datum | Änderung |
|---|---|
| 09.12.2026 | Erstfassung nach Abstimmung mit Nina. DEV1–DEV3, Mathe D1–D5, Sternkriterien, Prompt-Freigabe, Rollen, Branch-Schutz, Out-of-Scope und Abnahmeregeln festgehalten. |
| 09.12.2026 | Sternkriterien DEV zusätzlich in `docs/REWARD_SYSTEM.md` und `docs/DEUTSCH_KONZEPT.md` als freigegeben dokumentiert. |
| 09.12.2026 | EPIC-00-Bestandsaufnahme ergänzt: Mathe D1–D5, Assets/Designvorlagen, Regression-/Golden-Testbestand und Dateiabhängigkeiten geprüft; DEV-Kompetenztests ergänzt und `config.ts`-Kommentar präzisiert. |
| 09.12.2026 | Claude: Mathe-D1–D5-Bestand gegen die Kriterien geprüft (Code, keine Sichtprüfung); D4 zeigt verdeckte Kanten gestrichelt als Vorschlag (EPIC-04). `npm test` 214 von 214 und `tsc -b` erfolgreich (Stand zum Zeitpunkt dieser Änderung); `vite build` in der Sandbox nicht ausführbar (fehlende native Bindung), Produktionsbuild daher offen. |
| 09.12.2026 | Claude: Fragen an ChatGPT und Nina (Abschnitt 4a), DEV1-Motivliste als Entwurf (4b, nichts generiert), Bestandsinventur (4c), Zustandsmatrix (4d), Checkliste Sichtprüfung (4e); fünf Geometrie-Tests ergänzt, `npm test` 219 von 219 und `tsc -b` erfolgreich. |
| 09.12.2026 | Nina entscheidet Q-001 bis Q-009 (siehe Abschnitt 4a). Claude setzt um: verdeckte Kanten nur im Tipp und Lösungsbild für D3 und D4, Ecken-Markierung im D4-Lösungsbild, Zählhilfe in D2, Verwechslungspaare in D5 knifflig, redaktionelle Prüfung der Wort- und Satzlisten (4f, keine Korrektur), DEV1-Brainstorm (4b). Die Tests laufen mit 220 von 220 und `tsc -b` ohne Fehler; Produktionsbuild und Sichtprüfung offen. |
| 09.12.2026 | Nina: Q-008 (Sätze bleiben) und Q-010 (DEV1 anpassen). Claude: DEV1 Stufe 2 mit drei kleinen Wörtern, Test ergänzt; Realitätsabgleich der Roadmap gegen Code, Tests und Git (Abschnitt 4g), Statuswerte, Testzahlen und eine Abweichung in `FEATURES.md` korrigiert. `npm test` 221 von 221, `tsc -b` ohne Fehler. |
| 09.12.2026 | Nina entscheidet: DEV1 nur mit Bildverben, Tafel wechselt reproduzierbar, mehrdeutige Motive bekommen ein festes Verb. Claude: 31 Bilder und 4 Tafeln nach `public/images/` kopiert (Originale in `assets/eingang/` bleiben), `verbenBilder.ts`, Visual `bild`, `genDEV1` umgestellt, 7 neue Tests, Asset-Katalog 4a. `npm test` 228 von 228, `tsc -b` ohne Fehler; Produktionsbuild und Sichtprüfung offen. |


| 09.12.2026 | Nina hat DEV3 visuell abgenommen. Roadmap-Status angepasst: DEV3-Sichtprüfung geschlossen; DEV1/DEV2-Sichtprüfung und Ausführung der automatisierten Tests bleiben offen. |
| 09.12.2026 | DEV1-Bildsprache präzisiert: keine separate Mini-Stilwelt. Nico bleibt zentraler Schlangenbegleiter und darf selbst Handlungen ausführen; Kinder (Jungen und Mädchen, vielfältig dargestellt) verdeutlichen weitere Situationen. Maßgeblich ist DESIGN_SYSTEM.md. Erste vier Bildkandidaten sind noch nicht als Produktionsassets abgenommen. |


| 09.12.2026 | Promptbibliothek erweitert: DEV1 mit 20 konkreten Einzelbildprompts und Prüfprompt; DEV2 mit Lückensatz-/Groß-Kleinschreibungs-Prompt; DEV3 mit Satz-/Tokenisierungs-Prompt; ergänzend L1 sowie Geometrie-Spezifikationen für D1–D5. Bildgenerator wird bei Geometrie nicht als Wahrheitsquelle verwendet; Schreibschrift bleibt vorlagenpflichtig. Dokumentiert in `docs/CHATGPT_PROMPTS_LERNBILDER.md` §8. |
| 09.12.2026 | Creative Direction / UX: DEV1 auf exakt 20 freigegebene Bildmotive begrenzt (11 gelieferte Zusatzdateien zurückgestellt); V13 mit vorhandenem Frosch-Sprungbild als „hüpfen“ zugeordnet, V16/V17/V18 auf die Prompt-Wörter fliegen/tauchen/piepsen abgestimmt. Bildgrößen bleiben für den ersten Preview-Test unverändert. D2-Zählhilfe: Eck- und Seiten-Trefferflächen auf mindestens 44 px ausgelegt, Zähler zeigt „X von N“; Größen-Regressionstests ergänzt. Smartphone-Touchprüfung bleibt offen. |
| 09.12.2026 | Visuelle Asset-Prüfung: `a_06_tanzenHuepfen_junge.webp` zeigt eine Sprungpose und wird nicht als „tanzen“ eingesetzt. DEV1 nutzt vorerst 19 eindeutige Motive; V06 bleibt bis zu einem nach Nina freigegebenen Ersatzbild offen. Das Bild bleibt als Asset erhalten, wird aber nicht zufällig ausgespielt. |