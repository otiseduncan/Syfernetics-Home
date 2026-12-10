import Image from 'next/image'
import type { Metadata } from 'next'
import ButtonLink from '@/components/ButtonLink'
import PageShell from '@/components/PageShell'
import SectionShell from '@/components/SectionShell'

export const metadata: Metadata = {
  title: 'Calibration IQ | Syfernetics Workflow Engineering',
  description: 'See how Calibration IQ brings vehicle-specific documents and ADAS planning together for repair shops.',
  alternates: { canonical: '/projects/calibration-iq' },
}

const workflow = [
  ['Import production schedules', 'Bring repair orders in by store and repair phase, so the team has a consistent daily view.'],
  ['Match vehicle documentation', 'Attach ADAS maps to the correct repair order and make missing documentation visible.'],
  ['Show what the car needs', 'Keep planned calibrations and vehicle-preparation notes visible on the card. A planning flag does not certify that work was performed.'],
]

export default function CalibrationIqPage() {
  return (
    <PageShell>
      <SectionShell eyebrow="Software engineering / Automotive operations" title="Calibration IQ" description="Get the right documents and calibration requirements in front of the team before the car arrives." headingAs="h1">
        <figure className="system-panel overflow-hidden rounded-2xl border">
          <Image src="/images/archive/calibration-iq.svg" width={1200} height={620} className="h-auto w-full" alt="Workflow illustration progressing from production schedules to vehicle documents to task planning" />
          <figcaption className="px-5 py-4 text-sm text-slate-300">Workflow illustration. No customer records are shown.</figcaption>
        </figure>
        <section className="mt-8 grid items-center gap-6 rounded-2xl border border-cyan-200/20 bg-[#091521] p-5 md:grid-cols-[.85fr_1.15fr] md:p-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-200">From paperwork to repair planning</p>
            <h2 className="mt-3 text-2xl font-bold text-white">What the team sees</h2>
            <p className="mt-3 leading-7 text-slate-300">Put the source document, calibration plan, and preparation notes on the same repair order. Missing evidence remains visible.</p>
          </div>
          <figure className="overflow-hidden rounded-xl border border-cyan-200/20 bg-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-200/15 px-4 py-3">
              <span className="font-mono text-xs font-semibold tracking-wide text-cyan-200">SAMPLE WORK CARD</span>
              <span className="rounded-full border border-cyan-200/30 px-3 py-1 text-xs text-slate-200">Planning only</span>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 p-4 text-sm">
              <dt className="text-slate-400">Source</dt><dd className="text-slate-100">ADAS map attached</dd>
              <dt className="text-slate-400">Plan</dt><dd className="text-slate-100">Front camera check</dd>
              <dt className="text-slate-400">Verification</dt><dd className="text-slate-100">Not yet recorded</dd>
            </dl>
            <figcaption className="px-4 pb-4 text-xs text-slate-400">Illustrative data, not an actual repair order or service instruction.</figcaption>
          </figure>
        </section>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {workflow.map(([title, detail]) => (
            <article className="system-panel rounded-2xl border p-5 sm:p-6" key={title}>
              <h2 className="text-xl font-bold text-white">{title}</h2>
              <p className="mt-3 leading-relaxed text-slate-300">{detail}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact">Discuss your shop workflow</ButtonLink>
          <ButtonLink href="/services/workflow-automation" variant="secondary">Explore workflow automation</ButtonLink>
        </div>
      </SectionShell>
    </PageShell>
  )
}
