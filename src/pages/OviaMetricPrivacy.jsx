import LegalPage, { Open, Section, list } from '../components/oviametric/LegalPage.jsx'
import { metricPaths } from '../data/oviametric.js'
import { contact, links, paths } from '../data/site.js'

const strong = 'font-semibold'

/**
 * OviaMetrics privatlivspolitik. Skal afspejle den faktiske arkitektur: i dag findes kun en frontend med demodata, så ingen
 * rigtige kundedata behandles. Alt om Shopify, Meta, backend og sikkerhed er markeret som planlagt eller uafklaret.
 * Det er ikke juridisk rådgivning; en jurist bør gennemgå teksten, før rigtige kundedata behandles.
 */
export default function OviaMetricPrivacy() {
  return (
    <LegalPage
      title="Privatlivspolitik for OviaMetric"
      current={metricPaths.privacy}
      lead="Kort version: OviaMetric er under udvikling og behandler i dag ingen rigtige kundedata. Siden beskriver, hvad der er planlagt, så du kan vurdere det, før du forbinder noget. OviaMetric læser kun data og ændrer aldrig dine annoncer."
    >
      <Section title="Hvem er ansvarlig">
        <p>
          OviaMetric er udviklet og drives af OviaSpecs, som er ansvarlig for de oplysninger, du giver os som bruger af OviaMetric.
        </p>
        <p>
          OviaSpecs v/ {contact.name}
          <br />
          CVR {contact.cvr}
          <br />
          <a href={links.mail}>{contact.email}</a>
          <br />
          <a href={links.tel}>{contact.phone}</a>
        </p>
        <Open>
          Ikke afklaret: Når du forbinder din egen butik eller annoncekonto, behandler vi oplysninger, du selv er ansvarlig for. Hvordan
          rollerne som dataansvarlig og databehandler fordeles, og den tilhørende databehandleraftale, fastlægges, før rigtige kundedata
          behandles.
        </Open>
      </Section>

      <Section title="Hvor langt er OviaMetric">
        <ul className={list}>
          <li>
            <strong className={strong}>Findes nu:</strong> en frontend med syntetiske demodata. Den indeholder ingen rigtige kunders data.
          </li>
          <li>
            <strong className={strong}>Under udvikling:</strong> en privat backend med Supabase (PostgreSQL), login og forbindelse til
            Shopify.
          </li>
          <li>
            <strong className={strong}>Planlagt:</strong> forbindelse til Meta for at læse annonceudgifter og performance.
          </li>
        </ul>
        <p>Denne side opdateres, før en forbindelse tages i brug.</p>
      </Section>

      <Section title="Hvilke oplysninger vi vil behandle">
        <ul className={list}>
          <li>
            <strong className={strong}>Din konto (når login findes):</strong> dit navn og din mailadresse.
          </li>
          <li>
            <strong className={strong}>Fra Shopify (under udvikling):</strong> ordrer og produkter fra den butik, du forbinder. Ordredata kan
            indeholde oplysninger om butikkens kunder. Hvilke felter vi gemmer, fastlægges, før forbindelsen aktiveres. Målet er kun at gemme
            det, der skal bruges til at regne økonomien ud.
          </li>
          <li>
            <strong className={strong}>Fra Meta (planlagt):</strong> oplysninger om de annoncekonti, du vælger at forbinde: kontoens id og
            navn samt forbrug, visninger, klik og køb tilskrevet af Meta, fordelt på kampagner, annoncesæt, annoncer og dage. Dertil et
            adgangstoken og id for den Meta-bruger, der giver adgangen.
          </li>
          <li>
            <strong className={strong}>Det vi ikke beder om fra Meta:</strong> vi anmoder kun om tilladelsen <span className="price">ads_read</span>.
            Vi beder ikke om adgang til din private Facebook-profil, venner, opslag eller beskeder, og vi har ikke tilladelse til at oprette,
            ændre eller slette annoncer.
          </li>
          <li>
            <strong className={strong}>Det du selv skriver til os:</strong> mails og andre henvendelser til {contact.email}.
          </li>
        </ul>
        <p>
          Besøg på oviaspecs.com er omfattet af <a href={paths.privatliv}>OviaSpecs&apos; generelle privatlivspolitik</a>.
        </p>
      </Section>

      <Section title="Hvad vi bruger dem til">
        <ul className={list}>
          <li>At vise dig din webshops økonomi: fortjeneste, ordrer, omkostninger, annonceforbrug og likviditet.</li>
          <li>At levere, vedligeholde og rette fejl i OviaMetric og at svare på dine henvendelser.</li>
        </ul>
        <p>
          Vi sælger ikke data og bruger dem ikke til reklame. Data fra Meta bruges kun til at vise dem for den kunde, de tilhører. Behandlingen
          sker for at levere tjenesten til dig, og for forbindelserne til Shopify og Meta på grundlag af den tilladelse, du selv giver, og som
          du kan trække tilbage.
        </p>
      </Section>

      <Section title="Adgangstilladelser">
        <ul className={list}>
          <li>
            <strong className={strong}>Meta:</strong> kun læseadgang til annonceudgifter og performance (<span className="price">ads_read</span>).
          </li>
          <li>
            <strong className={strong}>Shopify:</strong> kun læseadgang til ordrer og produkter.
          </li>
        </ul>
        <p>Du giver tilladelserne selv, og du kan til enhver tid fjerne dem hos Meta og Shopify.</p>
      </Section>

      <Section title="Hvor data gemmes">
        <p>
          Data er tænkt gemt i en database hos Supabase (PostgreSQL), som en privat backend læser fra og skriver til. Rigtige kundedata gemmes
          endnu ikke.
        </p>
        <Open>Ikke afklaret: databasens region, hvor den private backend hostes, og om data overføres til lande uden for EU/EØS.</Open>
      </Section>

      <Section title="Hvor længe vi gemmer data">
        <Open>
          Opbevaringsperioden fastsættes, inden Meta- og Shopify-integrationerne aktiveres. Indtil da behandles ingen rigtige kundedata.
        </Open>
        <p>
          Målet er, at du kan afbryde forbindelsen til Meta eller Shopify, og at adgangstokens da slettes. Hvor hurtigt øvrige data slettes, fastsættes
          sammen med opbevaringsperioden.
        </p>
      </Section>

      <Section title="Sletning">
        <p>
          Du kan til enhver tid bede om at få dine oplysninger slettet. Sådan gør du, står på siden{' '}
          <a href={metricPaths.deletion}>Instruktioner til datasletning</a>.
        </p>
      </Section>

      <Section title="Sikkerhed">
        <p>OviaMetric er under udvikling. Det betyder, at følgende er mål, ikke noget, der er i drift:</p>
        <ul className={list}>
          <li>adgangstokens krypteres, før de gemmes,</li>
          <li>hver butiks data holdes adskilt i databasen,</li>
          <li>OviaMetric får kun læseadgang til dine kilder.</li>
        </ul>
        <p>
          OviaMetric har ingen sikkerhedscertificeringer, og der er endnu ikke gennemført en uafhængig sikkerhedsrevision. Vi lover derfor ikke
          mere, end der er bygget. Hvad der faktisk er indført, og hvad der mangler, oplyser vi her, før rigtige kundedata behandles.
        </p>
      </Section>

      <Section title="Hvem vi deler data med">
        <ul className={list}>
          <li>
            <strong className={strong}>Supabase:</strong> database (PostgreSQL).
          </li>
          <li>
            <strong className={strong}>Meta og Shopify:</strong> de kilder, du selv forbinder. Vi sender ikke data tilbage til dem.
          </li>
        </ul>
        <Open>Hosting af den private backend og eventuelle øvrige leverandører oplyses her, når de er valgt.</Open>
        <p>Derudover videregiver vi kun oplysninger, hvis vi er retligt forpligtet til det.</p>
      </Section>

      <Section title="Dine rettigheder">
        <p>Du har ret til at:</p>
        <ul className={list}>
          <li>få indsigt i, hvad vi har om dig,</li>
          <li>få forkerte oplysninger rettet,</li>
          <li>få oplysninger slettet, medmindre vi skal gemme dem ved lov,</li>
          <li>få behandlingen begrænset eller gøre indsigelse mod den,</li>
          <li>få dine oplysninger udleveret i et almindeligt format.</li>
        </ul>
        <p>
          Skriv til <a href={links.mail}>{contact.email}</a>, så svarer vi senest inden for en måned. Er du utilfreds, kan du klage til
          Datatilsynet på{' '}
          <a href="https://www.datatilsynet.dk" rel="noopener noreferrer">
            datatilsynet.dk
          </a>
          .
        </p>
      </Section>

      <Section title="Ændringer">
        <p>Ændrer vi, hvordan OviaMetric behandler oplysninger, opdaterer vi denne side og datoen øverst, før ændringen tages i brug.</p>
      </Section>
    </LegalPage>
  )
}
