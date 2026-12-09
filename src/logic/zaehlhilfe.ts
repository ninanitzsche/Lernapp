/** Geometrie und Mindestgröße der interaktiven D2-Zählhilfe. Maße beziehen sich auf das SVG-ViewBox-Raster 100 × 100. */
export const ZAEHLHILFE_MASSE = {
  viewBox: 100,
  minFigurHoehePx: 112,
  maxFigurHoehePx: 160,
  eckenRadius: 20,
  seitenBreite: 40,
} as const

/** Physische Ausdehnung eines SVG-Treffers bei einer bestimmten Figurhöhe. */
export function trefferDurchmesserPx(viewBoxEinheiten: number, figurHoehePx: number): number {
  return (viewBoxEinheiten / ZAEHLHILFE_MASSE.viewBox) * figurHoehePx
}
