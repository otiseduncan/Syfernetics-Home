import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CardShell from '@/components/CardShell'
import LocalSeoPage from '@/components/LocalSeoPage'
import { localSeoPagesBySlug } from '@/lib/localSeoPages'

const page = localSeoPagesBySlug['website-design-milledgeville-ga']

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `/${page.slug}` },
  openGraph: {
    title: page.title,
    description: page.description,
    type: 'website',
    url: `https://www.syfernetics.com/${page.slug}`,
  },
}

export default function Page() {
  return (
    <LocalSeoPage page={page}>
      <CardShell className="mt-6 p-6 md:p-7">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-300">Website refreshes from $500</p>
        <h2 className="mt-2 text-2xl font-bold text-white">Make it easier to request a quote</h2>
        <p className="mt-3 leading-7 text-slate-300">Keep your existing site if the foundation is sound. A refresh can tidy up the homepage, explain your services and coverage area, and make it easier to call or ask for an estimate from a phone.</p>
        <Link href="/services/website-refresh" className="mt-3 inline-block font-semibold text-teal-200 underline underline-offset-4">See what a website refresh includes</Link>
      </CardShell>
      <div id="fuze-boxx" className="mt-6 scroll-mt-28">
        <CardShell className="grid items-center gap-6 p-6 md:grid-cols-2 md:p-7">
          <Image src="/images/projects/fuze-boxx-website.png" width={1617} height={1250} sizes="(max-width: 768px) 90vw, 45vw" alt="Screenshot of the FUZE Boxx mobile automotive services website" className="h-auto w-full rounded-xl border border-white/10" />
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-teal-300">Project example</p>
            <h2 className="mt-2 text-2xl font-bold text-white">FUZE Boxx: Make a specialized service easier to understand</h2>
            <p className="mt-3 leading-7 text-slate-300">A repair shop looking for mobile diagnostics or ADAS calibration needs to know whether a provider can handle the job. We organized the service information, made the layout work on phones, and gave visitors a direct way to contact the business.</p>
            <a href="https://otiseduncan.github.io/fuze-boxx-website/" className="mt-4 inline-block font-semibold text-teal-200 underline underline-offset-4">View the FUZE Boxx project</a>
          </div>
        </CardShell>
      </div>
    </LocalSeoPage>
  )
}
