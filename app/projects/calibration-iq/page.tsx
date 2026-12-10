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
