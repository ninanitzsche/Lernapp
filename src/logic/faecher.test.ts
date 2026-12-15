// Fach-Vertragstest: Gilt für alle registrierten Fächer. Ein neues Fach muss diese Prüfungen bestehen, ohne dass ein Test angepasst wird.
// Siehe docs/DEUTSCH_KONZEPT.md, Abschnitt 11.3.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRng } from './rng.ts'
import {
  FAECHER, LERNFELDER, lernfelderJeFach, MIX_TOPICS, TASK_TYPES, TOPICS, TOPIC_NAMES, TOPIC_OF, TYPE_NAMES,
  checkAnswer, correctResponse, generateTask,
} from './tasks.ts'
import type { Stufe, TaskType, Topic } from './tasks.ts'
import { KATALOGE, GENERATOREN } from './faecher/index.ts'
import { initialState, parseState, selectTypes } from './game.ts'

const STUFEN: Stufe[] = [1, 2, 3]
const typenVon = (t: Topic) => TASK_TYPES.filter((x) => TOPIC_OF[x] === t)

test('Fach-IDs, Lernfeld-IDs und Aufgabentyp-IDs sind über alle Fächer eindeutig', () => {
  const faecher = KATALOGE.map((k) => k.id as string)
  const lernfelder = KATALOGE.flatMap((k) => k.lernfelder.map((f) => f.id as string))
  const typen = KATALOGE.flatMap((k) => k.typen.map((t) => t.id as string))
  assert.equal(new Set(faecher).size, faecher.length, 'Fach-IDs')
  assert.equal(new Set(lernfelder).size, lernfelder.length, 'Lernfeld-IDs')
  assert.equal(new Set(typen).size, typen.length, 'Typ-IDs')
  assert.ok(!lernfelder.some((id) => typen.includes(id)), 'Lernfeld-ID und Typ-ID dürfen nicht gleich sein')
})

test('Jeder Aufgabentyp gehört zu einem Lernfeld seines eigenen Fachs', () => {
  for (const k of KATALOGE) {
    const eigene = k.lernfelder.map((f) => f.id as string)
    for (const t of k.typen) assert.ok(eigene.includes(t.lernfeld), `${t.id} verweist auf fremdes oder fehlendes Lernfeld ${t.lernfeld}`)
  }
})

test('Jedes Lernfeld hat mindestens drei Aufgabentypen (sonst greift die Sterne-Regel falsch)', () => {
  for (const t of TOPICS) assert.ok(typenVon(t).length >= 3, `Lernfeld ${t} hat nur ${typenVon(t).length} Typen`)
})

test('Jedes Fach hat einen Generator je Aufgabentyp und keinen überzähligen', () => {
  assert.deepEqual(Object.keys(GENERATOREN).sort(), [...TASK_TYPES].sort())
})

test('Die abgeleiteten Listen passen zu den Katalogen', () => {
  assert.deepEqual(LERNFELDER.map((f) => f.id), TOPICS)
  assert.deepEqual(FAECHER.map((f) => f.id), KATALOGE.map((k) => k.id))
  for (const f of LERNFELDER) {
    assert.equal(TOPIC_NAMES[f.id], f.name)
    assert.ok(FAECHER.some((x) => x.id === f.fach), `Lernfeld ${f.id} hat ein unbekanntes Fach`)
  }
  for (const t of TASK_TYPES) assert.ok(TYPE_NAMES[t].length > 0, `Name für ${t}`)
})

test('Jeder Typ erzeugt in jeder Stufe gültige Aufgaben, und die richtige Antwort wird akzeptiert', () => {
  for (const typ of TASK_TYPES) {
    for (const stufe of STUFEN) {
      for (let seed = 1; seed <= 40; seed++) {
        const task = generateTask(typ, createRng(seed), stufe)
        const wo = `${typ} Stufe ${stufe} Seed ${seed}`
        assert.equal(task.type, typ, wo)
        assert.equal(task.topic, TOPIC_OF[typ], `${wo}: Lernfeld der Aufgabe passt nicht zum Katalog`)
        assert.equal(task.stufe, stufe, wo)
        assert.ok(task.prompt.length > 0 && task.hint.length > 0 && task.solution.length > 0, `${wo}: Text fehlt`)
        assert.ok(checkAnswer(task, correctResponse(task)), `${wo}: richtige Antwort wird abgelehnt`)
      }
    }
  }
})

test('Gleicher Seed ergibt dieselbe Aufgabe', () => {
  for (const typ of TASK_TYPES) {
    for (const stufe of STUFEN) {
      assert.deepEqual(generateTask(typ, createRng(7), stufe), generateTask(typ, createRng(7), stufe), `${typ} Stufe ${stufe}`)
    }
  }
})

test('Gemischte Runden enthalten nur Typen aus Lernfeldern mit imMix', () => {
  const skill = initialState('S').skill
  const erlaubt = new Set<TaskType>(TASK_TYPES.filter((t) => MIX_TOPICS.includes(TOPIC_OF[t])))
  for (let seed = 1; seed <= 200; seed++) {
    for (const t of selectTypes(createRng(seed), skill, 10)) assert.ok(erlaubt.has(t), `Seed ${seed}: ${t} nicht im Mix erlaubt`)
  }
})

test('Ein Altstand ohne ein Lernfeld lädt dieses mit 0 Sternen und ohne Nachweise', () => {
  for (const fehlend of TOPICS) {
    const alt = initialState('Alt')
    const sterne: Record<string, number> = {}
    for (const t of TOPICS) if (t !== fehlend) sterne[t] = 1
    const geladen = parseState(JSON.stringify({ ...alt, sterneErreicht: sterne }))
    assert.ok(geladen, `${fehlend}: Altstand lädt nicht`)
    assert.equal(geladen.sterneErreicht[fehlend], 0, `${fehlend}: Sterne`)
    assert.deepEqual(geladen.nachweise[fehlend], [], `${fehlend}: Nachweise`)
  }
})

test('Mathe-IDs sind eingefroren, weil sie in gespeicherten Spielständen stehen', () => {
  assert.deepEqual(TOPICS.slice(0, 4), ['A', 'B', 'C', 'D'])
  assert.deepEqual(TASK_TYPES.slice(0, 15), ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3', 'C4', 'D1', 'D2', 'D3', 'D4', 'D5'])
  assert.deepEqual(MIX_TOPICS.slice(0, 3), ['A', 'B', 'C'])
  assert.equal(TOPIC_NAMES.A, 'Zehner und Einer')
  assert.equal(TOPIC_NAMES.D, 'Raum und Form')
  assert.equal(TYPE_NAMES.C4, 'Nachbarzehner')
})

test('Lernfelder nach Fach gruppiert: Mathe mit A bis E, Deutsch mit Verben, jedes Lernfeld genau einmal', () => {
  const gruppen = lernfelderJeFach()
  assert.deepEqual(gruppen.map((g) => g.fach.id), ['mathe', 'deutsch'])
  assert.deepEqual(gruppen[0].topics, ['A', 'B', 'C', 'D', 'E'])
  assert.deepEqual(gruppen[1].topics, ['DEV', 'DEN', 'DEA'])
  assert.deepEqual(gruppen.flatMap((g) => g.topics), TOPICS)
})


test('Nomen und Artikel sind als eigene Deutsch-Übungsfelder registriert, ohne ungeprüfte Sternregeln', () => {
  const deutsch = lernfelderJeFach().find((g) => g.fach.id === 'deutsch')!
  assert.deepEqual(deutsch.topics, ['DEV', 'DEN', 'DEA'])
  assert.equal(LERNFELDER.find((f) => f.id === 'DEN')?.sterneAktiv, false)
  assert.equal(LERNFELDER.find((f) => f.id === 'DEA')?.sterneAktiv, false)
  for (const typ of ['DEN1', 'DEN2', 'DEN3', 'DEA1', 'DEA2', 'DEA3'] as const) {
    assert.ok(TASK_TYPES.includes(typ))
    assert.ok(!MIX_TOPICS.includes(TOPIC_OF[typ]), `${typ} darf nicht in Mathe-Mischrunden auftauchen`)
  }
})
