import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import SectionShell from '@/components/SectionShell'
import CardShell from '@/components/CardShell'
import ButtonLink from '@/components/ButtonLink'

const title = "Baldwin Minute Watch | Syfernetics Technology Projects"
const description = "Baldwin Minute Watch is a regional digital newspaper initiative serving Middle Georgia, with an emphasis on accessible public information, community reporting and source documents."
const canonical = '/projects/baldwin-minute-watch'

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: 'website' },
  twitter: { card: 'summary', title, description },
}

const highlights = [
  "Responsive digital newspaper and multimedia publishing",
  "Public records and source-document presentation",
  "Editorial research and publishing workflows",
  "Public access and secure platform design"
]

export default function ProjectPage() {
  return (
    <PageShell>
      <SectionShell eyebrow="Civic technology · Digital publishing" title="Baldwin Minute Watch" description={description} headingAs="h1">
        <figure className="mb-8 overflow-hidden rounded-2xl border border-cyan-300/20 bg-black">
          <Image src="/images/editorial/baldwin-minute-watch-newsroom.webp" alt="Real Baldwin and Putnam County newspaper front pages from Baldwin Minute Watch" width={1600} height={1000} sizes="(max-width:1200px) 100vw, 1152px" className="h-auto w-full" />
          <figcaption className="p-4 text-sm text-slate-300">Actual editions from the Baldwin Minute Watch publication archive.</figcaption>
        </figure>
        <CardShell className="border-cyan-300/25 bg-cyan-400/5 p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Technology case study</p>
          <h2 className="mt-3 text-2xl font-bold text-white">What we are building</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-slate-950/60 p-5 text-slate-200">{item}</div>
            ))}
          </div>
          <p className="mt-6 leading-7 text-slate-300">This case study covers technology development, not editorial positions. Baldwin Minute Watch retains its own editorial identity.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://baldwinminutewatch.org/" className="rounded-lg border border-cyan-300/40 px-4 py-3 font-semibold text-cyan-200 hover:bg-cyan-400/10">Visit Baldwin Minute Watch</a>
            <ButtonLink href="/contact">Discuss a technology project</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">All projects</ButtonLink>
          </div>
        </CardShell>
        <p className="mt-6 text-sm text-slate-300">Explore related capabilities: <Link className="text-cyan-300 underline" href="/services/workflow-automation">workflow automation</Link> and <Link className="text-cyan-300 underline" href="/services/website-design">website development</Link>.</p>
      </SectionShell>
    </PageShell>
  )
}
