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
        <figure className="mb-8 overflow-hidden rounded-2xl border border-cyan-300/20"><Image src="/images/archive/forge-system.svg" alt="Illustrated FORGE public records research workflow" width={1200} height={650} className="h-auto w-full"/><figcaption className="p-4 text-sm text-slate-300">Conceptual workflow illustration, not a live dashboard.</figcaption></figure><CardShell className="border-teal-300/25 bg-teal-400/5 p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Technology case study</p>
          <h2 className="mt-3 text-2xl font-bold text-white">What we are building</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-slate-950/60 p-5 text-slate-200">{item}</div>
            ))}
          </div>
          <p className="mt-6 leading-7 text-slate-300">FORGE supports the Baldwin Minute Watch research workflow. This overview describes its technical purpose without publishing private records or claiming complete coverage.</p>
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
