import Image from 'next/image'
import Link from 'next/link'
import { hasPublicAsset } from '@/lib/publicAssets'

export default function EngineeringShowcase({ onProject = false }: { onProject?: boolean }) {
  const hasDemo = hasPublicAsset('videos/conductor-demo.mp4')
  const demoPoster = hasPublicAsset('images/conductor-demo.webp') ? '/images/conductor-demo.webp' : '/images/archive/conductor-desktop.webp'
  const captions = hasPublicAsset('videos/conductor-demo.en.vtt')
  return (
    <section id="engineering" aria-labelledby="engineering-heading" className="mx-auto my-16 max-w-6xl">
      <div className="mb-7 max-w-2xl">
        <p className="font-mono text-xs tracking-[.24em] text-cyan-300">ENGINEERING / OMEGA</p>
        <h2 id="engineering-heading" className="mt-4 text-4xl font-black text-white sm:text-5xl">Intelligence in motion.</h2>
        <p className="mt-4 leading-7 text-slate-300">Hear X answer, then watch the hardware at work. Both views come from real capture on Omega.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <figure className="system-panel overflow-hidden rounded-2xl border">
          <div className="relative aspect-[16/10] bg-black">
            {hasDemo ? (
              <video controls playsInline preload="none" poster={demoPoster} aria-label="Recorded Conductor desktop demonstration" className="h-full w-full object-contain">
                <source src="/videos/conductor-demo.mp4" type="video/mp4" />
                {captions && <track kind="captions" src="/videos/conductor-demo.en.vtt" srcLang="en" label="English" default />}
                <a href="/videos/conductor-demo.mp4">Download the Conductor demonstration</a>
              </video>
            ) : (
              <Image src="/images/archive/conductor-desktop.webp" alt="Conductor desktop with the CYRA avatar, chat and navigation controls" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
            )}
          </div>
          <figcaption className="border-t border-white/10 p-5">
            <h3 className="text-xl font-bold text-white">Inside Conductor</h3>
            <p className="mt-2 text-slate-300">{hasDemo ? 'Recorded development build showing X and the CYRA avatar. This is a demonstration, not a public product release. Inference runs on Omega; tools may still need a network connection.' : 'Actual development interface for X and the CYRA avatar. A still image, not a live demo.'}</p>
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
            <p className="mt-2 text-slate-300">A silent 1080p cut pairs actual Conductor footage with device-wide GPU samples from the same session.</p>
          </figcaption>
        </figure>
      </div>
      <figure className="system-panel mt-5 overflow-hidden rounded-2xl border">
        <Image src="/images/omega-conductor-telemetry.svg" width={1100} height={430} unoptimized alt="One minute of measured Omega GPU utilization during the Conductor demo. RTX 5060 Ti peaked at 94%; RTX 5060 peaked at 74%." className="h-auto w-full" />
        <figcaption className="border-t border-white/10 p-5 text-sm leading-6 text-slate-300">
          Dec. 10, 2026: NVIDIA-SMI sampled each GPU about twice a second while X and CYRA were on screen and OBS was recording. The chart shows whole-device activity, including rendering and recording. It is not an isolated inference benchmark.
        </figcaption>
      </figure>
      {onProject && (
        <details className="group mt-5 rounded-2xl border border-cyan-300/20 bg-slate-950/60 px-5 py-4">
          <summary className="cursor-pointer font-semibold text-cyan-100">Open the original Task Manager recording from AXIOM development</summary>
          <figure className="mt-4 max-w-2xl overflow-hidden rounded-xl bg-black">
            <video controls playsInline preload="none" poster="/images/archive/gpu-poster.jpg" aria-label="Historical Task Manager GPU recording during AXIOM development" className="aspect-video w-full object-contain">
              <source src="/videos/omega-gpu.mp4" type="video/mp4" />
            </video>
            <figcaption className="p-4 text-sm text-slate-300">Historical AXIOM footage. The current Conductor session is shown above.</figcaption>
          </figure>
        </details>
      )}
      {!onProject && (
        <Link href="/projects/x#architecture" className="mt-6 inline-block font-semibold text-cyan-200 underline underline-offset-4">How the system fits together</Link>
      )}
    </section>
  )
}
