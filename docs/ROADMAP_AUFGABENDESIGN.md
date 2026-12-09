# Roadmap Aufgaben- und Interaktionsdesign

> **Projekt:** Nico's Snake App  
> **Arbeitsbranch:** `deutsch`  
> **Stand:** 09.12.2026  
> **Status:** DEV3 ist von Nina visuell abgenommen; automatisierte Tests und die Sichtprüfung von DEV1/DEV2 sind noch offen  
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
- Die technische Übereinstimmung mit `src/logic/config.ts`, `src/logic/kompetenz.ts` und den Tests muss noch verifiziert werden.

---

## 4. Umsetzungsreihenfolge und Arbeitspakete

Die Reihenfolge priorisiert zunächst die Satzinteraktion, danach die beiden weiteren Deutsch-Aufgabentypen und anschließend Mathe D. Wiederverwendbare Regeln werden währenddessen angewendet und nach den Aufgabenpaketen als Designsystem konsolidiert.

### EPIC-00 – Anforderungen und Bestand absichern

**Ziel:** Vor Änderungen den Ist-Zustand und die Schutzgrenzen kennen.

**Status:** Technische Bestandsaufnahme abgeschlossen. DEV3 ist von Nina visuell abgenommen. Für DEV1/DEV2 steht die Sichtprüfung in der Preview noch aus; außerdem müssen die automatisierten Tests ausgeführt werden. EPIC-00 bleibt bis zu diesen Nachweisen offen.  
**Verantwortlich:** ChatGPT (UX-Anforderungen), Claude Code (Code-Bestand).

- [x] DEC-001 bis DEC-014 aus dem Gespräch in dieser Roadmap festhalten.
- [x] Sternkriterien in `DEUTSCH_KONZEPT.md` und `REWARD_SYSTEM.md` als freigegeben dokumentieren.
- [x] DEV1–DEV3-Codebestand geprüft: Generatoren, Antwortmodell, Eingabe-Komponente, Wort-/Satzdaten und zugehörige Tests gelesen.
- [x] DEV3 in der laufenden App visuell geprüft und von Nina abgenommen.
- [ ] DEV1 und DEV2 in einer laufenden Preview tatsächlich visuell prüfen (Smartphone-Hochformat); Quellcodeprüfung allein gilt nicht als Sichtprüfung.
- [x] Aktuelle Mathe-D1–D5-Implementierung, Visuals und Antwortmodelle prüfen: `src/logic/raumform.ts`, `src/ui/Figuren.tsx`, `src/ui/Visuals.tsx`, `src/logic/tasks.ts`, `src/logic/faecher/mathe.ts` und `src/logic/raumform.test.ts` gelesen. D1/D3 verwenden Figurenkarten, D2/D4 Zahlenantworten mit SVG-Stimuli, D5 eine Lageauswahl mit Figurenreihe. Keine Code- oder Aufgabenänderung vorgenommen.
- [x] Vorhandene Bildassets, Bildreferenzen und Designvorlagen inventarisieren: Geometrieformen sind SVG-Komponenten (`src/ui/Figuren.tsx`), Zahlenvisuals liegen in `src/ui/Visuals.tsx`; DEV3 nutzt Text/Inline-Wortbuttons. DEV1 besitzt noch kein Bild-Visual. `docs/PHASE2_ASSETKATALOG.md`, `docs/PHASE2_NICO_REFERENZ.md`, `docs/DESIGN_SYSTEM.md` und `docs/CHATGPT_PROMPTS_LERNBILDER.md` wurden geprüft. Es gibt noch keine für DEV1 freigegebenen oder integrierten Lernbild-Assets; Promptvorschläge sind keine Freigabe. Die Charakter-/Terrarium-Assets sind Bestand und nicht als Aufgabenstimuli umzudeuten.
- [x] Bestehende Tests und Golden-Tests als Regression-Baseline erfassen: `src/logic/golden.test.ts` samt Fixture, `verben.test.ts`, `raumform.test.ts`, `faecher.test.ts`, `kompetenz.test.ts`, `lernfeld.test.ts`, `meilensteine.test.ts` und `shop.test.ts` inventarisiert. Die Golden-Fixture schützt deterministische Aufgabenlisten und Altspielstand-Migration. Testausführung ist noch offen und wird nicht als erfolgreich behauptet.
- [x] Aktuelle Werte in `src/logic/config.ts` mit den freigegebenen DEV-Sternkriterien vergleichen: Zahlenwerte stimmen überein; die Konfiguration ist derzeit global.
- [x] Kompetenztests geprüft und gezielt ergänzt: `src/logic/kompetenz.test.ts` enthält nun Assertions für die fünf exakt freigegebenen DEV-Schwellen, die Reihenfolge, die drei Aufgabentypen, leichte vs. mittlere Nachweise und die Rundenzahl. Der irreführende Kommentar in `src/logic/config.ts` wurde präzisiert: Freigabe gilt ausschließlich für DEV; die globale technische Verwendung wird ausdrücklich benannt. Keine Zahlenwerte oder Laufzeitlogik geändert. **Ausführung der Tests bleibt offen.**
- [x] Für jedes Arbeitspaket die betroffenen Dateien und technischen Abhängigkeiten ergänzt (siehe Datei-/Abhängigkeitsmatrix direkt unter diesem Epic).

**Datei- und Abhängigkeitsmatrix (Bestandsaufnahme, keine Änderungsliste):**

| Paket | Zentrale Dateien | Tests / Abhängigkeiten |
|---|---|---|
| DEV1 | `src/logic/verben.ts`, `src/logic/verbenDaten.ts`, `src/logic/tasks.ts`, `src/ui/TaskView.tsx` | `src/logic/verben.test.ts`; später Bildstimulus und freigegebene Einzelassets |
| DEV2 | `src/logic/verben.ts`, `src/logic/verbenDaten.ts`, `src/ui/TaskView.tsx` | `src/logic/verben.test.ts`; Lückensatzdarstellung ist noch zu spezifizieren |
| DEV3 | `src/logic/verben.ts`, `src/logic/verbenDaten.ts`, `src/logic/tasks.ts`, `src/ui/TaskView.tsx`, `src/index.css` | `src/logic/verben.test.ts`; bestehendes Antwortmodell `woerter`, `onSubmit(index)` |
| Mathe D1–D5 | `src/logic/raumform.ts`, `src/ui/Figuren.tsx`, `src/ui/Visuals.tsx`, `src/logic/tasks.ts`, `src/logic/faecher/mathe.ts` | `src/logic/raumform.test.ts`, `src/logic/faecher.test.ts`; vorhandene SVG-Formen und Eingabearten `figuren`, `choice`, `number` |
| Gemeinsame Kompetenz-/Spielregeln | `src/logic/config.ts`, `src/logic/kompetenz.ts`, `src/logic/game.ts`, `src/logic/shop.ts` | `kompetenz.test.ts`, `lernfeld.test.ts`, `meilensteine.test.ts`, `shop.test.ts`, `golden.test.ts`; Reward-Regeln in `docs/REWARD_SYSTEM.md` |

**Prüfgrenze:** Die Code- und Dokumentationsprüfung erfolgte auf Branch `deutsch`. Nina hat DEV3 inzwischen visuell abgenommen; diese Abnahme ersetzt die zuvor offene DEV3-Sichtprüfung. Die manuelle Prüfung von DEV1 und DEV2 auf Smartphone-Hochformat sowie gegebenenfalls Tablet/Desktop steht noch aus. Auch `npm test` wurde nicht ausgeführt. Diese Nachweise dürfen nicht durch Quellcodeprüfung oder einen früheren Buildstatus ersetzt werden.

**Abnahmekriterien:**

- Der tatsächliche Ist-Zustand ist von geplanten Änderungen getrennt dokumentiert.
- Keine bestehende Lern- oder Belohnungslogik wird als Teil eines Designpakets unbeabsichtigt verändert.
- Die betroffenen Dateien und Tests sind bekannt.

### EPIC-01 – DEV3: Verb im Satz finden

**Priorität:** 1  
**Ziel:** Die bestehende Auswahl eines Wortes wird als natürlich lesbarer Satz statt als Raster einzelner Wortbuttons dargestellt.  
**Verantwortlich:** ChatGPT (UX), Claude Code (Implementierung).



**Bestandsaufnahme (Codeprüfung, 09.12.2026):**

- DEV1 erzeugt eine reine Textauswahl mit genau einem Verb unter den Optionen. Es gibt noch kein Bild-Visual für DEV1.
- DEV2 zeigt das Zielwort als kleingeschriebenen Text im Prompt und lässt die Schreibweise wählen. Auf Stufe 1 steht die Regelerklärung bereits im Prompt; zusätzlich gibt es bei Versuch 2 einen separaten Hinweis. Die Redundanz ist damit im Generator angelegt.
- DEV3 liefert `input.kind: 'woerter'` mit genau einem korrekten Index. Die Antwortlogik unterstützt bereits die gewünschte Einzelauswahl.
- Die UI rendert DEV3 derzeit als mehrere große Buttons in einer zentrierten, umbrechenden Flexbox (`.auswahl`). Das wirkt strukturell wie ein Button-Raster und nicht wie ein natürlicher Satz. In den Wortdaten sind Satzzeichen derzeit nicht als eigene Datenbestandteile enthalten; die UI ergänzt sie auch nicht.
- Die Tests prüfen Generatoren, Satzlängen, Zielwortindex und Antwortlogik über Seeds. Es gibt bislang keine Tests für Inline-Layout, Satzzeichen oder responsive Umbrüche.
- Die Wort- und Satzlisten sind weiterhin als Entwurf gekennzeichnet und noch nicht mit dem Jo-Jo-Unterrichtsmaterial abgeglichen. Dieser Abgleich ist gemäß DEC-013 für den aktuellen Start nicht blockierend.

**Prüfstatus nach Implementierung (09.12.2026):** Die DEV3-Komponente, Styles und ein zusätzlicher Datentest sind auf `deutsch` committet. Der Vercel-Preview-Build für Commit `1fedaccb` ist **READY**; damit sind TypeScript-Prüfung und Produktionsbuild erfolgreich. Die Preview antwortet mit HTTP 200 und ist unter https://lernapp-fz3hzi11g-ninanitzsches-projects.vercel.app erreichbar. Die automatisierten Tests (`npm test`) wurden noch nicht ausgeführt. Eine visuelle Prüfung der laufenden App auf Smartphone sowie Tablet/Desktop steht ebenfalls noch aus. Deshalb ist DEV3 implementiert, aber noch nicht verifiziert oder abgeschlossen.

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

**Abgrenzung:** Die UX-Spezifikation ist umgesetzt. Die finale Darstellung ist noch nicht visuell abgenommen; Preview-Prüfung und technische Checks bleiben offen.

**Arbeitsschritte:**

- [x] Bestehende `woerter`-Eingabe im Code untersucht: Antwort ist ein einzelner Wortindex; `WoerterSatz` rendert aktuell jedes Wort als `knopf gross` innerhalb der allgemeinen `.auswahl`-Flexbox.
- [ ] Aktuelle DEV3-Darstellung in der laufenden App visuell prüfen; die tatsächliche Preview ist noch nicht geprüft.
- [x] Zielzustand als Wireframe und Interaktionskonzept festgelegt (siehe oben).
- [x] Inline-Verhalten für Wort, Leerraum, Satzzeichen, Umbruch und Auswahl definiert (siehe oben).
- [x] Verhalten bei Tipp auf falsches Wort und richtiges Verb festlegen: Jeder Wort-Tipp wird sofort mit seinem vorhandenen Index über `onSubmit(index)` ausgewertet; die bestehende Rückmeldung und der zweite Versuch bleiben unverändert.
- [x] Implementierung im vorhandenen Antwortmodell umsetzen; keine Mehrfachauswahl einführen. `WoerterSatz` rendert jetzt eine helle Satzkarte mit Inline-Wortbuttons; der abschließende Punkt ist nicht antippbarer Text.
- [x] Einen zusätzlichen Datentest ergänzen, der sicherstellt, dass Satzzeichen nicht Teil der antippbaren Wortdaten sind und der Zielwortindex gültig bleibt.
- [x] TypeScript-Prüfung und Vite-Produktionsbuild über Vercel Preview erfolgreich (Commit `dcfffabe`).
- [ ] Automatisierte Tests (`npm test`) ausführen und Ergebnis dokumentieren.
- [ ] Auf Smartphone visuell prüfen; Tablet/Desktop auf Layoutfehler prüfen.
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
- [ ] Bilder der freigegebenen Serie generieren und jedes Einzelbild auf Eindeutigkeit, Qualität und Stil-Konsistenz prüfen.
- [ ] Erste Bildstudie mit vier Kinder-Motiven (`lesen`, `schlafen`, `essen`, `lachen`) liegt als externer Kandidatensatz vor. Sie ist noch nicht gegen die verbindliche Nico-Art-Direction abgenommen und gilt nicht als Produktionsasset; vor Integration ist eine Neuproduktion bzw. stilistische Angleichung anhand der echten Referenzbilder erforderlich.
- [ ] Generierte Motive auf Eindeutigkeit, Qualität und Stil-Konsistenz prüfen.
- [ ] Freigegebene Einzelassets mit Dateinamen, Format, Abmessungen und Einsatzort dokumentieren.

**Implementierung und Prüfung:**

- [ ] Geeignete Visual-/Illustrationsdarstellung im bestehenden Aufgabensystem ergänzen oder wiederverwenden.
- [ ] Bilddarstellung responsiv und ohne Verzerrung integrieren.
- [ ] Alternativtext bzw. semantische Beschreibung hinterlegen, soweit für die Aufgabe sinnvoll.
- [ ] Tests für Asset-Zuordnung und Aufgabeninhalt ergänzen.
- [ ] Smartphone-Sichtprüfung und Ladeverhalten prüfen.
- [ ] Build, TypeScript und relevante Tests erfolgreich ausführen.

**Abnahmekriterien:**

- Das Motiv macht die gemeinte Handlung ohne zusätzliche Erklärung erkennbar.
- Bild und Aufgabe passen fachlich zusammen.
- Die richtige Antwort ist eindeutig; Distraktoren sind plausibel, aber nicht ebenfalls korrekt.
- Das Bild ist ein separates Asset und kein Screenshot.
- Die Promptfreigabe ist vor der Generierung dokumentiert.

### EPIC-03 – DEV2: Schreibweise im Lückensatz

**Priorität:** 3  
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

- [ ] Bestehende DEV2-Daten und Aufgabenlogik prüfen.
- [ ] Lückensatz-Komponente und neutrale Aufgabenformulierung spezifizieren.
- [ ] Regeln für eindeutige Satzkontexte und Distraktoren dokumentieren.
- [ ] Satz- und Wortlisten redaktionell prüfen.
- [ ] Hinweise überarbeiten und redundante Prompt-Erklärungen entfernen.
- [ ] Implementierung und Tests für richtige/falsche Schreibweise umsetzen.
- [ ] Prüfen, dass Tipp/Hinweis und Feedback nicht doppelt informieren.
- [ ] Smartphone-Sichtprüfung durchführen.
- [ ] Dokumentation und Screens aktualisieren.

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

- [ ] Formen eindeutig und ohne perspektivische Verzerrung zeigen.
- [ ] Ähnliche Formen nur verwenden, wenn die Unterscheidungsmerkmale sichtbar sind.
- [ ] Antwortauswahl und visuelle Stimuli aufeinander abstimmen.
- [ ] Tests und Sichtprüfung durchführen.

**D2 – Ecken und Seiten zählen**

- [ ] Jede Ecke und jede Seite muss klar sichtbar und zählbar sein.
- [ ] Keine verdeckten, doppelt wirkenden oder dekorativ hinzugefügten Linien.
- [ ] Markierungen dürfen nicht die Lösung vorwegnehmen.
- [ ] Tests und Sichtprüfung durchführen.

**D3 – Körper erkennen**

- [ ] Dreidimensionale Körper mit eindeutiger Silhouette und geeigneter Perspektive zeigen.
- [ ] Licht/Schatten dürfen Körperflächen sichtbar machen, aber keine falschen Kanten erzeugen.
- [ ] Körper klar voneinander unterscheidbar halten.
- [ ] Tests und Sichtprüfung durchführen.

**D4 – Flächen, Ecken und Kanten**

- [ ] Flächen, Ecken und Kanten visuell korrekt darstellen.
- [ ] Sichtbare und verdeckte Kanten nachvollziehbar behandeln.
- [ ] Keine Dekoration als zusätzliche Kante oder Fläche erscheinen lassen.
- [ ] Tests und Sichtprüfung durchführen.

**D5 – Links, rechts und zwischen**

- [ ] Räumliche Beziehungen aus einer eindeutigen Perspektive zeigen.
- [ ] Links/rechts ist aus der Perspektive des Kindes klar.
- [ ] „Zwischen“ hat genau zwei erkennbare Bezugspunkte.
- [ ] Keine symmetrische oder mehrdeutige Anordnung verwenden.
- [ ] Tests und Sichtprüfung durchführen.

**Gemeinsame Abnahmekriterien D1–D5:**

- Jede Aufgabe prüft den vorgesehenen mathematischen Inhalt und nichts unbeabsichtigt anderes.
- Die Darstellung ist auf Smartphone gut erkennbar.
- Es gibt keine fachlich falschen oder mehrdeutigen Visuals.
- Alle fünf Typen sind in leicht, mittel und knifflig mit korrekten Stimuli abgedeckt.
- Tests, TypeScript, Build und visuelle Prüfung erfolgreich.

### EPIC-05 – Wiederverwendbares Aufgaben-Designsystem konsolidieren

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

- [ ] Gemeinsame Muster aus den abgeschlossenen DEV- und D-Aufgaben extrahieren.
- [ ] Komponenten- und Zustandsmatrix dokumentieren.
- [ ] Designsystem-Regeln und Beispiele aktualisieren.
- [ ] Prüfen, welche Muster tatsächlich wiederverwendet werden und welche bewusst fachbezogen bleiben.
- [ ] Keine unnötige Abstraktion oder generische Komponentenarchitektur einführen.
- [ ] Dokumentation gegen den realen Code und die finalen Screens abgleichen.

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
| EPIC-00 Anforderungen und Bestand | In Arbeit | Bestandsaufnahme erledigt; DEV3 visuell abgenommen; Sichtprüfung DEV1/DEV2 und Testausführung offen |
| EPIC-01 DEV3 | Visuell abgenommen; technische Verifikation offen | Nina hat DEV3 visuell abgenommen; automatisierte Tests und technische Nachweise noch offen |
| EPIC-02 DEV1 | Motivkonzept freigegeben; Produktion läuft | 20 Verben und Figurenregeln freigegeben; Einzelassets und Integration offen |
| EPIC-03 DEV2 | Offen | Nicht begonnen |
| EPIC-04 Mathe D1–D5 | Offen | Nicht begonnen |
| EPIC-05 Designsystem | Offen | Konsolidierung nach Aufgabenpaketen |
| EPIC-06 Assets und Gesamt-QA | Offen | Abhängig von Freigaben und Implementierung |

### Änderungsprotokoll

| Datum | Änderung |
|---|---|
| 09.12.2026 | Erstfassung nach Abstimmung mit Nina. DEV1–DEV3, Mathe D1–D5, Sternkriterien, Prompt-Freigabe, Rollen, Branch-Schutz, Out-of-Scope und Abnahmeregeln festgehalten. |
| 09.12.2026 | Sternkriterien DEV zusätzlich in `docs/REWARD_SYSTEM.md` und `docs/DEUTSCH_KONZEPT.md` als freigegeben dokumentiert. |
| 09.12.2026 | EPIC-00-Bestandsaufnahme ergänzt: Mathe D1–D5, Assets/Designvorlagen, Regression-/Golden-Testbestand und Dateiabhängigkeiten geprüft; DEV-Kompetenztests ergänzt und `config.ts`-Kommentar präzisiert. |


| 09.12.2026 | Nina hat DEV3 visuell abgenommen. Roadmap-Status angepasst: DEV3-Sichtprüfung geschlossen; DEV1/DEV2-Sichtprüfung und Ausführung der automatisierten Tests bleiben offen. |
| 09.12.2026 | DEV1-Bildsprache präzisiert: keine separate Mini-Stilwelt. Nico bleibt zentraler Schlangenbegleiter und darf selbst Handlungen ausführen; Kinder (Jungen und Mädchen, vielfältig dargestellt) verdeutlichen weitere Situationen. Maßgeblich ist DESIGN_SYSTEM.md. Erste vier Bildkandidaten sind noch nicht als Produktionsassets abgenommen. |


| 09.12.2026 | Promptbibliothek erweitert: DEV1 mit 20 konkreten Einzelbildprompts und Prüfprompt; DEV2 mit Lückensatz-/Groß-Kleinschreibungs-Prompt; DEV3 mit Satz-/Tokenisierungs-Prompt; ergänzend L1 sowie Geometrie-Spezifikationen für D1–D5. Bildgenerator wird bei Geometrie nicht als Wahrheitsquelle verwendet; Schreibschrift bleibt vorlagenpflichtig. Dokumentiert in `docs/CHATGPT_PROMPTS_LERNBILDER.md` §8. |