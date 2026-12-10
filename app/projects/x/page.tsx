import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import EngineeringShowcase from '@/components/EngineeringShowcase'
import ArchiveStrip from '@/components/ArchiveStrip'
import XGallery from '@/components/XGallery'
import ButtonLink from '@/components/ButtonLink'
import PageShell from '@/components/PageShell'
import { hasPublicAsset } from '@/lib/publicAssets'

export const metadata: Metadata = {
  title: 'X Omni and Conductor | Syfernetics AI Research',
  description: 'Meet X and the CYRA avatar. Explore real engineering footage and the evolution from AXIOM to Conductor.',
  alternates: { canonical: '/projects/x' },
  openGraph: {
    title: 'Meet X | Syfernetics AI Research',
    description: 'Local inference, voice, and the engineering behind the CYRA avatar.',
    url: '/projects/x',
    images: [{url:'/images/conductor-cyra-production.webp', width:1440, height:810, alt:'Conductor with the CYRA avatar'}],
  },
}

const stages = [
  ['Xoduz', 'Early assistant interfaces, avatar iterations, and experiments with voice.', '/projects/xoduz-ai-avatar-console'],
  ['AXIOM', 'Local model evaluation, vision, research tools, and memory experiments.', '/projects/axiom'],
  ['X Omni', 'The broader research program: bring voice, visual context, and tool use into one experience.', ''],
  ['Maestro', 'A leaner approach to orchestration and tool integration, developed during AXIOM research.', ''],
  ['Conductor', 'The latest local-first research environment for X, with CYRA, voice, and a separate workspace.', ''],
]

const layers = [
  ['01 / Interface', 'CYRA / voice / text', 'Conductor gives people a way to work with X through a visual interface, text, and voice. The avatar presents the interaction; it does not do the reasoning.'],
  ['02 / Intelligence', 'Local inference', 'Omega runs the language model locally. Inference experiments and GPU recordings document development, not guaranteed throughput or response time.'],
  ['03 / Tool orchestration', 'Workspaces and supervised actions', 'Conductor provides controls for a browser, a workspace, and agent activity. What can be demonstrated depends on the current build, tool availability, and permissions.'],
]

export default function XPage() {
  const film = hasPublicAsset('videos/evolution-of-x.mp4')
  const filmCaptions = hasPublicAsset('videos/evolution-of-x.en.vtt')
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-[.27em] text-cyan-300">FLAGSHIP / SYFERNETICS RESEARCH</p>
        <h1 className="my-5 text-5xl font-black text-white sm:text-7xl">Meet X.</h1>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="text-2xl font-bold text-white">On-screen presence. Local intelligence.</p>
            <p className="my-5 max-w-md leading-8 text-slate-300">X Omni is our research into an assistant that can converse, interpret what it sees, and work with tools. Conductor is the desktop environment used to develop X. CYRA is the face you see on screen.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#engineering">See Conductor</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Request a demo or discuss a project</ButtonLink>
            </div>
          </div>
          <figure className="system-panel overflow-hidden rounded-2xl border">
            <Image src="/images/conductor-cyra-production.webp" alt="CYRA and Conductor’s desktop controls" width={1440} height={810} sizes="(max-width: 768px) 100vw, 50vw" priority className="h-auto w-full" />
            <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-slate-300">Current Conductor desktop, recorded on Omega.</figcaption>
          </figure>
        </div>
      </section>
      <EngineeringShowcase onProject />
      <section id="architecture" className="mx-auto my-16 max-w-6xl scroll-mt-24">
        <p className="font-mono text-xs tracking-[.24em] text-cyan-300">SYSTEM / ARCHITECTURE</p>
        <h2 className="my-5 text-4xl font-black text-white">What’s running underneath</h2>
        <div className="system-panel mb-5 grid gap-3 overflow-hidden rounded-2xl border p-4 sm:grid-cols-3 sm:p-6" aria-label="How Conductor connects user interaction, local inference and approved tools">
          {[
            ['01', 'Interface', 'Voice, text and CYRA', 'M16 43h12l7-12 9 26 7-16h17 M15 16h53v48H15z'],
            ['02', 'Inference', 'Model running on Omega', 'M28 30h29v28H28z M34 24v-9 M42 24v-9 M51 24v-9 M34 64v9 M42 64v9 M51 64v9 M22 34h-9 M22 42h-9 M22 51h-9 M62 34h9 M62 42h9 M62 51h9'],
            ['03', 'Workspace', 'Tools with permissions', 'M20 24h44v40H20z M20 34h44 M29 44l6 5-6 5 M43 54h13'],
          ].map(([id, label, note, drawing]) => (
            <div key={id} className="flex items-center gap-3 rounded-xl border border-cyan-300/15 bg-slate-950/70 p-3">
              <svg viewBox="0 0 84 84" width="70" height="70" aria-hidden="true" className="shrink-0 text-cyan-200">
                <circle cx="42" cy="42" r="39" fill="#0b2433" />
                <path d={drawing} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div><p className="font-mono text-xs text-cyan-300">{id}</p><p className="font-bold text-white">{label}</p><p className="text-xs leading-5 text-slate-300">{note}</p></div>
            </div>
          ))}
        </div>
        <div className="grid items-start gap-4 md:grid-cols-3">
          {layers.map(([name, title, description]) => (
            <details key={name} className="system-panel group rounded-2xl border">
              <summary className="cursor-pointer p-5 text-lg font-bold text-white">
                {title}
                <span className="mt-2 block font-mono text-xs uppercase tracking-wider text-cyan-300">{name}</span>
              </summary>
              <p className="border-t border-white/10 px-5 py-4 leading-relaxed text-slate-300">{description}</p>
            </details>
          ))}
        </div>
      </section>
      {film && (
        <section id="evolution-of-x" className="mx-auto my-16 max-w-6xl scroll-mt-24">
          <h2 className="mb-5 text-4xl font-black text-white">The Evolution of X</h2>
          <figure className="system-panel overflow-hidden rounded-2xl border">
            <video controls playsInline preload="none" className="aspect-video w-full bg-black" poster="/images/archive/evolution-poster.webp" aria-label="AXIOM: Beyond the Prompt archival trailer">
              <source src="/videos/evolution-of-x.mp4" type="video/mp4" />
              {filmCaptions && <track kind="captions" src="/videos/evolution-of-x.en.vtt" srcLang="en" label="English" default />}
              <a href="/videos/evolution-of-x.mp4">Download the archival clip</a>
            </video>
            <figcaption className="p-4 text-slate-300">AXIOM: Beyond the Prompt, an archival trailer. It combines a studio presenter and concept diagrams with an actual screen recording of the earlier AXIOM prototype.</figcaption>
          </figure>
        </section>
      )}
      <XGallery />
      <section className="mx-auto mt-16 max-w-6xl">
        <h2 className="mb-6 text-3xl font-black text-white">The development timeline</h2>
        <ol className="space-y-3 border-l border-cyan-300/30 pl-5 sm:pl-8">
          {stages.map(([name, description, href], index) => (
            <li key={name} className="system-panel rounded-2xl border p-5 sm:p-6">
              <p className="font-mono text-sm text-cyan-300">LAB NOTE / 0{index + 1}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{href ? <Link href={href} className="underline underline-offset-4">{name}</Link> : name}</h3>
              <p className="mt-2 text-slate-300">{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <ArchiveStrip />
    </PageShell>
  )
}
