// Generatoren für das Lernfeld Verben (Fach Deutsch, Lernfeld DEV). Inhalte kommen aus `verbenDaten.ts`.
// Nur Grundform und Satz mit genau einem Verb. Keine Zeitformen (DE-9), keine Personalform als Aufgabe.
import { pick, shuffle } from './rng.ts'
import type { Rng } from './rng.ts'
import type { Stufe, Task } from './tasks.ts'
import { KLEINWOERTER, NAMEN, NOMEN, VERB_SAETZE } from './verbenDaten.ts'
import type { VerbSatz } from './verbenDaten.ts'
import { TAFELN, VERB_BILDER } from './verbenBilder.ts'

function make(type: Task['type'], rest: Omit<Task, 'type' | 'topic' | 'stufe'>): Task {
  return { type, topic: 'DEV', stufe: 2, ...rest }
}

/** `n` verschiedene Elemente in zufälliger Reihenfolge. */
function ziehe<T>(rng: Rng, liste: readonly T[], n: number, ausser: readonly T[] = []): T[] {
  return shuffle(rng, liste.filter((x) => !ausser.includes(x))).slice(0, n)
}

/** Dasselbe Wort mit vertauschter Groß- und Kleinschreibung des ersten Buchstabens. */
export function falscheSchreibung(wort: string): string {
  const e = wort.charAt(0)
  return (e === e.toUpperCase() ? e.toLowerCase() : e.toUpperCase()) + wort.slice(1)
}

// DEV1: Verb erkennen. Ein Bild zeigt eine Handlung, das Kind wählt das Wort, das sagt, was passiert.
// Es kommen nur Verben dran, zu denen es ein Bild gibt (Entscheidung Nina, 09.12.2026, Vorschlag A der Roadmap).
// Nomen, die auf dem Bild zu sehen sind, werden nie als Distraktor gezogen. Die Tafel wird aus dem Rng gezogen und ist damit je Seed gleich.
export function genDEV1(rng: Rng, stufe: Stufe = 2): Task {
  const bild = pick(rng, VERB_BILDER)
  const tafel = pick(rng, TAFELN)
  const verb = bild.verb
  // Die Großschreibung soll das Verb nicht verraten (Q-010): Stufe 1 zeigt noch zwei Nomen und kein kleines Wort (leicht),
  // ab Stufe 2 stehen neben dem Verb mehrere kleine Wörter, sodass nur die Nomen am Großbuchstaben auszuschließen sind.
  const nomen = stufe === 1 ? 2 : 1
  const klein = stufe === 1 ? 0 : stufe === 2 ? 2 : 3
  const optionen = shuffle(rng, [verb, ...ziehe(rng, NOMEN, nomen, bild.nomenAusschluss), ...ziehe(rng, KLEINWOERTER, klein)])
  return make('DEV1', {
    prompt: 'Welches Wort ist ein Verb?',
    visual: { kind: 'bild', datei: bild.datei, alt: bild.alt, tafel },
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(verb) },
    hint: 'Ein Verb sagt, was jemand tut. Schau auf das Bild: Was tut dort jemand? Ein Verb passt dazu.',
    solution: `"${verb}" ist ein Verb. Man kann es tun.`,
  })
}

// DEV2: Schreibweise im Lückensatz (DEC-004). Ein Wort mitten im Satz fehlt, das Kind wählt Groß- oder Kleinschreibung.
// Die Lücke liegt nie am Satzanfang, damit nicht der Satzanfang die Großschreibung vorgibt. Der Aufgabentext erklärt nichts,
// die Regel steht nur im Tipp (zweiter Versuch). Eigennamen sind nie die Lücke, weil sie immer groß stehen.
export function luckenKandidaten(satz: VerbSatz, stufe: Stufe): { index: number; verb: boolean }[] {
  const kandidaten = [{ index: satz.verb, verb: true }]
  // Leichte Aufgaben fragen nur nach dem Verb. Ab mittel kann auch ein Nomen fehlen.
  if (stufe > 1) {
    satz.woerter.forEach((w, i) => {
      const nomen = i > 0 && i !== satz.verb && w.charAt(0) === w.charAt(0).toUpperCase() && !NAMEN.includes(w)
      if (nomen) kandidaten.push({ index: i, verb: false })
    })
  }
  return kandidaten
}

export function genDEV2(rng: Rng, stufe: Stufe = 2): Task {
  const satz = pick(rng, VERB_SAETZE.filter((s) => passtZurStufe(s.woerter.length, stufe)))
  const luecke = pick(rng, luckenKandidaten(satz, stufe))
  const wort = satz.woerter[luecke.index]
  const optionen = shuffle(rng, [wort, falscheSchreibung(wort)])
  return make('DEV2', {
    prompt: 'Welche Schreibweise passt in die Lücke?',
    visual: { kind: 'luecke', davor: satz.woerter.slice(0, luecke.index), danach: satz.woerter.slice(luecke.index + 1) },
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(wort) },
    hint: luecke.verb
      ? 'Das Wort in der Lücke sagt, was jemand tut. Solche Wörter schreibt man klein.'
      : 'Das Wort in der Lücke ist der Name für ein Ding, ein Tier oder eine Person. Solche Wörter schreibt man groß.',
    solution: `Richtig ist "${wort}". ${luecke.verb ? 'Verben schreibt man klein.' : 'Nomen schreibt man groß.'}`,
  })
}

/** Satzlänge nach Stufe: kurz (bis 3 Wörter), mittel (4 bis 5), lang (ab 6). */
function passtZurStufe(anzahl: number, stufe: Stufe): boolean {
  return stufe === 1 ? anzahl <= 3 : stufe === 2 ? anzahl >= 4 && anzahl <= 5 : anzahl >= 6
}

// DEV3: Verb im Satz antippen.
export function genDEV3(rng: Rng, stufe: Stufe = 2): Task {
  const satz = pick(rng, VERB_SAETZE.filter((s) => passtZurStufe(s.woerter.length, stufe)))
  const verb = satz.woerter[satz.verb]
  return make('DEV3', {
    prompt: 'Tippe das Verb im Satz an.',
    input: { kind: 'woerter', woerter: [...satz.woerter], answer: satz.verb },
    hint: 'Das Verb sagt, was jemand tut. Frage: Was tut er, sie oder es?',
    solution: `Das Verb ist "${verb}". Es sagt, was jemand tut.`,
  })
}

// Für Tests: Gibt es für jede Stufe mindestens einen Satz?
export const SATZ_ANZAHL_JE_STUFE = (stufe: Stufe): number => VERB_SAETZE.filter((s) => passtZurStufe(s.woerter.length, stufe)).length
