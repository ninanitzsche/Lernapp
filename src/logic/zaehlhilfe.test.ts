import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ZAEHLHILFE_MASSE, trefferDurchmesserPx } from './zaehlhilfe.ts'

test('D2-Zählhilfe: Eck- und Seitenziele erreichen mindestens 44 px', () => {
  const ecke = trefferDurchmesserPx(ZAEHLHILFE_MASSE.eckenRadius * 2, ZAEHLHILFE_MASSE.minFigurHoehePx)
  const seite = trefferDurchmesserPx(ZAEHLHILFE_MASSE.seitenBreite, ZAEHLHILFE_MASSE.minFigurHoehePx)
  assert.ok(ecke >= 44, `Eck-Trefferfläche zu klein: ${ecke}px`)
  assert.ok(seite >= 44, `Seiten-Trefferfläche zu klein: ${seite}px`)
})

test('D2-Zählhilfe: Mindestgröße ist auf die tatsächliche SVG-Mindesthöhe abgestimmt', () => {
  assert.equal(trefferDurchmesserPx(100, ZAEHLHILFE_MASSE.minFigurHoehePx), 112)
})
