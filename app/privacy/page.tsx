import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import SectionShell from '@/components/SectionShell'

export const metadata: Metadata = {
  title: 'Syfernetics Privacy Policy',
  description:
    'Read the Syfernetics privacy policy for information about website usage, contact-form submissions, and communication preferences.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Syfernetics Privacy Policy',
    description:
      'Read the Syfernetics privacy policy for information about website usage, contact-form submissions, and communication preferences.',
    type: 'website',
    url: 'https://www.syfernetics.com/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <PageShell>
      <SectionShell
        eyebrow="Legal"
        title="Privacy Policy"
        description="This page explains how Syfernetics handles website and inquiry information."
        headingAs="h1"
      >
        <div className="space-y-6 text-slate-300 leading-7">
          <p>
            Syfernetics records basic website activity, such as phone-link taps and successful form submissions.
            Those event records do not include your name, email address, phone number, or message. We separately
            receive the details you choose to share through the contact form, email, or phone.
          </p>
          <p>
            Information you provide is used to respond to inquiries, provide requested services, and improve
            communication quality. Syfernetics does not sell customer information.
          </p>
          <p>
            If you need your submitted inquiry information updated or removed, contact
            {' '}<a href="mailto:otis.duncan@syfernetics.com" className="text-cyan-300 hover:text-cyan-100">otis.duncan@syfernetics.com</a>.
          </p>
        </div>
      </SectionShell>
    </PageShell>
  )
}
