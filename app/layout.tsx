import './globals.css'
import StructuredData from '@/components/StructuredData'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  metadataBase: new URL('https://www.syfernetics.com'),
  title:
    'Syfernetics | Milledgeville Web Design & Website Refreshes',
  description:
    'Web design, website refreshes from $500, and workflow automation for shops, contractors, and other service businesses in Central Georgia.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Syfernetics | Milledgeville Web Design & Website Refreshes',
    description:
      'Web design, website refreshes from $500, and workflow automation for shops, contractors, and other service businesses in Central Georgia.',
    url: 'https://www.syfernetics.com/',
    siteName: 'Syfernetics',
    type: 'website',
    locale: 'en_US',
    images: [{url: '/images/archive/conductor-desktop.webp', width: 1440, height: 900, alt: 'CYRA on the Conductor desktop'}],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/archive/conductor-desktop.webp'],
    title: 'Syfernetics | Milledgeville Web Design & Website Refreshes',
    description:
      'Web design, website refreshes from $500, and workflow automation for shops, contractors, and other service businesses in Central Georgia.',
  },
  verification: {
    google: 'fbeb0a8d990156bc',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-bg text-fg antialiased" suppressHydrationWarning>
        <StructuredData />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
