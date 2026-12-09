// Generatoren für das Lernfeld Verben (Fach Deutsch, Lernfeld DEV). Inhalte kommen aus `verbenDaten.ts`.
// Nur Grundform und Satz mit genau einem Verb. Keine Zeitformen (DE-9), keine Personalform als Aufgabe.
import { pick, shuffle } from './rng.ts'
import type { Rng } from './rng.ts'
import type { Stufe, Task } from './tasks.ts'
import { KLEINWOERTER, NOMEN, VERBEN, VERB_SAETZE } from './verbenDaten.ts'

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

// DEV1: Verb erkennen. Welches der Wörter sagt, was jemand tut?
export function genDEV1(rng: Rng, stufe: Stufe = 2): Task {
  const verb = pick(rng, VERBEN)
  // Mit mehr Stufe fallen die Großbuchstaben als Hinweis weg: Mehr kleine Wörter, mehr Auswahl.
  const nomen = stufe === 3 ? 1 : 2
  const klein = stufe === 1 ? 0 : stufe === 2 ? 1 : 3
  const optionen = shuffle(rng, [verb, ...ziehe(rng, NOMEN, nomen), ...ziehe(rng, KLEINWOERTER, klein)])
  return make('DEV1', {
    prompt: 'Welches Wort ist ein Verb?',
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(verb) },
    hint: 'Ein Verb sagt, was jemand tut. Frage dich bei jedem Wort: Kann man das tun?',
    solution: `"${verb}" ist ein Verb. Man kann es tun.`,
  })
}

// DEV2: Verb oder Nomen schreiben. Verben schreibt man klein, Nomen groß.
export function genDEV2(rng: Rng, stufe: Stufe = 2): Task {
  const verbWahl = rng() < 0.5
  const wort = verbWahl ? pick(rng, VERBEN) : pick(rng, NOMEN)
  const regel = verbWahl ? 'Verben schreibt man klein.' : 'Nomen schreibt man groß.'
  const art = verbWahl ? 'Verb' : 'Nomen'
  const hint = 'Frage dich: Kann man es tun, oder ist es ein Ding, ein Tier oder eine Person? Verben schreibt man klein, Nomen groß.'
  if (stufe === 3) {
    // Genau eine von vier Schreibweisen ist richtig. Die anderen drei sind Wörter mit falschem Anfangsbuchstaben.
    const andere = ziehe(rng, [...VERBEN, ...NOMEN], 3, [wort])
    const optionen = shuffle(rng, [wort, ...andere.map(falscheSchreibung)])
    return make('DEV2', {
      prompt: 'Welches Wort ist richtig geschrieben?',
      input: { kind: 'choice', options: optionen, answer: optionen.indexOf(wort) },
      hint,
      solution: `"${wort}" ist richtig. ${wort.charAt(0) === wort.charAt(0).toUpperCase() ? 'Nomen schreibt man groß.' : 'Verben schreibt man klein.'}`,
    })
  }
  const optionen = shuffle(rng, [wort, falscheSchreibung(wort)])
  const frage = stufe === 1
    ? `Das Wort "${wort.toLowerCase()}" ist ${verbWahl ? 'ein Verb. Es sagt, was jemand tut' : 'ein Nomen. Es ist der Name für ein Ding, ein Tier oder eine Person'}. Wie schreibt man es richtig?`
    : `Wie schreibt man das Wort "${wort.toLowerCase()}" richtig?`
  return make('DEV2', {
    prompt: frage,
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(wort) },
    hint: stufe === 1 ? regel : hint,
    solution: `"${wort}" ist ein ${art}. ${regel}`,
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
