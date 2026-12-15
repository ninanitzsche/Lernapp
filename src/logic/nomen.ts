// Generatoren für das Lernfeld Nomen (Fach Deutsch, Lernfeld DEN). Inhalte kommen aus `nomenDaten.ts` und `verbenDaten.ts`.
// Nur Nomen in der Einzahl, keine Artikel-Aufgaben (die gehören zum Lernfeld Artikel, DEA) und keine Mehrzahl.
import { pick, shuffle } from './rng.ts'
import type { Rng } from './rng.ts'
import type { Stufe, Task } from './tasks.ts'
import { KLEINWOERTER, NOMEN, VERBEN } from './verbenDaten.ts'
import { ADJEKTIVE, WORTART_SAETZE } from './wortartenDaten.ts'
import { FALSCH_AUS, KATEGORIE_FRAGE, KATEGORIE_NOMEN, NOMEN_SAETZE } from './nomenDaten.ts'
import type { Kategorie, NomenSatz } from './nomenDaten.ts'

function make(type: Task['type'], rest: Omit<Task, 'type' | 'topic' | 'stufe'>): Task {
  return { type, topic: 'DEN', stufe: 2, ...rest }
}

function ziehe<T>(rng: Rng, liste: readonly T[], n: number): T[] {
  return shuffle(rng, [...liste]).slice(0, n)
}

/** Satzlänge nach Stufe: kurz (bis 3 Wörter), mittel (4 bis 5), lang (ab 6). Dieselbe Regel wie bei den Verben. */
function passtZurStufe(anzahl: number, stufe: Stufe): boolean {
  return stufe === 1 ? anzahl <= 3 : stufe === 2 ? anzahl >= 4 && anzahl <= 5 : anzahl >= 6
}

// Die Tipps erscheinen erst nach dem ersten Fehlversuch. Es gibt mehrere Varianten, damit es nicht jedes Mal derselbe Satz ist.
const NOMEN_TIPPS = [
  'Ein Nomen ist ein Name für ein Ding, ein Tier, eine Pflanze oder einen Menschen. Und Namen fangen mit einem Großbuchstaben an!',
  'Nomen kann man sehen oder anfassen. Eine Schlange zum Beispiel, einen Ball oder einen Baum. Was man nur tun kann, ist ein Verb.',
  'Zisch-Tipp: Setz "der", "die" oder "das" davor. Bei einem Nomen klingt das richtig, bei einem Verb klingt es komisch.',
]

// DEN1: Nomen erkennen. Die Großschreibung hilft hier bewusst, sie ist die Regel, die das Kind lernen soll (Nomen schreibt man groß).
// Ab Stufe 2 stehen auch Adjektive unter den Optionen, das Kind muss das Nomen also selbst von Verben und Adjektiven unterscheiden.
export function genDEN1(rng: Rng, stufe: Stufe = 2): Task {
  const nomen = pick(rng, NOMEN)
  const [verben, adjektive, klein] = stufe === 1 ? [2, 0, 0] : stufe === 2 ? [1, 1, 1] : [1, 2, 1]
  const optionen = shuffle(rng, [nomen, ...ziehe(rng, VERBEN, verben), ...ziehe(rng, ADJEKTIVE, adjektive), ...ziehe(rng, KLEINWOERTER, klein)])
  return make('DEN1', {
    prompt: 'Welches Wort ist ein Nomen?',
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(nomen) },
    hint: pick(rng, NOMEN_TIPPS),
    solution: `"${nomen}" ist ein Nomen. Nomen schreibt man groß.`,
  })
}

// DEN2: Nomen im Satz antippen. Jeder Satz hat genau ein Nomen. Der Satzanfang ist ein Artikel und kein Nomen.
// Stufe 3 nimmt zusätzlich Sätze mit einem Adjektiv vor dem Nomen ("Der hungrige Frosch quakt"), damit das Kind es von Adjektiv und Verb trennen muss.
const SAETZE_MIT_ADJEKTIV = WORTART_SAETZE.map((s) => ({ woerter: s.woerter, nomen: s.nomen }))
export function nomenSaetze(stufe: Stufe): readonly NomenSatz[] {
  const passend = NOMEN_SAETZE.filter((s) => passtZurStufe(s.woerter.length, stufe))
  return stufe === 3 ? [...passend, ...SAETZE_MIT_ADJEKTIV] : passend
}

export function genDEN2(rng: Rng, stufe: Stufe = 2): Task {
  const satz = pick(rng, nomenSaetze(stufe))
  const nomen = satz.woerter[satz.nomen]
  return make('DEN2', {
    prompt: 'Tippe das Nomen im Satz an.',
    input: { kind: 'woerter', woerter: [...satz.woerter], answer: satz.nomen },
    hint: 'Das Nomen ist der Name für ein Ding, ein Tier, eine Pflanze oder einen Menschen. Frage: Wer oder was ist das? Das erste Wort ist nur groß, weil der Satz damit anfängt. Das macht es noch nicht zum Nomen.',
    solution: `Das Nomen ist "${nomen}". Nomen schreibt man groß.`,
  })
}

const KATEGORIE_ALS: Record<Kategorie, string> = { tier: 'ein Tier', pflanze: 'eine Pflanze', ding: 'ein Ding', mensch: 'ein Mensch' }
const KATEGORIE_TIPP: Record<Kategorie, string> = {
  tier: 'Tiere krabbeln, schwimmen, fliegen oder schleichen. Nico ist selbst eins!',
  pflanze: 'Pflanzen wachsen und brauchen Wasser und Sonne. Weglaufen können sie nicht.',
  ding: 'Dinge kann man benutzen. Sie leben nicht, sie wachsen nicht und sie laufen nicht weg.',
  mensch: 'Menschen sprechen, lachen und gehen zur Schule oder zur Arbeit. Du bist selbst einer!',
}

// DEN3: Welches Nomen ist ein Tier, eine Pflanze, ein Ding oder ein Mensch? Alle Optionen sind Nomen, die Großschreibung hilft hier nicht.
// Falsche Antworten kommen nur aus Kategorien, die sich nicht mit der richtigen überschneiden (`FALSCH_AUS`).
export function genDEN3(rng: Rng, stufe: Stufe = 2): Task {
  const kategorie = pick(rng, Object.keys(KATEGORIE_NOMEN) as Kategorie[])
  const richtig = pick(rng, KATEGORIE_NOMEN[kategorie])
  const anzahlFalsch = stufe === 1 ? 2 : stufe === 2 ? 3 : 4
  const falsch = ziehe(rng, FALSCH_AUS[kategorie].flatMap((k) => KATEGORIE_NOMEN[k]), anzahlFalsch)
  const optionen = shuffle(rng, [richtig, ...falsch])
  return make('DEN3', {
    prompt: KATEGORIE_FRAGE[kategorie],
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(richtig) },
    hint: KATEGORIE_TIPP[kategorie],
    solution: `"${richtig}" ist ${KATEGORIE_ALS[kategorie]}. Alle diese Wörter sind Nomen.`,
  })
}

// Für Tests: Gibt es für jede Stufe mindestens einen Satz?
export const NOMEN_SATZ_ANZAHL_JE_STUFE = (stufe: Stufe): number => NOMEN_SAETZE.filter((s) => passtZurStufe(s.woerter.length, stufe)).length
