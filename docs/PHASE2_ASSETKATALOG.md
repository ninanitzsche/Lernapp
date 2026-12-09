# Phase 2 – Asset-Katalog und Produktionsstatus

> **Branch:** `design/luminous-fantasy-adventure`
> **Status:** Arbeitskatalog; keine Konzeptgrafik gilt automatisch als Produktionsasset.
> **Leitdokumente:** [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) · [PHASE2_ASSETPLAN.md](./PHASE2_ASSETPLAN.md) · [PHASE2_NICO_REFERENZ.md](./PHASE2_NICO_REFERENZ.md) · [PHASE2_NICO_EMOTIONSMATRIX.md](./PHASE2_NICO_EMOTIONSMATRIX.md)

## Statusdefinitionen

| Status | Bedeutung |
|---|---|
| Bestand | Bereits im Repository vorhanden; technische und visuelle Eignung kann noch offen sein |
| Konzept | Stil-/Motivstudie, nicht für die Laufzeit geeignet |
| Zu produzieren | Benötigtes Einzelasset ohne freigegebene Produktionsdatei |
| Freigegeben | Visuell vom Projektinhaber bestätigt |
| Produktionsasset | Einzeldatei mit geprüftem Zuschnitt, Transparenz, Größe und Format |
| Integriert | Im Code referenziert und in der App visuell geprüft |

## 1. Charakter Nico

| Assetgruppe | Bestand / Referenz | Zielumfang | Status | Nächster Schritt |
|---|---|---:|---|---|
| Baby neutral | `public/images/snake/app/baby-standard.webp`; neuer Kandidat `nico_baby_neutral.webp` (ZIP außerhalb des Repos) | 1 | Bestand + Kandidat technisch geprüft, visuell offen | Kandidat prüfen; erst nach Freigabe in den Repo-Assetpfad übernehmen |
| Kleinkind neutral | `public/images/snake/app/smallChild-standard.webp` | 1 | Bestand | Als Basis behalten; Kontinuität prüfen |
| Kind neutral | `public/images/snake/app/child-standard.webp` | 1 | Bestand | Augen-/Kopfkontinuität harmonisieren |
| Teenager neutral | `public/images/snake/app/teen-standard.webp` | 1 | Bestand | Silhouette behalten; reifere, weniger niedliche Wirkung |
| Erwachsen/legendär neutral | Logo + `adult-standard.webp` | 1 | Bestand / zu überarbeiten | App-Pose an Logo-Identität annähern |
| Emotionen | Emotionsmatrix | 35 | Zu produzieren | 7 Zustände aus 5 freigegebenen Basen ableiten |

### 1.1 Laufzeit- und Freigabestatus der Charakterdateien

Die tatsächliche Laufzeitzuordnung wurde in `src/ui/Snake.tsx` geprüft:

- Die App lädt Charakterbilder aus `public/images/snake/app/{stage}-{expression}.webp`.
- Bildbasierte Gesichtsausdrücke werden aktuell nur für `baby`, `smallChild` und `child` verwendet.
- Für `teen` liegen zusätzliche Dateien im Repository, sie werden von der aktuellen Laufzeitlogik nicht als Gesichtsausdrücke aktiviert. Sie bleiben bis zur visuellen Prüfung Referenzmaterial.
- Für `adult` ist im App-Ordner nur `adult-standard.webp` vorhanden. Dieses Bild ist laut `PHASE2_NICO_REFERENZ.md` nicht die kanonische Endform; das unveränderte Logo definiert die Identität der höchsten Stufe.
- Die Emotionsmatrix beschreibt sieben Zielzustände je Entwicklungsstufe. Das Ziel von 35 Zustandsdarstellungen bedeutet nicht, dass 35 neue Bilder ungeprüft oder unabhängig voneinander erzeugt werden sollen. Zuerst werden fünf neutrale Basen freigegeben; anschließend werden benötigte Emotionen daraus konsistent abgeleitet.
- Die vorhandenen Dateien in `public/images/snake/app/` bleiben unangetastet, bis Ersatzdateien freigegeben und sämtliche Laufzeitreferenzen geprüft sind.

Der jüngste Bestandsbereinigungs-Commit hat unreferenzierte Rohdateien und Altordner entfernt. Die oben genannten App-WebP-Dateien sowie `public/images/logo.webp` sind im aktuellen Branch weiterhin vorhanden. Das ist eine Dateibaum-/Codeprüfung, keine erneute visuelle Bildabnahme.

## 2. Terrarium und Welt

| Assetgruppe | Bestand | Zielumfang | Status | Nächster Schritt |
|---|---|---:|---|---|
| Terrarium-Hintergrund | `terrarium1.webp`, `terrarium2.webp` | 1–2 | Bestand / Stilabgleich offen | Luminous-Fantasy-Tiefe und UI-Ruheflächen prüfen |
| Modulare Naturbausteine | Wurzeln, Äste, Moos, Steine, Pflanzen | 8–12 | Zu prüfen / teilweise Bestand | Wiederverwendbare Vordergrund-/Hintergrundteile katalogisieren |
| Magische Akzente | Kristalle, Glow-Pflanzen, Sporen | 5–8 | Zu produzieren / Bestand prüfen | Als separate Layer gestalten |
| Lernansicht-Hintergrund | noch keiner freigegeben | 1 | Zu produzieren | Reduzierte, kontrastarme Variante |

## 3. Shop- und Terrariumobjekte

| Assetgruppe | Bestand | Zielumfang | Status | Nächster Schritt |
|---|---|---:|---|---|
| Shop-Objekte | 44 Gegenstände im Katalog (`src/logic/shop.ts`), 45 WebP in `snake/app/shop` (44 Gegenstände plus Standardhintergrund `terrarium1.webp`), 45 PNG-Quellen in `snake/Shop` | Bestand wiederverwenden | Bestand | Vollständige Sichtprüfung, Duplikate und Stilabweichungen markieren |
| Pflanzen / Töpfe | Teil des Bestands | 4–6 | Bestand / zu prüfen | Perspektive und Material vereinheitlichen |
| Kristalle / Steine | Teil des Bestands | 4–6 | Bestand / zu prüfen | Luminous-Fantasy-Material definieren |
| Nester / Äste / Rückzugsorte | Bestand teilweise vorhanden | 3–5 | Bestand / zu prüfen | Schlangenspezifische Motive ergänzen |
| Futter | bestehende Motive | 1–3 | Bestand | Als separate Requisite, nie in Emotion einbetten |

## 4. Belohnungen und Fortschritt

| Assetgruppe | Zielumfang | Status | Nächster Schritt |
|---|---:|---|---|
| Schuppenband / Schwierigkeitsanzeige | 1 Grundmotiv + 0–3 gefüllte Zustände | Zu produzieren | Zeigt leicht/mittel/knifflig; keine Sammelwährung (siehe `REWARD_SYSTEM.md`) |
| Pokale / Medaillen | 3–5 | Zu produzieren / Bestand prüfen | Terrarium-Belohnungen konsistent gestalten |
| Relikt / Expertenbereich | 1 Tür + 3–5 Relikte | Zu produzieren | Erst nach Themenabschluss sichtbar; bestehende Spiellogik beachten |
| Wissensalbum-Themenillustrationen | modular je Lernfeld | Zu produzieren | Motivsystem definieren; keine Fachwelten anderer Fächer vorwegnehmen |

## 4a. Aufgabenillustrationen DEV1 und Pergamenttafeln (Stand 09.12.2026)

Quelle der aktiven Zuordnung ist `src/logic/verbenBilder.ts`; Tests in `src/logic/verbenBilder.test.ts` sichern den aktiven Pool, Dateivollständigkeit, Verbzuordnung, ausgeschlossene Nomen und Alt-Texte ab. Die Originale liegen unverändert in `assets/eingang/`; alle 31 gelieferten Verb-WebP bleiben in `public/images/verben/`, die vier Tafeln in `public/images/hintergruende/`.

**Status: 19 von 20 freigegebenen Lernzielen haben derzeit ein eindeutiges aktives Bild.** Die elf zusätzlichen Dateien sowie das unpassende Tanzmotiv bleiben erhalten, werden aber nicht zufällig in DEV1 verwendet. Das verhindert, dass zusätzliche oder mehrdeutige Motive den freigegebenen Wortschatz verwässern.

**Creative-Direction-Entscheidungen (09.12.2026):**

- **V06 tanzen – Junge: noch offen.** `a_06_tanzenHuepfen_junge.webp` zeigt visuell eher einen Sprung als eine Tanzbewegung und könnte mit „hüpfen“ verwechselt werden. Die Datei ist deshalb zurückgestellt. Es wird kein Ersatzbild ohne Ninas vorherige Promptfreigabe generiert. „Tanzen“ kommt bis dahin nicht in DEV1 vor.
- **V13 hüpfen – Frosch:** `b_09_springen_frosch-stein.webp` wird als `hüpfen` eingesetzt. Der Frosch befindet sich mit gestreckten Beinen klar in der Luft über einem Stein – ein einzelner Sprung, passend zum freigegebenen Prompt. Der historische Dateiname bleibt unverändert; die didaktische Zuordnung ist explizit in `dateiVerb` dokumentiert.
- **V16 fliegen – Vogel:** `b_05_fliegen_vogel.webp` ist die klarere Flugdarstellung. Das doppeldeutige Motiv `a_16_singenFliegen_vogel.webp` bleibt zurückgestellt.
- **V17 tauchen – Wal:** `a_17_schwimmenTauchen_wal.webp` zeigt einen Wal unter der Wasseroberfläche in abwärts gerichteter Bewegung und wird als `tauchen` verwendet. Der historische Motivname bleibt dokumentiert.
- **V18 piepsen – Küken:** `a_18_piepen_kueken.webp` zeigt ein Küken mit geöffnetem Schnabel und wird als `piepsen` verwendet; das Verb wurde in `VERBEN` ergänzt. Der Dateiname bleibt unverändert.
- Die übrigen 15 Motive werden mit der in der Tabelle angegebenen freigegebenen Handlung verwendet. Es wird kein neues Bild generiert.

| Prompt-ID | Datei | Aktives Verb | Ausgeschlossene Nomen |
|---|---|---|---|
| V01 | `a_01_lesen_maedchen-buch.webp` | lesen | Kind, Buch |
| V02 | `a_02_schlafen_junge-kissen.webp` | schlafen | Kind |
| V03 | `a_03_essen_maedchen-apfel.webp` | essen | Kind, Apfel |
| V04 | `a_04_weinen_junge.webp` | weinen | Kind |
| V05 | `a_05_lachen_maedchen.webp` | lachen | Kind |
| V07 | `a_07_tragen_maedchen-kiste.webp` | tragen | Kind |
| V08 | `a_08_sitzen_junge-hocker.webp` | sitzen | Kind, Stuhl |
| V09 | `a_09_niesenHusten_maedchen.webp` | niesen | Kind |
| V10 | `a_10_frieren_junge-brille-jacke.webp` | frieren | Kind |
| V11 | `a_11_schwitzen_maedchen.webp` | schwitzen | Kind |
| V12 | `a_12_schreiben_junge-stift.webp` | schreiben | Kind, Tisch |
| V13 | `b_09_springen_frosch-stein.webp` | hüpfen | Stein, Teich |
| V14 | `a_14_summen_biene-blume.webp` | summen | Blume |
| V15 | `a_15_quaken_frosch-stein.webp` | quaken | Stein, Teich |
| V16 | `b_05_fliegen_vogel.webp` | fliegen | Vogel |
| V17 | `a_17_schwimmenTauchen_wal.webp` | tauchen | keine |
| V18 | `a_18_piepen_kueken.webp` | piepsen | keine |
| V19 | `a_19_muhen_kuh.webp` | muhen | Wiese |
| V20 | `a_20_bloeken_schaf.webp` | blöken | Wiese |

**Zurückgestellte Dateien (12, bleiben im Repository, sind nicht im DEV1-Pool):**

- `a_06_tanzenHuepfen_junge.webp` – mehrdeutige Sprungpose, nicht als „tanzen“ geeignet.
- `a_16_singenFliegen_vogel.webp` – mehrdeutig; für „fliegen“ ist V16 klarer.
- `b_01_schlafen_katze-korb.webp`, `b_02_liegen_hund-ball.webp`, `b_03_lesen_junge-buch.webp`, `b_04_schwimmen_ente-teich.webp`, `b_06_essen_maedchen-apfel.webp`, `b_07_tragen_junge-kiste.webp`, `b_08_summen_biene-blume.webp`, `b_10_muhen_kuh-weide.webp`, `b_11_lachen_junge.webp`, `b_12_schlafen_schlange-eingerollt.webp` – zusätzliche Varianten, die für die erste Serie nicht benötigt werden.

**Bild- und Tafelgröße:** Die 19 aktiven Verbenbilder bleiben vorerst bei 302 × 254 Pixel, die Tafeln bei ca. 653 × 599 Pixel. Die vorhandenen Assets werden nicht pauschal neu erzeugt oder hochskaliert. Für das fehlende Lernziel „tanzen“ ist ein neues, eindeutig lesbares Einzelmotiv vorgesehen; es wird erst nach Bestätigung des konkreten Prompts produziert.

**Darstellung:** Visual `bild` (`src/logic/tasks.ts`), Komponente `VerbBildKarte` (`src/ui/Visuals.tsx`), Stile `.pergament`, `.pergament-inhalt`, `.verbbild` (`src/index.css`). Die Pergamenttafel wird je Aufgabe aus dem Zufallsgenerator gezogen und ist damit je Seed gleich. Die Tafeln werden bisher nur in DEV1 verwendet, nicht in DEV2 und DEV3.

Pergamenttafeln (`public/images/hintergruende/`): `pergament_1_schlange-links-berg-kristalle.webp`, `pergament_2_schlange-schlaeft-eichel.webp`, `pergament_3_schlange-links-wegweiser.webp`, `pergament_4_schlange-schaut-ast-blaetter.webp`. Auf jeder Tafel sitzt eine Schlange links neben der Pergamentfläche.

## 5. Technische Abnahme pro Produktionsasset

### Erster Nico-Kandidat (noch nicht integriert)

- Datei: `nico_baby_neutral.webp` (im Paket `nico_phase2_first_production_candidate.zip`, außerhalb des Repositories)
- Maße: 1328 × 1317 px
- Format: WebP, RGBA / echter Alpha-Kanal
- Dateigröße: ca. 230 KB
- Status: technisch geprüft, visuelle Freigabe offen



- [ ] Einzelmotiv ohne Beschriftung, Rahmen oder UI
- [ ] Transparenter Hintergrund, falls freigestellt benötigt
- [ ] Alpha-Kanal tatsächlich vorhanden und sauber (kein simuliertes Schachbrett)
- [ ] Keine abgeschnittenen Konturen; sinnvoller transparenter Rand
- [ ] Auflösung passend zum konkreten UI-Einsatz
- [ ] Dateiformat und Dateigröße optimiert
- [ ] Keine anatomischen Fehler bei Nico (insbesondere keine Flossen, Beine oder Flügel)
- [ ] Darstellung in hellem und dunklem UI-Kontext geprüft
- [ ] Code-Referenz und Fallback geprüft
- [ ] Asset-Pfad und Verwendung dokumentiert

## 6. Aktuelle Produktionsregel

Konzepttafeln, die mehrere Figuren, Beschriftungen, Panels oder Hintergründe enthalten, werden ausschließlich als visuelle Referenzen geführt. Vor Integration werden die Motive als echte Einzeldateien erstellt, technisch geprüft und erst danach in der Laufzeit verwendet.
