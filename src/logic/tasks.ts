import { createRng } from './rng.ts'
import type { Rng } from './rng.ts'
import { einerStamm, zehnerWort } from './zahlwort.ts'
import { KATALOGE, GENERATOREN } from './faecher/index.ts'
import type { Generator } from './fach.ts'

/**
 * Fach-Schicht: Lernfelder, Aufgabentypen und Namen kommen aus den Katalogen der Fächer (`faecher/`).
 * Hier wird nichts mehr von Hand eingetragen. Ein neues Fach legt ein Modul an und meldet sich in `faecher/index.ts` an.
 */
type Katalog = (typeof KATALOGE)[number]
export type Topic = Katalog['lernfelder'][number]['id']
export type TaskType = Katalog['typen'][number]['id']
export type FachId = Katalog['id']

/**
 * Alle Lernfelder aller Fächer in fester Reihenfolge.
 * `imMix`: Das Lernfeld taucht in gemischten Runden, Knobelrunden und im Buchmodus auf. `fach`: zu welchem Fach es gehört.
 * `phase`: `aktuell` oder `wiederholung` (im Unterricht abgeschlossen, bleibt spielbar).
 */
export type Phase = 'aktuell' | 'wiederholung'
export const LERNFELDER: readonly { readonly id: Topic; readonly name: string; readonly imMix: boolean; readonly fach: FachId; readonly phase: Phase; readonly sterneAktiv: boolean }[] =
  KATALOGE.flatMap((k) => k.lernfelder.map((f) => ({ id: f.id as Topic, name: f.name as string, imMix: f.imMix as boolean, fach: k.id as FachId, phase: f.phase as Phase, sterneAktiv: 'sterneAktiv' in f ? f.sterneAktiv !== false : true })))

/** Die Fächer des Spiels (Mathe und Deutsch). */
export const FAECHER: readonly { readonly id: FachId; readonly name: string }[] =
  KATALOGE.map((k) => ({ id: k.id as FachId, name: k.name as string }))

/** Lernfelder nach Fach gruppiert, in der Reihenfolge der Kataloge (Mathe, dann Deutsch). Fächer ohne Lernfelder fehlen. */
export function lernfelderJeFach(): { fach: { id: FachId; name: string }; topics: Topic[]; aktuell: Topic[]; wiederholung: Topic[] }[] {
  return FAECHER
    .map((fach) => {
      const felder = LERNFELDER.filter((f) => f.fach === fach.id)
      return {
        fach,
        topics: felder.map((f) => f.id),
        aktuell: felder.filter((f) => f.phase === 'aktuell').map((f) => f.id),
        wiederholung: felder.filter((f) => f.phase === 'wiederholung').map((f) => f.id),
      }
    })
    .filter((g) => g.topics.length > 0)
}

/** Baut einen Record je Lernfeld, damit nirgends `{ A: ..., B: ..., C: ... }` von Hand steht. */
export function jeLernfeld<T>(wert: (t: Topic) => T): Record<Topic, T> {
  const r = {} as Record<Topic, T>
  for (const f of LERNFELDER) r[f.id] = wert(f.id)
  return r
}

export function istTopic(x: unknown): x is Topic {
  return LERNFELDER.some((f) => f.id === x)
}
/** Schwierigkeit: 1 leicht, 2 mittel (das bisherige Normal), 3 knifflig (die bisherige Knobelrunde). */
export type Stufe = 1 | 2 | 3
export const STUFEN_NAMEN: Record<Stufe, string> = { 1: 'leicht', 2: 'mittel', 3: 'knifflig' }
export const TASK_TYPES: readonly TaskType[] = KATALOGE.flatMap((k) => k.typen.map((t) => t.id as TaskType))

export const TOPIC_OF = Object.fromEntries(
  KATALOGE.flatMap((k) => k.typen.map((t) => [t.id, t.lernfeld])),
) as Record<TaskType, Topic>
export const TOPICS: Topic[] = LERNFELDER.map((f) => f.id)
/** Lernfelder, aus denen gemischte Runden, Knobelrunden und der Buchmodus Aufgaben ziehen. */
export const MIX_TOPICS: Topic[] = LERNFELDER.filter((f) => f.imMix).map((f) => f.id)
/** Lernfelder der Hauptrunde: im Mix und im Unterricht aktuell. Ein Teil jeder Mischrunde kommt aus `WIEDERHOLUNG_TOPICS`. */
export const AKTUELLE_MIX_TOPICS: Topic[] = LERNFELDER.filter((f) => f.imMix && f.phase === 'aktuell').map((f) => f.id)
/** Lernfelder, die im Unterricht abgeschlossen sind, aber im Mix vorkommen dürfen (Wiederholung, Buchmodus). */
export const WIEDERHOLUNG_TOPICS: Topic[] = LERNFELDER.filter((f) => f.imMix && f.phase === 'wiederholung').map((f) => f.id)
export const TOPIC_NAMES: Record<Topic, string> = jeLernfeld((t) => LERNFELDER.find((f) => f.id === t)!.name)
export const TYPE_NAMES = Object.fromEntries(
  KATALOGE.flatMap((k) => k.typen.map((t) => [t.id, t.name])),
) as Record<TaskType, string>

/** Ebene Figuren und Körper für Raum und Form. Gezeichnet werden sie in `ui/Figuren.tsx`. */
export type FigurId = 'dreieck' | 'quadrat' | 'rechteck' | 'viereck' | 'kreis' | 'kugel' | 'wuerfel' | 'quader'
/** `variante` wählt eine andere Lage oder Proportion derselben Figur (Standard 0). */
export interface FigurRef { figur: FigurId; variante?: number }

export type Visual =
  | { kind: 'zahlbilder'; items: { tens: number; ones: number }[] }
  | { kind: 'strahl'; from: number; to: number; tickStep: number; labelStep: number; marker?: number }
  | { kind: 'stellentafel'; tens: number | null; ones: number | null }
  | { kind: 'figuren'; items: FigurRef[] }
  /** Satz mit einer Lücke (Deutsch). `davor` und `danach` sind die Wörter vor und nach der Lücke, das Lösungswort steht nicht darin. */
  | { kind: 'luecke'; davor: string[]; danach: string[] }
  /** Illustration einer Handlung (DEV1). `datei` liegt in `images/verben/`, `tafel` ist die Pergamenttafel in `images/hintergruende/`. */
  | { kind: 'bild'; datei: string; alt: string; tafel: string }

export type Input =
  | { kind: 'number'; answer: number }
  | { kind: 'pair'; labels: [string, string]; answer: [number, number] }
  | { kind: 'choice'; options: string[]; answer: number }
  | { kind: 'order'; numbers: number[] }
  | { kind: 'build'; tens: number; ones: number }
  | { kind: 'line'; from: number; to: number; tickStep: number; labelStep: number; snap: number; answer: number; tolerance: number }
  | { kind: 'cards'; pool: string[]; answer: string[] }
  /** Große Figurenkarten. Die Antwort ist der Index der gewählten Karte. `label` ist der Text für Screenreader. */
  | { kind: 'figuren'; karten: (FigurRef & { label: string })[]; answer: number }
  /** Sätze aus antippbaren Wörtern (Deutsch). Die Antwort ist der Index des gewählten Worts. */
  | { kind: 'woerter'; woerter: string[]; answer: number }

export interface Task {
  type: TaskType
  topic: Topic
  prompt: string
  visual?: Visual
  input: Input
  hint: string
  solution: string
  /** Schwierigkeit. Altdaten ohne Stufe gelten als 2. */
  stufe: Stufe
  /** Buchstelle, wenn die Aufgabe aus dem Lehrwerk stammt, zum Beispiel "Buch S. 21, Aufg. 8". */
  source?: string
}

export type Response = number | number[] | string[]

/** Der Compiler prüft hier, dass es für jeden Aufgabentyp aller Fächer einen Generator gibt. */
const GENERATORS: Record<TaskType, Generator> = GENERATOREN

/** `true` und `false` bleiben für ältere Aufrufe gültig: true ist Stufe 3, false ist Stufe 2. */
export function alsStufe(s: Stufe | boolean): Stufe {
  return s === true ? 3 : s === false ? 2 : s
}

export function generateTask(type: TaskType, rng: Rng, stufe: Stufe | boolean = 2): Task {
  const st = alsStufe(stufe)
  return { ...GENERATORS[type](rng, st), stufe: st }
}

/** Neue Aufgabe desselben Typs, die sich im Text von `avoidPrompt` unterscheidet. */
export function generateDifferent(type: TaskType, rng: Rng, avoidPrompt: string, stufe: Stufe | boolean = 2): Task {
  let t = generateTask(type, rng, stufe)
  for (let i = 0; i < 30 && t.prompt === avoidPrompt; i++) t = generateTask(type, rng, stufe)
  return t
}

export function taskFromSeed(type: TaskType, seed: number): Task {
  return generateTask(type, createRng(seed))
}

/** Die richtige Antwort in der Form, die checkAnswer erwartet. */
export function correctResponse(task: Task): Response {
  const i = task.input
  switch (i.kind) {
    case 'number': return i.answer
    case 'pair': return [...i.answer]
    case 'choice': return i.answer
    case 'order': return [...i.numbers].sort((a, b) => a - b)
    case 'build': return [i.tens, i.ones]
    case 'line': return i.answer
    case 'cards': return [...i.answer]
    case 'figuren': return i.answer
    case 'woerter': return i.answer
  }
}

function gleich(a: unknown[], b: unknown[]): boolean {
  return a.length === b.length && a.every((v, k) => v === b[k])
}

export function checkAnswer(task: Task, response: Response): boolean {
  const i = task.input
  switch (i.kind) {
    case 'number':
    case 'choice':
    case 'figuren':
    case 'woerter':
      return typeof response === 'number' && response === i.answer
    case 'line':
      return typeof response === 'number' && Math.abs(response - i.answer) <= i.tolerance
    case 'pair':
      return Array.isArray(response) && gleich(response, i.answer)
    case 'build':
      return Array.isArray(response) && gleich(response, [i.tens, i.ones])
    case 'order':
      return Array.isArray(response) && gleich(response, [...i.numbers].sort((a, b) => a - b))
    case 'cards':
      return Array.isArray(response) && gleich(response, i.answer)
  }
}

// Wird von der Oberfläche für Kartenaufgaben gebraucht.
export { einerStamm, zehnerWort }
