import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRng } from './rng.ts'
import { TASK_TYPES, TOPIC_OF, TOPICS, MIX_TOPICS, AKTUELLE_MIX_TOPICS, WIEDERHOLUNG_TOPICS, checkAnswer, correctResponse, generateTask } from './tasks.ts'
import type { Stufe, TaskType } from './tasks.ts'
import { baueAufgaben } from './rundenbau.ts'
import { finishRound, initialState, parseState, serializeState, topicStars } from './game.ts'
import type { RoundAnswer } from './game.ts'
import { nachtragen } from './meilensteine.ts'
import { parseRunde, serializeRunde } from './runde.ts'
import { typenDesFeldes } from './kompetenz.ts'
import { FIGUR_NAMEN, FIGUR_VARIANTEN } from './raumform.ts'

const D_TYPEN = TASK_TYPES.filter((t) => TOPIC_OF[t] === 'D')
const STUFEN: Stufe[] = [1, 2, 3]
const tag = (n: number) => new Date(2026, 10, 1 + n, 10, 0, 0)
const skill0 = initialState('S').skill

test('Raum und Form ist registriert und aktuell, also in der Hauptrunde (Entscheidung Nina, 09.12.2026)', () => {
  assert.deepEqual(TOPICS, ['A', 'B', 'C', 'D', 'E', 'DEV', 'DEN', 'DEA', 'DEW'])
  assert.deepEqual(MIX_TOPICS, ['A', 'B', 'C', 'D', 'E'])
  assert.deepEqual(AKTUELLE_MIX_TOPICS, ['D', 'E'])
  assert.deepEqual(WIEDERHOLUNG_TOPICS, ['A', 'B', 'C'])
  assert.deepEqual(D_TYPEN, ['D1', 'D2', 'D3', 'D4', 'D5'])
})

test('Hauptrunde und Knobelrunde bestehen aus D und E plus zwei Wiederholungsaufgaben, der Buchmodus enthält weder D noch E', () => {
  for (let seed = 1; seed <= 300; seed++) {
    for (const knobel of [false, true]) {
      const aufgaben = baueAufgaben({ skill: skill0, abgeschlosseneRunden: 20, quelle: 'mix', knobel, seed })
      assert.equal(aufgaben.filter((t) => t.topic === 'D').length >= 1, true, `Seed ${seed}: D fehlt`)
      assert.equal(aufgaben.filter((t) => t.topic === 'E').length >= 1, true, `Seed ${seed}: E fehlt`)
      assert.equal(aufgaben.filter((t) => ['A', 'B', 'C'].includes(t.topic)).length, 2, `Seed ${seed}: zwei Wiederholungsaufgaben`)
    }
    const buch = baueAufgaben({ skill: skill0, abgeschlosseneRunden: 20, quelle: 'buch', knobel: false, seed })
    for (const t of buch) assert.ok(['A', 'B', 'C'].includes(t.topic), `Seed ${seed}: ${t.topic} im Buchmodus`)
  }
})

test('Eine Themenrunde D ist möglich und enthält nur D-Aufgaben', () => {
  const gesehen = new Set<TaskType>()
  for (let seed = 1; seed <= 100; seed++) {
    const aufgaben = baueAufgaben({ skill: skill0, abgeschlosseneRunden: 5, quelle: 'mix', knobel: false, seed, topic: 'D' })
    assert.equal(aufgaben.length, 10)
    for (const t of aufgaben) { assert.equal(t.topic, 'D'); gesehen.add(t.type) }
  }
  assert.deepEqual([...gesehen].sort(), D_TYPEN)
})

test('D-Aufgaben: richtige Antwort wird akzeptiert, Auswahl und Figuren sind gültig', () => {
  for (const typ of D_TYPEN) {
    for (const stufe of STUFEN) {
      for (let seed = 1; seed <= 300; seed++) {
        const t = generateTask(typ, createRng(seed), stufe)
        const ort = `${typ} Stufe ${stufe} Seed ${seed}`
        assert.equal(t.topic, 'D')
        assert.ok(checkAnswer(t, correctResponse(t)), ort)
        assert.ok(t.hint.length > 0 && t.solution.length > 0 && t.prompt.length > 0, ort)
        const i = t.input
        if (i.kind === 'choice') {
          assert.equal(new Set(i.options).size, i.options.length, `${ort}: doppelte Auswahl`)
          assert.ok(i.options.length >= 2 && i.answer >= 0 && i.answer < i.options.length, ort)
        }
        if (i.kind === 'figuren') {
          assert.ok(i.answer >= 0 && i.answer < i.karten.length, ort)
          assert.equal(new Set(i.karten.map((k) => k.figur)).size, i.karten.length, `${ort}: gleiche Figur doppelt`)
          for (const k of i.karten) assert.ok((k.variante ?? 0) < FIGUR_VARIANTEN[k.figur], ort)
        }
        if (i.kind === 'number') assert.ok(i.answer >= 1 && i.answer <= 12, ort)
        for (const f of t.visual?.kind === 'figuren' ? t.visual.items : []) assert.ok((f.variante ?? 0) < FIGUR_VARIANTEN[f.figur], ort)
      }
    }
  }
})

test('U2: Quadrat, Rechteck und Viereck stehen nie gemeinsam in einer Auswahl', () => {
  const vierecke = ['quadrat', 'rechteck', 'viereck']
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= 300; seed++) {
      const t = generateTask('D1', createRng(seed), stufe)
      assert.equal(t.input.kind, 'figuren')
      if (t.input.kind === 'figuren') assert.equal(t.input.karten.filter((k) => vierecke.includes(k.figur)).length, 1)
    }
  }
})

test('U7: Der Kreis kommt in keiner Zählaufgabe vor', () => {
  for (const typ of ['D2', 'D4'] as const) {
    for (let seed = 1; seed <= 200; seed++) {
      const t = generateTask(typ, createRng(seed), 3)
      const items = t.visual?.kind === 'figuren' ? t.visual.items : []
      assert.ok(items.every((f) => f.figur !== 'kreis' && f.figur !== 'kugel'))
    }
  }
})

test('D5: Lage stimmt mit dem Bild überein (links, rechts, zwischen aus Sicht des Kindes)', () => {
  const NAMEN: Record<string, string> = { Kreis: 'kreis', Dreieck: 'dreieck', Quadrat: 'quadrat', Kugel: 'kugel', Würfel: 'wuerfel', Quader: 'quader' }
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= 300; seed++) {
      const t = generateTask('D5', createRng(seed), stufe)
      const reihe = t.visual?.kind === 'figuren' ? t.visual.items.map((f) => f.figur) : []
      assert.equal(reihe.length, stufe + 2)
      assert.equal(new Set(reihe).size, reihe.length)
      const worte = [...t.prompt.matchAll(/dem ([A-ZÄÖÜa-zäöüß]+)|vom ([A-ZÄÖÜa-zäöüß]+)/g)].map((m) => NAMEN[m[1] ?? m[2]])
      assert.ok(worte.every((w) => reihe.includes(w as never)), t.prompt)
      const i = t.input
      assert.equal(i.kind, 'choice')
      if (i.kind !== 'choice') continue
      const antwort = NAMEN[i.options[i.answer]]
      const pos = (f: string) => reihe.indexOf(f as never)
      if (t.prompt.includes('zwischen')) assert.equal(pos(antwort), (pos(worte[0]) + pos(worte[1])) / 2, t.prompt)
      else if (t.prompt.includes('links')) assert.equal(pos(antwort), pos(worte[0]) - 1, t.prompt)
      else assert.equal(pos(antwort), pos(worte[0]) + 1, t.prompt)
      for (const o of i.options) assert.ok(!worte.includes(NAMEN[o]), `Auswahl nennt ein Wort aus der Frage: ${t.prompt}`)
    }
  }
})

test('Pausierte Runde mit Thema D wird gespeichert und wieder geladen', () => {
  const aufgaben = baueAufgaben({ skill: skill0, abgeschlosseneRunden: 5, quelle: 'mix', knobel: false, seed: 5, topic: 'D' })
  const s = { version: 1 as const, name: 'Nele', topic: 'D' as const, quelle: 'mix' as const, schwer: false, seed: 5, aufgaben, index: 0, antworten: [] as RoundAnswer[], wiederholungenGeplant: false }
  assert.equal(parseRunde(serializeRunde(s), 'Nele')?.topic, 'D')
})

test('Altstand ohne D lädt mit 0 Sternen für D und ohne Nachfeier', () => {
  const alt = { ...initialState('Alt'), sterneErreicht: { A: 5, B: 2, C: 1 } as Record<string, number> }
  const geladen = parseState(JSON.stringify(alt))
  assert.ok(geladen)
  assert.equal(geladen.sterneErreicht.D, 0)
  assert.deepEqual(geladen.nachweise.D, [])
  const nachtrag = nachtragen(geladen, '2026-11-25')
  assert.ok(nachtrag.every((m) => !m.id.includes('-D')), 'kein Meilenstein für D bei Altständen')
})

test('Sterne und Pokal für D entstehen über das vorhandene System, ohne Doppelauslösung', () => {
  const runde = (): RoundAnswer[] => Array.from({ length: 10 }, (_, i) => ({ type: typenDesFeldes('D')[i % 5], outcome: 'first' as const, stufe: 2 as const }))
  let s = initialState('S')
  for (let i = 0; i < 12; i++) s = finishRound(s, runde(), tag(i)).state
  assert.ok(s.sterneErreicht.D >= 1)
  const ids = s.meilensteine.map((m) => m.id)
  assert.equal(new Set(ids).size, ids.length, 'keine doppelten Meilensteine')
  assert.ok(ids.includes('stern-D-1'))
  assert.deepEqual([s.sterneErreicht.A, s.sterneErreicht.B, s.sterneErreicht.C], [0, 0, 0])
  const neu = parseState(serializeState(s))
  assert.deepEqual(neu?.meilensteine, s.meilensteine)
})

test('topicStars: D ohne Fortschritt hat 0 Sterne, mit allen Typen auf Stufe 3 drei', () => {
  assert.equal(topicStars(skill0, 'D'), 0)
  assert.equal(topicStars({ ...skill0, D1: 3, D2: 3, D3: 3, D4: 3, D5: 3 }, 'D'), 3)
})

// Fachliche Korrektheit der Zahlen (Roadmap EPIC-04): Die Antwort muss zur gezeigten Figur und zur Frage passen.
const NAME_ZU_FIGUR = Object.fromEntries(Object.entries(FIGUR_NAMEN).map(([id, name]) => [name, id]))
const ECKEN_JE_FIGUR: Record<string, number> = { dreieck: 3, quadrat: 4, rechteck: 4, viereck: 4 }

test('D1: Die gesuchte Figur im Prompt ist die Karte mit der richtigen Antwort', () => {
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= 300; seed++) {
      const t = generateTask('D1', createRng(seed), stufe)
      const genannt = t.prompt.match(/ein ([A-ZÄÖÜa-zäöüß]+)\?/)?.[1]
      assert.ok(genannt, t.prompt)
      assert.equal(t.input.kind, 'figuren')
      if (t.input.kind !== 'figuren') continue
      const richtig = t.input.karten[t.input.answer]
      assert.equal(richtig.label, genannt, `Seed ${seed}`)
      assert.equal(richtig.figur, NAME_ZU_FIGUR[genannt], `Seed ${seed}`)
      for (const [i, k] of t.input.karten.entries()) if (i !== t.input.answer) assert.notEqual(k.label, genannt)
    }
  }
})

test('D2: Ecken und Seiten stimmen mit den gezeigten Figuren überein (Viereck-Arten haben je 4, Dreieck 3)', () => {
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= 300; seed++) {
      const t = generateTask('D2', createRng(seed), stufe)
      const items = t.visual?.kind === 'figuren' ? t.visual.items : []
      assert.equal(items.length, stufe === 3 ? 2 : 1, `Stufe ${stufe} Seed ${seed}`)
      assert.equal(new Set(items.map((f) => f.figur)).size, items.length, 'zwei gleiche Figuren in einer Summenaufgabe')
      assert.ok(items.every((f) => f.figur in ECKEN_JE_FIGUR), 'nur ebene Vielecke')
      if (stufe === 1) assert.ok(items.every((f) => f.figur === 'dreieck' || f.figur === 'quadrat'))
      assert.equal(t.input.kind, 'number')
      if (t.input.kind !== 'number') continue
      assert.equal(t.input.answer, items.reduce((s, f) => s + ECKEN_JE_FIGUR[f.figur], 0), `Stufe ${stufe} Seed ${seed}: ${t.prompt}`)
      assert.match(t.prompt, /Ecken|Seiten/)
    }
  }
})

test('D3: Der gezeigte Körper oder die Beschreibung passt zur richtigen Antwort', () => {
  const BESCHREIBUNG: Record<string, string> = {
    'Welcher Körper hat keine Ecken und kann rollen?': 'kugel',
    'Welcher Körper hat nur gleich große Quadrate als Flächen?': 'wuerfel',
    'Welcher Körper sieht aus wie ein Schuhkarton?': 'quader',
  }
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= 300; seed++) {
      const t = generateTask('D3', createRng(seed), stufe)
      const i = t.input
      if (stufe === 3) {
        assert.equal(i.kind, 'figuren')
        if (i.kind !== 'figuren') continue
        assert.equal(i.karten[i.answer].figur, BESCHREIBUNG[t.prompt], t.prompt)
        assert.deepEqual(i.karten.map((k) => k.figur).sort(), ['kugel', 'quader', 'wuerfel'])
      } else {
        assert.equal(i.kind, 'choice')
        if (i.kind !== 'choice') continue
        const gezeigt = t.visual?.kind === 'figuren' ? t.visual.items[0].figur : ''
        assert.equal(i.options[i.answer], FIGUR_NAMEN[gezeigt as keyof typeof FIGUR_NAMEN], `Stufe ${stufe} Seed ${seed}`)
        assert.deepEqual([...i.options].sort(), ['Kugel', 'Quader', 'Würfel'])
      }
    }
  }
})

test('D4: Würfel und Quader haben 6 Flächen, 8 Ecken und 12 Kanten; Stufen fragen nur das Vorgesehene', () => {
  const SOLL: Record<string, number> = { Flächen: 6, Ecken: 8, Kanten: 12 }
  const gesehen: Record<number, Set<string>> = { 1: new Set(), 2: new Set(), 3: new Set() }
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= 300; seed++) {
      const t = generateTask('D4', createRng(seed), stufe)
      const m = t.prompt.match(/Wie viele (Flächen|Ecken|Kanten) hat ein (Würfel|Quader)\?/)
      assert.ok(m, t.prompt)
      if (!m) continue
      gesehen[stufe].add(m[1])
      assert.equal(t.input.kind, 'number')
      if (t.input.kind === 'number') assert.equal(t.input.answer, SOLL[m[1]], t.prompt)
      const items = t.visual?.kind === 'figuren' ? t.visual.items : []
      assert.equal(items.length, 1)
      assert.equal(FIGUR_NAMEN[items[0].figur], m[2], 'gezeigter Körper passt zur Frage')
    }
  }
  assert.deepEqual([...gesehen[1]], ['Flächen'])
  assert.deepEqual([...gesehen[2]].sort(), ['Ecken', 'Flächen'])
  assert.deepEqual([...gesehen[3]].sort(), ['Ecken', 'Kanten'])
})

test('Mathe D: Jeder Typ ist in leicht, mittel und knifflig erzeugbar und die Eingabeart bleibt je Typ und Stufe stabil', () => {
  for (const typ of D_TYPEN) {
    for (const stufe of STUFEN) {
      const arten = new Set<string>()
      for (let seed = 1; seed <= 50; seed++) arten.add(generateTask(typ, createRng(seed), stufe).input.kind)
      assert.equal(arten.size, 1, `${typ} Stufe ${stufe}: ${[...arten].join(', ')}`)
    }
  }
})

test('D5 knifflig: Die Reihe enthält immer ein ähnliches Paar (Kreis und Kugel, Quadrat und Würfel oder Quader)', () => {
  const paare = [['kreis', 'kugel'], ['quadrat', 'wuerfel'], ['quadrat', 'quader']]
  const gefunden = new Set<string>()
  for (let seed = 1; seed <= 300; seed++) {
    const t = generateTask('D5', createRng(seed), 3)
    const reihe = t.visual?.kind === 'figuren' ? t.visual.items.map((f) => f.figur as string) : []
    const treffer = paare.filter(([a, b]) => reihe.includes(a) && reihe.includes(b))
    assert.ok(treffer.length >= 1, `Seed ${seed}: ${reihe.join(', ')}`)
    treffer.forEach(([a, b]) => gefunden.add(`${a}+${b}`))
  }
  assert.equal(gefunden.size, paare.length, 'Alle drei Paare kommen vor')
})
