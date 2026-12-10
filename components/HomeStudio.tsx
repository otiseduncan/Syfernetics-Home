import Image from 'next/image'
import Link from 'next/link'
import ButtonLink from '@/components/ButtonLink'
import { homepageServiceCards, pricingPackages } from '@/lib/siteConfig'
import styles from './HomeStudio.module.css'

const outcomes = [
  ['01', 'Review', 'Show us the website or walk us through the task that keeps getting in your way.', 'A clear problem to solve'],
  ['02', 'Scope', 'We agree on what to change, what to leave alone, and what a good result looks like.', 'A recommendation and scope'],
  ['03', 'Build', 'We build the agreed changes and check that they work for the people who will use them.', 'A tested implementation'],
  ['04', 'Support', 'We hand over the work, document what changed, and explain how to maintain it.', 'Documentation and next steps'],
]

const leadServices = [
  {title:'Websites that earn the inquiry', detail:'Give people a clear reason to choose you and an easy way to get in touch.', href:'/services/website-design', label:'Website design', mark:'web'},
  {title:'Automation that gives time back', detail:'Connect intake, status tracking, and handoffs so the same update doesn’t have to be typed twice.', href:'/services/workflow-automation', label:'Workflow automation', mark:'flow'},
  {title:'IT that keeps the day moving', detail:'Make business email, Wi-Fi, and everyday technology more dependable.', href:'/services/it-help', label:'Small-business IT', mark:'signal'},
]

const knownFaq = [
  ['Do I need a brand-new website?', 'Not necessarily. A focused refresh can improve an existing site’s structure, clarity, and contact flow.'],
  ['Can we do the work remotely?', 'Many website and workflow projects can be done remotely. In-person support is available for suitable Central Georgia projects.'],
  ['Where do we start?', 'With a free 20-minute review of the problem and a recommendation for what to do next.'],
]

function ServiceSignal({mark}: {mark:string}) {
  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <path opacity=".18" d="M8 24h204M8 56h204M8 88h204M32 12v88m39-88v88m39-88v88m39-88v88m39-88v88"/>
        {mark==='web' && <><rect x="45" y="25" width="130" height="63" rx="6"/><path d="M45 39h130M57 32h4m4 0h4m4 0h4m-17 43h85m-85-9h43m-43-9h66"/><path strokeWidth="3" d="M144 68l8 8 20-20"/></>}
        {mark==='flow' && <><rect x="23" y="41" width="42" height="30" rx="4"/><rect x="89" y="41" width="42" height="30" rx="4"/><rect x="155" y="41" width="42" height="30" rx="4"/><path d="M65 56h24m42 0h24m-73-5 7 5-7 5m66-10 7 5-7 5m-115-8h22m-22 7h15m48-3h31m37 2 7 6 11-13"/></>}
        {mark==='signal' && <><path d="M46 50a96 96 0 0 1 128 0M66 64a66 66 0 0 1 88 0M86 79a35 35 0 0 1 48 0"/><circle cx="110" cy="91" r="4" fill="currentColor"/><path opacity=".55" d="M26 87h46m76 0h46"/></>}
      </g>
    </svg>
  )
}

type StudioPlateProps = {
  id: 'packages' | 'process' | 'region' | 'lab'
  alt: string

}

function StudioPlate({ id, alt }: StudioPlateProps) {
  const image = `/images/editorial/2036-${id}`
  return (
    <div className={`${styles.plate} ${styles[id]}`} data-editorial-image={id}>
      <picture>
        <source media="(max-width: 767px)" srcSet={`${image}-mobile.webp`} type="image/webp" />
        {/* Already encoded at both delivery widths; serve the files directly. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${image}.webp`} alt={alt} decoding="async" fetchPriority="low" className={styles.plateImage} />
      </picture>
    </div>
  )
}

export default function HomeStudio() {
  return (
    <div className={styles.studio}>
      <section id="business-services" className="mx-auto max-w-6xl scroll-mt-24 py-14 sm:py-20">
        <p className={styles.kicker}>SYFERNETICS / BUSINESS STUDIO</p>
        <div className="mt-4 grid items-end gap-4 md:grid-cols-[1.25fr_1fr] md:gap-8">
          <h2 className="text-balance text-4xl font-black leading-[.98] text-white sm:text-6xl">Built for the workday.</h2>
          <p className="max-w-lg leading-relaxed text-slate-300">Your customers need to find you. Your team needs fewer tasks to do twice. Our commercial work starts there.</p>
        </div>
        <div className={`mt-8 ${styles.caseStudy}`}>
          <div className="relative aspect-[16/10] overflow-hidden bg-black">
            <Image src="/images/editorial/commercial-website-portfolio.webp" alt="Actual website screens for FUZE Boxx, Katie Bug’s Country Kitchen, and Soggy Doggy Grooming" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-contain" />
          </div>
          <div className="p-6 sm:p-9">
            <p className={styles.kicker}>COMMERCIAL PORTFOLIO / SELECTED WORK</p>
            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">Three businesses. Three different jobs.</h3>
            <p className="mt-4 leading-relaxed text-slate-300">A place to request mobile diagnostics, a storefront for a local kitchen, and booking information for a groomer. Each design puts the customer’s next step in reach.</p>
            <Link href="/website-design-milledgeville-ga#fuze-boxx" className={styles.textLink}>Read the FUZE Boxx case study <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-cyan-300/15 bg-cyan-300/15 md:grid-cols-3">
          {leadServices.map((item) => (
            <Link key={item.href} href={item.href} className={styles.service}>
              <div className="h-24 w-full text-cyan-200"><ServiceSignal mark={item.mark}/></div>
              <p className={styles.kicker}>{item.label}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.detail}</p>
              <p className="mt-auto pt-5 text-sm font-semibold text-cyan-200">Explore service <span aria-hidden="true">→</span></p>
            </Link>
          ))}
        </div>
        <details className="mt-5 rounded-xl border border-white/10 bg-[#091620] p-4 sm:px-6">
          <summary className="cursor-pointer text-sm font-semibold text-white">Browse all nine services</summary>
          <ul className="mt-4 grid gap-x-5 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {homepageServiceCards.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-cyan-200 underline underline-offset-4">{item.label}</Link></li>)}
          </ul>
        </details>
      </section>

      <section id="starting-packages" className="mx-auto max-w-6xl scroll-mt-24 py-12 sm:py-16">
        <div className={styles.pricing}>
          <div className={styles.priceIntro}>
            <p className={styles.kicker}>STARTING PACKAGES</p>
            <h2 className="mt-3 text-balance text-3xl font-black text-white sm:text-5xl">Know the starting point.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-300">Pick the closest fit. The final scope and quote depend on the work we agree to do.</p>
            <StudioPlate id="packages" alt="Illustration of packaged technology services on a dark cyan-lit workbench" />
            <Link href="/pricing" className={styles.textLink}>Compare all packages <span aria-hidden="true">→</span></Link>
          </div>
          <ul className={styles.priceList}>
            {pricingPackages.map((pkg) => (
              <li key={pkg.name}>
                <Link href={pkg.href} className={styles.rate}>
                  <span className="min-w-0"><span className="block font-bold text-white">{pkg.name}</span><span className="mt-1 block text-sm leading-5 text-slate-300">{pkg.includes[0]}</span></span>
                  <span className="font-mono text-sm font-semibold text-cyan-200">{pkg.price}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-we-work" className="mx-auto max-w-6xl scroll-mt-24 py-12 sm:py-16">
        <div className={styles.processLead}>
          <StudioPlate id="process" alt="Illustration of an engineering workbench with design sketches, a prototype, and test equipment" />
          <div className={styles.processCopy}>
            <p className={styles.kicker}>PROJECT PROCESS</p>
            <h2 className="mt-3 text-balance text-3xl font-black text-white sm:text-5xl">From first call to handoff.</h2>
          </div>
        </div>
        <ol className={styles.timeline}>
          {outcomes.map(([number, title, copy, result]) => (
            <li key={number} className="relative min-w-0">
              <span className={styles.node}>{number}</span>
              <h3 className="mt-3 text-2xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{copy}</p>
              <p className="mt-4 border-l border-cyan-300/50 pl-3 text-sm font-semibold text-cyan-100">{result}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="local-support" className="mx-auto my-10 max-w-6xl scroll-mt-24 md:my-16" aria-labelledby="local-support-heading">
        <div className={styles.regionLead}>
          <div className={styles.regionCopy}>
            <p className={styles.kicker}>BASED IN MILLEDGEVILLE, GEORGIA</p>
            <h2 id="local-support-heading" className="mt-3 text-3xl font-black text-white sm:text-5xl">Local when it helps.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-slate-300">We serve Central Georgia, including Eatonton, Macon, Warner Robins, Perry, and the Lake Oconee area. Remote work is available when it suits the project.</p>
            <Link href="/service-area" className={styles.textLink}>See the service area <span aria-hidden="true">→</span></Link>
          </div>
          <figure className={styles.regionFigure}>
            <StudioPlate id="region" alt="Illustrated riverside town at dusk, inspired by Central Georgia" />
            <figcaption className={styles.regionCaption}>Central Georgia-inspired illustration</figcaption>
          </figure>
        </div>
      </section>

      <section className={`mx-auto my-10 max-w-6xl md:my-16 ${styles.faq}`} aria-labelledby="home-faq-heading">
        <div>
          <p className={styles.kicker}>GOOD TO KNOW</p>
          <h2 id="home-faq-heading" className="mt-3 text-2xl font-bold text-white sm:text-3xl">Before you start</h2>
        </div>
        <div>
          {knownFaq.map(([question, answer]) => (
            <details key={question} className="border-b border-white/10 py-3">
              <summary className="cursor-pointer font-semibold text-cyan-100">{question}</summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{answer}</p>
            </details>
          ))}
          <Link href="/faq" className={styles.textLink}>Read the FAQ <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className={`mx-auto mt-14 max-w-6xl ${styles.final}`} aria-labelledby="start-heading">
        <StudioPlate id="lab" alt="Cinematic concept illustration of a cyan-lit technology lab" />
        <div className={styles.finalCopy}>
          <p className={styles.kicker}>FREE 20-MINUTE REVIEW</p>
          <h2 id="start-heading" className={styles.finalTitle}>YOUR VISION. OUR ENGINEERING.</h2>
          <p className="mt-5 max-w-lg leading-7 text-slate-300">Let&apos;s build what comes next.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">Explore the portfolio</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
