// Fach-Schicht: Beschreibung eines Fachs. Siehe docs/DEUTSCH_KONZEPT.md, Abschnitt 11.
// Ein Fach besteht aus zwei getrennten Teilen:
//  1. einem reinen Datenkatalog (Lernfelder, Aufgabentypen, Namen). Er enthält keine Funktionen und verweist nicht auf `Task`,
//     weil aus ihm die Typen `Topic` und `TaskType` abgeleitet werden. Sonst entstünde ein Typ-Zirkel.
//  2. den Generatoren, die je Aufgabentyp eine Aufgabe erzeugen.
// Ein neues Fach legt ein Modul unter `faecher/` an und trägt es in `faecher/index.ts` ein. Der Rest des Spiels ändert sich nicht.
import type { Rng } from './rng.ts'
import type { Stufe, Task } from './tasks.ts'

export interface FachKatalog {
  readonly id: string
  readonly name: string
  /**
   * `imMix`: Das Lernfeld taucht in gemischten Runden, Knobelrunden und im Buchmodus auf.
   * `phase`: `aktuell` steht im Mittelpunkt (Hauptrunde, Abschnitt "Jetzt dran"). `wiederholung` ist im Unterricht abgeschlossen,
   * bleibt spielbar (Abschnitt "Schon geschafft", ein Teil jeder Mischrunde, Buchmodus). Sterne, Pokale und Münzen hängen nicht an der Phase.
   */
  readonly lernfelder: readonly { readonly id: string; readonly name: string; readonly imMix: boolean; readonly phase: 'aktuell' | 'wiederholung'; readonly sterneAktiv?: boolean }[]
  /** `lernfeld` muss die ID eines Lernfelds dieses Fachs sein (prüft `faecher.test.ts`). */
  readonly typen: readonly { readonly id: string; readonly lernfeld: string; readonly name: string }[]
}

export type Generator = (rng: Rng, stufe?: Stufe) => Task
