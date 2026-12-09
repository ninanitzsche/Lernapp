/**
 * Szenenhintergrund im Hochformat (Luminous Fantasy Adventure).
 *
 * Reine Dekoration: Das Bild liegt fest hinter der Ansicht, der Schleier sorgt für Lesbarkeit.
 * Inhalte, Zahlen und Buttons bleiben echte Komponenten; der Vordergrund liegt auf `.szenen-karte`.
 * Für Lernaufgaben gilt die Dichte `lernen`: nur eine ruhige Stimmung, Lerninhalt hat Vorrang vor Dekoration.
 */

export type SzenenBild = 'kristallwald' | 'lichtung' | 'wald' | 'waldtal'

/**
 * dunkel: Splash, Logo bleibt auf dunklem Grund. ruhig: Alltagsansichten mit viel Text.
 * warm: Belohnungsmomente, das Bild darf heller und goldener wirken.
 * lernen: Aufgaben, das Bild ist weichgezeichnet und stark abgedunkelt, damit nichts vom Denken ablenkt.
 */
export type SzenenDichte = 'dunkel' | 'ruhig' | 'warm' | 'lernen'

/** Bildausschnitt je Motiv, damit das Wesentliche beim Zuschnitt (cover) sichtbar bleibt. */
const AUSSCHNITT: Record<SzenenBild, string> = {
  kristallwald: '60% 40%',
  lichtung: '40% 55%',
  wald: '50% 50%',
  waldtal: '50% 50%',
}

export function Szene({ bild, dichte = 'ruhig' }: { bild: SzenenBild; dichte?: SzenenDichte }) {
  const basis = `${import.meta.env.BASE_URL}images/szenen/${bild}`
  return (
    <div className={`szene szene-${dichte}`} aria-hidden="true">
      <img
        className="szene-bild" src={`${basis}-941.webp`} srcSet={`${basis}-640.webp 640w, ${basis}-941.webp 941w`} sizes="100vw"
        alt="" draggable={false} decoding="async" style={{ objectPosition: AUSSCHNITT[bild] }}
      />
      <div className="szene-schleier" />
    </div>
  )
}
