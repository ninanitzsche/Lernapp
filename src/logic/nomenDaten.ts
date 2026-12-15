// Inhalte für das Lernfeld Nomen (Fach Deutsch, Lernfeld DEN). Eigene Wörter und Sätze, nicht aus dem Lehrwerk übernommen.
// STATUS: fachlich freigegeben von Nina am 15.12.2026 (docs/DEUTSCH_KONZEPT.md, Abschnitt 16). Änderungen an den Listen brauchen ihre Freigabe.
// Inhalte stehen als Daten hier und nicht in den Generatoren, damit Seeds, Golden-Tests und Pausenstand stabil bleiben.

/** Wofür ein Nomen steht. "Mensch" statt "Person", weil Kinder das Wort so kennen. */
export type Kategorie = 'tier' | 'pflanze' | 'ding' | 'mensch'

/** Nomen in der Einzahl, groß geschrieben, nach Kategorie. Jedes Wort steht in genau einer Kategorie und ist ohne Zusatzwissen eindeutig. */
export const KATEGORIE_NOMEN: Record<Kategorie, readonly string[]> = {
  tier: ['Katze', 'Hund', 'Vogel', 'Gecko', 'Schildkröte', 'Krokodil', 'Chamäleon', 'Schlange', 'Frosch', 'Biene', 'Echse'],
  pflanze: ['Baum', 'Blume', 'Gras', 'Busch', 'Kaktus', 'Tulpe'],
  ding: ['Ball', 'Buch', 'Tisch', 'Stuhl', 'Korb', 'Schuh', 'Tasche', 'Stein', 'Haus', 'Terrarium', 'Teller', 'Löffel'],
  mensch: ['Kind', 'Mädchen', 'Junge', 'Lehrerin', 'Bäcker', 'Nachbar'],
}

/**
 * Welche Kategorien als falsche Antworten erlaubt sind. Bewusst eingeschränkt, damit es nie zwei vertretbare Antworten gibt:
 * Ein Mensch ist biologisch auch ein Tier, ein Baum wird im Alltag manchmal "Ding" genannt. Deshalb kommen diese Paare nicht zusammen vor.
 */
export const FALSCH_AUS: Record<Kategorie, readonly Kategorie[]> = {
  tier: ['ding', 'pflanze'],
  pflanze: ['tier', 'ding', 'mensch'],
  ding: ['tier', 'mensch'],
  mensch: ['tier', 'pflanze', 'ding'],
}

/** Die Frage je Kategorie, ohne Erklärung. */
export const KATEGORIE_FRAGE: Record<Kategorie, string> = {
  tier: 'Welches Nomen ist ein Tier?',
  pflanze: 'Welches Nomen ist eine Pflanze?',
  ding: 'Welches Nomen ist ein Ding?',
  mensch: 'Welches Nomen ist ein Mensch?',
}

/** Ein Satz mit genau einem Nomen und ohne Eigennamen. `nomen` ist der Index des Nomens in `woerter`. Satzzeichen zeigt die Oberfläche an. */
export interface NomenSatz { woerter: readonly string[]; nomen: number }

/**
 * Jeder Satz hat genau ein Nomen. Der Satzanfang ("Der", "Die", "Das") ist großgeschrieben, ist aber ein Artikel und kein Nomen.
 * Keine Adjektive (Q-011 ist offen) und keine Eigennamen, die ebenfalls Nomen wären.
 */
export const NOMEN_SAETZE: readonly NomenSatz[] = [
  // kurz (bis 3 Wörter): Stufe leicht
  { woerter: ['Der', 'Gecko', 'klettert'], nomen: 1 },
  { woerter: ['Die', 'Schlange', 'zischt'], nomen: 1 },
  { woerter: ['Der', 'Frosch', 'hüpft'], nomen: 1 },
  { woerter: ['Die', 'Katze', 'schläft'], nomen: 1 },
  { woerter: ['Das', 'Krokodil', 'gähnt'], nomen: 1 },
  { woerter: ['Der', 'Vogel', 'singt'], nomen: 1 },
  { woerter: ['Das', 'Kind', 'lacht'], nomen: 1 },
  { woerter: ['Der', 'Hund', 'bellt'], nomen: 1 },
  // mittel (4 bis 5 Wörter)
  { woerter: ['Die', 'Schildkröte', 'kriecht', 'langsam'], nomen: 1 },
  { woerter: ['Das', 'Chamäleon', 'schleicht', 'leise'], nomen: 1 },
  { woerter: ['Die', 'Schlange', 'schläft', 'heute', 'lange'], nomen: 1 },
  { woerter: ['Der', 'Frosch', 'hüpft', 'sehr', 'weit'], nomen: 1 },
  { woerter: ['Die', 'Echse', 'sonnt', 'sich', 'gern'], nomen: 1 },
  { woerter: ['Die', 'Katze', 'putzt', 'sich', 'gründlich'], nomen: 1 },
  { woerter: ['Der', 'Hund', 'rennt', 'schnell', 'weg'], nomen: 1 },
  // lang (ab 6 Wörtern): Stufe knifflig
  { woerter: ['Die', 'Schlange', 'zischt', 'und', 'züngelt', 'laut'], nomen: 1 },
  { woerter: ['Der', 'Frosch', 'quakt', 'und', 'hüpft', 'weg'], nomen: 1 },
  { woerter: ['Das', 'Krokodil', 'schwimmt', 'und', 'gähnt', 'laut'], nomen: 1 },
  { woerter: ['Der', 'Gecko', 'klettert', 'hoch', 'und', 'runter'], nomen: 1 },
  { woerter: ['Die', 'Schildkröte', 'kriecht', 'sehr', 'langsam', 'weiter'], nomen: 1 },
  { woerter: ['Das', 'Chamäleon', 'sitzt', 'ganz', 'still', 'da'], nomen: 1 },
  { woerter: ['Der', 'Hund', 'rennt', 'schnell', 'und', 'bellt', 'laut'], nomen: 1 },
]
