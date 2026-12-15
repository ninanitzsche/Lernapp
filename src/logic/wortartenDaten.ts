// Inhalte für das Lernfeld Wortarten (Fach Deutsch, Lernfeld DEW): Nomen, Verb, Adjektiv.
// STATUS: fachlich freigegeben von Nina am 15.12.2026 (docs/DEUTSCH_KONZEPT.md, Abschnitt 16). Änderungen an den Listen brauchen ihre Freigabe.
// Adjektive sind neu (Wunsch Nina, 15.12.2026). Sie waren bisher bewusst nicht im Umfang (Q-011).

export type Wortart = 'nomen' | 'verb' | 'adjektiv'

export const WORTART_NAME: Record<Wortart, string> = { nomen: 'Nomen', verb: 'Verb', adjektiv: 'Adjektiv' }
export const WORTART_MIT_ARTIKEL: Record<Wortart, string> = { nomen: 'ein Nomen', verb: 'ein Verb', adjektiv: 'ein Adjektiv' }

/** Adjektive in der Grundform, klein. Alle sind ohne Zusatzwissen eindeutig und kein Verb oder Nomen in kleiner Schreibung. */
export const ADJEKTIVE: readonly string[] = [
  'groß', 'klein', 'schnell', 'langsam', 'laut', 'leise', 'grün', 'bunt', 'müde', 'hungrig', 'lustig', 'schlau',
  'weich', 'kalt', 'warm', 'nass', 'faul', 'mutig',
]

/** Ein Satz mit genau einem Nomen, einem Verb und einem Adjektiv, jeweils als Index. Das Adjektiv steht vor dem Nomen und ist gebeugt (kleine, grüne). */
export interface WortartSatz { woerter: readonly string[]; nomen: number; verb: number; adjektiv: number }

/** Jedes Wort außer diesen drei ist ein Artikel. Keine Adverbien wie "schnell" nach dem Verb, weil Kinder sie für Adjektive halten könnten. */
export const WORTART_SAETZE: readonly WortartSatz[] = [
  { woerter: ['Der', 'kleine', 'Gecko', 'klettert'], adjektiv: 1, nomen: 2, verb: 3 },
  { woerter: ['Die', 'grüne', 'Schlange', 'zischt'], adjektiv: 1, nomen: 2, verb: 3 },
  { woerter: ['Das', 'müde', 'Krokodil', 'gähnt'], adjektiv: 1, nomen: 2, verb: 3 },
  { woerter: ['Der', 'bunte', 'Vogel', 'singt'], adjektiv: 1, nomen: 2, verb: 3 },
  { woerter: ['Die', 'langsame', 'Schildkröte', 'kriecht'], adjektiv: 1, nomen: 2, verb: 3 },
  { woerter: ['Der', 'hungrige', 'Frosch', 'quakt'], adjektiv: 1, nomen: 2, verb: 3 },
  { woerter: ['Die', 'faule', 'Katze', 'schläft'], adjektiv: 1, nomen: 2, verb: 3 },
  { woerter: ['Das', 'lustige', 'Chamäleon', 'tanzt'], adjektiv: 1, nomen: 2, verb: 3 },
]

/** Aussagen über Wortarten für Stufe 3. Jede Aussage ist eindeutig wahr oder falsch (Schulregeln für Klasse 2). */
export const REGELN: readonly { text: string; wahr: boolean }[] = [
  { text: 'Nomen schreibt man groß.', wahr: true },
  { text: 'Verben sagen, was jemand tut.', wahr: true },
  { text: 'Adjektive sagen, wie etwas ist.', wahr: true },
  { text: 'Nomen sind Namen für Dinge, Tiere und Menschen.', wahr: true },
  { text: 'Verben schreibt man klein.', wahr: true },
  { text: 'Adjektive schreibt man klein.', wahr: true },
  { text: 'Verben sind Namen für Tiere.', wahr: false },
  { text: 'Adjektive sagen, was jemand tut.', wahr: false },
  { text: 'Nomen schreibt man klein.', wahr: false },
  { text: 'Ein Verb sagt, wie etwas ist.', wahr: false },
  { text: 'Nomen sagen, was jemand tut.', wahr: false },
  { text: 'Adjektive schreibt man groß.', wahr: false },
]
