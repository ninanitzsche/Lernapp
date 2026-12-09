// Tests für das Lernfeld Verben (Deutsch, DEV). Prüft die Inhalte als Daten und die Eigenschaften der Aufgaben.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRng } from './rng.ts'
import { generateTask, checkAnswer, correctResponse, MIX_TOPICS, TOPIC_OF } from './tasks.ts'
import type { Stufe } from './tasks.ts'
import { KLEINWOERTER, NAMEN, NOMEN, VERBEN, VERB_SAETZE } from './verbenDaten.ts'
import { SATZ_ANZAHL_JE_STUFE, falscheSchreibung } from './verben.ts'
import { CONFIG } from './config.ts'
import { sterneNach, typenDesFeldes } from './kompetenz.ts'
import type { Nachweis } from './kompetenz.ts'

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

test('DEV1: Ab Stufe 2 ist das Verb nicht das einzige kleingeschriebene Wort', () => {
  const kleinAnzahl = { 1: 1, 2: 3, 3: 4 } as const
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV1', createRng(seed), stufe)
      if (t.input.kind !== 'choice') continue
      const klein = t.input.options.filter((o) => o === o.toLowerCase())
      assert.equal(klein.length, kleinAnzahl[stufe], `Stufe ${stufe} Seed ${seed}: ${t.input.options.join(', ')}`)
    }
  }
})

test('DEV2: Lückensatz mit genau einer richtigen Schreibweise, Lücke nie am Satzanfang', () => {
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV2', createRng(seed), stufe)
      const wo = `Stufe ${stufe} Seed ${seed}`
      assert.equal(t.visual?.kind, 'luecke', wo)
      assert.equal(t.input.kind, 'choice', wo)
      if (t.visual?.kind !== 'luecke' || t.input.kind !== 'choice') continue
      const { davor, danach } = t.visual
      assert.ok(davor.length >= 1, `${wo}: Lücke steht am Satzanfang`)
      const richtig = t.input.options[t.input.answer]
      const satz = VERB_SAETZE.find((s) => [...davor, richtig, ...danach].join(' ') === s.woerter.join(' '))
      assert.ok(satz, `${wo}: Satz mit eingesetztem Lösungswort stammt aus den Daten`)
      assert.equal(t.input.options.length, 2, wo)
      assert.equal(new Set(t.input.options).size, 2, wo)
      const falsch = t.input.options[1 - t.input.answer]
      assert.equal(falsch, falscheSchreibung(richtig), wo)
      assert.ok(![...davor, ...danach].includes(richtig), `${wo}: Lösungswort steht schon im Satz`)
    }
  }
})

test('DEV2: Der Aufgabentext erklärt nichts, die Regel steht nur im Tipp und wiederholt den Aufgabentext nicht', () => {
  for (const stufe of STUFEN) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const t = generateTask('DEV2', createRng(seed), stufe)
      assert.ok(!/Verb|Nomen|groß|klein/.test(t.prompt), `Aufgabentext enthält eine Erklärung: ${t.prompt}`)
      assert.notEqual(t.hint, t.prompt)
    }
  }
})

test('DEV2: Leicht fragt nur Verben, Eigennamen und Satzanfang sind nie die Lücke, ab mittel auch Nomen', () => {
  const nomen = new Set<string>()
  for (let seed = 1; seed <= 300; seed++) {
    for (const stufe of STUFEN) {
      const t = generateTask('DEV2', createRng(seed), stufe)
      if (t.input.kind !== 'choice') continue
      const richtig = t.input.options[t.input.answer]
      assert.ok(!NAMEN.includes(richtig), `Eigenname als Lücke: ${richtig}`)
      if (stufe === 1) assert.equal(richtig, richtig.toLowerCase(), 'Stufe 1 fragt nur Verben')
      else if (richtig !== richtig.toLowerCase()) nomen.add(richtig)
    }
  }
  assert.ok(nomen.size >= 5, `Ab mittel kommen zu wenige verschiedene Nomen vor: ${nomen.size}`)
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
    }
  }
})

// Freigegebene Sternkriterien DEV (docs/REWARD_SYSTEM.md, 4.1). Diese Tabelle ist die Produktregel, CONFIG muss ihr entsprechen.
const DEV_STERNE = [
  { stufe: 1, typen: 2, treffer: 4, runden: 2 },
  { stufe: 1, typen: 3, treffer: 6, runden: 3 },
  { stufe: 2, typen: 2, treffer: 5, runden: 3 },
  { stufe: 2, typen: 3, treffer: 8, runden: 4 },
  { stufe: 2, typen: 3, treffer: 14, runden: 6 },
] as const

test('DEV-Sterne: CONFIG.kompetenz entspricht der freigegebenen Tabelle (3 Typen, "alle" = 3)', () => {
  assert.equal(typenDesFeldes('DEV').length, 3)
  assert.equal(CONFIG.kompetenz.length, DEV_STERNE.length)
  CONFIG.kompetenz.forEach((k, i) => {
    const soll = DEV_STERNE[i]
    assert.equal(k.stufe, soll.stufe, `Stern ${i + 1}: Stufe`)
    assert.equal(k.typen === 'alle' ? 3 : k.typen, soll.typen, `Stern ${i + 1}: Typen`)
    assert.equal(k.treffer, soll.treffer, `Stern ${i + 1}: Treffer`)
    assert.equal(k.runden, soll.runden, `Stern ${i + 1}: Runden`)
  })
})

/** Baut Nachweise für DEV: `n` Treffer auf `typen` Typen verteilt, aus `runden` Runden. */
function devNachweise(n: number, runden: number, stufe: 1 | 2 | 3, typen: number): Nachweis[] {
  const t = typenDesFeldes('DEV').slice(0, typen)
  return Array.from({ length: n }, (_, i) => ({ r: 1 + (i % runden), t: t[i % t.length], s: stufe }))
}

test('DEV-Sterne: Jeder Stern wird mit genau den Kriterien erreicht, ein fehlendes Kriterium verhindert ihn', () => {
  DEV_STERNE.forEach((soll, i) => {
    const stern = i + 1
    const ok = devNachweise(soll.treffer, soll.runden, soll.stufe, soll.typen)
    assert.ok(sterneNach(i, ok, 'DEV') >= stern, `Stern ${stern} wird mit den Kriterien erreicht`)
    assert.ok(sterneNach(i, devNachweise(soll.treffer - 1, soll.runden, soll.stufe, soll.typen), 'DEV') < stern, `Stern ${stern}: ein Treffer zu wenig`)
    assert.ok(sterneNach(i, devNachweise(soll.treffer, soll.runden - 1, soll.stufe, soll.typen), 'DEV') < stern, `Stern ${stern}: eine Runde zu wenig`)
    if (soll.typen > 1) assert.ok(sterneNach(i, devNachweise(soll.treffer, soll.runden, soll.stufe, soll.typen - 1), 'DEV') < stern, `Stern ${stern}: ein Typ zu wenig`)
    if (soll.stufe > 1) assert.ok(sterneNach(i, devNachweise(soll.treffer, soll.runden, 1, soll.typen), 'DEV') < stern, `Stern ${stern}: zu leichte Aufgaben zählen nicht`)
  })
})

test('DEV-Sterne: Wer die Kriterien von Stern 5 erfüllt, hat alle fünf, die von Stern 1 allein bringen einen', () => {
  const alles = devNachweise(14, 6, 2, 3)
  assert.equal(sterneNach(0, alles, 'DEV'), 5)
  assert.equal(sterneNach(0, devNachweise(4, 2, 1, 2), 'DEV'), 1)
})
