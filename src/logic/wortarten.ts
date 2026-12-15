// Generatoren für das Lernfeld Wortarten (Fach Deutsch, Lernfeld DEW): Nomen, Verb, Adjektiv unterscheiden.
// Inhalte kommen aus `wortartenDaten.ts` und `verbenDaten.ts`. Keine Steigerung, keine Zeitformen.
import { pick } from './rng.ts'
import type { Rng } from './rng.ts'
import type { Stufe, Task } from './tasks.ts'
import { NOMEN, VERBEN } from './verbenDaten.ts'
import { ADJEKTIVE, REGELN, WORTART_MIT_ARTIKEL, WORTART_NAME, WORTART_SAETZE } from './wortartenDaten.ts'
import type { Wortart } from './wortartenDaten.ts'

function make(type: Task['type'], rest: Omit<Task, 'type' | 'topic' | 'stufe'>): Task {
  return { type, topic: 'DEW', stufe: 2, ...rest }
}

const LISTEN: Record<Wortart, readonly string[]> = { nomen: NOMEN, verb: VERBEN, adjektiv: ADJEKTIVE }
const ARTEN: Wortart[] = ['nomen', 'verb', 'adjektiv']

const TIPP: Record<Wortart, string> = {
  nomen: 'Nomen sind Namen für Dinge, Tiere und Menschen. Man schreibt sie groß.',
  verb: 'Verben sagen, was jemand tut. Man schreibt sie klein.',
  adjektiv: 'Adjektive sagen, wie etwas ist: groß, schnell oder müde. Man schreibt sie klein.',
}

/** Ein Wort einer Wortart. In Stufe 1 gibt es nur Nomen und Verben, Adjektive kommen ab Stufe 2 dazu. */
function ziehWort(rng: Rng, stufe: Stufe): { wort: string; art: Wortart } {
  const art = pick(rng, stufe === 1 ? ARTEN.slice(0, 2) : ARTEN)
  return { wort: pick(rng, LISTEN[art]), art }
}

// DEW1: Ein Wort einordnen. Der Tipp zeigt alle drei Wortarten, der Aufgabentext verrät nichts.
// Stufe 1 und 2: ein einzelnes Wort. Stufe 3: ein Wort in einem Satz, das Kind muss es selbst zuordnen (auch gebeugte Formen wie "hungrige").
export function genDEW1(rng: Rng, stufe: Stufe = 2): Task {
  const optionen = ARTEN.map((a) => WORTART_NAME[a])
  const alle = `${TIPP.nomen} ${TIPP.verb} ${TIPP.adjektiv}`
  if (stufe === 3) {
    const satz = pick(rng, WORTART_SAETZE)
    const art = pick(rng, ARTEN)
    const wort = satz.woerter[satz[art]]
    return make('DEW1', {
      prompt: `Was ist das Wort "${wort}" im Satz "${satz.woerter.join(' ')}."?`,
      input: { kind: 'choice', options: optionen, answer: ARTEN.indexOf(art) },
      hint: alle,
      solution: `"${wort}" ist ${WORTART_MIT_ARTIKEL[art]}. ${TIPP[art]}`,
    })
  }
  const { wort, art } = ziehWort(rng, stufe)
  return make('DEW1', {
    prompt: `Was ist das Wort "${wort}"?`,
    input: { kind: 'choice', options: optionen, answer: ARTEN.indexOf(art) },
    hint: alle,
    solution: `"${wort}" ist ${WORTART_MIT_ARTIKEL[art]}. ${TIPP[art]}`,
  })
}

// DEW2: Wahr oder falsch. Stufe 1 und 2: Aussage über ein Wort. Stufe 3: Aussage über eine Regel.
export function genDEW2(rng: Rng, stufe: Stufe = 2): Task {
  const optionen = ['wahr', 'falsch']
  if (stufe === 3) {
    const regel = pick(rng, REGELN)
    return make('DEW2', {
      prompt: `Stimmt das? ${regel.text}`,
      input: { kind: 'choice', options: optionen, answer: regel.wahr ? 0 : 1 },
      hint: `${TIPP.nomen} ${TIPP.verb} ${TIPP.adjektiv}`,
      solution: regel.wahr ? `Ja, das stimmt: ${regel.text}` : `Nein, das stimmt nicht. Richtig ist: ${korrektur(regel.text)}`,
    })
  }
  const { wort, art } = ziehWort(rng, stufe)
  const wahr = pick(rng, [true, false])
  const behauptet = wahr ? art : pick(rng, ARTEN.filter((a) => a !== art && (stufe > 1 || a !== 'adjektiv')))
  return make('DEW2', {
    prompt: `Stimmt das? "${wort}" ist ${WORTART_MIT_ARTIKEL[behauptet]}.`,
    input: { kind: 'choice', options: optionen, answer: wahr ? 0 : 1 },
    hint: TIPP[behauptet],
    solution: wahr ? `Ja, "${wort}" ist ${WORTART_MIT_ARTIKEL[art]}.` : `Nein, "${wort}" ist ${WORTART_MIT_ARTIKEL[art]}. ${TIPP[art]}`,
  })
}

/** Passende Gegenaussage zu einer falschen Regel. */
function korrektur(falsch: string): string {
  const gegenstueck = REGELN.find((r) => r.wahr && r.text.split(' ')[0] === falsch.split(' ')[0] && r.text !== falsch)
  return gegenstueck ? gegenstueck.text : 'Lies noch einmal die Tipps zu Nomen, Verben und Adjektiven.'
}

// DEW3: Wortart im Satz antippen. Jeder Satz hat genau ein Nomen, ein Verb und ein Adjektiv.
export function genDEW3(rng: Rng, stufe: Stufe = 2): Task {
  const satz = pick(rng, WORTART_SAETZE)
  const art = pick(rng, stufe === 1 ? ARTEN.slice(0, 2) : ARTEN)
  const index = satz[art]
  return make('DEW3', {
    prompt: `Tippe ${WORTART_MIT_ARTIKEL[art].replace('ein ', 'das ')} im Satz an.`,
    input: { kind: 'woerter', woerter: [...satz.woerter], answer: index },
    hint: TIPP[art],
    solution: `Das ${WORTART_NAME[art]} ist "${satz.woerter[index]}". ${TIPP[art]}`,
  })
}
