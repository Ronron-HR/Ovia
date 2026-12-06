import LegalPage, { Open, Section, list } from '../components/oviametric/LegalPage.jsx'
import { metricPaths } from '../data/oviametric.js'
import { contact, links } from '../data/site.js'

/** OviaMetrics brugsvilkår. Foreløbige, mens produktet er under udvikling; ingen opfundne priser, garantier eller ansvarsgrænser. */
export default function OviaMetricTerms() {
  return (
    <LegalPage
      title="Brugsvilkår for OviaMetric"
      current={metricPaths.terms}
      lead="Disse vilkår gælder for brug af OviaMetric. De er foreløbige, fordi produktet er under udvikling og endnu ikke bruges af kunder."
    >
      <Section title="Hvem leverer OviaMetric">
        <p>
          OviaMetric leveres af OviaSpecs v/ {contact.name}, CVR {contact.cvr}. Kontakt: <a href={links.mail}>{contact.email}</a>.
        </p>
      </Section>

      <Section title="Hvad OviaMetric er">
        <p>
          OviaMetric er et værktøj, der regner en webshops fortjeneste, omkostninger, annonceforbrug og likviditet ud fra de data, du selv
          forbinder eller indtaster. Frontenden med demodata findes i dag. Forbindelserne til Shopify og Meta er under udvikling eller
          planlagt, og tjenesten er endnu ikke i drift hos kunder.
        </p>
      </Section>

      <Section title="Læseadgang">
        <p>
          OviaMetric læser kun data fra dine kilder. Det ændrer ikke din webshop, dine ordrer eller dine annoncer, og det opretter eller
          sletter dem ikke.
        </p>
      </Section>

      <Section title="Din brug">
        <ul className={list}>
          <li>Du må kun forbinde butikker og annoncekonti, du har ret til at give adgang til.</li>
          <li>Du holder dine loginoplysninger for dig selv.</li>
          <li>Du må ikke bruge OviaMetric ulovligt eller på en måde, der forstyrrer tjenesten.</li>
          <li>Når du forbinder Meta eller Shopify, gælder også deres egne vilkår og regler.</li>
        </ul>
      </Section>

      <Section title="Tallene er beregninger">
        <p>
          Tallene i OviaMetric er beregnet ud fra de data, der er forbundet eller indtastet. Mangler data, eller er noget skønnet, markerer
          OviaMetric det. Tallene er ikke regnskabs-, skatte- eller juridisk rådgivning og erstatter ikke dit regnskab. Prognoser og
          likviditet er forventninger, ikke garantier. Tag vigtige beslutninger på baggrund af dine egne bilag.
        </p>
      </Section>

      <Section title="Data og privatliv">
        <p>
          Hvordan oplysninger behandles, står i <a href={metricPaths.privacy}>privatlivspolitikken</a>. Du kan bede om sletning som
          beskrevet i <a href={metricPaths.deletion}>instruktionerne til datasletning</a>.
        </p>
      </Section>

      <Section title="Pris og betaling">
        <p>Pris og betaling aftales skriftligt, før du tager OviaMetric i brug. Der opkræves ingenting via denne side.</p>
      </Section>

      <Section title="Tilgængelighed">
        <p>
          OviaMetric er under udvikling og kan ændre sig eller være utilgængeligt. Vi giver ingen oppetidsgaranti, og funktioner under
          udvikling eller planlagte funktioner kan ændres eller udgå.
        </p>
      </Section>

      <Section title="Ikke afklaret endnu">
        <Open>
          Ansvarsbegrænsning, opsigelse, værneting og lovvalg fastsættes i den endelige version af vilkårene, før tjenesten tages i brug af
          kunder.
        </Open>
      </Section>

      <Section title="Ændringer">
        <p>Ændrer vi vilkårene, opdaterer vi denne side og datoen øverst.</p>
      </Section>
    </LegalPage>
  )
}
