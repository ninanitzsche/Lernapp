// Tests für die Bildzuordnung in DEV1 (EPIC-02). Sie fangen fehlende, doppelte oder falsch zugeordnete Bilder ab.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { createRng } from './rng.ts'
import { generateTask } from './tasks.ts'
import type { Stufe } from './tasks.ts'
import { NOMEN, VERBEN } from './verbenDaten.ts'
import { DEV1_FREIGEGEBENE_VERBEN, DEV1_NOCH_OHNE_BILD, DEV1_ZURUECKGESTELLTE_BILDER, TAFELN, VERB_BILDER } from './verbenBilder.ts'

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

test('Bilder: alle gelieferten Dateien sind entweder aktiv oder ausdrücklich zurückgestellt', () => {
  const aktiv = new Set(VERB_BILDER.map((b) => b.datei))
  const zurueckgestellt = new Set(DEV1_ZURUECKGESTELLTE_BILDER)
  assert.equal(aktiv.size, VERB_BILDER.length, 'doppelte aktive Datei')
  assert.equal(zurueckgestellt.size, DEV1_ZURUECKGESTELLTE_BILDER.length, 'doppelte zurückgestellte Datei')
  for (const datei of aktiv) assert.ok(!zurueckgestellt.has(datei), `Datei zugleich aktiv und zurückgestellt: ${datei}`)
  for (const datei of [...aktiv, ...zurueckgestellt]) assert.ok(existsSync(new URL(datei, ORDNER_VERBEN)), `Datei fehlt: ${datei}`)
  const geliefert = new Set(readdirSync(ORDNER_VERBEN).filter((d) => d.endsWith('.webp')))
  for (const datei of geliefert) assert.ok(aktiv.has(datei) || zurueckgestellt.has(datei), `Bild weder aktiv noch dokumentiert zurückgestellt: ${datei}`)
  assert.equal(aktiv.size, 19, 'DEV1 nutzt nur die 19 eindeutig bebilderten freigegebenen Motive')
  for (const verb of DEV1_NOCH_OHNE_BILD) assert.ok(DEV1_FREIGEGEBENE_VERBEN.includes(verb), `Unbekanntes freigegebenes Lernziel ohne Bild: ${verb}`)
})

test('Bilder: Verb steht in VERBEN und ist klein, der Dateiname nennt das Verb', () => {
  for (const b of VERB_BILDER) {
    assert.ok(VERBEN.includes(b.verb), `${b.id}: Verb ${b.verb} fehlt in VERBEN`)
    assert.equal(b.verb, b.verb.toLowerCase())
    // Der Dateiname enthält das Verb ohne Umlaute, bei mehrdeutigen Motiven (tanzenHuepfen) steht es am Anfang des Motivnamens.
    const motiv = b.datei.split('_')[2].toLowerCase()
    const ohneUmlaut = (b.dateiVerb ?? b.verb).toLowerCase().replace('ö', 'oe').replace('ü', 'ue').replace('ä', 'ae')
    assert.ok(motiv.startsWith(ohneUmlaut), `${b.id}: Dateiname ${b.datei} passt nicht zum Verb ${b.verb}`)
  }
})

test('DEV1: aktiver Bildpool deckt exakt die 20 freigegebenen Verben ab', () => {
  const verben = [...new Set(VERB_BILDER.map((b) => b.verb))].sort()
  const erwartet = DEV1_FREIGEGEBENE_VERBEN.filter((verb) => !DEV1_NOCH_OHNE_BILD.includes(verb)).sort()
  assert.deepEqual(verben, erwartet)
  assert.equal(VERB_BILDER.length, erwartet.length)
  assert.deepEqual(DEV1_NOCH_OHNE_BILD, ['tanzen'])
  assert.ok(!verben.includes('tanzen'), 'mehrdeutiges Sprungbild darf nicht als Tanzen ausgegeben werden')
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
