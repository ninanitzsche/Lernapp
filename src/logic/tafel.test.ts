import test from 'node:test'
import assert from 'node:assert/strict'
import { MAX_FRAGE_ZEICHEN, tafelFuer, tafelRolle } from './tafel.ts'
import { TAFELN } from './verbenBilder.ts'
import { TASK_TYPES, generateTask } from './tasks.ts'
import { createRng } from './rng.ts'

const stufen = [1, 2, 3] as const

test('Jede Aufgabe außer DEV1 bekommt die Frage auf die Tafel', () => {
  for (const type of TASK_TYPES) {
    for (let seed = 1; seed <= 25; seed++) {
      for (const stufe of stufen) {
        const task = generateTask(type, createRng(seed * 7 + stufe), stufe)
        const rolle = tafelRolle(task)
        if (type === 'DEV1') { assert.equal(rolle, null, 'DEV1 bringt die Tafel schon mit seinem Bild mit'); continue }
        assert.ok(task.prompt.length <= MAX_FRAGE_ZEICHEN, `${type}: Text länger als die Grenze, Grenze anpassen`)
        assert.ok(rolle === 'frage' || rolle === 'frageBild', `${type}: Frage gehört auf die Tafel`)
      }
    }
  }
})

test('Frage und Bild liegen gemeinsam auf der Tafel, ohne Bild steht nur die Frage darauf', () => {
  for (let seed = 1; seed <= 25; seed++) {
    for (const stufe of stufen) {
      for (const type of TASK_TYPES) {
        const task = generateTask(type, createRng(seed * 11 + stufe), stufe)
        if (type === 'DEV1') continue
        assert.equal(tafelRolle(task), task.visual ? 'frageBild' : 'frage', `${type}`)
      }
    }
  }
})

test('Zu lange Texte fallen auf die weiße Karte zurück', () => {
  const task = generateTask('C3', createRng(1), 2)
  assert.equal(tafelRolle({ ...task, prompt: 'x'.repeat(MAX_FRAGE_ZEICHEN + 1) }), null)
})

test('tafelFuer liefert stabil eine der vier Tafeln', () => {
  for (const text of ['Welche Figur ist ein Viereck?', 'Wie heißen die Nachbarzehner von 39?', '', 'Üben 🐍']) {
    const a = tafelFuer(text)
    assert.equal(a, tafelFuer(text))
    assert.ok(TAFELN.includes(a))
  }
  const alle = new Set(Array.from({ length: 200 }, (_, i) => tafelFuer(`Aufgabe ${i}`)))
  assert.equal(alle.size, TAFELN.length, 'alle vier Tafeln kommen vor')
})
