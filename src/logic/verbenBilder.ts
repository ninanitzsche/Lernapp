// Zuordnung Verb zu Bild für DEV1 (EPIC-02). Die Bilder liegen in `public/images/verben/`, die Pergamenttafeln in
// `public/images/hintergruende/`. Dateinamen sind stabil und tragen die Bild-ID (a_01 ...) aus der Eingangsablage `assets/eingang/`.
//
// Regeln für die Zuordnung:
// - Der aktive DEV1-Pool entspricht exakt den 20 freigegebenen Motiven aus CHATGPT_PROMPTS_LERNBILDER.md §8.1.
// - Die übrigen gelieferten Bilder bleiben im Repository, sind aber ausdrücklich nicht Teil des Aufgabenpools.
// - `dateiVerb` dokumentiert historische Dateinamen, deren Motivbezeichnung vom didaktisch gewählten Verb abweicht.
// - `nomenAusschluss` verhindert, dass sichtbare Nomen als zweite richtige Antwort wirken.
// - `alt` beschreibt das Bild, ohne das gesuchte Verb zu verraten.

export interface VerbBild {
  /** Bild-ID aus der Eingangsablage, zum Beispiel "a_01". */
  id: string
  /** Dateiname in `public/images/verben/`. */
  datei: string
  /** Das Verb in der Grundform, klein geschrieben. Muss in `VERBEN` stehen. */
  verb: string
  /** Historische Motivbezeichnung im Dateinamen, falls sie vom didaktischen Verb abweicht. */
  dateiVerb?: string
  /** Nomen aus `NOMEN`, die auf dem Bild zu sehen sind. */
  nomenAusschluss: readonly string[]
  /** Beschreibung für Screenreader. Nennt nicht das gesuchte Verb. */
  alt: string
}

const KIND = ['Kind']

/** Die verbindliche DEV1-Auswahl aus docs/CHATGPT_PROMPTS_LERNBILDER.md §8.1. */
export const DEV1_FREIGEGEBENE_VERBEN: readonly string[] = [
  'lesen', 'schlafen', 'essen', 'weinen', 'lachen', 'tanzen', 'tragen', 'sitzen', 'niesen', 'frieren',
  'schwitzen', 'schreiben', 'hüpfen', 'summen', 'quaken', 'fliegen', 'tauchen', 'piepsen', 'muhen', 'blöken',
]

/** Gelieferte Dateien, die vorerst nicht zum freigegebenen 20er-Pool gehören. Sie bleiben als Assets erhalten. */
export const DEV1_ZURUECKGESTELLTE_BILDER: readonly string[] = [
  'a_16_singenFliegen_vogel.webp',
  'b_01_schlafen_katze-korb.webp',
  'b_02_liegen_hund-ball.webp',
  'b_03_lesen_junge-buch.webp',
  'b_04_schwimmen_ente-teich.webp',
  'b_06_essen_maedchen-apfel.webp',
  'b_07_tragen_junge-kiste.webp',
  'b_08_summen_biene-blume.webp',
  'b_10_muhen_kuh-weide.webp',
  'b_11_lachen_junge.webp',
  'b_12_schlafen_schlange-eingerollt.webp',
]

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
  { id: 'a_17', datei: 'a_17_schwimmenTauchen_wal.webp', verb: 'tauchen', dateiVerb: 'schwimmenTauchen', nomenAusschluss: [], alt: 'Ein blauer Wal unter der Wasseroberfläche.' },
  { id: 'a_18', datei: 'a_18_piepen_kueken.webp', verb: 'piepsen', dateiVerb: 'piepen', nomenAusschluss: [], alt: 'Ein gelbes Küken mit geöffnetem Schnabel auf einer Wiese.' },
  { id: 'a_19', datei: 'a_19_muhen_kuh.webp', verb: 'muhen', nomenAusschluss: ['Wiese'], alt: 'Eine braun-weiße Kuh hebt den Kopf, das Maul ist geöffnet.' },
  { id: 'a_20', datei: 'a_20_bloeken_schaf.webp', verb: 'blöken', nomenAusschluss: ['Wiese'], alt: 'Ein Schaf mit weißer Wolle hebt den Kopf, das Maul ist geöffnet.' },
  { id: 'b_05', datei: 'b_05_fliegen_vogel.webp', verb: 'fliegen', nomenAusschluss: ['Vogel'], alt: 'Ein blauer Vogel mit ausgebreiteten Flügeln vor blauem Himmel.' },
  { id: 'b_09', datei: 'b_09_springen_frosch-stein.webp', verb: 'hüpfen', dateiVerb: 'springen', nomenAusschluss: ['Stein', 'Teich'], alt: 'Ein grüner Frosch mit gestreckten Beinen in der Luft über einem Stein.' },
]

/** Pergamenttafeln als Aufgabenhintergrund, Dateien in `public/images/hintergruende/`. Die Reihenfolge ist Teil der Zuordnung. */
export const TAFELN: readonly string[] = [
  'pergament_1_schlange-links-berg-kristalle.webp',
  'pergament_2_schlange-schlaeft-eichel.webp',
  'pergament_3_schlange-links-wegweiser.webp',
  'pergament_4_schlange-schaut-ast-blaetter.webp',
]
