import Breadcrumb from '../cases/Breadcrumb.jsx'
import { metricPaths, metricUpdatedText } from '../../data/oviametric.js'
import { contact, links, paths } from '../../data/site.js'

export const list = 'm-0 flex list-disc flex-col gap-2 pl-5 marker:text-muted'

export function Section({ title, children }) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="text-[clamp(22px,3vw,30px)] leading-[1.1] tracking-[-0.03em]">{title}</h2>
      <div className="mt-4 flex flex-col gap-4 text-base leading-relaxed">{children}</div>
    </section>
  )
}

/** Markerer, hvad der endnu ikke er afgjort eller bygget, så siden aldrig lover mere end der findes. */
export function Open({ children }) {
  return <p className="m-0 border-l-2 border-ink bg-surface px-4 py-3 text-[15px] leading-normal">{children}</p>
}

const siblings = [
  ['Privatlivspolitik', metricPaths.privacy],
  ['Brugsvilkår', metricPaths.terms],
  ['Sletning af data', metricPaths.deletion],
]

/** Fælles ramme om OviaMetrics tre juridiske sider: brødkrumme, overskrift, dato og kontakt. */
export default function LegalPage({ title, current, lead, children }) {
  return (
    <article className="mx-auto max-w-[760px] px-5 py-10 md:py-20">
      <Breadcrumb items={[['Forside', paths.home], ['OviaMetric', metricPaths.home], [title, current]]} />
      <h1 className="display display-hero mt-6 text-[clamp(36px,7vw,64px)]">{title}</h1>
      <p className="mt-6 max-w-[56ch] text-base leading-normal">{lead}</p>
      <p className="mt-2 text-sm text-muted-2">Sidst opdateret: {metricUpdatedText}</p>
      <div className="mt-14">{children}</div>
      <nav aria-label="OviaMetric, juridiske sider" className="mt-16 flex flex-wrap gap-x-6 border-t border-hairline pt-4 text-[15px]">
        {siblings
          .filter(([, href]) => href !== current)
          .map(([label, href]) => (
            <a key={href} href={href} className="flex min-h-12 items-center">
              {label}
            </a>
          ))}
        <a href={metricPaths.home} className="flex min-h-12 items-center">
          OviaMetric
        </a>
      </nav>
      <p className="mt-2 text-sm text-muted-2">
        Kontakt: <a href={links.mail}>{contact.email}</a>
      </p>
    </article>
  )
}
