import Image from 'next/image'
import ArchiveStrip from '@/components/ArchiveStrip'
import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import SectionShell from '@/components/SectionShell'
import CardShell from '@/components/CardShell'
import ButtonLink from '@/components/ButtonLink'

const title = "AXIOM | Syfernetics Technology Projects"
const description = "AXIOM was an experimental local-first AI assistant built to explore research, voice interaction and computer-assisted workflows. It is part of the engineering history behind Conductor."
const canonical = '/projects/axiom'

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: 'website' },
  twitter: { card: 'summary', title, description },
}

const highlights = [
  "Local model inference on consumer hardware",
  "Voice interaction and assistant interface development",
  "Persistent memory and knowledge organization",
  "Tool integration and workflow reliability testing"
]

export default function ProjectPage() {
  return (
    <PageShell>
      <SectionShell eyebrow="Artificial intelligence · Research and development" title="AXIOM" description={description} headingAs="h1">
        <figure className="system-panel mb-6 grid items-center overflow-hidden rounded-2xl border md:grid-cols-[1fr_.75fr]">
          <Image src="/images/editorial/omega-inference-proof.webp" width={1600} height={1000} sizes="(max-width: 768px) 100vw, 55vw" alt="Actual Conductor capture paired with a historical Task Manager view of Omega" className="h-auto w-full" />
          <figcaption className="p-5 text-sm leading-6 text-slate-300 sm:p-8">
            <span className="mb-2 block font-mono text-xs tracking-wider text-cyan-300">ARCHIVAL RESEARCH / OMEGA</span>
            AXIOM came before Conductor. See the original research trailer, then compare those experiments with the current X capture.
          </figcaption>
        </figure>
        <CardShell className="border-cyan-300/25 bg-cyan-400/5 p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Technology case study</p>
          <h2 className="mt-3 text-2xl font-bold text-white">What AXIOM explored</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-slate-950/60 p-5 text-slate-200">{item}</div>
            ))}
          </div>
          <p className="mt-6 leading-7 text-slate-300">AXIOM is shown here as an earlier research project. Its demonstrations document specific builds and workflows, not a commercially available product.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            
            <ButtonLink href="/contact">Discuss a technology project</ButtonLink>
            <ButtonLink href="/projects/x#evolution-of-x" variant="secondary">See the archive trailer</ButtonLink>
          </div>
        </CardShell>
        <p className="mt-6 text-sm text-slate-300">Explore related capabilities: <Link className="text-cyan-300 underline" href="/services/workflow-automation">workflow automation</Link> and <Link className="text-cyan-300 underline" href="/services/website-design">website development</Link>.</p>
      </SectionShell>
    <ArchiveStrip/></PageShell>
  )
}
