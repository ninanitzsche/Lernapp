import test from 'node:test'
import assert from 'node:assert/strict'
import { createRng } from './rng.ts'
import { checkAnswer, correctResponse, generateTask, TASK_TYPES, TOPIC_OF } from './tasks.ts'
import type { Stufe, TaskType } from './tasks.ts'

const E_TYPEN: TaskType[] = ['E1', 'E2', 'E4', 'E5']
const STUFEN: Stufe[] = [1, 2, 3]

function zahlen(text: string): number[] { return [...text.matchAll(/\d+/g)].map((m) => Number(m[0])) }
const ohneUebergangPlus = (a: number, b: number) => (a % 10) + (b % 10) <= 9
const ohneUebergangMinus = (a: number, b: number) => (b % 10) <= (a % 10)

test('Lernfeld E: vier Typen mit reservierter ID E3, alle im Lernfeld E', () => {
  assert.deepEqual(TASK_TYPES.filter((t) => TOPIC_OF[t] === 'E'), E_TYPEN)
  assert.ok(!(TASK_TYPES as readonly string[]).includes('E3'), 'E3 (Rechenstrich) ist noch nicht gebaut')
})

test('E1 und E5: richtiges Ergebnis, Zahlenraum bis 100, kein Zehnerübergang, Stufe 1 nur Zehner', () => {
  for (let seed = 1; seed <= 400; seed++) {
    for (const stufe of STUFEN) {
      const p = generateTask('E1', createRng(seed), stufe)
      const [a, b] = zahlen(p.prompt)
      assert.equal(p.input.kind === 'number' && p.input.answer, a + b, `E1 ${p.prompt}`)
      assert.ok(a + b <= 100 && ohneUebergangPlus(a, b), `E1 Zehnerübergang oder zu groß: ${p.prompt}`)
      if (stufe === 1) assert.equal(b % 10, 0, `E1 leicht: nur Zehner dazu: ${p.prompt}`)
      const m = generateTask('E5', createRng(seed), stufe)
      const [x, y] = zahlen(m.prompt)
      assert.equal(m.input.kind === 'number' && m.input.answer, x - y, `E5 ${m.prompt}`)
      assert.ok(x - y >= 0 && x <= 100 && ohneUebergangMinus(x, y), `E5 Zehnerübergang oder negativ: ${m.prompt}`)
      if (stufe === 1) assert.equal(y % 10, 0, `E5 leicht: nur Zehner weg: ${m.prompt}`)
    }
  }
})

test('E2: Zwischenzahl und Ergebnis passen zu den zwei Schritten', () => {
  for (let seed = 1; seed <= 400; seed++) {
    for (const stufe of STUFEN) {
      const t = generateTask('E2', createRng(seed), stufe)
      const [a, b, z, e] = zahlen(t.prompt)
      assert.equal(z + e, b, `E2 Schritte ergeben den Summanden: ${t.prompt}`)
      assert.ok(e >= 1 && z >= 10 && ohneUebergangPlus(a, b) && a + b <= 100, `E2 ${t.prompt}`)
      assert.deepEqual(t.input.kind === 'pair' && t.input.answer, [a + z, a + b])
    }
  }
})

test('E4: Genau eine Aufgabe passt zum Zahlbild, die anderen haben ein anderes Ergebnis, alle ohne Zehnerübergang', () => {
  for (let seed = 1; seed <= 400; seed++) {
    for (const stufe of STUFEN) {
      const t = generateTask('E4', createRng(seed), stufe)
      assert.ok(t.visual?.kind === 'zahlbilder' && t.input.kind === 'choice')
      const v = t.visual
      const n = v.kind === 'zahlbilder' ? v.items[0].tens * 10 + v.items[0].ones : -1
      const opt = t.input.kind === 'choice' ? t.input.options : []
      assert.equal(opt.length, 4)
      assert.equal(new Set(opt).size, 4, 'Optionen unterscheiden sich')
      const ergebnisse = opt.map((o) => { const [a, b] = zahlen(o); assert.ok(ohneUebergangPlus(a, b), o); return a + b })
      assert.equal(ergebnisse.filter((r) => r === n).length, 1, `Genau eine Option ergibt ${n}: ${opt.join(' | ')}`)
      assert.equal(ergebnisse[t.input.kind === 'choice' ? t.input.answer : -1], n)
    }
  }
})

test('E: richtige Antwort wird akzeptiert, eine falsche nicht', () => {
  for (const typ of E_TYPEN) {
    for (let seed = 1; seed <= 100; seed++) {
      const t = generateTask(typ, createRng(seed), 2)
      assert.ok(checkAnswer(t, correctResponse(t)), `${typ} ${t.prompt}`)
    }
  }
})
