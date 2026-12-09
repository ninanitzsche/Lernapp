// Tests für die Bildzuordnung in DEV1 (EPIC-02). Sie fangen fehlende, doppelte oder falsch zugeordnete Bilder ab.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { createRng } from './rng.ts'
import { generateTask } from './tasks.ts'
import type { Stufe } from './tasks.ts'
import { NOMEN, VERBEN } from './verbenDaten.ts'
import { TAFELN, VERB_BILDER } from './verbenBilder.ts'

const STUFEN: Stufe[] = [1, 2, 3]
const SEEDS = 200
const ORDNER_VERBEN = new URL('../../public/images/verben/', import.meta.url)
const ORDNER_TAFELN = new URL('../../public/images/hintergruende/', import.meta.url)

test('Bilder: jede Zuordnung zeigt auf eine vorhandene Datei, keine doppelten IDs oder Dateien', () => {
  assert.equal(new Set(VERB_BILDER.map((b) => b.id)).size, VERB_BILDER.length, 'doppelte ID')
  assert.equal(new Set(VERB_BILDER.map((b) => b.datei)).size, VERB_BILDER.length, 'doppelte Datei')
  for (const b of VERB_BILDER) {
    assert.ok(existsSync(new URL(b.datei, ORDNER_VERBEN)), `Datei fehlt: ${b.datei}`)
    assert.ok(b.datei.startsWith(`${b.id}_`), `Dateiname ${b.datei} passt nicht zur ID ${b.id}`)
  }
})

test('Bilder: jede Bilddatei in public/images/verben hat eine Zuordnung', () => {
  const zugeordnet = new Set(VERB_BILDER.map((b) => b.datei))
  for (const datei of readdirSync(ORDNER_VERBEN).filter((d) => d.endsWith('.webp'))) {
    assert.ok(zugeordnet.has(datei), `Bild ohne Zuordnung: ${datei}`)
  }
})

test('Bilder: Verb steht in VERBEN und ist klein, der Dateiname nennt das Verb', () => {
  for (const b of VERB_BILDER) {
    assert.ok(VERBEN.includes(b.verb), `${b.id}: Verb ${b.verb} fehlt in VERBEN`)
    assert.equal(b.verb, b.verb.toLowerCase())
    // Der Dateiname enthält das Verb ohne Umlaute, bei mehrdeutigen Motiven (tanzenHuepfen) steht es am Anfang des Motivnamens.
    const motiv = b.datei.split('_')[2].toLowerCase()
    const ohneUmlaut = b.verb.replace('ö', 'oe').replace('ü', 'ue').replace('ä', 'ae')
    assert.ok(motiv.startsWith(ohneUmlaut), `${b.id}: Dateiname ${b.datei} passt nicht zum Verb ${b.verb}`)
  }
})

test('Bilder: Ausschluss-Nomen stammen aus NOMEN, Alt-Text ist vorhanden und verrät das Verb nicht', () => {
  for (const b of VERB_BILDER) {
    for (const n of b.nomenAusschluss) assert.ok(NOMEN.includes(n), `${b.id}: ${n} steht nicht in NOMEN`)
    assert.ok(b.alt.length >= 15, `${b.id}: Alt-Text fehlt`)
    const stamm = b.verb.slice(0, -2)
    if (stamm.length >= 4) assert.ok(!b.alt.toLowerCase().includes(stamm), `${b.id}: Alt-Text enthält "${stamm}"`)
    assert.ok(!b.alt.toLowerCase().includes(b.verb), `${b.id}: Alt-Text nennt das Verb`)
  }
})

test('Bilder: die vier Pergamenttafeln existieren', () => {
  assert.equal(TAFELN.length, 4)
  for (const t of TAFELN) assert.ok(existsSync(new URL(t, ORDNER_TAFELN)), `Tafel fehlt: ${t}`)
  const dateien = readdirSync(ORDNER_TAFELN).filter((d) => d.endsWith('.webp'))
  for (const d of dateien) assert.ok(TAFELN.includes(d), `Tafel ohne Zuordnung: ${d}`)
})

test('DEV1: Jede Aufgabe hat ein Bild, das zum Verb passt, und zeigt kein Nomen aus dem Bild als Option', () => {
  const gesehenBilder = new Set<string>()
  const gesehenTafeln = new Set<string>()
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV1', createRng(seed), stufe)
      const wo = `Stufe ${stufe} Seed ${seed}`
      assert.equal(t.visual?.kind, 'bild', wo)
      assert.equal(t.input.kind, 'choice', wo)
      if (t.visual?.kind !== 'bild' || t.input.kind !== 'choice') continue
      const visual = t.visual
      const bild = VERB_BILDER.find((b) => b.datei === visual.datei)
      assert.ok(bild, `${wo}: Bild ${t.visual.datei} hat keine Zuordnung`)
      assert.equal(t.input.options[t.input.answer], bild.verb, `${wo}: richtige Antwort passt nicht zum Bild ${bild.id}`)
      assert.equal(t.visual.alt, bild.alt, wo)
      assert.ok(TAFELN.includes(t.visual.tafel), `${wo}: unbekannte Tafel`)
      for (const o of t.input.options) assert.ok(!bild.nomenAusschluss.includes(o), `${wo}: Option ${o} ist auf dem Bild zu sehen`)
      gesehenBilder.add(bild.id)
      gesehenTafeln.add(t.visual.tafel)
    }
  }
  assert.equal(gesehenBilder.size, VERB_BILDER.length, 'nicht jedes Bild kommt vor')
  assert.equal(gesehenTafeln.size, TAFELN.length, 'nicht jede Tafel kommt vor')
})

test('DEV1: Dieselbe Seed ergibt dasselbe Bild und dieselbe Tafel', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const a = generateTask('DEV1', createRng(seed), 2)
    const b = generateTask('DEV1', createRng(seed), 2)
    assert.deepEqual(a.visual, b.visual)
  }
})
