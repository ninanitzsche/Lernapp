import { TAFELN } from './verbenBilder.ts'
import type { Task } from './tasks.ts'

/**
 * Wofür die Pergamenttafel in einer Aufgabe dient (rein visuell, ändert keine Aufgabenlogik):
 * `frage`: Die Frage steht auf dem Pergament (Aufgaben ohne Bild).
 * `frageBild`: Frage und Bild (Zahlenstrahl, Zahlbilder, Stellentafel, Figuren, Lückensatz) stehen gemeinsam auf dem Pergament,
 * weil das Bild zur Frage gehört. Eingaben wie der Zahlenstrahl zum Antippen bleiben darunter und sind Teil der Antwort.
 * `null`: Die Frage bleibt in der weißen Karte. Das gilt für DEV1, das die Tafel schon mit seinem Bild mitbringt,
 * und für sehr lange Texte, die auf der Schreibfläche nicht lesbar wären.
 */
export type TafelRolle = 'frage' | 'frageBild' | null

/** Länger passt die Frage nicht lesbar auf die Schreibfläche. Die längsten bisherigen Aufgabentexte haben 79 Zeichen. */
export const MAX_FRAGE_ZEICHEN = 90

export function tafelRolle(task: Task): TafelRolle {
  const v = task.visual
  if (v?.kind === 'bild') return null
  if (task.prompt.length > MAX_FRAGE_ZEICHEN) return null
  return v ? 'frageBild' : 'frage'
}

/** Welche der vier Tafeln eine Aufgabe bekommt. Stabil je Aufgabentext, damit sie beim zweiten Versuch nicht wechselt. */
export function tafelFuer(text: string): string {
  let h = 0
  for (const c of text) h = (h * 31 + c.codePointAt(0)!) >>> 0
  return TAFELN[h % TAFELN.length]
}
