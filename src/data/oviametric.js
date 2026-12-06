/* =========================================================================
   OviaMetric: adresser, status og tekster til produktsiden og de tre juridiske sider.
   Status pr. 6. december 2026: kun frontenden med demodata findes. Der er ingen
   produktionsbackend, ingen forbindelse til rigtige Shopify- eller Meta-konti, intet
   login og ingen kunder i drift. Ændrer det sig, skal siderne ændres SAMTIDIG.
   ========================================================================= */

export const metricPaths = {
  home: '/oviametric/',
  privacy: '/oviametric/privacy/',
  terms: '/oviametric/terms/',
  deletion: '/oviametric/data-deletion/',
}

/** Sidst ændret (visning på siderne og <lastmod> i sitemap). */
export const METRIC_UPDATED = '2026-12-06'
export const metricUpdatedText = '6. december 2026'

/** Den offentlige demo (kun fiktive data). */
export const demoUrl = 'https://ronron-hr.github.io/reel-fortjeneste/'

/** De tre niveauer, siden skelner mellem. */
export const tiers = [
  {
    key: 'nu',
    label: 'Findes nu',
    note: 'Frontend med demodata',
    items: [
      'Overblik: omsætning, dækningsbidrag, resultat før skat, annoncekøb og ordrer, sammenlignet med en tidligere periode',
      'Ordrer med fortjeneste pr. ordre, og markering af ordrer, der giver tab',
      'Økonomi: resultat, udvikling over tid og regnskab i detaljer',
      'Omkostninger og betalingsgebyrer efter dine egne regler',
      'Fragt, der kan importeres fra CSV-filer i demoen',
      'Likviditet som koncept: saldo, prognose og "Hvad har jeg råd til?"',
    ],
  },
  {
    key: 'udvikling',
    label: 'Under udvikling',
    note: 'Ikke i drift',
    items: [
      'Privat backend med Supabase (PostgreSQL)',
      'Login og adskilte datasæt pr. butik',
      'Forbindelse til Shopify: læsning af ordrer og produkter',
      'Import af kostpriser og annonceudgifter fra filer',
    ],
  },
  {
    key: 'planlagt',
    label: 'Planlagt',
    note: 'Endnu ikke bygget',
    items: [
      'Meta-annoncedata: forbrug og performance, kun læseadgang',
      'Automatisk import af faktiske betalingsgebyrer og udbetalinger',
      'Flere kilder, fx Google Ads (vises som simuleret i demoen)',
      'Automatisk import af fragtomkostninger',
    ],
  },
]

/** Skærmbillederne (src/assets/oviametric/): taget 6. dec. 2026 fra den offentlige demo. */
export const shots = {
  overblik: { alt: 'OviaMetric, siden Overblik: nøgletal og en graf over resultat før skat de seneste 30 dage' },
  ordrer: { alt: 'OviaMetric, siden Ordrer: liste over ordrer med margin og markering af ordrer med tab' },
  likviditet: { alt: 'OviaMetric, siden Likviditet, fanen Hvad har jeg råd til: penge på kontoen om fire uger' },
  integrationer: { alt: 'OviaMetric, siden Integrationer: Shopify, Meta, Google Ads og Klaviyo vist som simuleret forbundet, og betalingsudbydere' },
}
