import LegalPage, { Open, Section, list } from '../components/oviametric/LegalPage.jsx'
import { metricPaths } from '../data/oviametric.js'
import { contact, links } from '../data/site.js'

/**
 * Instruktioner til datasletning (Metas "Data Deletion Instructions URL"). Der er ingen automatisk callback: den kan tilføjes, når
 * den private backend findes. Teksten lover ingen frister ud over den, den generelle privatlivspolitik allerede nævner (én måned).
 */
export default function OviaMetricDeletion() {
  const subject = encodeURIComponent('Sletning af OviaMetric-data')
  return (
    <LegalPage
      title="Sletning af data i OviaMetric"
      current={metricPaths.deletion}
      lead="Sådan beder du om at få dine oplysninger i OviaMetric slettet, og hvordan du fjerner OviaMetrics adgang til din Meta- eller Shopify-konto."
    >
      <Section title="Hvad der gælder lige nu">
        <p>
          OviaMetric behandler endnu ingen rigtige kunders data fra Meta eller Shopify. Den offentlige demo bruger kun opdigtede data. Der er
          derfor ikke noget at slette for de fleste. Trinene nedenfor gælder, så snart en forbindelse er taget i brug.
        </p>
      </Section>

      <Section title="Sådan beder du om sletning">
        <ol className="m-0 flex list-decimal flex-col gap-3 pl-5 marker:text-muted">
          <li>
            <strong className="font-semibold">Fjern adgangen hos Meta.</strong> Åbn dine indstillinger på Facebook, find de apps og
            websteder eller virksomhedsintegrationer, der har adgang, vælg OviaMetric og fjern den. Menuernes navne kan variere hos Meta. Så kan
            OviaMetric ikke længere læse dine annoncedata.
          </li>
          <li>
            <strong className="font-semibold">Skriv til os.</strong> Send en mail til{' '}
            <a href={`${links.mail}?subject=${subject}`}>{contact.email}</a> med emnet &quot;Sletning af OviaMetric-data&quot;. Skriv, hvilken
            mailadresse du bruger i OviaMetric, og hvilken Meta-annoncekonto eller Shopify-butik det gælder. Skriv ikke adgangskoder.
          </li>
          <li>
            <strong className="font-semibold">Vi bekræfter, at det er dig.</strong> Vi svarer til den mailadresse, du bruger i OviaMetric, og
            kan bede om en oplysning, der viser, at du har ret til kontoen.
          </li>
          <li>
            <strong className="font-semibold">Vi sletter og bekræfter.</strong> Vi sletter de oplysninger, vi har gemt om dig og din
            forbindelse, og skriver til dig, når det er gjort. Vi svarer senest inden for en måned.
          </li>
        </ol>
      </Section>

      <Section title="Hvad der slettes">
        <ul className={list}>
          <li>Adgangstokens og oplysninger om din forbindelse til Meta og Shopify.</li>
          <li>Annonce-, ordre- og produktdata, der er hentet fra dine forbundne kilder.</li>
          <li>Din konto med navn og mailadresse.</li>
        </ul>
        <p>
          Vi gemmer kun oplysninger, vi er lovpligtige at gemme, fx bilag og fakturaer ifølge bogføringsloven. Er det tilfældet, fortæller vi
          dig, hvad og hvorfor.
        </p>
        <Open>
          Ikke afklaret: opbevaringsperioder for data, der ikke slettes straks (fx sikkerhedskopier). De fastsættes, før Meta- og
          Shopify-integrationerne aktiveres, og står da i <a href={metricPaths.privacy}>privatlivspolitikken</a>.
        </Open>
      </Section>

      <Section title="Automatisk sletning">
        <p>
          Der er endnu ingen automatisk sletning via Meta. Sletning sker ved, at du skriver til os som beskrevet ovenfor. En automatisk
          løsning kan tilføjes, når OviaMetrics backend findes.
        </p>
      </Section>

      <Section title="Spørgsmål eller klage">
        <p>
          Skriv til <a href={links.mail}>{contact.email}</a> eller ring på <a href={links.tel}>{contact.phone}</a>. Du kan også klage til
          Datatilsynet på{' '}
          <a href="https://www.datatilsynet.dk" rel="noopener noreferrer">
            datatilsynet.dk
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  )
}
