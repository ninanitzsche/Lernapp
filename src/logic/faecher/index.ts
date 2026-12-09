// Alle Fächer des Spiels. Ein neues Fach: Modul unter `faecher/` anlegen und hier in beide Listen eintragen.
// Die Reihenfolge der Kataloge bestimmt die Reihenfolge der Lernfelder und Aufgabentypen. Bestehende Einträge nicht umsortieren.
import { MATHE_KATALOG, MATHE_GENERATOREN } from './mathe.ts'

/** Reine Daten. Daraus leitet `tasks.ts` die Typen `Topic` und `TaskType` ab. */
export const KATALOGE = [MATHE_KATALOG] as const

/** Generatoren aller Fächer, nach Aufgabentyp. */
export const GENERATOREN = { ...MATHE_GENERATOREN }
