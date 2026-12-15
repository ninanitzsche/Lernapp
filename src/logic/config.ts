/** `kniffligAb`: Ab so vielen abgeschlossenen Runden und diesem Lernstand des Typs gibt es auch in normalen Runden knifflige Aufgaben (Stufe 3). */
export interface FachTempo { readonly leichtRunden: number; readonly rampeNormal: readonly number[]; readonly kniffligAb?: { readonly runden: number; readonly lernstand: number } }

// Alle Spielwerte an einer Stelle (Spec Abschnitt 4). Startwerte, nach dem Praxistest anpassen.
export const CONFIG = {
  roundLength: 10,
  /** Anteil jeder gemischten Runde und Knobelrunde, der aus abgeschlossenen Lernfeldern (Wiederholung) kommt. Bei zehn Aufgaben sind das zwei. */
  wiederholungsAnteil: 0.2,
  roundBonus: 5,
  foodRoundsPerDay: 3,
  maxRepeatsPerRound: 3,
  hungryAfterHours: 24,
  sleepAfterHours: 48,
  skillMax: 3,
  /** Knobelrunde: so viele Aufgaben müssen gleich beim ersten Versuch stimmen, damit es die Zusatzmünze gibt. */
  knobelMinRichtig: 7,
  /** So viele Runden lang gibt es nur leichte Aufgaben (Stufe 1). */
  leichtRunden: 3,
  /** Stufen der Aufgaben 1 bis 10 einer Runde. */
  rampeNormal: [1, 1, 1, 1, 2, 2, 2, 2, 2, 2],
  /**
   * Eigenes Tempo je Fach (Wunsch Nina, 15.12.2026): Deutsch kommt schneller zu mittleren Aufgaben.
   * Gilt für die normale Runde, die Knobelrunde bleibt gleich. Fächer ohne Eintrag nutzen `leichtRunden` und `rampeNormal`.
   * Mathe hat bewusst keinen Eintrag, sein Verhalten bleibt unverändert.
   */
  fachTempo: {
    deutsch: { leichtRunden: 1, rampeNormal: [1, 1, 2, 2, 2, 2, 3, 3, 3, 3], kniffligAb: { runden: 2, lernstand: 2 } },
  } as Readonly<Record<string, FachTempo>>,
  rampeKnobel: [2, 2, 3, 3, 3, 3, 3, 3, 3, 3],
  /** Futter je Stufe (Index 0 ist Stufe 1). */
  futterErsterVersuch: [2, 2, 5],
  futterZweiterVersuch: [1, 1, 3],
  /** Rundenbonus: nur für das Beenden aller Aufgaben. */
  rundenBonusKnobel: 10,
  /** Zusatzmünzen für eine starke Knobelrunde (bisher 1). */
  knobelMuenzen: 2,
  /** Zwischenstopp nach dieser Aufgabe (Anzahl beantworteter Aufgaben). */
  halbzeitNach: 5,
  /** So viele richtige im ersten Versuch hintereinander lösen den Serien-Jubel aus. */
  serieAb: 3,
  serieFutter: 1,
  /** Münzen für kniffelige Aufgaben, die insgesamt gleich im ersten Versuch stimmten. */
  knobelTreffer: { 10: 1, 25: 2, 50: 3 } as Record<number, number>,
  /** Münze für die erste starke Knobelrunde. */
  ersteKnobelMuenze: 1,
  /**
   * Kompetenzsterne je Lernfeld. Stern n setzt Stern n minus 1 voraus.
   * Die Zahlenwerte entsprechen den am 09.12.2026 freigegebenen Kriterien für Deutsch/DEV
   * (siehe docs/REWARD_SYSTEM.md, Abschnitt 4.1). WICHTIG: Diese Konfiguration wird derzeit
   * global von allen Lernfeldern verwendet. Die fachliche Freigabe gilt ausschließlich für DEV
   * und ist keine neue Freigabe dieser Kriterien für andere Lernfelder. Bestehende Startwerte
   * anderer Lernfelder bleiben bis zu einer eigenen fachlichen Entscheidung unverändert.
   * Nachweis = Aufgabe im ersten Versuch richtig, mindestens auf `stufe`. `typen`: so viele Aufgabentypen des Lernfeldes ('alle' = jeder),
   * `treffer`: so viele Nachweise insgesamt, `runden`: aus so vielen verschiedenen Runden.
   */
  kompetenz: [
    { stufe: 1, typen: 2, treffer: 4, runden: 2 },
    { stufe: 1, typen: 'alle', treffer: 6, runden: 3 },
    { stufe: 2, typen: 2, treffer: 5, runden: 3 },
    { stufe: 2, typen: 'alle', treffer: 8, runden: 4 },
    { stufe: 2, typen: 'alle', treffer: 14, runden: 6 },
  ] as readonly { stufe: 1 | 2 | 3; typen: number | 'alle'; treffer: number; runden: number }[],
  /** So viele Nachweise je Lernfeld bleiben gespeichert (die ältesten fallen weg). */
  nachweisMax: 80,
  /** Relikte: Aufgaben je Relikt, nötige Treffer im ersten Versuch, Münzen beim ersten Erfolg. */
  reliktAufgaben: 5,
  reliktMinTreffer: 4,
  reliktMuenzen: 2,
  /** Einschätzung im Elternbereich */
  ampel: { fenster: 10, minVersuche: 5, sicherQuote: 0.8, sicherMinMittel: 3, uebenQuote: 0.5, uebenFalschMax: 0.2 },
} as const

export const STAGES = [
  { stage: 1, name: 'Baby', image: 'snake-baby.png', key: 'baby', foodFrom: 0 },
  { stage: 2, name: 'Kleinkind', image: 'snake-smallChild.png', key: 'smallChild', foodFrom: 30 },
  { stage: 3, name: 'Kind', image: 'snake-child.png', key: 'child', foodFrom: 90 },
  { stage: 4, name: 'Teenager', image: 'snake-teen.png', key: 'teen', foodFrom: 200 },
  { stage: 5, name: 'Erwachsen', image: 'snake-adult.png', key: 'adult', foodFrom: 350 },
] as const
