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
        <div className="mb-8 grid gap-5 sm:grid-cols-2">{["Baldwin","Putnam"].map(county=><figure key={county} className="overflow-hidden rounded-2xl border border-cyan-300/20 bg-black"><Image src={"/images/archive/BMW-2026-12-09-"+county+"-Page-1-Cinematic.jpg"} alt={county+" cinematic newspaper front page, December 9"} width={1000} height={1400} className="h-auto w-full"/><figcaption className="p-4 text-sm text-slate-300">{county} edition / December 9, 2026</figcaption></figure>)}</div><CardShell className="border-teal-300/25 bg-teal-400/5 p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Technology case study</p>
          <h2 className="mt-3 text-2xl font-bold text-white">What we are building</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-slate-950/60 p-5 text-slate-200">{item}</div>
            ))}
          </div>
          <p className="mt-6 leading-7 text-slate-300">This case study covers technology development, not editorial positions. Baldwin Minute Watch retains its own editorial identity.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://baldwinminutewatch.org/" className="rounded-lg border border-teal-300/40 px-4 py-3 font-semibold text-teal-200 hover:bg-teal-400/10">Visit Baldwin Minute Watch</a>
            <ButtonLink href="/contact">Discuss a technology project</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">All projects</ButtonLink>
          </div>
        </CardShell>
        <p className="mt-6 text-sm text-slate-300">Explore related capabilities: <Link className="text-teal-300 underline" href="/services/workflow-automation">workflow automation</Link> and <Link className="text-teal-300 underline" href="/services/website-design">website development</Link>.</p>
      </SectionShell>
    </PageShell>
  )
}
