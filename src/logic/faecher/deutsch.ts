// Fach Deutsch: Lernfeld Verben (ID DEV). Entwurf, Inhalte noch nicht freigegeben (docs/DEUTSCH_KONZEPT.md).
// Deutsch läuft getrennt von den Mathe-Mischrunden und ist nur über die Themenkarte erreichbar (Entscheidung DE-3).
// Neue Lernfeld-IDs für Deutsch beginnen mit `DE`, damit sie nie mit den Mathe-IDs A bis E kollidieren.
import type { FachKatalog, Generator } from '../fach.ts'
import { genDEV1, genDEV2, genDEV3 } from '../verben.ts'

export const DEUTSCH_KATALOG = {
  id: 'deutsch',
  name: 'Deutsch',
  lernfelder: [
    { id: 'DEV', name: 'Verben', imMix: false, phase: 'aktuell' },
  ],
  typen: [
    { id: 'DEV1', lernfeld: 'DEV', name: 'Verb erkennen' },
    { id: 'DEV2', lernfeld: 'DEV', name: 'Schreibweise im Satz' },
    { id: 'DEV3', lernfeld: 'DEV', name: 'Verb im Satz finden' },
  ],
} as const satisfies FachKatalog

/** `satisfies` stellt sicher, dass für jeden Typ des Katalogs ein Generator da ist. */
export const DEUTSCH_GENERATOREN = {
  DEV1: genDEV1, DEV2: genDEV2, DEV3: genDEV3,
} satisfies Record<(typeof DEUTSCH_KATALOG)['typen'][number]['id'], Generator>
