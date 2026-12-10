import CyraHeroMotion from '@/components/CyraHeroMotion'
import EngineeringShowcase from '@/components/EngineeringShowcase'
import WorkShowcase from '@/components/WorkShowcase'
import Image from 'next/image'
import ButtonLink from '@/components/ButtonLink'
import CardShell from '@/components/CardShell'
import ClickableCard from '@/components/ClickableCard'
import PageShell from '@/components/PageShell'
import SectionShell from '@/components/SectionShell'
import { homepageServiceCards, pricingPackages } from '@/lib/siteConfig'

const processSteps = [
  {
    step: '01',
    title: 'Review',
    description:
      'We look at the current website, workflow, email setup, network issue, or business problem and define the real blocker first.',
  },
  {
    step: '02',
    title: 'Scope',
    description:
      'You get a practical recommendation with a clear starting point, so the work stays understandable and right-sized.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Syfernetics implements the pages, setup, tracking flow, or support fixes needed to make the process easier to run.',
  },
  {
    step: '04',
    title: 'Support',
    description:
      'You get clean follow-through, documentation, and next-step guidance instead of being left with a half-explained handoff.',
  },
]

const faqItems = [
  {
    question: 'Do I need a brand-new website?',
    answer:
      'Not always. Many businesses can improve an existing site with a practical refresh focused on structure, clarity, and contact flow.',
  },
  {
    question: 'Do you only build websites?',
    answer:
      'No. Syfernetics also helps with workflow automation, business email setup, networking and Wi-Fi support, Google Business Profile help, and practical IT support.',
  },
  {
    question: 'Can projects be handled remotely?',
    answer:
      'Yes. Many projects can be handled remotely by fit. Local support is available across Central Georgia for work that benefits from in-person support.',
  },
  {
    question: 'How do projects start?',
    answer:
      'Every project starts with a practical review and a clear next-step recommendation before committing to a larger scope.',
  },
]

const serviceAreas = [
  'Milledgeville',
  'Eatonton',
  'Macon',
  'Gray',
  'Warner Robins',
  'Perry',
  'Lake Oconee',
  'Greensboro',
  'Madison',
  'Central Georgia',
  'Remote Support by Fit',
]

export default function HomePage() {
  return (
    <PageShell className="pt-8 md:pt-10">
      <section className="hero-grid relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-[#03070d] shadow-[0_0_80px_rgba(34,211,238,.12)]">
        <div className="grid lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="relative z-10 p-6 sm:p-10 xl:p-16">
            <p className="font-mono text-xs tracking-[.22em] text-cyan-300">SYFERNETICS / CENTRAL GEORGIA</p>
            <h1 className="mt-6 text-4xl font-black leading-[.98] tracking-tighter text-white sm:text-6xl xl:text-7xl">
              The future is <span className="text-cyan-300">under construction.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
              We build business websites, automate real workflows, and research what AI can do on our own hardware. Meet X, the latest result of that work.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/projects/x">Meet X</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Start a project</ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] min-h-[19rem] overflow-hidden lg:aspect-[5/4]">
            <Image src="/images/archive/conductor-desktop.webp" alt="CYRA in the actual Conductor desktop interface" fill priority sizes="(max-width: 1024px) 100vw, 56vw" className="object-cover object-[50%_43%]" />
            <CyraHeroMotion />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03070d] via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 sm:bottom-8 sm:left-8">
              <p className="font-mono text-xs tracking-[.16em] text-cyan-300">FLAGSHIP RESEARCH / REAL INTERFACE</p>
              <p className="mt-1 text-3xl font-black text-white sm:text-4xl">X / Conductor</p>
              <p className="text-sm text-slate-300">Featuring the CYRA avatar</p>
            </div>
          </div>
        </div>
      </section>
      <EngineeringShowcase />
      <WorkShowcase />
      <SectionShell
        eyebrow="Services"
        title="Practical digital services for small business owners"
        description="Explore practical services with clear starting points, from website design and refresh work to business email setup, networking, and ongoing support for Central Georgia small businesses."
      >
        <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
          {homepageServiceCards.map((service) => (
            <ClickableCard
              key={service.href}
              href={service.href}
              ariaLabel={`Open ${service.label} service page`}
              className="flex h-full flex-col p-6"
            >
              <p className="mb-2 text-sm font-black uppercase tracking-[0.22em] text-teal-300 transition-colors group-hover:text-teal-100">
                {service.label}
              </p>
              <h2 className="mb-3 text-2xl font-bold text-white transition-colors group-hover:text-teal-100">
                {service.title}
              </h2>
              <p className="leading-7 text-slate-300">{service.description}</p>
              <p className="mt-auto pt-5 text-sm font-semibold text-teal-300 transition-colors group-hover:text-teal-100">
                View service details →
              </p>
            </ClickableCard>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Starting Packages"
        title="Simple pricing that gives small businesses a place to start"
        description="Each package gives you a straightforward path to begin, with practical scope options that match real business needs and budget realities."
      >
        <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3">
          {pricingPackages.map((pkg) => (
            <ClickableCard
              key={pkg.name}
              href={pkg.href}
              ariaLabel={`Open ${pkg.name} package details`}
              className={`flex h-full flex-col p-6 ${pkg.featured ? 'border-teal-300/50 bg-teal-400/10' : ''}`}
            >
              <h2 className="mb-1 text-2xl font-bold text-white transition-colors group-hover:text-teal-100">
                {pkg.name}
              </h2>
              <p className="mb-4 font-semibold text-teal-300">{pkg.price}</p>
              <p className="mb-5 leading-7 text-slate-300">{pkg.description}</p>
              <ul className="space-y-2 text-sm text-slate-300">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-teal-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-sm font-semibold text-teal-300 transition-colors group-hover:text-teal-100">
                View related service →
              </p>
            </ClickableCard>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Process"
        title="A simple process built for clarity"
        description="Small business owners do not need a complicated technical process. They need clear steps, clear scope, and clear deliverables."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((item) => (
            <CardShell key={item.step} className="p-6">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-teal-300">{item.step}</p>
              <h2 className="mt-3 text-xl font-bold text-white">{item.title}</h2>
              <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
            </CardShell>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Service Area"
        title="Serving Central Georgia small businesses with local and remote support"
        description="Syfernetics is based in Milledgeville and supports small businesses across Central Georgia, plus remote projects that fit the work well."
      >
        <div className="flex flex-wrap gap-3">
          {serviceAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200"
            >
              {area}
            </span>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="FAQ"
        title="Common questions about practical business technology support"
        description="Get straightforward answers about pricing, timelines, service area, support options, and the easiest way to start."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {faqItems.map((item) => (
            <CardShell key={item.question} className="p-6">
              <h2 className="mb-3 text-xl font-bold text-white">{item.question}</h2>
              <p className="leading-7 text-slate-300">{item.answer}</p>
            </CardShell>
          ))}
        </div>
      </SectionShell>

      <SectionShell>
        <CardShell className="p-7 md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-teal-300">Ready to start?</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
            Start with a practical review and a clear next-step recommendation.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            Whether the issue is your website, workflow, business email, networking, or day-to-day technology cleanup,
            the goal is the same: solve the real problem and make the next step clear.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contact">Request a free 20-minute review</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">
              View Projects
            </ButtonLink>
          </div>
        </CardShell>
      </SectionShell>
    </PageShell>
  )
}