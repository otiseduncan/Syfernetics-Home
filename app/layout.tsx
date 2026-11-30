import './globals.css'
import StructuredData from '@/components/StructuredData'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  metadataBase: new URL('https://www.syfernetics.com'),
  title:
    'Syfernetics | AI, Software & Website Development in Georgia',
  description:
    'Georgia-based website development, workflow automation and IT support, alongside independent AI research and civic technology projects.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Syfernetics | AI, Software & Website Development in Georgia',
    description:
      'Georgia-based website development, workflow automation and IT support, alongside independent AI research and civic technology projects.',
    url: 'https://www.syfernetics.com/',
    siteName: 'Syfernetics',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Syfernetics | AI, Software & Website Development in Georgia',
    description:
      'Georgia-based website development, workflow automation and IT support, alongside independent AI research and civic technology projects.',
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
