// Tests für das Lernfeld Verben (Deutsch, DEV). Prüft die Inhalte als Daten und die Eigenschaften der Aufgaben.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRng } from './rng.ts'
import { generateTask, checkAnswer, correctResponse, MIX_TOPICS, TOPIC_OF } from './tasks.ts'
import type { Stufe } from './tasks.ts'
import { KLEINWOERTER, NOMEN, VERBEN, VERB_SAETZE } from './verbenDaten.ts'
import { SATZ_ANZAHL_JE_STUFE, falscheSchreibung } from './verben.ts'

const STUFEN: Stufe[] = [1, 2, 3]
const SEEDS = 200

test('Daten: Verben klein, Nomen groß, keine Doppelten, keine Überschneidung', () => {
  for (const v of VERBEN) assert.equal(v, v.toLowerCase(), `Verb ${v} muss klein stehen`)
  for (const n of NOMEN) assert.equal(n.charAt(0), n.charAt(0).toUpperCase(), `Nomen ${n} muss groß beginnen`)
  for (const k of KLEINWOERTER) assert.equal(k, k.toLowerCase(), `Kleinwort ${k}`)
  for (const liste of [VERBEN, NOMEN, KLEINWOERTER]) assert.equal(new Set(liste).size, liste.length, 'doppelte Einträge')
  const alle = [...VERBEN, ...NOMEN, ...KLEINWOERTER].map((w) => w.toLowerCase())
  assert.equal(new Set(alle).size, alle.length, 'ein Wort steht in mehreren Listen')
})

test('Daten: Sätze haben ein gültiges Verb, das nicht großgeschrieben ist, und genug Sätze je Stufe', () => {
  for (const s of VERB_SAETZE) {
    assert.ok(Number.isInteger(s.verb) && s.verb >= 0 && s.verb < s.woerter.length, `Verb-Index in ${s.woerter.join(' ')}`)
    const v = s.woerter[s.verb]
    assert.equal(v, v.toLowerCase(), `Das Verb "${v}" steht mitten im Satz und muss klein stehen`)
    assert.equal(new Set(s.woerter).size, s.woerter.length, `Wort doppelt in ${s.woerter.join(' ')}`)
  }
  for (const st of STUFEN) assert.ok(SATZ_ANZAHL_JE_STUFE(st) >= 5, `Stufe ${st}: zu wenige Sätze`)
})

test('DEV1: Genau ein Verb unter den Optionen, die richtige Antwort ist es', () => {
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV1', createRng(seed), stufe)
      assert.equal(t.input.kind, 'choice')
      if (t.input.kind !== 'choice') continue
      const verben = t.input.options.filter((o) => VERBEN.includes(o))
      assert.equal(verben.length, 1, `Stufe ${stufe} Seed ${seed}: ${t.input.options.join(', ')}`)
      assert.equal(t.input.options[t.input.answer], verben[0])
      assert.equal(new Set(t.input.options).size, t.input.options.length, 'doppelte Optionen')
      assert.equal(t.input.options.length, stufe === 1 ? 3 : stufe === 2 ? 4 : 5)
    }
  }
})

test('DEV2: Genau eine Schreibweise ist richtig, die richtige folgt der Regel Verb klein, Nomen groß', () => {
  const richtig = (w: string) => VERBEN.includes(w) || NOMEN.includes(w)
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV2', createRng(seed), stufe)
      assert.equal(t.input.kind, 'choice')
      if (t.input.kind !== 'choice') continue
      const treffer = t.input.options.filter(richtig)
      assert.equal(treffer.length, 1, `Stufe ${stufe} Seed ${seed}: ${t.input.options.join(', ')}`)
      assert.equal(t.input.options[t.input.answer], treffer[0])
      assert.equal(new Set(t.input.options).size, t.input.options.length)
      assert.equal(t.input.options.length, stufe === 3 ? 4 : 2)
    }
  }
})

test('DEV2: Der Aufgabentext verrät die Lösung nicht durch die richtige Schreibweise', () => {
  for (const stufe of [1, 2] as Stufe[]) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV2', createRng(seed), stufe)
      if (t.input.kind !== 'choice') continue
      const richtig = t.input.options[t.input.answer]
      const falsch = t.input.options[1 - t.input.answer]
      assert.ok(t.prompt.includes(`"${richtig.toLowerCase()}"`), 'Wort steht kleingeschrieben im Text')
      assert.ok(!t.prompt.includes(richtig) || richtig === richtig.toLowerCase(), `Text zeigt die richtige Form: ${t.prompt}`)
      assert.ok(!t.prompt.includes(falsch) || falsch === falsch.toLowerCase())
    }
  }
})

test('falscheSchreibung vertauscht nur den ersten Buchstaben', () => {
  assert.equal(falscheSchreibung('Hund'), 'hund')
  assert.equal(falscheSchreibung('laufen'), 'Laufen')
  assert.equal(falscheSchreibung('hüpfen'), 'Hüpfen')
})

test('DEV3: Die richtige Antwort ist das Verb des Satzes, Satzlänge folgt der Stufe', () => {
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV3', createRng(seed), stufe)
      assert.equal(t.input.kind, 'woerter')
      if (t.input.kind !== 'woerter') continue
      const woerter = t.input.woerter
      const n = woerter.length
      assert.ok(stufe === 1 ? n <= 3 : stufe === 2 ? n >= 4 && n <= 5 : n >= 6, `Stufe ${stufe}: ${n} Wörter`)
      const satz = VERB_SAETZE.find((s) => s.woerter.join(' ') === woerter.join(' '))
      assert.ok(satz, 'Satz stammt aus den Daten')
      assert.equal(t.input.answer, satz.verb)
      assert.ok(checkAnswer(t, satz.verb))
      assert.ok(!checkAnswer(t, (satz.verb + 1) % n))
      assert.equal(correctResponse(t), satz.verb)
    }
  }
})

test('Deutsch ist nicht in Mischrunden und trägt das Fach deutsch', () => {
  assert.ok(!MIX_TOPICS.includes('DEV'))
  assert.equal(TOPIC_OF.DEV1, 'DEV')
  assert.equal(TOPIC_OF.DEV2, 'DEV')
  assert.equal(TOPIC_OF.DEV3, 'DEV')
})


test('DEV3: Satzzeichen bleiben außerhalb der auswählbaren Wortliste', () => {
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV3', createRng(seed), stufe)
      assert.equal(t.input.kind, 'woerter')
      if (t.input.kind !== 'woerter') continue
      assert.ok(t.input.woerter.every((wort) => !/[.!?]$/.test(wort)), 'Satzzeichen dürfen nicht Teil eines antippbaren Wortes sein')
      assert.ok(t.input.answer >= 0 && t.input.answer < t.input.woerter.length)
      assert.equal(t.input.woerter[t.input.answer], VERB_SAETZE.find((s) => s.woerter.join(' ') === t.input.woerter.join(' '))?.woerter[t.input.answer])
    }
  }
})
