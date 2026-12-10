import Image from 'next/image'
import Link from 'next/link'
import { hasPublicAsset } from '@/lib/publicAssets'

export default function EngineeringShowcase({ onProject = false }: { onProject?: boolean }) {
  const hasDemo = hasPublicAsset('videos/conductor-cyra-production.mp4')
  const demoPoster = hasPublicAsset('images/conductor-cyra-production.webp') ? '/images/conductor-cyra-production.webp' : '/images/conductor-cyra-production.webp'
  const captions = hasPublicAsset('videos/conductor-cyra-production.en.vtt')
  return (
    <section id="engineering" aria-labelledby="engineering-heading" className="mx-auto my-16 max-w-6xl">
      <div className="mb-7 max-w-2xl">
        <p className="font-mono text-xs tracking-[.24em] text-cyan-300">ENGINEERING / OMEGA</p>
        <h2 id="engineering-heading" className="mt-4 text-4xl font-black text-white sm:text-5xl">Intelligence in motion.</h2>
        <p className="mt-4 leading-7 text-slate-300">Hear X answer a practical workflow question in a fresh recording from Omega. The companion hardware study documents an earlier session.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <figure className="system-panel overflow-hidden rounded-2xl border">
          <div className="relative aspect-[16/10] bg-black">
            {hasDemo ? (
              <video controls playsInline preload="none" poster={demoPoster} aria-label="Recorded Conductor desktop demonstration" className="h-full w-full object-contain">
                <source src="/videos/conductor-cyra-production.mp4" type="video/mp4" />
                {captions && <track kind="captions" src="/videos/conductor-cyra-production.en.vtt" srcLang="en" label="English" default />}
                <a href="/videos/conductor-cyra-production.mp4">Download the Conductor demonstration</a>
              </video>
            ) : (
              <Image src="/images/conductor-cyra-production.webp" alt="Conductor desktop with the CYRA avatar, chat and navigation controls" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
            )}
          </div>
          <figcaption className="border-t border-white/10 p-5">
            <h3 className="text-xl font-bold text-white">Inside Conductor</h3>
            <p className="mt-2 text-slate-300">{hasDemo ? 'Fresh OBS capture of the Conductor build running on Omega. Hear X’s actual answer and see CYRA animate while speaking. The example uses fictional shop data.' : 'Actual development interface for X and the CYRA avatar. A still image, not a live demo.'}</p>
          </figcaption>
        </figure>
        <figure className="system-panel overflow-hidden rounded-2xl border">
          <div className="aspect-[16/10] bg-black">
            <video controls playsInline preload="none" poster="/images/editorial/omega-engineering-study.webp" aria-label="Recorded Conductor and measured Omega GPU activity" className="h-full w-full object-contain">
              <source src="/videos/omega-engineering-study.mp4" type="video/mp4" />
              <a href="/videos/omega-engineering-study.mp4">Download the Omega engineering study</a>
            </video>
          </div>
          <figcaption className="border-t border-white/10 p-5">
            <h3 className="text-xl font-bold text-white">Powered by Omega</h3>
            <p className="mt-2 text-slate-300">Historical engineering footage: a silent 1080p cut of an earlier CYRA build alongside device-wide GPU samples from that earlier session.</p>
          </figcaption>
        </figure>
      </div>
      <figure className="system-panel mt-5 overflow-hidden rounded-2xl border">
        <Image src="/images/omega-conductor-telemetry.svg" width={1100} height={430} unoptimized alt="One minute of measured Omega GPU utilization during the Conductor demo. RTX 5060 Ti peaked at 94%; RTX 5060 peaked at 74%." className="h-auto w-full" />
        <figcaption className="border-t border-white/10 p-5 text-sm leading-6 text-slate-300">
          Earlier Dec. 10 session: NVIDIA-SMI sampled each GPU about twice a second during the archival engineering study. The chart shows whole-device activity, including rendering and recording. It is not an isolated inference benchmark.
        </figcaption>
      </figure>
      {onProject && (
        <details className="group mt-5 rounded-2xl border border-cyan-300/20 bg-slate-950/60 px-5 py-4">
          <summary className="cursor-pointer font-semibold text-cyan-100">Open the original Task Manager recording from AXIOM development</summary>
          <figure className="mt-4 max-w-2xl overflow-hidden rounded-xl bg-black">
            <video controls playsInline preload="none" poster="/images/archive/gpu-poster.jpg" aria-label="Historical Task Manager GPU recording during AXIOM development" className="aspect-video w-full object-contain">
              <source src="/videos/omega-gpu.mp4" type="video/mp4" />
            </video>
            <figcaption className="p-4 text-sm text-slate-300">Historical AXIOM footage. These clips document different development stages.</figcaption>
          </figure>
        </details>
      )}
      {!onProject && (
        <Link href="/projects/x#architecture" className="mt-6 inline-block font-semibold text-cyan-200 underline underline-offset-4">How the system fits together</Link>
      )}
    </section>
  )
}
