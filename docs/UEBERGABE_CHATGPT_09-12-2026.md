# Übergabe an ChatGPT: Stand und To-dos (09.12.2026)

> **Projekt:** Nico's Snake App, Branch `deutsch`
> **Von:** Claude Code (Implementierung) an ChatGPT (Creative Director / UX Lead)
> **Entscheidungsinstanz:** Nina (Product Owner)
> **Quelle der Wahrheit für Aufgaben:** `docs/ROADMAP_AUFGABENDESIGN.md`. Diese Datei ist nur die Übergabe und ersetzt sie nicht.

## 1. Kurzfassung

Alle Aufgabentypen DEV1 bis DEV3 und Mathe D1 bis D5 sind im Code umgesetzt. `npm test` (230 von 230) und `tsc -b` laufen erfolgreich. **Nicht verifiziert** sind der Produktionsbuild und die Sichtprüfung auf dem Smartphone. Für die Mathe-Aufgaben und DEV2 und DEV3 muss nichts generiert werden. Zu generieren oder zu entscheiden ist nur bei DEV1 (Abschnitt 3).

## 2. Was bereits steht (Claude, implementiert)

| Bereich | Stand |
|---|---|
| DEV1 | 31 gelieferte Bilder und 4 Pergamenttafeln eingebunden. Neuer Visual-Typ `bild`, Zuordnung Verb zu Bild in `src/logic/verbenBilder.ts`, Alt-Texte, 7 Tests. Aufgabentext bleibt „Welches Wort ist ein Verb?“. DEV1 fragt nur Verben, zu denen ein Bild existiert. |
| DEV2 | Lückensatz mit zwei Schreibweisen, Lücke nie am Satzanfang, Regel nur im Tipp. |
| DEV3 | Inline-Satz mit antippbaren Wörtern. Von Nina visuell abgenommen. |
| Mathe D1 bis D5 | Zahlen-Tests, verdeckte Kanten (gestrichelt, nur im Tipp und im Lösungsbild von D3 und D4), D2-Zählhilfe, D5-Verwechslungspaare in „knifflig“. |
| Dokumentation | Asset-Katalog `docs/PHASE2_ASSETKATALOG.md` Abschnitt 4a mit Bildliste, Roadmap nachgeführt. |

## 3. Was noch generiert oder entschieden werden muss (nur DEV1)

Abgleich der freigegebenen Motivliste (`docs/CHATGPT_PROMPTS_LERNBILDER.md` §8.1, 20 Verben) mit den gelieferten Dateien:

**3.1 Vermutlich fehlt: V13 hüpfen / Frosch.** Es gibt keine Datei `a_13`. Es gibt `b_09_springen_frosch-stein.webp` (Frosch im Sprung über einen Stein), die dem Prompt V13 inhaltlich nahekommt. Aktuell ist sie dem Verb **springen** zugeordnet, nicht **hüpfen**. Entscheidung nötig:
- Option A: `b_09` bleibt „springen“. Dann hat „hüpfen“ kein Bild (V13 offen) und kommt in DEV1 nicht vor.
- Option B: `b_09` wird „hüpfen“ (Verb steht in `VERBEN`, Sätze nutzen „hüpft“). Dann ist V13 abgedeckt und „springen“ hat kein Bild. Das ist im Code eine Zeile in `verbenBilder.ts`.
- Option C: ChatGPT erzeugt V13 neu.

**3.2 Qualität und Art Direction der gelieferten Bilder (offen, Nina oder ChatGPT prüft).** Die Roadmap verlangt die Nico-Art-Direction aus `docs/DESIGN_SYSTEM.md` (stilisierte 3D-Fantasy-Spielgrafik) und einen Abgleich der ersten Bildstudie mit den echten Referenzbildern. Bisher wurde nur geprüft, dass die Bilder eindeutig wirken, nicht, ob der Stil zur Nico-Linie passt. Wenn ja, ist nichts zu generieren. Wenn nein, ist eine Neuproduktion nötig.

**3.3 Format weicht von der Spezifikation ab (technisch relevant).** Spezifiziert waren 1024 × 1024 Pixel, quadratisch, transparenter Hintergrund (Abschnitt 8.1). Geliefert sind:
- Verb-Bilder: ca. **302 × 254 Pixel**, nicht quadratisch, mit Waldhintergrund, ohne Transparenz. In der App erscheinen sie in der Pergamentfläche mit etwa 250 CSS-Pixeln Breite. Auf Smartphones mit 3-facher Pixeldichte wären ca. 750 Pixel nötig, damit sie scharf bleiben.
- Pergamenttafeln: ca. **653 × 599 Pixel**, angezeigt bis 420 CSS-Pixel Breite. Empfehlung: etwa 1200 Pixel Breite.

Wenn Nina die Weichheit nach der Sichtprüfung stört, sind größere Fassungen derselben Motive zu erzeugen (Empfehlung: mindestens 768 Pixel Breite je Bild). Gleiche Dateinamen beibehalten, dann reicht ein Austausch der Dateien in `public/images/verben/` und `public/images/hintergruende/`. Der Code ändert sich dann nicht.

**3.4 Optionale Zusatzmotive mit Nico (§8.1, Tabelle „Zusatzmotive“).** Nur nötig, wenn Nina sie will: zischen, schlängeln, ruhen. Von diesen steht nur „zischen“ in der Verbliste. „schlängeln“ und „ruhen“ gibt es im Wortschatz nicht, sie bräuchten eine fachliche Entscheidung (Roadmap: keine eigenmächtige Erweiterung des Wortschatzes).

**3.5 Prüfen, ob die vier Pergamenttafeln zu Nico passen.** Auf jeder Tafel sitzt links eine Schlange. Ob sie der kanonischen Nico-Referenz (`docs/PHASE2_NICO_REFERENZ.md`) entspricht, ist nicht geprüft.

**3.6 Wenn die Pergamenttafel auch in DEV2 und DEV3 erscheinen soll (Nina schaut es sich zuerst an):** Die Tafel ist quadratisch und die Schreibfläche schmal. Lange Sätze (ab 6 Wörtern) passen nur mit kleiner Schrift oder mehrzeilig. Dann wäre eine **breitere Variante** zu erzeugen (z. B. Querformat, Schlange oben oder unten, breite Schreibfläche). Erst nach Sichtprüfung der Preview entscheiden.

## 4. Was NICHT generiert werden muss

- DEV2 und DEV3: laut Prompt-Bibliothek keine Bilder (§8.3 und §8.4), Satz und Lücke sind echte UI.
- Mathe D1 bis D5: Geometrie wird als SVG-Komponente im Code gezeichnet (`src/ui/Figuren.tsx`). Bildgeneratoren sind für exakte Ecken, Seiten und Kanten laut Prompt-Bibliothek (§8.6) nicht verlässlich genug.
- Lesespur L1, Schreibschrift, Schreibweg und Mathe-Erklärblätter: gehören nicht zum aktuellen MVP-Umfang.

## 5. Aufgaben für ChatGPT (UX und Konzept)

- [ ] Entscheiden bzw. mit Nina klären: V13 (3.1 Option A, B oder C).
- [ ] Gelieferte 31 Bilder gegen Nico-Art-Direction und Figurenregeln prüfen: Stilkonsistenz, Vielfalt der Figuren, Eindeutigkeit je Motiv (3.2).
- [ ] Prüfen, ob größere Fassungen nötig sind (3.3) und gegebenenfalls Auftrag erteilen. Die Spezifikation in der Prompt-Bibliothek sieht 1024 × 1024 mit Transparenz vor, geliefert wurde weniger.
- [ ] Mit dem Aufgabenprüfprompt aus §8.2 die Distraktoren je Bild prüfen. Zu beachten: lachen und weinen, frieren und schwitzen, hüpfen und tanzen dürfen nicht verwechselbar sein.
- [ ] Nach Sichtprüfung entscheiden, ob die Pergamenttafel in DEV2 und DEV3 eingesetzt wird und ob dafür eine breite Variante entsteht (3.6).
- [ ] Optional: Nico-Zusatzmotive (3.4) und die Frage Adjektive als Distraktoren in DEV1 (Q-011).
- [ ] EPIC-05: Gemeinsame Muster, Komponenten- und Zustandsmatrix sowie Designsystem-Regeln nach der Sichtprüfung konsolidieren.

## 6. Aufgaben für Nina

- [ ] `git push` (Branch `deutsch` liegt nach dem Rebase zwei Commits vor `origin`).
- [ ] Vercel-Preview öffnen und DEV1, DEV2 sowie D1 bis D5 auf dem Smartphone prüfen (Checkliste in der Roadmap, Abschnitt 4e). Bei DEV1 besonders auf Bildschärfe und Lage des Bildes in der Tafel achten.
- [ ] Q-102 (Abnahme DEV2, DEV3, D4), Q-101 (Titel des Jo-Jo-Materials) und Q-011 (Adjektive) entscheiden.

## 7. Aufgaben für Claude Code, sobald Entscheidungen oder Dateien vorliegen

- [ ] V13 umsetzen (Zuordnung ändern oder neues Bild einbinden und testen).
- [ ] Neue oder größere Bilddateien einbinden, Asset-Katalog 4a und Tests aktualisieren.
- [ ] Gegebenenfalls Tafel in DEV2 und DEV3 einbauen.
- [ ] Produktionsbuild (`npm run build`) und Roadmap-Aufräumung (veraltete To-dos in Abschnitt 4a, Motivliste 4b) nachführen.
- [ ] `FEATURES.md` und `docs/DESIGN_SYSTEM.md` für DEV1-Bilder, D3 und D4 nachführen, aber erst nach Abnahme.

## 8. Wichtige Regeln, die weiter gelten

- Vor jeder Bildgenerierung zeigt ChatGPT Nina die geplanten Motive und Prompts (Roadmap 1.5). Die jetzigen 31 Bilder wurden laut Nina anhand der Prompt-Datei erzeugt, das Gate gilt für alles Weitere.
- Kein Text, keine Buchstaben und keine Zahlen im Bild. Antworten bleiben echte UI-Elemente.
- Aufgabentext von DEV1 bleibt „Welches Wort ist ein Verb?“. Er wird nicht in „was passiert auf dem Bild“ geändert, weil das auch ein Adjektiv sein könnte (Entscheidung Nina, 09.12.2026).
- `main` bleibt unangetastet. Kein Merge ohne Ninas Freigabe.

## 9. Offene Punkte, die ich nicht geprüft habe

- Wie die Bilder in der laufenden App aussehen (kein Display verfügbar).
- Ob die Bilder der Nico-Art-Direction genügen (nur Eindeutigkeit wurde beurteilt).
- Ob `vite build` erfolgreich ist (läuft in meiner Umgebung nicht).
