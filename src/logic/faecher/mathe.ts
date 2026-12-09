// Fach Mathe: Lernfelder A bis E mit ihren Aufgabentypen.
// Die Einträge sind unverändert aus tasks.ts übernommen. IDs und Reihenfolge dürfen sich nicht ändern, sie stehen in gespeicherten Spielständen.
import type { FachKatalog, Generator } from '../fach.ts'
import { genA1, genA2, genA3, genB1, genB2, genB3, genC1, genC2, genC3, genC4 } from '../zahlenraum.ts'
import { genD1, genD2, genD3, genD4, genD5 } from '../raumform.ts'
import { genE1, genE2, genE4, genE5 } from '../rechnen.ts'

export const MATHE_KATALOG = {
  id: 'mathe',
  name: 'Mathe',
  lernfelder: [
    // A bis C sind im Unterricht abgeschlossen (Nina, 09.12.2026): bleiben spielbar, stehen aber nicht mehr im Mittelpunkt.
    { id: 'A', name: 'Zehner und Einer', imMix: true, phase: 'wiederholung' },
    { id: 'B', name: 'Zahlbilder', imMix: true, phase: 'wiederholung' },
    { id: 'C', name: 'Zahlenstrahl', imMix: true, phase: 'wiederholung' },
    // D und E sind das aktuelle Unterrichtsthema und bilden die Hauptrunde (Nina, 09.12.2026: 80 Prozent aktuell, 20 Prozent Wiederholung).
    { id: 'D', name: 'Raum und Form', imMix: true, phase: 'aktuell' },
    { id: 'E', name: 'Rechnen bis 100', imMix: true, phase: 'aktuell' },
  ],
  typen: [
    { id: 'A1', lernfeld: 'A', name: 'Zahlwörter und Zahlen' },
    { id: 'A2', lernfeld: 'A', name: 'Stellentafel' },
    { id: 'A3', lernfeld: 'A', name: 'Zahlenreihen' },
    { id: 'B1', lernfeld: 'B', name: 'Zahlbild lesen' },
    { id: 'B2', lernfeld: 'B', name: 'Zahlbild legen' },
    { id: 'B3', lernfeld: 'B', name: 'Vergleichen und ordnen' },
    { id: 'C1', lernfeld: 'C', name: 'Zahl auf dem Zahlenstrahl' },
    { id: 'C2', lernfeld: 'C', name: 'Zahl ablesen' },
    { id: 'C3', lernfeld: 'C', name: 'Vorgänger und Nachfolger' },
    { id: 'C4', lernfeld: 'C', name: 'Nachbarzehner' },
    { id: 'D1', lernfeld: 'D', name: 'Formen erkennen' },
    { id: 'D2', lernfeld: 'D', name: 'Ecken und Seiten zählen' },
    { id: 'D3', lernfeld: 'D', name: 'Körper erkennen' },
    { id: 'D4', lernfeld: 'D', name: 'Flächen, Ecken und Kanten' },
    { id: 'D5', lernfeld: 'D', name: 'Lage beschreiben' },
    // E3 (Rechenstrich) ist reserviert und noch nicht gebaut.
    { id: 'E1', lernfeld: 'E', name: 'Plusaufgaben' },
    { id: 'E2', lernfeld: 'E', name: 'Rechenschritte' },
    { id: 'E4', lernfeld: 'E', name: 'Zahlbild zur Aufgabe' },
    { id: 'E5', lernfeld: 'E', name: 'Minusaufgaben' },
  ],
} as const satisfies FachKatalog

/** `satisfies` stellt sicher, dass für jeden Typ des Katalogs ein Generator da ist. */
export const MATHE_GENERATOREN = {
  A1: genA1, A2: genA2, A3: genA3, B1: genB1, B2: genB2, B3: genB3, C1: genC1, C2: genC2, C3: genC3, C4: genC4,
  D1: genD1, D2: genD2, D3: genD3, D4: genD4, D5: genD5,
  E1: genE1, E2: genE2, E4: genE4, E5: genE5,
} satisfies Record<(typeof MATHE_KATALOG)['typen'][number]['id'], Generator>
