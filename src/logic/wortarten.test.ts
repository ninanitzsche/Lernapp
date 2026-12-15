import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRng } from './rng.ts'
import { generateTask, checkAnswer, correctResponse } from './tasks.ts'
import type { Stufe, TaskType } from './tasks.ts'
import { NOMEN } from './wortarten.ts'

const TYPES: TaskType[] = ['DEN1', 'DEN2', 'DEN3', 'DEA1', 'DEA2', 'DEA3']
const STUFEN: Stufe[] = [1, 2, 3]

test('Nomen-Daten: jedes Wort ist eindeutig und hat einen bestimmten Artikel', () => {
  const w = NOMEN.map(x => x.wort.toLowerCase())
  assert.equal(new Set(w).size, w.length)
  assert.ok(NOMEN.every(x => ['der', 'die', 'das'].includes(x.artikel)))
})

test('Alle Nomen- und Artikeltypen erzeugen auf jeder Schwierigkeit gültige Aufgaben', () => {
  for (const typ of TYPES) for (const stufe of STUFEN) for (let seed = 1; seed <= 150; seed++) {
    const task = generateTask(typ, createRng(seed), stufe)
    assert.equal(task.type, typ)
    assert.equal(task.topic, typ.startsWith('DEN') ? 'DEN' : 'DEA')
    assert.equal(task.stufe, stufe)
    assert.ok(task.prompt.length > 0 && task.hint.length > 0 && task.solution.length > 0)
    assert.ok(checkAnswer(task, correctResponse(task)))
    if (task.input.kind === 'choice') {
      assert.equal(new Set(task.input.options).size, task.input.options.length)
      assert.ok(task.input.answer >= 0 && task.input.answer < task.input.options.length)
    }
    if (task.input.kind === 'woerter') {
      assert.ok(task.input.answer >= 0 && task.input.answer < task.input.woerter.length)
    }
  }
})

test('DEN1 bietet je Schwierigkeit eine passende Zahl an Antwortmöglichkeiten', () => {
  for (const stufe of STUFEN) {
    const t = generateTask('DEN1', createRng(12), stufe)
    assert.equal(t.input.kind, 'choice')
    if (t.input.kind === 'choice') assert.equal(t.input.options.length, stufe + 2)
  }
})

test('DEA2 verwendet nur ein/eine und ordnet sie dem grammatischen Artikel zu', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const t = generateTask('DEA2', createRng(seed), 2)
    assert.equal(t.input.kind, 'choice')
    if (t.input.kind !== 'choice') continue
    const richtig = t.input.options[t.input.answer]
    assert.ok(['ein', 'eine'].includes(richtig))
    const nomen = NOMEN.find(n => t.prompt.endsWith(n.wort))!
    assert.equal(richtig, nomen.artikel === 'die' ? 'eine' : 'ein')
  }
})

test('DEA3 stellt den Wechsel vom unbestimmten zum bestimmten Artikel im Kontext dar', () => {
  for (let seed = 1; seed <= 100; seed++) {
    const t = generateTask('DEA3', createRng(seed), 2)
    assert.match(t.prompt, /kommt\. ___ .+ bleibt stehen\./)
    assert.equal(t.input.kind, 'choice')
    if (t.input.kind !== 'choice') continue
    assert.equal(t.input.options.length, 2)
    assert.notEqual(t.input.options[0], t.input.options[1])
  }
})
