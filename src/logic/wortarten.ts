// Zusätzliche Deutsch-Aufgaben: Nomen und Artikel. Eigene, redaktionell geprüfte Beispieldaten.
import { pick, shuffle } from './rng.ts'
import type { Rng } from './rng.ts'
import type { Stufe, Task } from './tasks.ts'

type Wort = { wort: string; artikel: 'der' | 'die' | 'das' }
export const NOMEN: readonly Wort[] = [
  { wort: 'Hund', artikel: 'der' }, { wort: 'Ball', artikel: 'der' }, { wort: 'Baum', artikel: 'der' },
  { wort: 'Tisch', artikel: 'der' }, { wort: 'Vogel', artikel: 'der' }, { wort: 'Frosch', artikel: 'der' },
  { wort: 'Gecko', artikel: 'der' }, { wort: 'Korb', artikel: 'der' }, { wort: 'Stein', artikel: 'der' },
  { wort: 'Apfel', artikel: 'der' }, { wort: 'Stuhl', artikel: 'der' }, { wort: 'Schuh', artikel: 'der' },
  { wort: 'Ast', artikel: 'der' }, { wort: 'Teich', artikel: 'der' },
  { wort: 'Katze', artikel: 'die' }, { wort: 'Blume', artikel: 'die' }, { wort: 'Schlange', artikel: 'die' },
  { wort: 'Schildkröte', artikel: 'die' }, { wort: 'Tasche', artikel: 'die' }, { wort: 'Wiese', artikel: 'die' },
  { wort: 'Biene', artikel: 'die' }, { wort: 'Ente', artikel: 'die' }, { wort: 'Eidechse', artikel: 'die' },
  { wort: 'Zunge', artikel: 'die' },
  { wort: 'Buch', artikel: 'das' }, { wort: 'Haus', artikel: 'das' }, { wort: 'Kind', artikel: 'das' },
  { wort: 'Mädchen', artikel: 'das' }, { wort: 'Krokodil', artikel: 'das' }, { wort: 'Terrarium', artikel: 'das' },
  { wort: 'Gras', artikel: 'das' }, { wort: 'Nest', artikel: 'das' }, { wort: 'Bild', artikel: 'das' },
  { wort: 'Tier', artikel: 'das' },
]
const VERBEN = ['laufen', 'lesen', 'schlafen', 'essen', 'springen', 'malen', 'singen', 'schwimmen', 'lachen', 'tragen', 'summen', 'kriechen']
const ADJEKTIVE = ['schnell', 'leise', 'klein', 'bunt', 'warm', 'fröhlich', 'langsam', 'weich']
const KLEINWOERTER = ['und', 'im', 'auf', 'mit', 'neben', 'heute', 'dort']
const SAETZE = [
  { words: ['Der', 'Hund', 'schläft', 'im', 'Korb'], noun: 1 },
  { words: ['Die', 'Katze', 'jagt', 'den', 'Ball'], noun: 1 },
  { words: ['Das', 'Kind', 'liest', 'ein', 'Buch'], noun: 1 },
  { words: ['Die', 'Schlange', 'kriecht', 'über', 'den', 'Stein'], noun: 1 },
  { words: ['Der', 'Gecko', 'klettert', 'auf', 'den', 'Ast'], noun: 1 },
  { words: ['Die', 'Biene', 'summt', 'an', 'der', 'Blume'], noun: 1 },
  { words: ['Das', 'Krokodil', 'schwimmt', 'im', 'Teich'], noun: 1 },
  { words: ['Der', 'Vogel', 'sitzt', 'auf', 'dem', 'Baum'], noun: 1 },
  { words: ['Die', 'Schildkröte', 'läuft', 'über', 'die', 'Wiese'], noun: 1 },
  { words: ['Das', 'Mädchen', 'malt', 'ein', 'Bild'], noun: 1 },
  { words: ['Der', 'Frosch', 'springt', 'ins', 'Gras'], noun: 1 },
  { words: ['Die', 'Ente', 'schwimmt', 'im', 'Teich'], noun: 1 },
]
function make(type: Task['type'], topic: 'DEN' | 'DEA', rest: Omit<Task, 'type' | 'topic' | 'stufe'>, stufe: Stufe): Task {
  return { type, topic, stufe, ...rest }
}
function ziehe<T>(rng: Rng, items: readonly T[], n: number, except: readonly T[] = []): T[] {
  return shuffle(rng, items.filter(x => !except.includes(x))).slice(0, n)
}
function stufenOptionen(stufe: Stufe) { return stufe === 1 ? 3 : stufe === 2 ? 4 : 5 }

// DEN1: Nomen zwischen Verben und anderen Wörtern erkennen.
export function genDEN1(rng: Rng, stufe: Stufe = 2): Task {
  const ziel = pick(rng, NOMEN).wort
  const optionen = shuffle(rng, [ziel, ...ziehe(rng, [...VERBEN, ...ADJEKTIVE, ...KLEINWOERTER], stufenOptionen(stufe) - 1)])
  return make('DEN1', 'DEN', {
    prompt: 'Welches Wort ist ein Nomen?', input: { kind: 'choice', options: optionen, answer: optionen.indexOf(ziel) },
    hint: 'Ein Nomen ist der Name für einen Menschen, ein Tier, eine Pflanze oder ein Ding. Nomen schreibt man groß.',
    solution: `„${ziel}“ ist ein Nomen. Es benennt etwas und wird großgeschrieben.`,
  }, stufe)
}

// DEN2: Ein Nomen im Satz finden.
export function genDEN2(rng: Rng, stufe: Stufe = 2): Task {
  const satz = pick(rng, SAETZE)
  const ziel = satz.words[satz.noun]
  return make('DEN2', 'DEN', {
    prompt: 'Tippe das Nomen im Satz an.', input: { kind: 'woerter', woerter: [...satz.words], answer: satz.noun },
    hint: 'Frage dich: Wer oder was kommt im Satz vor? Der Name einer Person, eines Tieres oder einer Sache ist ein Nomen.',
    solution: `„${ziel}“ ist das Nomen im Satz.`,
  }, stufe)
}

// DEN3: Großschreibung eines Nomens im Satz anwenden.
export function genDEN3(rng: Rng, stufe: Stufe = 2): Task {
  const satz = pick(rng, SAETZE)
  const ziel = satz.words[satz.noun]
  const optionen = shuffle(rng, [ziel, ziel.toLowerCase()])
  return make('DEN3', 'DEN', {
    prompt: 'Welche Schreibweise passt in die Lücke?',
    visual: { kind: 'luecke', davor: satz.words.slice(0, satz.noun), danach: satz.words.slice(satz.noun + 1) },
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(ziel) },
    hint: 'Nomen sind Namen für Menschen, Tiere, Pflanzen und Dinge. Deshalb beginnt das Wort mit einem Großbuchstaben.',
    solution: `Richtig ist „${ziel}“. Nomen schreibt man groß.`,
  }, stufe)
}

function artikelAufgaben() {
  return NOMEN
}
const ARTIKEL = ['der', 'die', 'das']
const UNBESTIMMT = ['ein', 'eine']

// DEA1: Bestimmten Artikel passend zum Nomen auswählen.
export function genDEA1(rng: Rng, stufe: Stufe = 2): Task {
  const ziel = pick(rng, artikelAufgaben())
  const optionen = shuffle(rng, [ziel.artikel, ...ARTIKEL.filter(a => a !== ziel.artikel).slice(0, stufe === 1 ? 1 : 2)])
  return make('DEA1', 'DEA', {
    prompt: `Welcher bestimmte Artikel passt? ___ ${ziel.wort}`,
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(ziel.artikel) },
    hint: 'Lerne das Nomen am besten immer zusammen mit seinem Begleiter: der, die oder das.',
    solution: `Es heißt „${ziel.artikel} ${ziel.wort}“.`,
  }, stufe)
}

// DEA2: Unbestimmten Artikel ein/eine auswählen.
export function genDEA2(rng: Rng, stufe: Stufe = 2): Task {
  const ziel = pick(rng, NOMEN)
  const richtig = ziel.artikel === 'die' ? 'eine' : 'ein'
  const optionen = shuffle(rng, richtig === 'ein' ? ['ein', 'eine'] : ['eine', 'ein'])
  return make('DEA2', 'DEA', {
    prompt: `Welcher unbestimmte Artikel passt? ___ ${ziel.wort}`,
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(richtig) },
    hint: 'Bei einem neuen oder noch nicht genauer bestimmten Ding heißt es „ein“ oder „eine“. Achte auf den Begleiter des Nomens.',
    solution: `Es heißt „${richtig} ${ziel.wort}“.`,
  }, stufe)
}

// DEA3: Im kurzen Zusammenhang vom unbestimmten zum bestimmten Artikel wechseln.
export function genDEA3(rng: Rng, stufe: Stufe = 2): Task {
  const ziel = pick(rng, NOMEN)
  const unbestimmt = ziel.artikel === 'die' ? 'Eine' : 'Ein'
  const bestimmt = ziel.artikel[0].toUpperCase() + ziel.artikel.slice(1)
  const optionen = shuffle(rng, [bestimmt, unbestimmt])
  return make('DEA3', 'DEA', {
    prompt: `${unbestimmt} ${ziel.wort} kommt. ___ ${ziel.wort} bleibt stehen.`,
    input: { kind: 'choice', options: optionen, answer: optionen.indexOf(bestimmt) },
    hint: 'Beim ersten Mal ist es noch irgendein Tier oder Ding: ein/eine. Wenn wir jetzt von genau diesem sprechen, sagen wir der/die/das.',
    solution: `Richtig ist „${bestimmt} ${ziel.wort}“. Wir wissen jetzt, welches gemeint ist.`,
  }, stufe)
}
