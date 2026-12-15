// Generatoren für das Lernfeld Artikel (Fach Deutsch, Lernfeld DEA). Inhalte kommen aus `artikelDaten.ts`.
// Nur der Nominativ, keine Mehrzahl, keine Fälle.
import { pick, shuffle } from './rng.ts'
import type { Rng } from './rng.ts'
import type { Stufe, Task } from './tasks.ts'
import { ARTIKEL_NOMEN, SAETZE_EIN_ARTIKEL, SAETZE_LANG, SAETZE_ZWEI_ARTIKEL, UNBESTIMMT } from './artikelDaten.ts'
import type { ArtikelSatz } from './artikelDaten.ts'

function make(type: Task['type'], rest: Omit<Task, 'type' | 'topic' | 'stufe'>): Task {
  return { type, topic: 'DEA', stufe: 2, ...rest }
}

// DEA1: der, die oder das? Der Aufgabentext erklärt nichts, die Regel steht nur im Tipp.
export function genDEA1(rng: Rng, stufe: Stufe = 2): Task {
  const eintrag = pick(rng, ARTIKEL_NOMEN[stufe])
  const optionen = shuffle(rng, ['der', 'die', 'das'])
  return make('DEA1', {
    prompt: `Welcher Artikel gehört zu "${eintrag.nomen}"?`,
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(eintrag.artikel) },
    hint: `Sag es laut und lass deine Ohren entscheiden: "der ${eintrag.nomen}", "die ${eintrag.nomen}", "das ${eintrag.nomen}". Was klingt richtig? Der, die und das sind bestimmte Artikel.`,
    solution: `Richtig ist "${eintrag.artikel} ${eintrag.nomen}". Zu ${eintrag.nomen} gehört "${eintrag.artikel}".`,
  })
}

// DEA2: ein oder eine? Der unbestimmte Artikel hängt am Geschlecht des Nomens.
export function genDEA2(rng: Rng, stufe: Stufe = 2): Task {
  const eintrag = pick(rng, ARTIKEL_NOMEN[stufe])
  const richtig = UNBESTIMMT[eintrag.artikel]
  const optionen = shuffle(rng, ['ein', 'eine'])
  return make('DEA2', {
    prompt: `Welcher Artikel gehört zu "${eintrag.nomen}"?`,
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(richtig) },
    hint: 'Ein, eine: Das sind unbestimmte Artikel. Bei "der" und "das" sagt man "ein". Bei "die" sagt man "eine". Überlege erst, ob es der, die oder das heißt.',
    solution: `Richtig ist "${richtig} ${eintrag.nomen}", denn es heißt "${eintrag.artikel} ${eintrag.nomen}".`,
  })
}

// DEA3: Artikel im Satz antippen. Leicht: genau ein Artikel im Satz. Ab mittel: ein bestimmter und ein unbestimmter, gefragt wird einer davon.
export function genDEA3(rng: Rng, stufe: Stufe = 2): Task {
  const satz: ArtikelSatz = pick(rng, stufe === 1 ? SAETZE_EIN_ARTIKEL : stufe === 2 ? SAETZE_ZWEI_ARTIKEL : SAETZE_LANG)
  const tipp = 'Bestimmte Artikel sind der, die und das. Unbestimmte Artikel sind ein und eine. Sie stehen direkt vor dem Nomen.'
  if (stufe === 1) {
    const index = satz.bestimmt ?? satz.unbestimmt!
    return make('DEA3', {
      prompt: 'Tippe den Artikel im Satz an.',
      input: { kind: 'woerter', woerter: [...satz.woerter], answer: index },
      hint: tipp,
      solution: `Der Artikel ist "${satz.woerter[index]}". Er steht vor dem Nomen.`,
    })
  }
  const bestimmt = pick(rng, [true, false])
  const index = (bestimmt ? satz.bestimmt : satz.unbestimmt)!
  return make('DEA3', {
    prompt: bestimmt ? 'Tippe den bestimmten Artikel im Satz an.' : 'Tippe den unbestimmten Artikel im Satz an.',
    input: { kind: 'woerter', woerter: [...satz.woerter], answer: index },
    hint: tipp,
    solution: `Der ${bestimmt ? 'bestimmte' : 'unbestimmte'} Artikel ist "${satz.woerter[index]}".`,
  })
}
