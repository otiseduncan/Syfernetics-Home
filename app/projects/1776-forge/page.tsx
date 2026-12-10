import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import SectionShell from '@/components/SectionShell'
import CardShell from '@/components/CardShell'
import ButtonLink from '@/components/ButtonLink'

const title = "1776 FORGE | Syfernetics Technology Projects"
const description = "The Fellowship for Open Records and Government Examination (FORGE) is a civic research system supporting the organization and retrieval of public records for evidence-based reporting."
const canonical = '/projects/1776-forge'

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: 'website' },
  twitter: { card: 'summary', title, description },
}

const highlights = [
  "Cloudflare Workers and D1 database architecture",
  "Document organization and research workflows",
  "Authentication and access-control design",
  "Source traceability and public information access"
]

export default function ProjectPage() {
  return (
    <PageShell>
      <SectionShell eyebrow="Civic technology · Public records" title="1776 FORGE" description={description} headingAs="h1">
        <figure className="mb-8 overflow-hidden rounded-2xl border border-cyan-300/20"><Image src="/images/editorial/1776-forge-records-desk.webp" alt="Composition of original county financial documents used in FORGE civic records research" width={1600} height={1000} sizes="(max-width:1200px) 100vw, 1152px" className="h-auto w-full"/><figcaption className="p-4 text-sm text-slate-300">Public-records excerpts from county budget and tax materials, presented as a research composition.</figcaption></figure><CardShell className="border-cyan-300/25 bg-cyan-400/5 p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Technology case study</p>
          <h2 className="mt-3 text-2xl font-bold text-white">What we are building</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-slate-950/60 p-5 text-slate-200">{item}</div>
            ))}
          </div>
          <p className="mt-6 leading-7 text-slate-300">FORGE supports the Baldwin Minute Watch research workflow. This overview describes its technical purpose without publishing private records or claiming complete coverage.</p>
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
