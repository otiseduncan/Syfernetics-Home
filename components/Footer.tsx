import PhoneLink from '@/components/PhoneLink'
import Link from 'next/link'
import { topLevelPages } from '@/lib/siteConfig'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg px-6 py-10 text-muted">
      <div className="mx-auto max-w-6xl flex flex-col gap-8 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <img src="/images/brand/syfernetics.webp" alt="Syfernetics" width="350" height="175" className="mb-3 h-auto w-56 rounded-lg"/>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-2">
            AI • Software • Web
          </p>
          <p className="text-sm leading-6">
            Independent AI research, civic technology, websites, workflow automation and practical IT for Central Georgia.
            Based in Milledgeville, GA.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
          <div>
            <p className="font-semibold text-fg mb-2 uppercase tracking-widest text-xs">Top Pages</p>
            <div className="flex flex-col gap-1.5">
              {topLevelPages.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-accent">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-semibold text-fg mb-2 uppercase tracking-widest text-xs">Contact</p>
            <div className="flex flex-col gap-1.5">
              <PhoneLink className="transition hover:text-accent">478-343-5252</PhoneLink>
              <a href="mailto:otis.duncan@syfernetics.com" className="transition hover:text-accent">otis.duncan@syfernetics.com</a>
            </div>
          </div>

          <div>
            <p className="font-semibold text-fg mb-2 uppercase tracking-widest text-xs">Development</p>
            <div className="flex flex-col gap-1.5">
              <a href="https://github.com/otiseduncan/Syfernetics-Home" className="transition hover:text-accent">GitHub</a>
              <Link href="/projects/calibration-iq" className="transition hover:text-accent">Calibration IQ</Link>
              <Link href="/projects/axiom" className="transition hover:text-accent">AXIOM</Link>
              <Link href="/projects/baldwin-minute-watch" className="transition hover:text-accent">Baldwin Minute Watch</Link>
              <Link href="/projects/1776-forge" className="transition hover:text-accent">1776 FORGE</Link>
            </div>
          </div>
          <div>
            <p className="font-semibold text-fg mb-2 uppercase tracking-widest text-xs">Legal</p>
            <div className="flex flex-col gap-1.5">
              <Link href="/privacy" className="transition hover:text-accent">Privacy</Link>
              <Link href="/terms" className="transition hover:text-accent">Terms</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-6">
        <p className="text-sm">© 2026 Syfernetics. Practical technology solutions for small businesses in Central Georgia.</p>
      </div>
    </footer>
  )
}