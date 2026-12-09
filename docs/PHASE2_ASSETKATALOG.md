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

Quelle der Zuordnung ist `src/logic/verbenBilder.ts`; Tests in `src/logic/verbenBilder.test.ts` prüfen Datei, Verb, ausgeschlossene Nomen und Alt-Text. Die Originale liegen unverändert in `assets/eingang/` (nicht im Auslieferungsordner), die Kopien mit denselben Dateinamen in `public/images/verben/` (31 Dateien) und `public/images/hintergruende/` (4 Dateien).

**Status: Integriert im Code, nicht visuell geprüft.** Eine Sichtprüfung der laufenden App steht aus. Die Verben bei den vier mehrdeutigen Motiven sind von Nina bestätigt.

**Technische Eckdaten (gemessen):** Verbenbilder WebP, 302 × 254 Pixel (nicht quadratisch, abweichend vom Vorschlag 512 × 512 in der Roadmap), insgesamt ca. 1,0 MB. Pergamenttafeln WebP, ca. 653 × 599 Pixel, insgesamt ca. 364 KB. Auf Smartphones mit hoher Pixeldichte kann die Darstellung weich wirken; das ist bei der Sichtprüfung zu beurteilen.

**Darstellung:** Visual `bild` (`src/logic/tasks.ts`), Komponente `VerbBildKarte` (`src/ui/Visuals.tsx`), Stile `.pergament`, `.pergament-inhalt`, `.verbbild` (`src/index.css`). Die Pergamenttafel wird je Aufgabe aus dem Zufallsgenerator gezogen und ist damit je Seed gleich. Die Tafeln werden bisher nur in DEV1 verwendet, nicht in DEV2 und DEV3.

**Entscheidungen (Nina, 09.12.2026):** DEV1 fragt nur Verben, zu denen es ein Bild gibt. Die Tafel wechselt je Aufgabe reproduzierbar. Bei mehrdeutigen Motiven wird ein Verb festgelegt (tanzenHuepfen: tanzen, niesenHusten: niesen, singenFliegen: singen, schwimmenTauchen: schwimmen). Das ist unkritisch, weil DEV1 pro Aufgabe nur ein Verb unter den Optionen hat.

| ID | Datei | Verb | Ausgeschlossene Nomen |
|---|---|---|---|
| a_01 | `a_01_lesen_maedchen-buch.webp` | lesen | Kind, Buch |
| a_02 | `a_02_schlafen_junge-kissen.webp` | schlafen | Kind |
| a_03 | `a_03_essen_maedchen-apfel.webp` | essen | Kind, Apfel |
| a_04 | `a_04_weinen_junge.webp` | weinen | Kind |
| a_05 | `a_05_lachen_maedchen.webp` | lachen | Kind |
| a_06 | `a_06_tanzenHuepfen_junge.webp` | tanzen | Kind |
| a_07 | `a_07_tragen_maedchen-kiste.webp` | tragen | Kind |
| a_08 | `a_08_sitzen_junge-hocker.webp` | sitzen | Kind, Stuhl |
| a_09 | `a_09_niesenHusten_maedchen.webp` | niesen | Kind |
| a_10 | `a_10_frieren_junge-brille-jacke.webp` | frieren | Kind |
| a_11 | `a_11_schwitzen_maedchen.webp` | schwitzen | Kind |
| a_12 | `a_12_schreiben_junge-stift.webp` | schreiben | Kind, Tisch |
| a_14 | `a_14_summen_biene-blume.webp` | summen | Blume |
| a_15 | `a_15_quaken_frosch-stein.webp` | quaken | Stein, Teich |
| a_16 | `a_16_singenFliegen_vogel.webp` | singen | Vogel |
| a_17 | `a_17_schwimmenTauchen_wal.webp` | schwimmen | keine |
| a_18 | `a_18_piepen_kueken.webp` | piepen | keine |
| a_19 | `a_19_muhen_kuh.webp` | muhen | Wiese |
| a_20 | `a_20_bloeken_schaf.webp` | blöken | Wiese |
| b_01 | `b_01_schlafen_katze-korb.webp` | schlafen | Katze, Korb |
| b_02 | `b_02_liegen_hund-ball.webp` | liegen | Hund, Ball, Wiese |
| b_03 | `b_03_lesen_junge-buch.webp` | lesen | Kind, Buch |
| b_04 | `b_04_schwimmen_ente-teich.webp` | schwimmen | Teich |
| b_05 | `b_05_fliegen_vogel.webp` | fliegen | Vogel |
| b_06 | `b_06_essen_maedchen-apfel.webp` | essen | Kind, Apfel |
| b_07 | `b_07_tragen_junge-kiste.webp` | tragen | Kind |
| b_08 | `b_08_summen_biene-blume.webp` | summen | Blume |
| b_09 | `b_09_springen_frosch-stein.webp` | springen | Stein, Teich |
| b_10 | `b_10_muhen_kuh-weide.webp` | muhen | Wiese |
| b_11 | `b_11_lachen_junge.webp` | lachen | Kind |
| b_12 | `b_12_schlafen_schlange-eingerollt.webp` | schlafen | Schlange |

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
