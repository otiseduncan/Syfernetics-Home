import Image from 'next/image'
import Link from 'next/link'

const work = [
  {title:'Calibration IQ', type:'Shop Operations', detail:'Production schedules, vehicle-specific documentation, and a clear handoff for calibration teams.', href:'/projects/calibration-iq', image:'/images/archive/calibration-iq.svg', alt:'Illustrated Calibration IQ workflow'},
  {title:'Baldwin Minute Watch', type:'Civic Publishing', detail:'A local newsroom built to lead readers from a headline to its supporting records.', href:'/projects/baldwin-minute-watch', image:'/images/editorial/baldwin-minute-watch-newsroom.webp', alt:'Two original Baldwin Minute Watch newspaper front pages'},
  {title:'1776 FORGE', type:'Records Research', detail:'A public-records research system designed around organization, search, and source traceability.', href:'/projects/1776-forge', image:'/images/editorial/1776-forge-records-desk.webp', alt:'Baldwin County source documents used in public records research'},
  {title:'FUZE Boxx', type:'Commercial Web', detail:'Mobile diagnostics and ADAS services, organized so repair shops can find what they need.', href:'/website-design-milledgeville-ga#fuze-boxx', image:'/images/projects/fuze-boxx-website.png', alt:'FUZE Boxx service website'},
]

export default function WorkShowcase() {
  return (
    <section className="mx-auto my-16 max-w-6xl">
      <p className="font-mono text-xs tracking-[.24em] text-cyan-300">SELECTED SYSTEMS</p>
      <h2 className="mt-4 max-w-3xl text-4xl font-black text-white sm:text-5xl">Different problems. One way of building.</h2>
      <p className="mt-4 max-w-2xl leading-7 text-slate-300">See how our work looks in a repair shop, a local newsroom, and on a website that has to win real business.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {work.map(item => (
          <Link href={item.href} key={item.title} className="evidence-card system-panel group overflow-hidden rounded-2xl border transition hover:border-cyan-300">
            <div className="relative aspect-[16/8] overflow-hidden bg-slate-950">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-contain" />
            </div>
            <div className="border-t border-white/10 p-5 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">{item.type}</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-300">{item.detail}</p>
              <p className="mt-4 text-sm font-semibold text-cyan-200">Explore the work <span aria-hidden="true">→</span></p>
            </div>
          </Link>
        ))}
      </div>
      <Link href="/projects" className="mt-6 inline-block font-semibold text-cyan-200 underline underline-offset-4">See all projects</Link>
    </section>
  )
}
