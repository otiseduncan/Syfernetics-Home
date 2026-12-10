import CyraHeroMotion from '@/components/CyraHeroMotion'
import EngineeringShowcase from '@/components/EngineeringShowcase'
import WorkShowcase from '@/components/WorkShowcase'
import Image from 'next/image'
import ButtonLink from '@/components/ButtonLink'
import HomeStudio from '@/components/HomeStudio'
import PageShell from '@/components/PageShell'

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
            <Image src="/images/cyra-production-hero.webp" alt="CYRA in the actual Conductor desktop interface" fill priority sizes="(max-width: 1024px) 100vw, 56vw" className="object-cover object-[50%_43%]" />
            <CyraHeroMotion />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03070d] via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 sm:bottom-8 sm:left-8">
              <p className="font-mono text-xs tracking-[.16em] text-cyan-300">FLAGSHIP RESEARCH / REAL INTERFACE</p>
              <p className="mt-1 text-3xl font-black text-white sm:text-4xl">X / Conductor</p>
              <p className="text-sm text-slate-300">Featuring the current CYRA avatar</p>
            </div>
          </div>
        </div>
      </section>
      <EngineeringShowcase />
      <WorkShowcase />
      <HomeStudio />
    </PageShell>
  )
}
