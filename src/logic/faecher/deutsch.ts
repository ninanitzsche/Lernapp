// Fach Deutsch: Lernfeld Verben (ID DEV). Entwurf, Inhalte noch nicht freigegeben (docs/DEUTSCH_KONZEPT.md).
// Deutsch läuft getrennt von den Mathe-Mischrunden und ist nur über die Themenkarte erreichbar (Entscheidung DE-3).
// Neue Lernfeld-IDs für Deutsch beginnen mit `DE`, damit sie nie mit den Mathe-IDs A bis E kollidieren.
import type { FachKatalog, Generator } from '../fach.ts'
import { genDEV1, genDEV2, genDEV3 } from '../verben.ts'
import { genDEN1, genDEN2, genDEN3, genDEA1, genDEA2, genDEA3 } from '../wortarten.ts'

export const DEUTSCH_KATALOG = {
  id: 'deutsch',
  name: 'Deutsch',
  lernfelder: [
    { id: 'DEV', name: 'Verben', imMix: false, phase: 'aktuell' },
    // Nomen und Artikel sind direkt spielbar; Sternkriterien werden erst nach fachlicher Freigabe aktiviert.
    { id: 'DEN', name: 'Nomen', imMix: false, phase: 'aktuell', sterneAktiv: false },
    { id: 'DEA', name: 'Artikel', imMix: false, phase: 'aktuell', sterneAktiv: false },
  ],
  typen: [
    { id: 'DEV1', lernfeld: 'DEV', name: 'Verb erkennen' },
    { id: 'DEV2', lernfeld: 'DEV', name: 'Schreibweise im Satz' },
    { id: 'DEV3', lernfeld: 'DEV', name: 'Verb im Satz finden' },
    { id: 'DEN1', lernfeld: 'DEN', name: 'Nomen erkennen' },
    { id: 'DEN2', lernfeld: 'DEN', name: 'Nomen im Satz finden' },
    { id: 'DEN3', lernfeld: 'DEN', name: 'Nomen großschreiben' },
    { id: 'DEA1', lernfeld: 'DEA', name: 'Bestimmte Artikel' },
    { id: 'DEA2', lernfeld: 'DEA', name: 'Unbestimmte Artikel' },
    { id: 'DEA3', lernfeld: 'DEA', name: 'Artikel im Zusammenhang' },
  ],
} as const satisfies FachKatalog

/** `satisfies` stellt sicher, dass für jeden Typ des Katalogs ein Generator da ist. */
export const DEUTSCH_GENERATOREN = {
  DEV1: genDEV1, DEV2: genDEV2, DEV3: genDEV3,
  DEN1: genDEN1, DEN2: genDEN2, DEN3: genDEN3,
  DEA1: genDEA1, DEA2: genDEA2, DEA3: genDEA3,
} satisfies Record<(typeof DEUTSCH_KATALOG)['typen'][number]['id'], Generator>
