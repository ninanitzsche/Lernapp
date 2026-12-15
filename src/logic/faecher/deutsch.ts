// Fach Deutsch: Lernfeld Verben (ID DEV). Entwurf, Inhalte noch nicht freigegeben (docs/DEUTSCH_KONZEPT.md).
// Deutsch läuft getrennt von den Mathe-Mischrunden und ist nur über die Themenkarte erreichbar (Entscheidung DE-3).
// Neue Lernfeld-IDs für Deutsch beginnen mit `DE`, damit sie nie mit den Mathe-IDs A bis E kollidieren.
import type { FachKatalog, Generator } from '../fach.ts'
import { genDEV1, genDEV2, genDEV3 } from '../verben.ts'
import { genDEN1, genDEN2, genDEN3 } from '../nomen.ts'
import { genDEA1, genDEA2, genDEA3 } from '../artikel.ts'
import { genDEW1, genDEW2, genDEW3 } from '../wortarten.ts'

export const DEUTSCH_KATALOG = {
  id: 'deutsch',
  name: 'Deutsch',
  lernfelder: [
    { id: 'DEV', name: 'Verben', imMix: false, phase: 'aktuell' },
    { id: 'DEN', name: 'Nomen', imMix: false, phase: 'aktuell' },
    { id: 'DEA', name: 'Artikel', imMix: false, phase: 'aktuell' },
    { id: 'DEW', name: 'Wortarten', imMix: false, phase: 'aktuell' },
  ],
  typen: [
    { id: 'DEV1', lernfeld: 'DEV', name: 'Verb erkennen' },
    { id: 'DEV2', lernfeld: 'DEV', name: 'Schreibweise im Satz' },
    { id: 'DEV3', lernfeld: 'DEV', name: 'Verb im Satz finden' },
    { id: 'DEN1', lernfeld: 'DEN', name: 'Nomen erkennen' },
    { id: 'DEN2', lernfeld: 'DEN', name: 'Nomen im Satz finden' },
    { id: 'DEN3', lernfeld: 'DEN', name: 'Tier, Pflanze, Ding oder Mensch' },
    { id: 'DEA1', lernfeld: 'DEA', name: 'der, die oder das' },
    { id: 'DEA2', lernfeld: 'DEA', name: 'ein oder eine' },
    { id: 'DEA3', lernfeld: 'DEA', name: 'Artikel im Satz finden' },
    { id: 'DEW1', lernfeld: 'DEW', name: 'Nomen, Verb oder Adjektiv' },
    { id: 'DEW2', lernfeld: 'DEW', name: 'Wahr oder falsch' },
    { id: 'DEW3', lernfeld: 'DEW', name: 'Wortart im Satz finden' },
  ],
} as const satisfies FachKatalog

/** `satisfies` stellt sicher, dass für jeden Typ des Katalogs ein Generator da ist. */
export const DEUTSCH_GENERATOREN = {
  DEV1: genDEV1, DEV2: genDEV2, DEV3: genDEV3,
  DEN1: genDEN1, DEN2: genDEN2, DEN3: genDEN3,
  DEA1: genDEA1, DEA2: genDEA2, DEA3: genDEA3,
  DEW1: genDEW1, DEW2: genDEW2, DEW3: genDEW3,
} satisfies Record<(typeof DEUTSCH_KATALOG)['typen'][number]['id'], Generator>
