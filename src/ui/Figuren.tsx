// Ebene Figuren und Körper als SVG-Komponenten (Lernfeld Raum und Form). Echte Komponenten, keine Bilder.
// Kontur trägt die Form: kräftige Deep-Forest-Kontur, eine ruhige Füllung, bei Körpern drei flache Töne (docs/MATHE_KLASSE2_THEMEN_UND_GEOMETRIE_IDEEN.md, Abschnitt 6).
// Die Farben kommen aus Klassen in index.css (Tokens), nicht aus dieser Datei.
import { useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import type { FigurId, FigurRef } from '../logic/tasks.ts'
import { ZAEHLHILFE_MASSE } from '../logic/zaehlhilfe.ts'

type Punkt = [number, number]

const rechteckPunkte = (x: number, y: number, b: number, h: number): Punkt[] => [[x, y], [x + b, y], [x + b, y + h], [x, y + h]]

/** Eckpunkte der ebenen Vielecke (Reihenfolge entlang des Umrisses). Kreis und Körper haben keine. */
export function eckpunkte(figur: FigurId, variante = 0): Punkt[] | null {
  switch (figur) {
    case 'dreieck':
      return ([[[50, 12], [90, 86], [10, 86]], [[50, 88], [90, 14], [10, 14]], [[16, 14], [16, 86], [86, 86]]] as Punkt[][])[variante] ?? [[50, 12], [90, 86], [10, 86]]
    case 'quadrat':
      return rechteckPunkte(18, 18, 64, 64)
    case 'rechteck': {
      const r = [[8, 28, 84, 44], [28, 8, 44, 84], [6, 38, 88, 26]][variante] ?? [8, 28, 84, 44]
      return rechteckPunkte(r[0], r[1], r[2], r[3])
    }
    case 'viereck':
      return ([[[14, 30], [80, 16], [90, 78], [24, 84]], [[10, 70], [36, 16], [90, 28], [70, 84]]] as Punkt[][])[variante] ?? [[14, 30], [80, 16], [90, 78], [24, 84]]
    default:
      return null
  }
}

const alsText = (p: Punkt[]) => p.map(([x, y]) => `${x},${y}`).join(' ')

/** Schrägbild von Würfel und Quader: Vorderseite (x, y, Breite, Höhe) und Versatz nach hinten oben. */
const VERSATZ: Punkt = [24, -22]
function schraegbild(figur: FigurId, variante = 0): { x: number; y: number; b: number; h: number } | null {
  if (figur === 'wuerfel') return { x: 10, y: 34, b: 50, h: 50 }
  if (figur === 'quader') return variante === 1 ? { x: 14, y: 36, b: 36, h: 54 } : { x: 6, y: 40, b: 60, h: 40 }
  return null
}

/** Die acht Ecken eines Schrägbilds. Die letzte (hinten unten links) ist verdeckt. */
export function koerperEcken(figur: FigurId, variante = 0): Punkt[] {
  const s = schraegbild(figur, variante)
  if (!s) return []
  const [dx, dy] = VERSATZ
  return [[s.x, s.y], [s.x + s.b, s.y], [s.x + s.b, s.y + s.h], [s.x, s.y + s.h],
    [s.x + dx, s.y + dy], [s.x + s.b + dx, s.y + dy], [s.x + s.b + dx, s.y + s.h + dy], [s.x + dx, s.y + s.h + dy]]
}

/** Optionale Zusätze zur Figur: verdeckte Kanten (gestrichelt, nur im Tipp) und Eckpunkte (im Lösungsbild). */
export interface Zusatz { verdeckt?: boolean; eckenMarkieren?: boolean }

function Verdeckt({ figur, variante }: { figur: FigurId; variante?: number }) {
  const e = koerperEcken(figur, variante)
  if (e.length === 0) return null
  // Verdeckte Ecke ist e[7] (hinten unten links). Von dort laufen drei Kanten: nach hinten oben (e[4]), nach hinten unten rechts (e[6]) und nach vorn unten links (e[3]).
  const ecke = e[7]
  return (
    <g className="fig-verdeckt" aria-hidden="true">
      {[e[4], e[6], e[3]].map(([x, y], i) => <line key={i} x1={ecke[0]} y1={ecke[1]} x2={x} y2={y} />)}
    </g>
  )
}

function EckenMarken({ figur, variante }: { figur: FigurId; variante?: number }) {
  return (
    <g className="fig-ecken" aria-hidden="true">
      {koerperEcken(figur, variante).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} />)}
    </g>
  )
}

function Form({ figur, variante = 0, verdeckt = false, eckenMarkieren = false }: FigurRef & Zusatz): ReactNode {
  const flach = eckpunkte(figur, variante)
  if (flach) return <polygon className="fig-flaeche" points={alsText(flach)} />
  const s = schraegbild(figur, variante)
  if (s) {
    const [dx, dy] = VERSATZ
    return (
      <>
        <polygon className="fig-hell" points={alsText([[s.x, s.y], [s.x + dx, s.y + dy], [s.x + s.b + dx, s.y + dy], [s.x + s.b, s.y]])} />
        <polygon className="fig-dunkel" points={alsText([[s.x + s.b, s.y], [s.x + s.b + dx, s.y + dy], [s.x + s.b + dx, s.y + s.h + dy], [s.x + s.b, s.y + s.h]])} />
        <rect className="fig-mittel" x={s.x} y={s.y} width={s.b} height={s.h} />
        {verdeckt && <Verdeckt figur={figur} variante={variante} />}
        {eckenMarkieren && <EckenMarken figur={figur} variante={variante} />}
      </>
    )
  }
  if (figur === 'kreis') return <circle className="fig-flaeche" cx="50" cy="50" r="38" />
  return (
    <>
      <circle className="fig-mittel" cx="50" cy="50" r="38" />
      <path className="fig-dunkel" d="M78 72 A38 38 0 0 1 28 82 A44 44 0 0 0 78 72 Z" />
      <circle className="fig-hell" cx="36" cy="36" r="9" />
    </>
  )
}

/** Eine Figur. `label` ist der Text für Screenreader (Standard: neutral, damit er die Antwort nicht verrät). */
export function Figur({ figur, variante, label = 'Figur', verdeckt = false, eckenMarkieren = false }: FigurRef & Zusatz & { label?: string }) {
  return (
    <svg className="figur" viewBox="0 0 100 100" role="img" aria-label={label}>
      <Form figur={figur} variante={variante} verdeckt={verdeckt} eckenMarkieren={eckenMarkieren} />
    </svg>
  )
}

/** Zählhilfe für ebene Figuren (D2, nur im Tipp): Ecken oder Seiten lassen sich antippen und werden dabei markiert. Die Antwort wird weiter über das Zahlenfeld gegeben. */
function ZaehlFigur({ figur, variante, art, nr, markiert, wechsel, label }: {
  figur: FigurId; variante?: number; art: 'ecken' | 'seiten'; nr: number
  markiert: ReadonlySet<string>; wechsel: (schluessel: string) => void; label: string
}) {
  const punkte = eckpunkte(figur, variante) ?? []
  const ziel = (k: number) => ({
    role: 'button' as const, tabIndex: 0, 'aria-pressed': markiert.has(`${nr}:${k}`),
    onClick: () => wechsel(`${nr}:${k}`),
    onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wechsel(`${nr}:${k}`) } },
  })
  return (
    <svg className="figur zaehl-figur" viewBox="0 0 100 100" role="group" aria-label={label}>
      <polygon className="fig-flaeche" points={alsText(punkte)} />
      {punkte.map(([x, y], k) => {
        const [x2, y2] = punkte[(k + 1) % punkte.length]
        const an = markiert.has(`${nr}:${k}`)
        return art === 'ecken' ? (
          <g key={k} className="zaehl-ziel" aria-label={`Ecke ${k + 1} markieren`} {...ziel(k)}>
            <circle className="zaehl-treffer-ecke" cx={x} cy={y} r={ZAEHLHILFE_MASSE.eckenRadius} />
            <circle className={an ? 'zaehl-punkt markiert' : 'zaehl-punkt'} cx={x} cy={y} r={an ? 8 : 6} />
          </g>
        ) : (
          <g key={k} className="zaehl-ziel" aria-label={`Seite ${k + 1} markieren`} {...ziel(k)}>
            <line className="zaehl-treffer-seite" x1={x} y1={y} x2={x2} y2={y2} strokeWidth={ZAEHLHILFE_MASSE.seitenBreite} />
            {an && <line className="zaehl-seite markiert" x1={x} y1={y} x2={x2} y2={y2} />}
          </g>
        )
      })}
    </svg>
  )
}

const KOERPER: FigurId[] = ['kugel', 'wuerfel', 'quader']

/** Mehrere Figuren nebeneinander, zum Beispiel für Aufgaben zur Lage (von links nach rechts) und zum Zählen. */
export function FigurenReihe({ items, verdeckt = false, eckenMarkieren = false, zaehlhilfe }: { items: FigurRef[] } & Zusatz & { zaehlhilfe?: 'ecken' | 'seiten' }) {
  const [markiert, setMarkiert] = useState<ReadonlySet<string>>(new Set())
  const wechsel = (s: string) => setMarkiert((alt) => { const neu = new Set(alt); if (neu.has(s)) neu.delete(s); else neu.add(s); return neu })
  const gesamt = zaehlhilfe ? items.reduce((summe, it) => summe + (eckpunkte(it.figur, it.variante)?.length ?? 0), 0) : 0
  return (
    <div className="figuren" role="group" aria-label="Figuren von links nach rechts">
      {items.map((it, i) => {
        const label = KOERPER.includes(it.figur) ? `Körper ${i + 1}` : `Figur ${i + 1}`
        return zaehlhilfe && eckpunkte(it.figur, it.variante)
          ? <ZaehlFigur key={i} {...it} nr={i} art={zaehlhilfe} markiert={markiert} wechsel={wechsel} label={label} />
          : <Figur key={i} {...it} verdeckt={verdeckt} eckenMarkieren={eckenMarkieren} label={label} />
      })}
      {zaehlhilfe && (
        <p className="zaehl-stand" aria-live="polite">{zaehlhilfe === 'ecken' ? 'Markierte Ecken' : 'Markierte Seiten'}: {markiert.size} von {gesamt}</p>
      )}
    </div>
  )
}
