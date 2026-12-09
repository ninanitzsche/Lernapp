// Mathe, Lernfeld E "Rechnen bis 100": Plus und Minus ohne Zehnerübergang, Ergebnisse im Zahlenraum bis 100. Reine Logik ohne React.
// Grundlage: Jo-Jo Mathe SB 2 S. 48, KV 15, Arbeitsheft S. 24 (docs/DEUTSCH_KONZEPT.md, Abschnitt 12). Ein Zehnerübergang gehört laut
// Blatttitel noch nicht dazu. E3 (Rechenstrich) ist reserviert und noch nicht gebaut, deshalb fehlt die ID E3.
// Stufen als Arbeitsannahme, noch nicht mit Nina freigegeben: leicht nur Zehner dazu oder weg, mittel Zehner und Einer, knifflig größere Zahlen.
import { int, pick, shuffle } from './rng.ts'
import type { Rng } from './rng.ts'
import type { Stufe, Task, TaskType } from './tasks.ts'

function make(type: TaskType, rest: Omit<Task, 'type' | 'topic' | 'stufe'>): Task {
  return { type, topic: 'E', stufe: 2, ...rest }
}

/** Zwei Summanden ohne Zehnerübergang: Die Einer ergeben höchstens 9, die Summe bleibt höchstens 99. */
export function plusPaar(rng: Rng, stufe: Stufe): [number, number] {
  if (stufe === 1) {
    const a = int(rng, 11, 69)
    const k = int(rng, 1, Math.min(4, Math.floor((100 - a) / 10)))
    return [a, k * 10]
  }
  const z1 = stufe === 3 ? int(rng, 4, 8) : int(rng, 1, 8)
  const z2 = int(rng, 1, 9 - z1)
  // e1 höchstens 8, damit ein zweiter Einer von mindestens 1 noch ohne Zehnerübergang möglich ist.
  const e1 = int(rng, 1, 8)
  const e2 = int(rng, 1, 9 - e1)
  return [z1 * 10 + e1, z2 * 10 + e2]
}

/** Minuend und Subtrahend ohne Zehnerübergang: Die Einer des Subtrahenden sind höchstens so groß wie die des Minuenden. */
export function minusPaar(rng: Rng, stufe: Stufe): [number, number] {
  if (stufe === 1) {
    const a = int(rng, 20, 99)
    const k = int(rng, 1, Math.floor(a / 10))
    return [a, k * 10]
  }
  const z1 = stufe === 3 ? int(rng, 6, 9) : int(rng, 2, 9)
  const e1 = int(rng, 1, 9)
  const z2 = int(rng, 1, z1)
  const e2 = int(rng, 1, e1)
  return [z1 * 10 + e1, z2 * 10 + e2]
}

export function genE1(rng: Rng, stufe: Stufe = 2): Task {
  const [a, b] = plusPaar(rng, stufe)
  return make('E1', {
    prompt: `Rechne: ${a} + ${b}`,
    input: { kind: 'number', answer: a + b },
    hint: stufe === 1 ? 'Rechne nur die Zehner dazu. Die Einer bleiben gleich.' : 'Rechne erst die Zehner dazu, dann die Einer.',
    solution: stufe === 1 ? `${a} + ${b} = ${a + b}` : `${a} + ${Math.floor(b / 10) * 10} = ${a + Math.floor(b / 10) * 10}, dann + ${b % 10} = ${a + b}.`,
  })
}

export function genE2(rng: Rng, stufe: Stufe = 2): Task {
  // Zwei Schritte brauchen Zehner und Einer im zweiten Summanden, deshalb zählt leicht hier mit kleinen Zahlen.
  const [a, b] = plusPaar(rng, stufe === 1 ? 2 : stufe)
  const z = Math.floor(b / 10) * 10
  const e = b % 10
  return make('E2', {
    prompt: `Rechne ${a} + ${b} in zwei Schritten: erst ${z} dazu, dann ${e} dazu.`,
    input: { kind: 'pair', labels: ['Nach Schritt 1', 'Ergebnis'], answer: [a + z, a + b] },
    hint: `Schritt 1: ${a} + ${z}. Schritt 2: nimm das Ergebnis und rechne + ${e}.`,
    solution: `${a} + ${z} = ${a + z}, dann ${a + z} + ${e} = ${a + b}.`,
  })
}

/** Eine Plusaufgabe ohne Zehnerübergang, deren Ergebnis `n` ist (n hat mindestens zwei Zehner). */
function plusAufgabeFuer(rng: Rng, n: number): [number, number] {
  const z = Math.floor(n / 10)
  const e = n % 10
  const z1 = int(rng, 1, z - 1)
  const e1 = int(rng, 0, e)
  return [z1 * 10 + e1, (z - z1) * 10 + (e - e1)]
}

export function genE4(rng: Rng, stufe: Stufe = 2): Task {
  const n = stufe === 1 ? int(rng, 22, 59) : stufe === 3 ? int(rng, 45, 98) : int(rng, 22, 89)
  const z = Math.floor(n / 10)
  const e = n % 10
  const ergebnisse = [n]
  for (const d of shuffle(rng, [1, -1, 10, -10])) {
    const k = n + d
    if (k >= 20 && k <= 99 && Math.floor(k / 10) >= 2 && !ergebnisse.includes(k)) ergebnisse.push(k)
    if (ergebnisse.length === 4) break
  }
  while (ergebnisse.length < 4) {
    const k = int(rng, 22, 99)
    if (!ergebnisse.includes(k)) ergebnisse.push(k)
  }
  const reihenfolge = shuffle(rng, ergebnisse)
  const optionen = reihenfolge.map((k) => { const [a, b] = plusAufgabeFuer(rng, k); return `${a} + ${b}` })
  return make('E4', {
    prompt: 'Zu welcher Aufgabe gehört das Zahlbild?',
    visual: { kind: 'zahlbilder', items: [{ tens: z, ones: e }] },
    input: { kind: 'choice', options: optionen, answer: reihenfolge.indexOf(n) },
    hint: 'Lies zuerst die Zahl am Zahlbild. Dann suche die Aufgabe, die genau diese Zahl ergibt.',
    solution: `Das Zahlbild zeigt ${n}. Die Aufgabe ${optionen[reihenfolge.indexOf(n)]} ergibt ${n}.`,
  })
}

export function genE5(rng: Rng, stufe: Stufe = 2): Task {
  const [a, b] = minusPaar(rng, stufe)
  return make('E5', {
    prompt: `Rechne: ${a} - ${b}`,
    input: { kind: 'number', answer: a - b },
    hint: stufe === 1 ? 'Nimm nur die Zehner weg. Die Einer bleiben gleich.' : 'Nimm erst die Zehner weg, dann die Einer.',
    solution: stufe === 1 ? `${a} - ${b} = ${a - b}` : `${a} - ${Math.floor(b / 10) * 10} = ${a - Math.floor(b / 10) * 10}, dann - ${b % 10} = ${a - b}.`,
  })
}

// pick bleibt für spätere Typen (E3) vorgemerkt
void pick
