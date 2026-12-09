// Inhalte für das Lernfeld Verben (Fach Deutsch). Eigene Wörter und Sätze, nicht aus dem Lehrwerk übernommen.
// STATUS: ENTWURF. Die Listen sind noch nicht von Nina fachlich freigegeben (docs/DEUTSCH_KONZEPT.md, Abschnitt 11.4).
// Inhalte stehen als Daten hier und nicht in den Generatoren, damit Seeds, Golden-Tests und Pausenstand stabil bleiben.

/** Verben in der Grundform, klein geschrieben. Es gibt keine Zeitformen (Entscheidung DE-9). */
export const VERBEN: readonly string[] = [
  'schlafen', 'essen', 'lesen', 'tragen', 'weinen', 'frieren', 'hüpfen', 'summen', 'quaken', 'fliegen', 'lachen',
  'tanzen', 'sitzen', 'schreiben', 'laufen', 'malen', 'singen', 'springen', 'trinken', 'spielen', 'rufen', 'baden',
  // Schlangen und Reptilien
  'zischen', 'schleichen', 'kriechen', 'züngeln', 'klettern', 'schwimmen', 'tauchen', 'häuten',
  // Verben, die nur über ein Bild in DEV1 vorkommen (verbenBilder.ts)
  'niesen', 'schwitzen', 'piepsen', 'muhen', 'blöken', 'liegen',
]

/** Nomen in der Einzahl, groß geschrieben. */
export const NOMEN: readonly string[] = [
  'Katze', 'Hund', 'Ball', 'Buch', 'Baum', 'Haus', 'Tisch', 'Apfel', 'Blume', 'Stein', 'Korb', 'Teich', 'Vogel', 'Kind',
  'Stuhl', 'Wiese', 'Schuh', 'Tasche',
  // Schlangen und Reptilien
  'Schlange', 'Echse', 'Gecko', 'Schildkröte', 'Krokodil', 'Chamäleon', 'Schuppe', 'Zunge', 'Terrarium', 'Ast',
]

/** Kleine Wörter, die weder Verb noch Nomen sind. Sie stehen klein und nehmen dem Kind den Hinweis "groß = Nomen". */
export const KLEINWOERTER: readonly string[] = ['und', 'im', 'mit', 'in', 'am', 'auf', 'dann']

/** Eigennamen in den Sätzen. Sie werden immer großgeschrieben und sind deshalb nie die Lücke in DEV2. */
export const NAMEN: readonly string[] = ['Mia', 'Nico', 'Nina', 'Toni', 'Oma', 'Mama', 'Papa']

/** Ein Satz mit genau einem Verb. `verb` ist der Index des Verbs in `woerter`. Satzzeichen werden von der Oberfläche angezeigt. */
export interface VerbSatz { woerter: readonly string[]; verb: number }

export const VERB_SAETZE: readonly VerbSatz[] = [
  // kurz (bis 3 Wörter): Stufe leicht
  { woerter: ['Mia', 'liest'], verb: 1 },
  { woerter: ['Nico', 'lacht'], verb: 1 },
  { woerter: ['Oma', 'singt'], verb: 1 },
  { woerter: ['Nina', 'malt'], verb: 1 },
  { woerter: ['Der', 'Hund', 'bellt'], verb: 2 },
  { woerter: ['Das', 'Kind', 'schläft'], verb: 2 },
  { woerter: ['Der', 'Vogel', 'fliegt'], verb: 2 },
  { woerter: ['Der', 'Frosch', 'hüpft'], verb: 2 },
  { woerter: ['Die', 'Schlange', 'zischt'], verb: 2 },
  { woerter: ['Der', 'Gecko', 'klettert'], verb: 2 },
  { woerter: ['Das', 'Krokodil', 'gähnt'], verb: 2 },
  // mittel (4 bis 5 Wörter)
  { woerter: ['Die', 'Katze', 'schläft', 'im', 'Korb'], verb: 2 },
  { woerter: ['Papa', 'trinkt', 'einen', 'Tee'], verb: 1 },
  { woerter: ['Mama', 'liest', 'ein', 'Buch'], verb: 1 },
  { woerter: ['Toni', 'spielt', 'mit', 'dem', 'Ball'], verb: 1 },
  { woerter: ['Das', 'Mädchen', 'isst', 'einen', 'Apfel'], verb: 2 },
  { woerter: ['Der', 'Junge', 'trägt', 'die', 'Tasche'], verb: 2 },
  { woerter: ['Die', 'Kinder', 'tanzen', 'im', 'Garten'], verb: 2 },
  { woerter: ['Die', 'Schlange', 'züngelt', 'im', 'Terrarium'], verb: 2 },
  { woerter: ['Die', 'Schildkröte', 'kriecht', 'langsam'], verb: 2 },
  { woerter: ['Das', 'Krokodil', 'schwimmt', 'im', 'Teich'], verb: 2 },
  // lang (ab 6 Wörtern): Stufe knifflig
  { woerter: ['Die', 'Biene', 'summt', 'auf', 'der', 'Blume'], verb: 2 },
  { woerter: ['Der', 'Frosch', 'sitzt', 'auf', 'dem', 'Stein'], verb: 2 },
  { woerter: ['Nico', 'und', 'Nina', 'laufen', 'zum', 'Teich'], verb: 3 },
  { woerter: ['Am', 'Morgen', 'trinkt', 'Papa', 'einen', 'Tee'], verb: 2 },
  { woerter: ['Der', 'Hund', 'springt', 'über', 'den', 'Zaun'], verb: 2 },
  { woerter: ['Die', 'Schlange', 'schleicht', 'durch', 'das', 'Gras'], verb: 2 },
  { woerter: ['Das', 'Chamäleon', 'sitzt', 'auf', 'dem', 'Ast'], verb: 2 },
  { woerter: ['Die', 'Schildkröte', 'kriecht', 'über', 'den', 'Stein'], verb: 2 },
]
