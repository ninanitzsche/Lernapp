// Zuordnung Verb zu Bild für DEV1 (EPIC-02). Die Bilder liegen in `public/images/verben/`, die Pergamenttafeln in
// `public/images/hintergruende/`. Dateinamen sind stabil und tragen die Bild-ID (a_01 ...) aus der Eingangsablage `assets/eingang/`.
//
// Regeln für die Zuordnung:
// - Jedes Bild gehört zu genau einem Verb. Bei Motiven, die zwei Handlungen zeigen (tanzenHuepfen, niesenHusten, singenFliegen,
//   schwimmenTauchen), steht hier die Entscheidung. Das ist unkritisch, weil DEV1 immer nur ein Verb unter den Optionen hat.
// - `nomenAusschluss` nennt Nomen aus `NOMEN`, die das Bild zeigt. Sie werden in DEV1 nicht als Distraktor gezogen, damit nicht
//   ein Wort, das auf dem Bild zu sehen ist, wie eine zweite richtige Antwort wirkt.
// - `alt` beschreibt, was zu sehen ist, ohne das Verb zu nennen (Roadmap 5.1: Bildtexte dürfen die Antwort nicht verraten).
// STATUS: ENTWURF der Zuordnung, die Auswahl der Verben bei den vier mehrdeutigen Motiven ist von Nina zu bestätigen.

export interface VerbBild {
  /** Bild-ID aus der Eingangsablage, zum Beispiel "a_01". */
  id: string
  /** Dateiname in `public/images/verben/`. */
  datei: string
  /** Das Verb in der Grundform, klein geschrieben. Muss in `VERBEN` stehen. */
  verb: string
  /** Nomen aus `NOMEN`, die auf dem Bild zu sehen sind. */
  nomenAusschluss: readonly string[]
  /** Beschreibung für Screenreader. Nennt nicht das gesuchte Verb. */
  alt: string
}

const KIND = ['Kind']

export const VERB_BILDER: readonly VerbBild[] = [
  { id: 'a_01', datei: 'a_01_lesen_maedchen-buch.webp', verb: 'lesen', nomenAusschluss: [...KIND, 'Buch'], alt: 'Ein Mädchen mit lockigem Haar schaut in ein aufgeschlagenes Buch.' },
  { id: 'a_02', datei: 'a_02_schlafen_junge-kissen.webp', verb: 'schlafen', nomenAusschluss: KIND, alt: 'Ein Junge mit Locken liegt mit geschlossenen Augen auf einem Kissen.' },
  { id: 'a_03', datei: 'a_03_essen_maedchen-apfel.webp', verb: 'essen', nomenAusschluss: [...KIND, 'Apfel'], alt: 'Ein Mädchen beißt in einen roten Apfel.' },
  { id: 'a_04', datei: 'a_04_weinen_junge.webp', verb: 'weinen', nomenAusschluss: KIND, alt: 'Ein Junge mit Tränen auf den Wangen und verzogenem Gesicht.' },
  { id: 'a_05', datei: 'a_05_lachen_maedchen.webp', verb: 'lachen', nomenAusschluss: KIND, alt: 'Ein Mädchen mit geschlossenen Augen und weit geöffnetem Mund strahlt.' },
  { id: 'a_06', datei: 'a_06_tanzenHuepfen_junge.webp', verb: 'tanzen', nomenAusschluss: KIND, alt: 'Ein Junge mit ausgestreckten Armen, ein Fuß ist vom Boden gelöst, im Wald.' },
  { id: 'a_07', datei: 'a_07_tragen_maedchen-kiste.webp', verb: 'tragen', nomenAusschluss: KIND, alt: 'Ein Mädchen hält eine große Holzkiste in den Armen.' },
  { id: 'a_08', datei: 'a_08_sitzen_junge-hocker.webp', verb: 'sitzen', nomenAusschluss: [...KIND, 'Stuhl'], alt: 'Ein Junge auf einem Holzhocker im Wald.' },
  { id: 'a_09', datei: 'a_09_niesenHusten_maedchen.webp', verb: 'niesen', nomenAusschluss: KIND, alt: 'Ein Mädchen hält sich den Arm vor Mund und Nase.' },
  { id: 'a_10', datei: 'a_10_frieren_junge-brille-jacke.webp', verb: 'frieren', nomenAusschluss: KIND, alt: 'Ein Junge mit Brille und dicker Jacke hat die Arme vor der Brust verschränkt.' },
  { id: 'a_11', datei: 'a_11_schwitzen_maedchen.webp', verb: 'schwitzen', nomenAusschluss: KIND, alt: 'Ein Mädchen wischt sich mit dem Arm über die feuchte Stirn.' },
  { id: 'a_12', datei: 'a_12_schreiben_junge-stift.webp', verb: 'schreiben', nomenAusschluss: [...KIND, 'Tisch'], alt: 'Ein Junge beugt sich mit einem Bleistift in der Hand über ein Blatt Papier.' },
  { id: 'a_14', datei: 'a_14_summen_biene-blume.webp', verb: 'summen', nomenAusschluss: ['Blume'], alt: 'Eine Biene mit durchsichtigen Flügeln neben einer rosa Blume.' },
  { id: 'a_15', datei: 'a_15_quaken_frosch-stein.webp', verb: 'quaken', nomenAusschluss: ['Stein', 'Teich'], alt: 'Ein grüner Frosch sitzt auf einem Stein am Wasser, das Maul ist weit geöffnet.' },
  { id: 'a_16', datei: 'a_16_singenFliegen_vogel.webp', verb: 'singen', nomenAusschluss: ['Vogel'], alt: 'Ein blauer Vogel mit orangefarbener Brust, die Flügel ausgebreitet, der Schnabel geöffnet.' },
  { id: 'a_17', datei: 'a_17_schwimmenTauchen_wal.webp', verb: 'schwimmen', nomenAusschluss: [], alt: 'Ein blauer Wal unter der Wasseroberfläche.' },
  { id: 'a_18', datei: 'a_18_piepen_kueken.webp', verb: 'piepen', nomenAusschluss: [], alt: 'Ein gelbes Küken mit geöffnetem Schnabel auf einer Wiese.' },
  { id: 'a_19', datei: 'a_19_muhen_kuh.webp', verb: 'muhen', nomenAusschluss: ['Wiese'], alt: 'Eine braun-weiße Kuh hebt den Kopf, das Maul ist geöffnet.' },
  { id: 'a_20', datei: 'a_20_bloeken_schaf.webp', verb: 'blöken', nomenAusschluss: ['Wiese'], alt: 'Ein Schaf mit weißer Wolle hebt den Kopf, das Maul ist geöffnet.' },
  { id: 'b_01', datei: 'b_01_schlafen_katze-korb.webp', verb: 'schlafen', nomenAusschluss: ['Katze', 'Korb'], alt: 'Eine rote Katze liegt mit geschlossenen Augen in einem Korb mit Decke.' },
  { id: 'b_02', datei: 'b_02_liegen_hund-ball.webp', verb: 'liegen', nomenAusschluss: ['Hund', 'Ball', 'Wiese'], alt: 'Ein goldbrauner Hund mit offenen Augen, neben ihm ein Fußball im Gras.' },
  { id: 'b_03', datei: 'b_03_lesen_junge-buch.webp', verb: 'lesen', nomenAusschluss: [...KIND, 'Buch'], alt: 'Ein Junge schaut in ein aufgeschlagenes Buch.' },
  { id: 'b_04', datei: 'b_04_schwimmen_ente-teich.webp', verb: 'schwimmen', nomenAusschluss: ['Teich'], alt: 'Eine weiße Ente auf einem Teich.' },
  { id: 'b_05', datei: 'b_05_fliegen_vogel.webp', verb: 'fliegen', nomenAusschluss: ['Vogel'], alt: 'Ein blauer Vogel mit ausgebreiteten Flügeln vor blauem Himmel.' },
  { id: 'b_06', datei: 'b_06_essen_maedchen-apfel.webp', verb: 'essen', nomenAusschluss: [...KIND, 'Apfel'], alt: 'Ein Mädchen hält einen roten Apfel vor den Mund.' },
  { id: 'b_07', datei: 'b_07_tragen_junge-kiste.webp', verb: 'tragen', nomenAusschluss: KIND, alt: 'Ein Junge geht mit einer großen Holzkiste in den Händen einen Weg entlang.' },
  { id: 'b_08', datei: 'b_08_summen_biene-blume.webp', verb: 'summen', nomenAusschluss: ['Blume'], alt: 'Eine Biene schwebt vor einer rosa Blume.' },
  { id: 'b_09', datei: 'b_09_springen_frosch-stein.webp', verb: 'springen', nomenAusschluss: ['Stein', 'Teich'], alt: 'Ein grüner Frosch mit gestreckten Beinen in der Luft über einem Stein.' },
  { id: 'b_10', datei: 'b_10_muhen_kuh-weide.webp', verb: 'muhen', nomenAusschluss: ['Wiese'], alt: 'Eine braun-weiße Kuh mit Glocke steht auf einer Weide.' },
  { id: 'b_11', datei: 'b_11_lachen_junge.webp', verb: 'lachen', nomenAusschluss: KIND, alt: 'Ein Junge mit geschlossenen Augen und weit geöffnetem Mund strahlt.' },
  { id: 'b_12', datei: 'b_12_schlafen_schlange-eingerollt.webp', verb: 'schlafen', nomenAusschluss: ['Schlange'], alt: 'Eine grüne Schlange liegt eingerollt mit geschlossenen Augen im Gras.' },
]

/** Pergamenttafeln als Aufgabenhintergrund, Dateien in `public/images/hintergruende/`. Die Reihenfolge ist Teil der Zuordnung. */
export const TAFELN: readonly string[] = [
  'pergament_1_schlange-links-berg-kristalle.webp',
  'pergament_2_schlange-schlaeft-eichel.webp',
  'pergament_3_schlange-links-wegweiser.webp',
  'pergament_4_schlange-schaut-ast-blaetter.webp',
]
