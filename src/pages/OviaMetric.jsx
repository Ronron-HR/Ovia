import overblik from '../assets/oviametric/overblik.webp'
import ordrer from '../assets/oviametric/ordrer.webp'
import likviditet from '../assets/oviametric/likviditet.webp'
import integrationer from '../assets/oviametric/integrationer.webp'
import { metricPaths, shots, tiers } from '../data/oviametric.js'
import { contact, links } from '../data/site.js'

const heading = 'font-[family-name:var(--font-display)] font-bold [font-stretch:125%]'
const body = 'm-0 max-w-[58ch] text-[17px] leading-[1.55] text-pretty'
const eyebrow = 'price m-0 text-[13px] font-medium uppercase tracking-[0.08em]'
const demoNote = 'Skærmbillede fra OviaMetric med demodata (fiktiv butik).'

/** Statusmærke: tre niveauer, adskilt både med form og tekst (ikke kun farve). */
function Tier({ tier, dark = false }) {
  const dot = {
    nu: 'bg-[#006f4d]',
    udvikling: 'border-2 border-current',
    planlagt: 'border-2 border-dashed border-current',
  }[tier.key]
  return (
    <span className={`inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] ${dark ? 'text-paper' : 'text-ink'}`}>
      <span aria-hidden="true" className={`inline-block h-3 w-3 rounded-full ${dot}`} />
      {tier.label}
    </span>
  )
}

function Shot({ src, alt, dark = false, priority = false }) {
  return (
    <figure className="m-0">
      <img
        src={src}
        alt={alt}
        width="1440"
        height="900"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`block h-auto w-full border ${dark ? 'border-hairline-dark' : 'border-hairline'}`}
      />
      <figcaption className={`mt-3 text-sm ${dark ? 'text-on-ink-2' : 'text-muted-2'}`}>{demoNote}</figcaption>
    </figure>
  )
}

const questions = [
  {
    tier: tiers[0],
    title: 'Hvilke ordrer taber penge?',
    text: 'Hver ordre viser, hvad der blev tilbage efter vare, fragt, gebyrer og annoncer. Ordrer med tab er markeret, og manglende kostpriser står åbent i stedet for at blive regnet som nul.',
    img: ordrer,
    alt: shots.ordrer.alt,
  },
  {
    tier: tiers[0],
    title: 'Hvad har jeg råd til at købe ind?',
    text: 'Likviditet er et koncept i demoen: du skriver et varekøb ind og ser, hvad det gør ved pengene de næste fire uger. Tallene er opdigtede og en forventning, ikke en garanti.',
    img: likviditet,
    alt: shots.likviditet.alt,
  },
  {
    tier: tiers[0],
    title: 'Hvilke kilder er forbundet?',
    text: 'Siden Integrationer viser hver kilde og hvor frisk dens data er. I demoen er forbindelserne simulerede: intet er forbundet til rigtige konti.',
    img: integrationer,
    alt: shots.integrationer.alt,
  },
]

export default function OviaMetric() {
  return (
    <>
      <section aria-labelledby="om-titel" className="mx-auto max-w-[1440px] px-5 pt-10 pb-10 md:px-14 md:pt-24 md:pb-20">
        <p className={eyebrow}>Et produkt fra OviaSpecs</p>
        <h1 id="om-titel" className="display display-hero mt-4 text-[clamp(44px,13vw,64px)] md:text-[clamp(72px,10vw,160px)]">
          OviaMetric
        </h1>
        <div className="mt-6 grid gap-8 md:mt-14 md:grid-cols-[5fr_7fr] md:gap-14">
          <p className="m-0 max-w-[30ch] text-[19px] leading-[1.35] text-pretty md:text-[clamp(20px,1.8vw,26px)]">
            Fortjeneste, likviditet og annonceforbrug for webshops på Shopify, samlet ét sted.
          </p>
          <div className="flex flex-col gap-5">
            <p className={body}>
              OviaMetric er et økonomisk overblik til ejere af webshops. Produktet er under udvikling: i dag findes en frontend med
              demodata. Der er endnu ingen kunder i drift, og der behandles ingen rigtige Shopify- eller Meta-data.
            </p>
            <div className="flex flex-wrap gap-2">
              <a href="#skaermbilleder" className="btn btn-ink hov-ink-soft w-full sm:w-auto sm:min-w-56">
                <span>Se skærmbillederne</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href={links.mail} className="btn btn-surface hov-ink w-full sm:w-auto sm:min-w-56">
                <span>Skriv til os</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="skaermbilleder" aria-labelledby="overblik-titel" className="dark-zone scroll-mt-20 bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-14 md:py-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
            <h2 id="overblik-titel" className={`${heading} text-[clamp(26px,3.4vw,48px)] leading-[1] tracking-[-0.035em]`}>
              Overblik over, hvad butikken tjener
            </h2>
            <Tier tier={tiers[0]} dark />
          </div>
          <Shot src={overblik} alt={shots.overblik.alt} dark priority />
        </div>
      </section>

      <section aria-labelledby="hvad-titel" className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 md:grid-cols-2 md:gap-14 md:px-14 md:py-32">
        <div>
          <h2 id="hvad-titel" className="display t-h2s">
            Hvad OviaMetric er
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            <p className={body}>
              OviaMetric regner en webshops økonomi ud fra de data, ejeren selv forbinder: ordrer, kostpriser, fragt, betalingsgebyrer og
              annonceudgifter. Målet er at vise resultatet, hvad det består af, og hvad der mangler eller er skønnet.
            </p>
            <p className={body}>
              Produktet læser kun data. Det ændrer hverken butik eller annoncer.
            </p>
          </div>
        </div>
        <div>
          <h2 className="display t-h2s">Hvem det er til</h2>
          <div className="mt-6 flex flex-col gap-4">
            <p className={body}>
              Ejere af danske webshops på Shopify, som selv følger med i tallene og skal tage beslutninger om indkøb, priser og annoncer.
            </p>
            <p className={body}>
              Antagelsen er, at de mangler et sted, hvor fortjeneste, likviditet og annoncer ses samlet. Den er endnu ikke afprøvet i drift.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="beslutning-titel" className="bg-surface">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-14 md:py-32">
          <h2 id="beslutning-titel" className="display t-h2s">
            Fra tal til beslutning
          </h2>
          <p className={`${body} mt-4`}>Tre spørgsmål, produktet er bygget til at svare på. Billederne viser demoen.</p>
          <div className="mt-10 flex flex-col gap-14 md:mt-16 md:gap-24">
            {questions.map((q, i) => (
              <article key={q.title} className="grid items-start gap-6 md:grid-cols-12 md:gap-12">
                <div className={`flex flex-col gap-4 md:col-span-4 ${i % 2 ? 'md:order-2' : ''}`}>
                  <Tier tier={q.tier} />
                  <h3 className={`${heading} text-[clamp(22px,2.2vw,32px)] leading-[1.05] tracking-[-0.03em]`}>{q.title}</h3>
                  <p className="m-0 text-[17px] leading-[1.55]">{q.text}</p>
                </div>
                <div className={`md:col-span-8 ${i % 2 ? 'md:order-1' : ''}`}>
                  <Shot src={q.img} alt={q.alt} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="status-titel" className="mx-auto max-w-[1440px] px-5 py-14 md:px-14 md:py-32">
        <h2 id="status-titel" className="display t-h2s">
          Hvad der findes, og hvad der ikke gør
        </h2>
        <p className={`${body} mt-4`}>Status 6. december 2026. Vi skelner mellem tre niveauer.</p>
        <div className="mt-10 grid gap-px bg-hairline md:mt-14 md:grid-cols-3">
          {tiers.map((t) => (
            <div key={t.key} className="flex flex-col gap-5 bg-paper p-5 md:p-8">
              <div className="flex flex-col gap-1">
                <Tier tier={t} />
                <p className="m-0 text-sm text-muted-2">{t.note}</p>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px] leading-[1.45]">
                {t.items.map((item) => (
                  <li key={item} className="border-t border-hairline pt-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="int-titel" className="bg-surface">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-14 md:py-32">
          <h2 id="int-titel" className="display t-h2s">
            Shopify og Meta
          </h2>
          <div className="mt-10 grid gap-2 md:mt-14 md:grid-cols-2">
            <div className="flex flex-col gap-4 bg-paper p-5 md:p-8">
              <Tier tier={tiers[1]} />
              <h3 className={`${heading} text-[clamp(22px,2.2vw,32px)] leading-[1.05] tracking-[-0.03em]`}>Shopify</h3>
              <p className="m-0 text-[17px] leading-[1.55]">
                Planen er læseadgang til ordrer og produkter, så fortjeneste kan regnes pr. ordre. Forbindelsen er under udvikling og
                bruges ikke af nogen kunde endnu.
              </p>
            </div>
            <div className="flex flex-col gap-4 bg-paper p-5 md:p-8">
              <Tier tier={tiers[2]} />
              <h3 className={`${heading} text-[clamp(22px,2.2vw,32px)] leading-[1.05] tracking-[-0.03em]`}>Meta</h3>
              <p className="m-0 text-[17px] leading-[1.55]">
                Planen er læseadgang til annonceudgifter og performance på de annoncekonti, ejeren selv forbinder. OviaMetric opretter,
                ændrer eller sletter aldrig annoncer. Forbindelsen er ikke bygget endnu og kræver Metas godkendelse.
              </p>
            </div>
          </div>
          <p className={`${body} mt-8`}>
            Hvordan data behandles, står i <a href={metricPaths.privacy}>privatlivspolitikken</a>. Sådan beder du om sletning:{' '}
            <a href={metricPaths.deletion}>instruktioner til datasletning</a>. Se også <a href={metricPaths.terms}>brugsvilkårene</a>.
          </p>
        </div>
      </section>

      <section aria-labelledby="ovia-titel" className="dark-zone bg-ink text-paper">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:grid-cols-[5fr_7fr] md:gap-14 md:px-14 md:py-32">
          <h2 id="ovia-titel" className="display t-h2s">
            Udviklet og drevet af OviaSpecs
          </h2>
          <div className="flex flex-col gap-8">
            <p className="m-0 max-w-[58ch] text-[17px] leading-[1.55] text-on-ink-2">
              OviaMetric er et produkt fra OviaSpecs, som også laver hjemmesider og systemer til restauranter og caféer.
            </p>
            <address className="m-0 flex flex-col gap-1 text-[17px] leading-[1.55] not-italic">
              <span>OviaSpecs v/ {contact.name}</span>
              <span>CVR {contact.cvr}</span>
              <a href={links.mail} className="min-h-12 py-3">
                {contact.email}
              </a>
              <a href={links.tel} className="min-h-12 py-3 whitespace-nowrap">
                {contact.phone}
              </a>
            </address>
            <nav aria-label="OviaMetric, juridiske sider" className="grid gap-px bg-hairline-dark sm:grid-cols-3">
              {[
                ['Privatlivspolitik', metricPaths.privacy],
                ['Brugsvilkår', metricPaths.terms],
                ['Sletning af data', metricPaths.deletion],
              ].map(([label, href]) => (
                <a key={href} href={href} className="btn btn-white hov-ink-soft min-h-14 text-[15px]">
                  <span>{label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </>
  )
}
