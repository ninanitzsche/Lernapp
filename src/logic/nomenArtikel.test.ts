// Tests für die Deutsch-Lernfelder Nomen (DEN), Artikel (DEA) und Wortarten (DEW). Prüft Daten und Eigenschaften der Aufgaben.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRng } from './rng.ts'
import { generateTask, MIX_TOPICS, TOPIC_OF } from './tasks.ts'
import type { Stufe } from './tasks.ts'
import { KLEINWOERTER, NOMEN, VERBEN } from './verbenDaten.ts'
import { FALSCH_AUS, KATEGORIE_NOMEN, NOMEN_SAETZE } from './nomenDaten.ts'
import type { Kategorie } from './nomenDaten.ts'
import { ARTIKEL_NOMEN, SAETZE_EIN_ARTIKEL, SAETZE_LANG, SAETZE_ZWEI_ARTIKEL, UNBESTIMMT } from './artikelDaten.ts'
import { ADJEKTIVE, REGELN, WORTART_SAETZE } from './wortartenDaten.ts'
import { NOMEN_SATZ_ANZAHL_JE_STUFE, nomenSaetze } from './nomen.ts'

const STUFEN: Stufe[] = [1, 2, 3]
const SEEDS = 200
const gross = (w: string) => w.charAt(0) === w.charAt(0).toUpperCase()

test('Deutsch: Nomen, Artikel und Wortarten laufen nur über die Themenkarte', () => {
  for (const t of ['DEN', 'DEA', 'DEW'] as const) assert.ok(!MIX_TOPICS.includes(t))
  assert.equal(TOPIC_OF.DEN2, 'DEN')
  assert.equal(TOPIC_OF.DEA3, 'DEA')
  assert.equal(TOPIC_OF.DEW1, 'DEW')
})

test('Daten Nomen: Kategorien ohne Doppelte, alle groß, Satz hat genau ein Nomen an der richtigen Stelle', () => {
  const alle = Object.values(KATEGORIE_NOMEN).flat()
  assert.equal(new Set(alle).size, alle.length, 'ein Nomen steht in mehreren Kategorien')
  for (const n of alle) assert.ok(gross(n), n)
  for (const k of Object.keys(FALSCH_AUS) as Kategorie[]) assert.ok(!FALSCH_AUS[k].includes(k), `${k} darf nicht aus sich selbst falsch ziehen`)
  for (const s of NOMEN_SAETZE) {
    assert.equal(new Set(s.woerter).size, s.woerter.length)
    const grosse = s.woerter.map((w, i) => ({ w, i })).filter(({ w, i }) => i > 0 && gross(w))
    assert.deepEqual(grosse.map((x) => x.i), [s.nomen], `Nur das Nomen darf mitten im Satz groß stehen: ${s.woerter.join(' ')}`)
  }
  for (const st of STUFEN) assert.ok(NOMEN_SATZ_ANZAHL_JE_STUFE(st) >= 5, `Stufe ${st}: zu wenige Sätze`)
})

test('DEN1: Genau ein Nomen unter den Optionen, die Antwort ist es', () => {
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEN1', createRng(seed), stufe)
    assert.equal(t.input.kind, 'choice')
    if (t.input.kind !== 'choice') continue
    const nomen = t.input.options.filter((o) => NOMEN.includes(o))
    assert.equal(nomen.length, 1)
    assert.equal(t.input.options[t.input.answer], nomen[0])
    assert.equal(new Set(t.input.options).size, t.input.options.length)
    assert.equal(t.input.options.length, stufe === 1 ? 3 : stufe === 2 ? 4 : 5)
    for (const o of t.input.options) assert.ok(NOMEN.includes(o) || VERBEN.includes(o) || ADJEKTIVE.includes(o) || KLEINWOERTER.includes(o))
  }
})

test('DEN2: Die Antwort ist das Nomen des Satzes, Satzlänge folgt der Stufe', () => {
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEN2', createRng(seed), stufe)
    assert.equal(t.input.kind, 'woerter')
    if (t.input.kind !== 'woerter') continue
    const n = t.input.woerter.length
    assert.ok(stufe === 1 ? n <= 3 : stufe === 2 ? n >= 4 && n <= 5 : n >= 4, `Stufe ${stufe}: ${n} Wörter`)
    const text = t.input.woerter.join(' ')
    const satz = nomenSaetze(stufe).find((s) => s.woerter.join(' ') === text)
    assert.ok(satz, 'Satz stammt aus den Daten')
    assert.equal(t.input.answer, satz.nomen)
  }
})

test('DEN3: Genau eine richtige Kategorie unter den Optionen, falsche nur aus erlaubten Kategorien', () => {
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEN3', createRng(seed), stufe)
    if (t.input.kind !== 'choice') throw new Error('choice erwartet')
    const richtig = t.input.options[t.input.answer]
    const kat = (Object.keys(KATEGORIE_NOMEN) as Kategorie[]).find((k) => KATEGORIE_NOMEN[k].includes(richtig))!
    for (const o of t.input.options) {
      const k = (Object.keys(KATEGORIE_NOMEN) as Kategorie[]).find((x) => KATEGORIE_NOMEN[x].includes(o))!
      if (o !== richtig) assert.ok(FALSCH_AUS[kat].includes(k), `${o} (${k}) darf nicht neben ${richtig} (${kat}) stehen`)
    }
    assert.equal(new Set(t.input.options).size, t.input.options.length)
    assert.equal(t.input.options.length, stufe === 1 ? 3 : stufe === 2 ? 4 : 5)
  }
})

test('Daten Artikel: Nomen groß, keine Doppelten, jeder Artikel kommt in jeder Stufe vor', () => {
  const alle = Object.values(ARTIKEL_NOMEN).flat().map((x) => x.nomen)
  assert.equal(new Set(alle).size, alle.length)
  for (const n of alle) assert.ok(gross(n))
  for (const st of STUFEN) for (const a of ['der', 'die', 'das']) assert.ok(ARTIKEL_NOMEN[st].some((x) => x.artikel === a), `Stufe ${st}: ${a} fehlt`)
})

test('Daten Artikel: Sätze haben die angegebenen Artikel, nie "den", "dem", "einen" und "einem"', () => {
  const sets = [SAETZE_EIN_ARTIKEL, SAETZE_ZWEI_ARTIKEL, SAETZE_LANG]
  for (const s of sets.flat()) {
    for (const w of s.woerter) assert.ok(!['den', 'dem', 'einen', 'einem', 'Den', 'Dem', 'Einen', 'Einem'].includes(w), w)
    if (s.bestimmt !== null) assert.ok(['der', 'die', 'das'].includes(s.woerter[s.bestimmt].toLowerCase()))
    if (s.unbestimmt !== null) assert.ok(['ein', 'eine'].includes(s.woerter[s.unbestimmt].toLowerCase()))
    const artikel = s.woerter.filter((w) => ['der', 'die', 'das', 'ein', 'eine'].includes(w.toLowerCase()))
    assert.equal(artikel.length, (s.bestimmt !== null ? 1 : 0) + (s.unbestimmt !== null ? 1 : 0), `Alle Artikel im Satz sind angegeben: ${s.woerter.join(' ')}`)
  }
  for (const s of SAETZE_EIN_ARTIKEL) assert.ok((s.bestimmt === null) !== (s.unbestimmt === null))
  for (const s of [...SAETZE_ZWEI_ARTIKEL, ...SAETZE_LANG]) assert.ok(s.bestimmt !== null && s.unbestimmt !== null)
})

test('DEA1 und DEA2: Die richtige Option passt zum Geschlecht', () => {
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t1 = generateTask('DEA1', createRng(seed), stufe)
    const t2 = generateTask('DEA2', createRng(seed), stufe)
    if (t1.input.kind !== 'choice' || t2.input.kind !== 'choice') throw new Error('choice erwartet')
    const nomen1 = /"(.+?)"/.exec(t1.prompt)![1]
    const e1 = ARTIKEL_NOMEN[stufe].find((x) => x.nomen === nomen1)!
    assert.equal(t1.input.options[t1.input.answer], e1.artikel)
    assert.deepEqual([...t1.input.options].sort(), ['das', 'der', 'die'])
    const nomen2 = /"(.+?)"/.exec(t2.prompt)![1]
    const e2 = ARTIKEL_NOMEN[stufe].find((x) => x.nomen === nomen2)!
    assert.equal(t2.input.options[t2.input.answer], UNBESTIMMT[e2.artikel])
    assert.deepEqual([...t2.input.options].sort(), ['ein', 'eine'])
  }
})

test('DEA3: Die Antwort ist der gefragte Artikel, leicht fragt nur "den Artikel"', () => {
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEA3', createRng(seed), stufe)
    if (t.input.kind !== 'woerter') throw new Error('woerter erwartet')
    const wort = t.input.woerter[t.input.answer].toLowerCase()
    if (stufe === 1) { assert.equal(t.prompt, 'Tippe den Artikel im Satz an.'); assert.ok(['der', 'die', 'das', 'ein', 'eine'].includes(wort)) }
    else if (t.prompt.includes('unbestimmten')) assert.ok(['ein', 'eine'].includes(wort))
    else assert.ok(['der', 'die', 'das'].includes(wort))
    assert.ok(!/[.!?]$/.test(t.input.woerter.join(' ')))
  }
})

test('Daten Wortarten: Adjektive klein und frei von Doppelten, Sätze haben die drei Wortarten an den angegebenen Stellen', () => {
  for (const a of ADJEKTIVE) assert.equal(a, a.toLowerCase())
  assert.equal(new Set(ADJEKTIVE).size, ADJEKTIVE.length)
  assert.ok(!ADJEKTIVE.some((a) => VERBEN.includes(a)), 'Adjektiv steht auch bei den Verben')
  for (const s of WORTART_SAETZE) {
    assert.ok(gross(s.woerter[s.nomen]))
    assert.equal(s.woerter[s.verb], s.woerter[s.verb].toLowerCase())
    assert.equal(s.woerter[s.adjektiv], s.woerter[s.adjektiv].toLowerCase())
    assert.equal(new Set([s.nomen, s.verb, s.adjektiv]).size, 3)
  }
  const texte = REGELN.map((r) => r.text)
  assert.equal(new Set(texte).size, texte.length)
  assert.ok(REGELN.some((r) => r.wahr) && REGELN.some((r) => !r.wahr))
})

test('DEW1: Die richtige Wortart passt zum Wort, Adjektive erst ab Stufe 2, Stufe 3 ordnet ein Wort im Satz zu', () => {
  const gesehen = new Set<string>()
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEW1', createRng(seed), stufe)
    if (t.input.kind !== 'choice') throw new Error('choice erwartet')
    const wort = /"(.+?)"/.exec(t.prompt)![1]
    let art: string | null
    if (stufe === 3) {
      const satz = WORTART_SAETZE.find((s) => t.prompt.includes(`"${s.woerter.join(' ')}."`))
      assert.ok(satz, 'Satz stammt aus den Daten')
      art = satz.woerter[satz.nomen] === wort ? 'Nomen' : satz.woerter[satz.verb] === wort ? 'Verb' : satz.woerter[satz.adjektiv] === wort ? 'Adjektiv' : null
    } else {
      art = NOMEN.includes(wort) ? 'Nomen' : VERBEN.includes(wort) ? 'Verb' : ADJEKTIVE.includes(wort) ? 'Adjektiv' : null
    }
    assert.ok(art, `Unbekanntes Wort ${wort}`)
    assert.equal(t.input.options[t.input.answer], art)
    if (stufe === 1) assert.notEqual(art, 'Adjektiv')
    gesehen.add(art!)
  }
  assert.equal(gesehen.size, 3)
})

test('DEW2: Wahr und falsch stimmen mit den Daten überein und beide Antworten kommen vor', () => {
  const antworten = new Set<number>()
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEW2', createRng(seed), stufe)
    if (t.input.kind !== 'choice') throw new Error('choice erwartet')
    assert.deepEqual(t.input.options, ['wahr', 'falsch'])
    antworten.add(t.input.answer)
    if (stufe === 3) {
      const regel = REGELN.find((r) => t.prompt.endsWith(r.text))!
      assert.equal(t.input.answer, regel.wahr ? 0 : 1)
    } else {
      const m = /"(.+?)" ist ein (Nomen|Verb|Adjektiv)\./.exec(t.prompt)!
      const echt = NOMEN.includes(m[1]) ? 'Nomen' : VERBEN.includes(m[1]) ? 'Verb' : 'Adjektiv'
      assert.equal(t.input.answer, echt === m[2] ? 0 : 1)
    }
  }
  assert.equal(antworten.size, 2)
})

test('DEW3: Die Antwort ist das gefragte Wort des Satzes', () => {
  for (const stufe of STUFEN) for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEW3', createRng(seed), stufe)
    if (t.input.kind !== 'woerter') throw new Error('woerter erwartet')
    const wort = t.input.woerter[t.input.answer]
    const gefragt = /das (Nomen|Verb|Adjektiv)/.exec(t.prompt)![1]
    if (gefragt === 'Nomen') assert.ok(gross(wort))
    if (gefragt === 'Verb') assert.equal(wort, wort.toLowerCase())
    if (gefragt === 'Adjektiv') assert.ok(wort.endsWith('e') && wort === wort.toLowerCase())
    if (stufe === 1) assert.notEqual(gefragt, 'Adjektiv')
  }
})

test('DEN1 und DEN2: Ab Stufe 2 muss das Nomen von Adjektiven unterschieden werden', () => {
  let adjektive = 0
  let adjektivSatz = 0
  for (let seed = 1; seed <= SEEDS; seed++) {
    const t = generateTask('DEN1', createRng(seed), 2)
    if (t.input.kind === 'choice') adjektive += t.input.options.filter((o) => ADJEKTIVE.includes(o)).length
    const u = generateTask('DEN1', createRng(seed), 1)
    if (u.input.kind === 'choice') assert.ok(!u.input.options.some((o) => ADJEKTIVE.includes(o)), 'Stufe 1 ohne Adjektive')
    const s = generateTask('DEN2', createRng(seed), 3)
    if (s.input.kind === 'woerter' && s.input.woerter.some((w) => ADJEKTIVE.some((a) => w.startsWith(a.slice(0, 4)) && w !== a) || ADJEKTIVE.includes(w))) adjektivSatz++
  }
  assert.ok(adjektive > 0, 'Adjektive kommen in DEN1 vor')
  assert.ok(adjektivSatz > 0, 'Sätze mit Adjektiv kommen in DEN2 knifflig vor')
})
