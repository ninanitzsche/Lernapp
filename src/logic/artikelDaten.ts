// Inhalte für das Lernfeld Artikel (Fach Deutsch, Lernfeld DEA): bestimmter Artikel (der, die, das) und unbestimmter Artikel (ein, eine).
// STATUS: fachlich freigegeben von Nina am 15.12.2026 (docs/DEUTSCH_KONZEPT.md, Abschnitt 16). Änderungen an den Listen brauchen ihre Freigabe.
// Nur der Nominativ. Formen wie "den", "dem", "einen" und "einem" kommen nicht vor, sie gehören zu den Fällen und sind nicht Teil des Plans für Klasse 2.

export type Genus = 'der' | 'die' | 'das'

/** Ein Nomen mit seinem bestimmten Artikel. Geschlecht nach Duden. */
export interface ArtikelNomen { nomen: string; artikel: Genus }

/**
 * Nomen nach Stufe. Leicht sind Wörter, die Kinder täglich sagen. Mittel hat auch Überraschungen (das Mädchen, das Ei).
 * Knifflig sind Wörter, bei denen das Geschlecht nicht auf der Hand liegt (der Gecko, das Chamäleon, das Terrarium).
 */
export const ARTIKEL_NOMEN: Record<1 | 2 | 3, readonly ArtikelNomen[]> = {
  1: [
    { nomen: 'Hund', artikel: 'der' }, { nomen: 'Ball', artikel: 'der' }, { nomen: 'Baum', artikel: 'der' },
    { nomen: 'Tisch', artikel: 'der' }, { nomen: 'Stuhl', artikel: 'der' },
    { nomen: 'Katze', artikel: 'die' }, { nomen: 'Blume', artikel: 'die' }, { nomen: 'Tasche', artikel: 'die' }, { nomen: 'Schlange', artikel: 'die' },
    { nomen: 'Buch', artikel: 'das' }, { nomen: 'Haus', artikel: 'das' }, { nomen: 'Kind', artikel: 'das' },
  ],
  2: [
    { nomen: 'Frosch', artikel: 'der' }, { nomen: 'Apfel', artikel: 'der' }, { nomen: 'Korb', artikel: 'der' },
    { nomen: 'Teich', artikel: 'der' }, { nomen: 'Stein', artikel: 'der' }, { nomen: 'Schuh', artikel: 'der' },
    { nomen: 'Wiese', artikel: 'die' }, { nomen: 'Zunge', artikel: 'die' }, { nomen: 'Echse', artikel: 'die' }, { nomen: 'Schuppe', artikel: 'die' },
    { nomen: 'Mädchen', artikel: 'das' }, { nomen: 'Ei', artikel: 'das' }, { nomen: 'Auto', artikel: 'das' }, { nomen: 'Boot', artikel: 'das' },
  ],
  3: [
    { nomen: 'Gecko', artikel: 'der' }, { nomen: 'Ast', artikel: 'der' }, { nomen: 'Löffel', artikel: 'der' }, { nomen: 'Teller', artikel: 'der' },
    { nomen: 'Schildkröte', artikel: 'die' }, { nomen: 'Biene', artikel: 'die' }, { nomen: 'Pfütze', artikel: 'die' },
    { nomen: 'Krokodil', artikel: 'das' }, { nomen: 'Chamäleon', artikel: 'das' }, { nomen: 'Terrarium', artikel: 'das' }, { nomen: 'Tier', artikel: 'das' },
  ],
}

/** Unbestimmter Artikel zum Geschlecht: der und das werden zu "ein", die wird zu "eine". */
export const UNBESTIMMT: Record<Genus, 'ein' | 'eine'> = { der: 'ein', die: 'eine', das: 'ein' }

export const BESTIMMTE_ARTIKEL: readonly string[] = ['der', 'die', 'das']
export const UNBESTIMMTE_ARTIKEL: readonly string[] = ['ein', 'eine']

/**
 * Satz für die Suche nach dem Artikel. Die Indizes zeigen auf den Artikel im Satz, `null` heißt: Dieser Artikel kommt nicht vor.
 * Es kommt nie derselbe Artikeltyp zweimal vor, sonst gäbe es zwei richtige Antworten.
 * Kein "Das ist ...": Dort ist "Das" ein Fürwort und kein Artikel. Keine Formen mit "den", "dem", "einen", "einem".
 */
export interface ArtikelSatz { woerter: readonly string[]; bestimmt: number | null; unbestimmt: number | null }

/** Leicht: genau ein Artikel im Satz. Das Kind soll den Artikel erkennen. */
export const SAETZE_EIN_ARTIKEL: readonly ArtikelSatz[] = [
  { woerter: ['Ein', 'Gecko', 'klettert'], bestimmt: null, unbestimmt: 0 },
  { woerter: ['Die', 'Schlange', 'zischt'], bestimmt: 0, unbestimmt: null },
  { woerter: ['Der', 'Frosch', 'hüpft'], bestimmt: 0, unbestimmt: null },
  { woerter: ['Eine', 'Katze', 'schläft'], bestimmt: null, unbestimmt: 0 },
  { woerter: ['Das', 'Krokodil', 'gähnt'], bestimmt: 0, unbestimmt: null },
  { woerter: ['Ein', 'Vogel', 'singt'], bestimmt: null, unbestimmt: 0 },
  { woerter: ['Eine', 'Schildkröte', 'kriecht'], bestimmt: null, unbestimmt: 0 },
  { woerter: ['Der', 'Hund', 'bellt'], bestimmt: 0, unbestimmt: null },
]

/** Mittel: ein bestimmter und ein unbestimmter Artikel, kurzer Satz. */
export const SAETZE_ZWEI_ARTIKEL: readonly ArtikelSatz[] = [
  { woerter: ['Der', 'Gecko', 'ist', 'ein', 'Kletterer'], bestimmt: 0, unbestimmt: 3 },
  { woerter: ['Die', 'Schlange', 'ist', 'eine', 'Sängerin'], bestimmt: 0, unbestimmt: 3 },
  { woerter: ['Das', 'Krokodil', 'ist', 'ein', 'Schwimmer'], bestimmt: 0, unbestimmt: 3 },
  { woerter: ['Der', 'Frosch', 'ist', 'ein', 'Springer'], bestimmt: 0, unbestimmt: 3 },
  { woerter: ['Die', 'Schildkröte', 'ist', 'eine', 'Läuferin'], bestimmt: 0, unbestimmt: 3 },
  { woerter: ['Das', 'Chamäleon', 'ist', 'ein', 'Künstler'], bestimmt: 0, unbestimmt: 3 },
  { woerter: ['Die', 'Katze', 'ist', 'eine', 'Jägerin'], bestimmt: 0, unbestimmt: 3 },
  { woerter: ['Der', 'Vogel', 'ist', 'ein', 'Flieger'], bestimmt: 0, unbestimmt: 3 },
]

/** Knifflig: lange Sätze mit zwei Teilen, ein bestimmter und ein unbestimmter Artikel, in wechselnder Reihenfolge. */
export const SAETZE_LANG: readonly ArtikelSatz[] = [
  { woerter: ['Dort', 'sitzt', 'eine', 'Echse', 'und', 'hier', 'schläft', 'die', 'Schlange'], unbestimmt: 2, bestimmt: 7 },
  { woerter: ['Hier', 'schläft', 'die', 'Katze', 'und', 'dort', 'klettert', 'ein', 'Gecko'], bestimmt: 2, unbestimmt: 7 },
  { woerter: ['Dort', 'schwimmt', 'das', 'Krokodil', 'und', 'hier', 'sitzt', 'ein', 'Frosch'], bestimmt: 2, unbestimmt: 7 },
  { woerter: ['Heute', 'kommt', 'ein', 'Vogel', 'und', 'morgen', 'kommt', 'die', 'Biene'], unbestimmt: 2, bestimmt: 7 },
  { woerter: ['Hier', 'zischt', 'eine', 'Schlange', 'und', 'dort', 'quakt', 'der', 'Frosch'], unbestimmt: 2, bestimmt: 7 },
  { woerter: ['Dort', 'sitzt', 'ein', 'Gecko', 'und', 'hier', 'kriecht', 'die', 'Schildkröte'], unbestimmt: 2, bestimmt: 7 },
]
