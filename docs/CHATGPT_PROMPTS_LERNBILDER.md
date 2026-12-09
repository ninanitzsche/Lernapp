# ChatGPT-Prompts für Lernbilder (Deutsch und Mathe)

> **Status:** Die Motivideen für DEV1 und die hier ergänzten Figuren-/Nico-Regeln sind von Nina freigegeben. Produktionsmaßstab ist verbindlich docs/DESIGN_SYSTEM.md; dieses Dokument konkretisiert dessen Anwendung auf Lernbilder. Die übrigen Abschnitte gehören nicht automatisch zu EPIC-02 und behalten ihren jeweils dokumentierten Entscheidungs-/Prüfstatus.
> **Arbeitsauftrag:** Die freigegebenen DEV1-Motive werden in der bestehenden Luminous-Fantasy-Bildsprache produziert. Die Motivfreigabe ersetzt nicht die Qualitätsprüfung der erzeugten Einzelassets.
> **Grundlage:** [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [AI_COLLABORATION_SPEC.md](./AI_COLLABORATION_SPEC.md), [VISUELLES_WELTENKONZEPT.md](./VISUELLES_WELTENKONZEPT.md), [DEUTSCH_KONZEPT.md](./DEUTSCH_KONZEPT.md)

## 0. So wird es benutzt

1. Zuerst den **Stilblock** aus Abschnitt 1 in ChatGPT einfügen, danach den Prompt des gewünschten Motivs.
2. Als Bildreferenz für den Stil die vorhandenen Nico-Bilder hochladen (`public/images/snake/app/baby-standard.webp` und `child-standard.webp`). Das Logo (`public/images/logo.webp`) nur als Referenz, nie verändern lassen.
3. Für DEV1 sind die 20 Motive freigegeben. Die verbindliche Stilreferenz ist `DESIGN_SYSTEM.md`; der Junge aus der ersten Bildstudie bleibt als ergänzende Figurenreferenz, ein Mädchen kommt hinzu. Jedes erzeugte Einzelbild wird auf Handlungseindeutigkeit, Stiltreue, Anatomie und technische Qualität geprüft, bevor es als Produktionsasset integriert wird.
4. Dateinamen und Format: PNG oder WebP mit transparentem Hintergrund, 1024 x 1024 Pixel, Motiv mittig mit etwa 8 Prozent Rand.

**Einordnung:** Für Deutsch bleibt Nico die bereits implementierte Schlange und der zentrale Begleiter der App. In Aufgaben dürfen sowohl Nico als auch menschliche Figuren Situationen und Handlungen darstellen. Kinder sind Lernmotiv-Figuren, keine neuen Maskottchen oder Fachwelten. Andere Tiere können dort vorkommen, wo sie das Verb eindeutig darstellen (z. B. Frosch hüpft, Biene summt).

## 1. Stilblock (immer zuerst einfügen)

```text
Du bist Art Director für eine Kinder-Lernapp (Klasse 2, Smartphone im Hochformat).
Stil: Verbindliches "Luminous Fantasy Adventure" gemäß docs/DESIGN_SYSTEM.md:
hochwertige, stilisierte 3D-Fantasy-Spielgrafik mit plastischen Figuren, räumlicher Tiefe,
hochwertigen Materialien und Premium-Mobile-Game-Anmutung. Keine flache Kinderbuchillustration,
kein generischer Cartoon-Look und kein Fotorealismus. Figuren dürfen freundlich und ausdrucksstark
sein, müssen aber wie hochwertige Charaktere aus derselben 3D-Spielwelt wirken.

Licht und Atmosphäre: sorgfältige warme Lichtführung, glaubwürdige weiche Schatten,
dezente Tiefenstaffelung. Biolumineszente Fantasy-Akzente dürfen gezielt eingesetzt werden:
kleine giftgrüne Lichtreflexe, magische Pflanzen- oder Kristallakzente, niemals flächiges Neon.
Die Lernszene bleibt ruhig und eindeutig; Atmosphäre unterstützt das Motiv, statt es zu überlagern.

Farbwelt: Smaragdgrün #00C853, Tiefwald #064D30, warmes Gold #FFD329, Bernstein #FF9D16,
Mitternachtsblau #071D35 und warmes Creme #FFF4DE. Giftgrün #9DFF00 ausschließlich als
kleiner, gezielter Glow-Akzent. Materialqualität, Perspektive, Lichtquelle und Detailgrad
müssen über die gesamte Serie konsistent bleiben.

Menschliche Figuren sind wiederkehrende Lernmotiv-Figuren, keine Maskottchen und keine
eigenständige Fachwelt. Der bereits erzeugte Junge dient als zusätzliche Charakterreferenz:
seine sympathische, lebendige Ausstrahlung darf erhalten bleiben, die finale Ausarbeitung
muss aber in die oben beschriebene 3D-Fantasy-Spielbildsprache übertragen werden.
Ergänze ein Mädchen als gleichwertige wiederkehrende Figur. Beide sollen altersgerecht
(ungefähr 7 Jahre), individuell und vielfältig gestaltet sein. Variiere über die Serie hinweg
Hauttöne, Haarstrukturen und -farben, Gesichtszüge, Kleidung und sichtbare Lebensrealitäten
respektvoll und selbstverständlich. Keine Figur steht stellvertretend für eine ganze Gruppe.

Das Bild ist ein Lernbild: ruhig, kontrastreich und auch auf kleinem Smartphone eindeutig lesbar.
Ein klares Hauptmotiv, keine dekorative Überladung und keine Effekte, die die Handlung verdecken.

Harte Regeln:
- KEINEN Text, keine Buchstaben, keine Zahlen im Bild, es sei denn, der Prompt verlangt es ausdrücklich.
- Keine Logos, keine Markenzeichen, keine echten Personen.
- Kinder und Tiere freundlich, niemals beängstigend oder beschämend.
- Hintergrund transparent. Wenn das nicht geht: einfarbig Creme #FFF4DE ohne Verlauf.
- Quadratisch 1024 x 1024, Motiv mittig, etwa 8 Prozent Rand, nichts abgeschnitten.
- Gleiche Perspektive, gleiche Lichtrichtung und gleicher Detailgrad in allen Bildern einer Serie.
```

## 2. Verben-Bildmotive ("Was macht ...?")

**Figurenkonzept für die Serie:** Der Junge aus der ersten Bildstudie bleibt als wiederkehrende Lernmotiv-Figur erhalten. Ergänzend wird ein Mädchen als gleichwertige Figur eingeführt. Beide werden in der verbindlichen 3D-Fantasy-Bildsprache des Designsystems gestaltet. Die 20 freigegebenen Verben bleiben unverändert; die Figurenverteilung darf über die Motive hinweg variieren. Die Serie zeigt unterschiedliche Hauttöne, Haarstrukturen, Gesichtszüge und Lebensrealitäten respektvoll und ohne stereotype Zuordnung. Menschen sind Bildmotive, nicht neue Fachmaskottchen.

Zweck: Zu einem Bild das passende Verb wählen. Der Text (Verb, Antwortkarten) kommt in der App als echte Komponente, das Bild enthält keinen Text.

Wichtig für die Eindeutigkeit: Jedes Bild muss genau ein Verb zeigen. Ähnliche Paare müssen klar unterscheidbar sein (weinen und lachen, hüpfen und tanzen, schlafen und dösen, frieren und niesen). Kinder, Nico und andere Tiere werden in der verbindlichen Luminous-Fantasy-Bildsprache gestaltet – keine flachen Cliparts und kein abweichender Illustrationsstil. Kinder dürfen die Handlung ausführen; Nico darf selbst als handelnde Schlange auftreten. Keine Zeichnungen aus Schulmaterial nachbauen.

**Figurenregeln für die Serie:**
- Der Junge aus der ersten Bildstudie darf als wiederkehrende menschliche Figur ergänzt werden; ein Mädchen kommt gleichwertig hinzu.
- Die Kinder werden vielfältig dargestellt (z. B. unterschiedliche Hauttöne, Haarstrukturen und Frisuren). Vielfalt wird selbstverständlich und nicht als Sondermotiv umgesetzt.
- Figuren und Tätigkeiten werden nicht stereotyp zugeordnet: Mädchen und Jungen dürfen lesen, essen, schreiben, lachen, tragen, tanzen usw.
- Nicht jedes Motiv braucht ein Kind. Nico kann selbst das Subjekt sein, z. B. „Die Schlange zischt“ (Nico als eindeutig erkennbare Schlange nach den Referenzen in PHASE2_NICO_REFERENZ.md).
- Nico behält seine Schlangen-Anatomie und Identität: langer zusammenhängender Körper, keine Beine, Flossen oder Flügel. Seine erwachsene/legendäre Form orientiert sich am Logo; die Aufgabenbilder erfinden keine neue Nico-Version.

**Verbindliche Bildsprache (nicht optional):**
- Maßgeblich ist docs/DESIGN_SYSTEM.md, nicht ein separater DEV1-Mini-Stil.
- Hochwertige stilisierte 3D-Fantasy-Spielgrafik, plastische Figuren, räumliche Tiefe, konsistente Materialqualität und warme Lichtführung.
- Biolumineszente giftgrüne Akzente gezielt und sparsam einsetzen; Markenpalette und goldene Akzente beachten.
- Lernbilder bleiben ruhig, hell und eindeutig. Dekoration darf die Handlung nicht überlagern.
- Einzelmotive ohne Text, Buchstaben, Zahlen oder UI; bevorzugt freigestellt mit sauberem transparentem Hintergrund, sofern das Motiv dadurch verständlich bleibt.

**Freigegebene erste Serie (20 Verben; Nina, 09.12.2026):**

| Gruppe | Verben |
|---|---|
| Kinder | lesen, schlafen, essen, weinen, lachen, tanzen, tragen, sitzen, niesen, frieren, schwitzen, schreiben |
| Tiere | hüpfen (Frosch), summen (Biene), quaken (Frosch oder Ente), fliegen (Vogel), tauchen (Wal), piepsen (Küken), muhen (Kuh), blöken (Schaf) |

Prompt pro Motiv (Platzhalter ersetzen):

```text
[Stilblock hier einfügen]

Motiv: [FIGUR: z. B. ein Mädchen, ein Junge oder Nico] macht klar erkennbar: [VERB].
Die Figur ist im verbindlichen Luminous-Fantasy-3D-Stil gestaltet. Pose und nötige Gegenstände zeigen die Tätigkeit eindeutig, auch ohne Text. Ganzkörper oder passende Halbfigur; freundlicher, natürlicher Ausdruck.
Dateiname-Vorschlag: deutsch_verb_[verb].webp
Zeige nur diese eine Tätigkeit. Keine zweite Handlung im Hintergrund. Bei Nico die kanonische Schlangenreferenz verwenden und seine Anatomie unverändert korrekt halten.
```

Für andere Tiere dieselbe Vorlage, z. B. „Ein Frosch hüpft“. Für Nico ausdrücklich „Nico, die Schlange, zischt“ oder eine andere passende Handlung verwenden; die vorhandenen Nico-Referenzen als Bildreferenz nutzen.

Checkliste für Nina:

- [ ] Würde ein Kind das Verb ohne Hilfe erraten?
- [ ] Ist ein ähnliches Verb (siehe Paare oben) nicht ebenso plausibel?
- [ ] Kein Text, keine Buchstaben, keine Zahlen im Bild?
- [ ] Alle Bilder der Serie wirken wie aus einer Hand (Licht, Perspektive, Detail)?
- [ ] Freundlich, kein Kind wirkt beschämt oder ängstlich?

## 3. Lesespur: Motivkarten zu Sätzen

Zweck: Satz lesen, das passende Bild wählen, Buchstabe sammeln, am Ende steht ein Lösungswort. Sätze und Buchstaben sind echte Komponenten. Die Sätze unten sind eigene Entwürfe, noch nicht mit Nina abgestimmt.

| Nr | Satz (in der App als Text) | Motiv |
|---|---|---|
| 1 | Die Katze schläft im Korb. | Katze eingerollt in einem Weidenkorb |
| 2 | Der Hund liegt neben dem Ball. | Hund liegt, Ball daneben |
| 3 | Das Kind liest ein Buch. | Kind sitzt, offenes Buch |
| 4 | Die Ente schwimmt im Teich. | Ente auf Wasser |
| 5 | Der Vogel fliegt über den Baum. | Vogel über einer Baumkrone |
| 6 | Das Mädchen isst einen Apfel. | Mädchen mit Apfel |
| 7 | Der Junge trägt eine Kiste. | Junge mit Holzkiste |
| 8 | Die Biene summt auf der Blume. | Biene auf einer Blüte |
| 9 | Der Frosch hüpft auf dem Stein. | Frosch mitten im Sprung über einem Stein |
| 10 | Die Kuh steht auf der Wiese. | Kuh auf Gras |
| 11 | Das Kind lacht laut. | Lachendes Kind |
| 12 | Die Schlange ruht im Moos. | Freundliche Schlange auf Moos (Nico-Stil, nach Referenzbild) |

Prompt pro Karte:

```text
[Stilblock hier einfügen]

Motivkarte für ein Leserätsel. Zeige genau diese Szene: [MOTIV aus der Tabelle].
Die Szene muss sich von den anderen Karten deutlich unterscheiden (anderes Tier, anderer Ort, andere Handlung).
Ein Hauptmotiv, ruhiger Hintergrund, keine Nebenfiguren. Kein Text im Bild.
Dateiname-Vorschlag: deutsch_lesespur_[nr].png
Bei Nr. 12: Nico als Referenz nutzen (angehängtes Bild), Gesicht, Augen und Farbwelt unverändert lassen.
```

Checkliste: wie in Abschnitt 2, zusätzlich: passt das Bild zum Satz und zu keinem anderen Satz der Serie?

## 4. Schreibschrift: Wortkarten (Schulausgangsschrift)

Entscheidung (Nina, 09.12.2026): Die Schreibschrift wird nicht über eine Schriftart gelöst, sondern als Bild von ChatGPT erzeugt, modern und spielerisch. Die Schriftlizenz ist damit ausgeklammert.

**Bewusste Abweichung:** Die Designregeln verlangen sonst, dass Text nie in Bildern steckt. Bei der Schreibschrift ist die Schrift selbst der Lerninhalt. Diese Ausnahme ist vom Projektinhaber entschieden. Damit die Antwortlogik nicht vom Bild abhängt, stehen das richtige Wort und der Alternativtext immer in den App-Daten.

**Risiko, das ich benennen muss:** Bildgeneratoren zeichnen Schreibschrift häufig ungenau. Buchstaben können verwechselbar sein (a und o, n und u, e und l) oder Verbindungen können falsch sein. Ein falsch geformter Buchstabe bringt dem Kind etwas Falsches bei. Deshalb gelten diese Regeln:

- Es werden **ganze Wörter** als Karten erzeugt, keine Einzelbuchstaben, die die App zusammensetzt. Nur so stimmen die Verbindungen.
- Jede Karte prüft Nina Buchstabe für Buchstabe gegen die Schreibseiten im Heft. Ohne diese Prüfung kommt keine Karte in die App.
- Ich beschreibe die Buchstabenformen der Schulausgangsschrift hier bewusst nicht aus dem Gedächtnis, sondern verweise auf eine Vorlage, damit ich nichts Falsches vorgebe.

**Vorlage:** Als Formreferenz dient ein Foto einer Schreibseite aus dem Heft (zum Beispiel die Seite mit M m oder T t). Das ist Ninas Entscheidung. Ich empfehle, ChatGPT ausdrücklich nur die Buchstabenformen und Verbindungen nachahmen zu lassen, nicht die Zeichnungen oder das Layout der Seite.

Erste Wortliste (Arbeitsvorschlag, aus den Seiten abgeleitet, Buchstabenstand der Klasse noch nicht geprüft): Mama, Oma, im, am, mit, in, Toni, Nina, Nico. Weitere Wörter nach Buchstabenstand.

Prompt pro Wortkarte:

```text
[Stilblock hier einfügen, aber diese Regel ersetzen: "Kein Text im Bild" gilt NICHT für das eine Wort dieser Karte.]

Aufgabe: Eine Wortkarte für eine Lern-App. Das Bild zeigt genau ein Wort in deutscher
Schulausgangsschrift (Schreibschrift für Klasse 2): "[WORT]".

Form: Orientiere dich bei Buchstabenformen, Schräglage, Verbindungen und Proportionen genau an der
angehängten Vorlageseite. Kopiere weder deren Zeichnungen noch deren Layout.
Die Buchstaben müssen eindeutig lesbar und richtig verbunden sein. Keine Verzierungen an den Buchstaben selbst,
die Buchstabenform darf nicht verändert werden.

Look: modern und spielerisch. Das Wort steht groß und mittig auf einer weichen, abgerundeten Karte in warmem
Creme #FFF4DE mit dezenter goldener Kontur. Das Wort selbst in Mitternachtsblau #071D35 für beste Lesbarkeit.
Dahinter oder daneben maximal ein kleiner, ruhiger Akzent (Blatt, Kristall, Stern), der das Wort nicht berührt.
Eine feine Hilfslinie als Schreiblinie darunter ist erlaubt.

Zeige nur dieses eine Wort. Kein weiterer Text, keine Zahlen, keine Pfeile.
Dateiname-Vorschlag: deutsch_schreibschrift_[wort].png
```

Checkliste für Nina (für jede Karte):

- [ ] Jeder Buchstabe entspricht der Schreibweise im Heft (Form, Verbindung, Größe)?
- [ ] Ist das Wort ohne Zweifel lesbar (keine Verwechslung a/o, n/u, e/l, m/n)?
- [ ] Kein zusätzlicher Text, keine Zahlen?
- [ ] Der Stil passt zu den anderen Karten?

Falls ChatGPT die Schrift wiederholt falsch erzeugt, ist das ein Grund, Abschnitt 4 zu stoppen. Dann bleiben die Schreibschrift-Spiele zurückgestellt, bis eine verlässliche Quelle für die Buchstabenformen da ist (zum Beispiel eine lizenzierte Schriftart).

## 5. Schreibweg-Infografik (Pilot: M m, T t)

Zweck: zeigen, wo ein Buchstabe beginnt und in welcher Richtung geschrieben wird, ähnlich wie im Heft.

Auch hier gilt: Die Schreibwege (Startpunkt, Richtung, Reihenfolge) müssen zur Vorlageseite passen. Ich schlage einen **Pilot mit vier Buchstaben** vor (M, m, T, t), weil dein Sohn diese gerade übt. Erst wenn der Pilot geprüft ist, folgen weitere.

```text
[Stilblock hier einfügen, Regel zu Text ersetzen: "Der Buchstabe selbst ist erlaubt, sonst kein Text."]

Aufgabe: Eine Schreibweg-Infografik für den Buchstaben "[BUCHSTABE]" in deutscher Schulausgangsschrift.
Zeige den Buchstaben groß, hellgrau, auf einem weichen Creme-Feld.
Darüber den Schreibweg: einen kleinen grünen Startpunkt (#00C853) und eine goldene Linie mit Pfeilspitzen (#FFD329),
die die Schreibrichtung in der richtigen Reihenfolge zeigt.
Bei mehreren Strichen unterscheide sie durch die Reihenfolge der Pfeile, ohne Ziffern im Bild.
Orientiere dich bei Form, Startpunkt, Richtung und Reihenfolge exakt an der angehängten Vorlageseite.
Kein weiterer Text. Spielerisch, aber ruhig.
Dateiname-Vorschlag: deutsch_schreibweg_[buchstabe].png
```

Checkliste: Stimmen Startpunkt, Richtung und Reihenfolge mit dem Heft überein? Sind die Pfeile eindeutig? Ist der Buchstabe korrekt geformt?

## 6. Mathe: Erklär-Infografiken zum Rechnen bis 100

Zwei Fälle, die man trennen muss:

- **In der App:** Der Rechenstrich (Sprünge mit Bögen, Zahlen an den Marken) wird als echte Komponente gebaut, nicht als Bild. Zahlen müssen echte Zahlen sein. Dafür gibt es keinen Bildprompt.
- **Erklärblatt zum Ausdrucken oder Anschauen (nicht in der App):** Dafür kann ChatGPT eine Infografik erzeugen. Hier dürfen Text und Zahlen im Bild stehen. Bildgeneratoren machen aber oft Zahlenfehler. **Jede Zahl muss Nina nachrechnen.**

### 6.1 Erklärblatt "Rechnen mit dem Rechenstrich" (ohne Zehnerübergang)

```text
[Stilblock hier einfügen, Regel zu Text ersetzen: "Text und Zahlen sind für dieses Erklärblatt erlaubt, in großer, gut lesbarer Schrift."]

Aufgabe: Ein Erklärblatt für Kinder (Klasse 2): "So rechnest du mit dem Rechenstrich".
Querformat 3:2. Oben die Rechenaufgabe 23 + 14.
In der Mitte ein Zahlenstrahl: Start bei 23, ein Bogen mit der Beschriftung "+10" nach 33,
danach ein kleinerer Bogen mit der Beschriftung "+4" nach 37. Die Zahlen 23, 33 und 37 stehen unter den Marken.
Darunter die Rechenschritte als Zeilen: "23 + 10 = 33" und "33 + 4 = 37", darunter das Ergebnis "23 + 14 = 37".
Kleine Figur (freundliche Schlange nach Nico-Referenz) zeigt auf den ersten Sprung.
Genau diese Zahlen verwenden, keine anderen, keine Rechenfehler. Ruhig, hell, kontrastreich.
```

Zahlen zum Nachrechnen: 23 + 10 = 33, 33 + 4 = 37, 23 + 14 = 37. Die zweite Aufgabe nach demselben Muster: 32 + 12: 32 + 10 = 42, 42 + 2 = 44.

### 6.2 Erklärblatt "Zehnerübergang" (nur falls gewünscht)

Das Arbeitsblatt der Klasse trägt den Titel "ohne Zehnerübergang". Ob die Klasse den Zehnerübergang schon übt, ist offen. Dieses Blatt also erst nutzen, wenn es so weit ist.

Zehnerübergang heißt: Beim Rechnen wird ein voller Zehner überschritten. Beispiel 28 + 5: Erst bis zum nächsten Zehner auffüllen (28 + 2 = 30), dann den Rest dazu (30 + 3 = 33). Ohne Zehnerübergang bleibt die Einerrechnung unter 10, zum Beispiel 23 + 14 mit 3 + 4 = 7.

```text
[Stilblock hier einfügen, Regel zu Text ersetzen: "Text und Zahlen sind für dieses Erklärblatt erlaubt."]

Aufgabe: Ein Erklärblatt für Kinder (Klasse 2): "Über den Zehner rechnen".
Querformat 3:2. Aufgabe oben: 28 + 5.
Zahlenstrahl: Start bei 28, Bogen "+2" nach 30 (Zehner hervorgehoben, zum Beispiel goldener Marker),
danach Bogen "+3" nach 33. Zahlen 28, 30 und 33 unter den Marken.
Darunter: "28 + 2 = 30", "30 + 3 = 33", Ergebnis "28 + 5 = 33".
Kurzer Merksatz: "Erst zum nächsten Zehner, dann den Rest."
Genau diese Zahlen verwenden. Freundliche Schlange (Nico-Referenz) als Begleiterin.
```

## 7. Nach der Erzeugung

1. Nina prüft jedes Bild mit der jeweiligen Checkliste.
2. Freigegebene Dateien kommen in einen Ordner außerhalb des Repos (wie bei den Nico-Kandidaten im Asset-Katalog). Erst danach übernimmt Claude sie in den Asset-Pfad und bindet sie ein.
3. Der Creative Director trägt die Motive im Asset-Katalog ein. Claude ändert den Katalog nicht.
4. Dateinamen mit Fachpräfix (`deutsch_...`, `mathe_...`), damit spätere Fach-Asset-Sets getrennt bleiben.

---
## 8. Vollständige Prompt-Abdeckung der aktiven Aufgabentypen

Dieser Abschnitt ordnet jedem aktiven Aufgabentyp einen verbindlichen Produktionsprompt zu. Er unterscheidet zwischen Bildstimuli, Aufgabeninhalten (Text bleibt echte App-Oberfläche) und mathematischen Darstellungen (vorzugsweise SVG/Code).

### 8.1 DEV1 – Verb erkennen: 20 konkrete Bildprompts

Gemeinsame Produktionsvorgabe: Den Stilblock aus Abschnitt 1 voranstellen. Bei Nico zusätzlich ein kanonisches Referenzbild aus PHASE2_NICO_REFERENZ.md verwenden. Jedes Bild zeigt genau eine Handlung. Keine Schrift, Buchstaben, Zahlen, Antwortoptionen, Rahmen oder UI. Einzelasset, 1024 × 1024, transparenter Hintergrund, mittig mit Rand. Alle Motive müssen wie aus derselben hochwertigen 3D-Spielwelt wirken.

| ID | Verb / Subjekt | Konkreter Bildprompt und eindeutiges Handlungssignal | Datei |
|---|---|---|---|
| V01 | lesen – Mädchen | Ein etwa siebenjähriges Mädchen mit dunkler, lockiger Haarstruktur hält ein geöffnetes Bilderbuch mit beiden Händen und blickt konzentriert auf die Seiten. Das Buch ist klar geöffnet und im Fokus; keine weitere Tätigkeit. | deutsch_verb_lesen.webp |
| V02 | schlafen – Junge | Ein etwa siebenjähriger Junge mit warmem braunem Hautton schläft sichtbar: geschlossene Augen, entspannter Gesichtsausdruck, Kopf auf einem weichen Kissen. Ruhige Schlafpose, kein Lesen oder Dösen im Sitzen. | deutsch_verb_schlafen.webp |
| V03 | essen – Mädchen | Ein Mädchen hält einen deutlich erkennbaren Apfel direkt am Mund und beißt gerade hinein. Der Biss und die Hand-Mund-Beziehung machen Essen eindeutig. | deutsch_verb_essen.webp |
| V04 | weinen – Junge | Ein Junge weint sichtbar: Tränen laufen über beide Wangen, Mundwinkel nach unten, trauriger Gesichtsausdruck. Keine Angst- oder Verletzungsszene. | deutsch_verb_weinen.webp |
| V05 | lachen – Mädchen | Ein Mädchen lacht herzlich mit offenem, lächelndem Mund und sichtbar fröhlichen Augen. Keine Tränen, kein bloßes neutrales Lächeln. | deutsch_verb_lachen.webp |
| V06 | tanzen – Junge | Ein Junge tanzt in einer dynamischen, aber klar lesbaren Tanzpose: ein Fuß angehoben, Arme rhythmisch bewegt, Körper in Bewegung. Keine Sport- oder Sprungpose. | deutsch_verb_tanzen.webp |
| V07 | tragen – Mädchen | Ein Mädchen trägt eine mittelgroße Kiste mit beiden Armen vor dem Körper. Die Kiste ist sichtbar angehoben und wird gehalten; keine Schiebe- oder Ziehbewegung. | deutsch_verb_tragen.webp |
| V08 | sitzen – Junge | Ein Junge sitzt auf einem einfachen Hocker, beide Beine angewinkelt und das Gesäß klar auf der Sitzfläche. Aufrechte, ruhige Sitzhaltung; keine andere Handlung. | deutsch_verb_sitzen.webp |
| V09 | niesen – Mädchen | Ein Mädchen niest gerade in die Armbeuge: Augen geschlossen, Kopf leicht abgewandt, typische kurze Niesbewegung. Keine Krankheitsszene und kein Ekel. | deutsch_verb_niesen.webp |
| V10 | frieren – Junge | Ein Junge friert sichtbar: Schultern hochgezogen, Arme eng um den Oberkörper gelegt, leicht zitternde Haltung. Dezente kühle Atemluft ist erlaubt; keine Schneelandschaft nötig. | deutsch_verb_frieren.webp |
| V11 | schwitzen – Mädchen | Ein Mädchen schwitzt sichtbar: kleine Schweißperlen auf Stirn und Schläfen, sie wischt sich mit dem Handrücken über die Stirn. Keine Verwechslung mit Weinen. | deutsch_verb_schwitzen.webp |
| V12 | schreiben – Junge | Ein Junge schreibt mit einem Stift auf ein Blatt Papier, die Stiftspitze berührt das Blatt und die Hand befindet sich klar in Schreibhaltung. Keine lesbaren Zeichen oder Wörter auf dem Papier. | deutsch_verb_schreiben.webp |
| V13 | hüpfen – Frosch | Ein grüner Frosch befindet sich eindeutig mitten in einem einzelnen Sprung: Hinterbeine kräftig gestreckt, Körper über dem Boden, klarer Abstand zum Untergrund. Keine menschliche Kleidung. | deutsch_verb_huepfen.webp |
| V14 | summen – Biene | Eine Biene schwebt direkt vor einer Blüte; feine, dezente Bewegung an den Flügeln vermittelt das Summen. Keine Sprechblasen, Lautzeichen oder Schrift. | deutsch_verb_summen.webp |
| V15 | quaken – Frosch | Ein Frosch sitzt am Teichrand mit deutlich aufgeblähter Kehle und geöffnetem Maul in typischer Quak-Pose. Der Körper bleibt ruhig; keine Sprungpose. | deutsch_verb_quaken.webp |
| V16 | fliegen – Vogel | Ein kleiner Vogel fliegt frei durch die Luft, beide Flügel deutlich ausgebreitet und vom Körper weg in einer erkennbaren Flugbewegung. Kein Sitzen auf einem Ast. | deutsch_verb_fliegen.webp |
| V17 | tauchen – Wal | Ein freundlicher Wal gleitet unter einer klar erkennbaren Wasseroberfläche nach unten in das Wasser. Die Unterwasserperspektive zeigt eindeutig das Abtauchen, ohne Sprung aus dem Wasser. | deutsch_verb_tauchen.webp |
| V18 | piepsen – Küken | Ein kleines Küken steht mit geöffnetem Schnabel in einer klaren Rufpose. Keine Lautschrift, keine Buchstaben und keine Sprechblase. | deutsch_verb_piepsen.webp |
| V19 | muhen – Kuh | Eine freundliche Kuh steht in ruhiger Pose mit geöffnetem Maul und leicht angehobener Schnauze, als würde sie muhen. Keine Schrift oder Lautzeichen. | deutsch_verb_muhen.webp |
| V20 | blöken – Schaf | Ein Schaf steht mit geöffnetem Maul in einer klaren Rufpose; Kopf leicht angehoben. Flauschige Wolle, aber keine übertriebene Verniedlichung oder Lautschrift. | deutsch_verb_bloeken.webp |

**Zusatzmotive mit Nico – ergänzende Bildbibliothek, keine Änderung der freigegebenen 20er-Liste:**

| Motiv | Prompt | Datei |
|---|---|---|
| zischen | Nico zischt mit leicht geöffnetem Maul und sichtbarer gespreizter Zungenspitze. Der lange, zusammenhängende Schlangenkörper bleibt sichtbar; lebendig und eindeutig, nicht aggressiv gegen den Betrachter. Kanonische Referenz verwenden. | deutsch_verb_zischen_nico.webp |
| schlängeln | Nico bewegt sich in einer klaren S-förmigen Wellenbewegung vorwärts. Der ganze Körper liegt in einer zusammenhängenden Kurve am Boden; keine Beine, Flossen oder Flügel. | deutsch_verb_schlaengeln_nico.webp |
| ruhen | Nico liegt entspannt eingerollt auf weichem Moos, Augen ruhig geschlossen. Die Haltung zeigt Ausruhen, nicht Schlafen in einem Bett. | deutsch_verb_ruhen_nico.webp |

Nico-Zusatzmotive werden nur dann als Aufgabenoption eingesetzt, wenn das zugehörige Verb im Lernstoff bzw. in der Aufgabenliste vorkommt. Sie erweitern nicht eigenmächtig den fachlich freigegebenen Wortschatz.

### 8.2 DEV1 – Prompt für Aufgaben- und Distraktorprüfung

> Du bist Deutschdidaktiker:in für Klasse 2 und prüfst eine Auswahlaufgabe „Was macht ...?“. Verwende ausschließlich die bereitgestellten Bildbeschreibungen und Verboptionen. Prüfe: Ist die Handlung ohne Text eindeutig? Gibt es genau eine passende Verboption in der Grundform? Sind falsche Optionen plausibel, aber visuell klar falsch? Sind Wörter altersgerecht und im vorgegebenen Lernwortschatz? Werden ähnliche Handlungen (lachen/weinen, frieren/schwitzen, hüpfen/tanzen) nicht verwechselt? Gib je Aufgabe Bild-ID, richtige Lösung, Distraktoren, Mehrdeutigkeit, Entscheidung BESTANDEN/ÜBERARBEITEN und eine konkrete Korrektur aus. Erfinde keine neuen Lernziele und ändere den Wortschatz nicht stillschweigend.

### 8.3 DEV2 – Verb oder Nomen im Satz: Lückensatz-Prompt

DEV2 benötigt keine generierten Bilder. Der Satz ist der Stimulus; Lücke und Optionen sind echte UI-Elemente. Die Lücke muss im Satzinneren stehen.

> Du erstellst redaktionell geprüfte Aufgaben für Klasse 2 zum Erkennen der Groß- und Kleinschreibung von Verben und Nomen. Erzeuge jeweils einen kurzen, natürlichen deutschen Satz mit genau einer Lücke im Satzinneren. Das Zielwort ist entweder ein Verb (klein) oder ein Nomen (groß). Zwei Antwortoptionen unterscheiden sich nur in der Groß-/Kleinschreibung. Der Satzkontext macht genau eine Schreibweise grammatisch eindeutig. Keine Eigennamen, Satzanfänge, Überschriften oder mehrdeutigen Kontexte als Zielwort. Keine Erklärung im Aufgabensatz und keine Lösung im Hinweis. Wortschatz und Satzlänge passen zur angegebenen Schwierigkeitsstufe. Gib Satz mit Lücke, Zielwort, Option A, Option B, richtige Option, Wortart, Begründung der Eindeutigkeit und Stufe aus. Verwirf jeden Satz, bei dem beide Schreibweisen denkbar sind. Verwende Nico-/Terrarium-Wortschatz nur dort, wo der Satz natürlich und eindeutig bleibt.

Muster: „Der Gecko ___ flink auf den Ast.“ → „klettert“ / „Klettert“, Verb klein. Keine Lücke direkt am Satzanfang; keine Aufgabe, deren Lösung allein durch ein Satzzeichen verraten wird.

### 8.4 DEV3 – Verb im Satz finden: Satz- und Wortmaterial-Prompt

DEV3 benötigt keine generierten Bilder. Der vollständige Satz wird als zusammenhängender Text angezeigt; das Kind tippt genau ein Verb an. Die Wortsegmente müssen technisch aus demselben Satz stammen.

> Du erstellst kurze, grammatisch eindeutige Sätze für Klasse 2. Das Kind soll in jedem Satz genau ein Verb finden und antippen. Genau ein eindeutiges Zielverb pro Satz; keine weiteren finiten Verben und keine konkurrierenden Verbformen. Keine zusammengesetzten oder trennbaren Verbformen, wenn dadurch mehrere Satzteile als Zielwort infrage kommen. Keine Modalverb-/Infinitivkonstruktionen. Der Satz ist natürlich, kurz und altersgerecht. Das Verb steht nicht zwingend am Satzende; variiere die Position. Nomen, Adjektive und andere Wortarten dürfen vorkommen, sind aber keine Ziele. Nico und Schlangenwelt dürfen natürlich vorkommen. Schwierigkeitsstufen unterscheiden sich über Satzlänge und Zahl der Nicht-Zielwörter, nicht über mehr als ein mögliches Verb. Gib Satz, Tokenisierung in Originalreihenfolge, genau ein Zieltoken, Begründung und Stufe aus. Verwirf jeden Satz, bei dem ein zweites Wort als Verb analysiert werden könnte. Erfinde keine Grammatikziele außerhalb „ein Verb im Satz finden“.

### 8.5 Lesespur L1 – Satz-Bild-Zuordnung

L1 ist ein ergänzendes Lesespurformat aus dem Deutsch-Konzept, nicht einer der drei DEV-MVP-Aufgabentypen. Bildkarten werden generiert; Satz und Buchstabenleiste bleiben UI.

> Erzeuge eine einzelne Bildkarte im verbindlichen Luminous-Fantasy-3D-Stil. Satz: „[SATZ]“. Zeige ausschließlich: [KONKRETE SZENE]. Ein Hauptmotiv, klare Handlung/Position, ruhiger und möglichst transparenter Hintergrund. Keine Schrift, Buchstaben, Zahlen, Rätsel, Rahmen oder UI. Die Karte darf nicht zugleich zu einem anderen Satz der Serie passen. Wenn Nico vorkommt, nutze seine kanonische Referenz und verändere weder Kopfidentität noch Schlangen-Anatomie. Datei deutsch_lesespur_[nr].webp, 1024 × 1024.

### 8.6 Mathe D1–D5 – Geometrie-Prompts

**Wichtige Produktionsentscheidung:** Geometrische Aufgabenstimuli werden nach Möglichkeit als SVG bzw. mit vorhandenen UI-Komponenten erzeugt. Bildgeneratoren sind für exakte Ecken, Seiten, Kanten und räumliche Beziehungen nicht verlässlich genug. Die Prompts dienen zur Konzeption und nur falls ein separates Bildasset wirklich nötig ist als kontrollierte Vorlage. Mathematische Korrektheit wird nie dem Bildgenerator überlassen.

**D1 – Formen erkennen**

> Erstelle einen neutralen, fachlich exakten Stimulus für „Formen erkennen“ (Klasse 2). Zeige genau die angeforderte ebene Form: [FORM]. Frontale orthogonale Ansicht, keine Perspektive, keine Verzerrung, keine Überlagerung. Die Kontur ist geschlossen und klar. Keine Muster, Schattenkanten oder Dekorationen, die als zusätzliche Seiten interpretiert werden könnten. Heller ruhiger Hintergrund, kontrastreiche Kontur, keine Beschriftung. Gib Eckenanzahl und Seitenanzahl separat an und prüfe, dass Bild und Spezifikation übereinstimmen.

**D2 – Ecken und Seiten zählen**

> Konzipiere einen klaren Stimulus zum Zählen von Ecken und Seiten an [FORM]. Zeige die vollständige Form frontal, ohne Perspektive und ohne verdeckte Kontur. Jede Ecke ist ein einzelner eindeutiger Treffpunkt zweier Seiten. Jede Seite ist genau ein gerades Liniensegment zwischen zwei benachbarten Ecken. Keine Pfeile, Punkte, Nummern oder Hervorhebungen, die die Lösung vorwegnehmen. Gib die erwartete Ecken- und Seitenzahl separat als Inhaltsangabe aus. Der Stimulus muss exakt dazu passen.

**D3 – Körper erkennen**

> Erstelle eine fachlich korrekte 3D-Darstellung des geometrischen Körpers [KÖRPER]. Nutze eine ruhige isometrische bzw. kindgerechte Dreiviertelansicht, in der die charakteristische Silhouette erkennbar bleibt. Keine perspektivische Übertreibung. Licht und Schatten dürfen Flächen sichtbar machen, aber keine zusätzlichen Kanten vortäuschen. Keine aufgedruckten Muster, Dekorationen oder Beschriftungen. Hintergrund neutral und hell. Gib die geometrischen Merkmale separat an.

**D4 – Flächen, Ecken und Kanten**

> Erstelle eine geometrisch korrekte Darstellung von [KÖRPER] für eine Aufgabe zu Flächen, Ecken und Kanten. Verwende eine feste, nachvollziehbare Dreiviertelperspektive. Sichtbare Kanten sind klar; verdeckte Kanten werden nur dann gestrichelt dargestellt, wenn die Aufgabenstellung dies ausdrücklich verlangt. Keine dekorativen Linien, Materialnähte oder Lichtreflexe, die als Kanten missverstanden werden könnten. Keine Beschriftung und keine Zählmarkierungen. Liefere die erwartete Anzahl von Flächen, Ecken und Kanten separat und prüfe die Konsistenz zwischen Darstellung und Angabe.

**D5 – Links, rechts und zwischen**

> Erstelle eine eindeutige räumliche Anordnung für die Beziehung [RELATION]. Kamera frontal auf die Szene gerichtet; links und rechts beziehen sich auf die Perspektive des Kindes vor dem Bildschirm, nicht auf die Figuren. Für „zwischen“ gibt es genau zwei klar getrennte Bezugspunkte und genau ein Objekt dazwischen. Keine Symmetrie, keine überlappenden Objekte, keine Perspektivtäuschung und keine zusätzlichen Objekte, die eine zweite Lösung ermöglichen. Ruhiger heller Hintergrund, klare Abstände, keine Schrift oder UI. Beschreibe separat die korrekte Relation aus Sicht des Kindes.

### 8.7 Schreibschrift und Schreibweg – Qualitätsgrenze

Die Prompts aus Abschnitt 4 und 5 bleiben ergänzende, nicht automatisch aktive Aufgabenformate. Jede erzeugte Schreibschriftkarte muss mit der konkreten Heftvorlage Zeichen für Zeichen verglichen werden. Schreibwege dürfen ausschließlich nach geprüfter Vorlage erstellt werden. Keine automatische Übernahme in die App ohne diese Prüfung.

### 8.8 Abdeckungsmatrix

| Aufgabentyp | Prompt-Art | Bild erforderlich? | Quelle / Einsatz |
|---|---|---:|---|
| DEV1 Verb erkennen | 20 Einzelbildprompts + Aufgabenprüfprompt | Ja | Aktiver Deutsch-MVP |
| DEV2 Groß-/Kleinschreibung im Lückensatz | Satz-/Inhaltsprompt | Nein | Aktiver Deutsch-MVP |
| DEV3 Verb im Satz finden | Satz-/Tokenisierungsprompt | Nein | Aktiver Deutsch-MVP |
| L1 Lesespur | Bildkartenprompt + Satz-Bild-Prüfung | Ja | Ergänzendes Deutsch-Konzept |
| Schreibschrift-Wortkarten | Wortkartenprompt | Ja, Text ist Lerninhalt | Ergänzendes Format, Vorlage zwingend |
| Schreibweg-Infografik | Infografikprompt | Ja, Vorlage zwingend | Ergänzendes Format |
| D1 Formen erkennen | Geometrie-Spezifikation | Vorzugsweise nein (SVG/UI) | Mathe |
| D2 Ecken und Seiten zählen | Geometrie-Spezifikation | Vorzugsweise nein (SVG/UI) | Mathe |
| D3 Körper erkennen | Geometrie-Spezifikation | Vorzugsweise nein (SVG/UI) | Mathe |
| D4 Flächen, Ecken und Kanten | Geometrie-Spezifikation | Vorzugsweise nein (SVG/UI) | Mathe |
| D5 Links, rechts und zwischen | Szenen-/Relationsspezifikation | Vorzugsweise nein (SVG/UI) | Mathe |
| Mathe-Erklärblätter | Erklärinfografikprompt | Ja, nur außerhalb der App | Zusatzmaterial |
