import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import './GarzaDemo.css'

const assets = '/images/garza-demo'
const notice = 'Syfernetics Concept Demonstration — Not an Official Garza Website.'
const demos = {
  homes: {
    name: 'Garza Mobile Home Sales',
    path: '/demos/garza-homes',
    logo: 'home-logo', logoWidth: 380, logoHeight: 126,
    hero: 'georgia-porch', heroWidth: 1520, heroHeight: 855,
    heroAlt: 'Concept illustration of a manufactured home with a front porch on a wooded Georgia homesite.',
    description: 'Compare three manufactured-home floor plans, step inside two model homes and prepare for a visit in this unofficial Syfernetics concept.',
  },
  auto: {
    name: 'Garza Automotive Group',
    path: '/demos/garza-auto',
    logo: 'auto-logo', logoWidth: 600, logoHeight: 113,
    hero: 'dealer-row', heroWidth: 1440, heroHeight: 1080,
    heroAlt: 'A close view down a dealership row of white, black and red cars.',
    description: 'Compare a sedan, pickup and SUV in this unofficial Syfernetics used-car dealership concept.',
  },
}
type Kind = keyof typeof demos

export function garzaMetadata(kind: Kind): Metadata {
  const demo = demos[kind]
  const title = `${demo.name} | Syfernetics Concept Demo`
  const image = { url: `${assets}/${demo.hero}-share.jpg`, width: 1200, height: 630, alt: demo.heroAlt }
  return {
    title,
    description: demo.description,
    alternates: { canonical: demo.path },
    robots: { index: false, follow: false },
    openGraph: {
      title, description: demo.description, url: demo.path, images: [image],
      siteName: 'Syfernetics Concept Demonstrations', type: 'website', locale: 'en_US',
    },
    twitter: { card: 'summary_large_image', title, description: demo.description, images: [image] },
  }
}

const vehicles = [
  {
    type: 'Sedan', title: 'Toyota Camry', image: 'camry',
    alt: 'A silver four-door Toyota Camry sedan viewed from the front left.',
    copy: 'Four doors and a separate trunk make it easy to keep bags out of the passenger space.',
  },
  {
    type: 'Pickup', title: 'Ford F-150', image: 'f150',
    alt: 'A black Ford F-150 crew-cab pickup with an open bed on a paved lot.',
    copy: 'A crew cab pairs a second row of seating with an open bed for tools or weekend projects.',
  },
  {
    type: 'SUV', title: 'Honda CR-V', image: 'cr-v',
    alt: 'A white Honda CR-V crossover parked on a gravel road.',
    copy: 'The rear liftgate opens into the cabin, so groceries, luggage and bulky gear are easy to reach.',
  },
]

const shoppingTopics = [
  ['Vehicle history', 'Ask to see service records and a vehicle history report for the specific car you want to see.'],
  ['Test drive', 'Check visibility, seating comfort and how the vehicle feels on roads similar to your usual drive.'],
  ['Purchase costs', 'Ask for an itemized out-the-door total. If you plan to finance, compare the rate, term and total of payments.'],
]

const autoInquiries = [
  ['A closer look at a vehicle', 'Could I see the service history and compare the cargo space with another vehicle?'],
  ['Planning a test drive', 'What should I bring for a test drive, and could I try the vehicle on both town streets and the highway?'],
  ['Comparing purchase costs', 'Could I see an itemized total and review the terms before deciding how to pay?'],
]

export function Icon({ name }: { name: 'arrow' | 'chevron' | 'pin' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {name === 'arrow' && <path d="M4 12h15m-6-6 6 6-6 6" />}
      {name === 'chevron' && <path d="m6 9 6 6 6-6" />}
      {name === 'pin' && <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>}
    </svg>
  )
}

function Vehicles() {
  return (
    <section className="garza-section garza-wrap" id="inventory" aria-labelledby="vehicles-title">
      <h2 id="vehicles-title">Featured vehicles</h2>
      <p className="garza-intro">Three examples to compare by body style. The photos and descriptions are illustrative.</p>
      <div className="garza-grid">
        {vehicles.map(vehicle => (
          <article className="garza-vehicle" key={vehicle.title}>
            <Image unoptimized src={`${assets}/${vehicle.image}.webp`} width={800} height={480} alt={vehicle.alt} />
            <div>
              <span className="garza-type">{vehicle.type}</span>
              <h3>{vehicle.title}</h3>
              <p>{vehicle.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function BuyingGuide() {
  return (
    <section className="garza-band" id="services" aria-labelledby="guide-title">
      <div className="garza-section garza-wrap">
        <h2 id="guide-title">Used-vehicle buying guide</h2>
        <div className="garza-grid garza-guide">
          {shoppingTopics.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function AutoInquiries() {
  return (
    <section className="garza-section garza-wrap garza-inquiries" id="contact" aria-labelledby="inquiry-title">
      <div>
        <h2 id="inquiry-title">Customer inquiries</h2>
        <p className="garza-intro">Choose a topic to preview a sample question. This demonstration stays in your browser.</p>
      </div>
      <div className="garza-questions">
        {autoInquiries.map(([topic, question]) => (
          <details key={topic}>
            <summary>{topic}<Icon name="chevron" /></summary>
            <p>{question}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

const commons = 'https://commons.wikimedia.org/wiki/File:'
const shareAlike = 'https://creativecommons.org/licenses/by-sa/'
const credits = {
  homes: [
    ['Manufactured home exterior', 'Cavco Industries', commons + 'A_Cavco_Manufactured_Home.jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['Porch-entry single-wide', 'Michael Barera', commons + 'Commerce_March_2017_016_(Legacy_Housing_mobile_home).jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['Display homes in Perry, Georgia', 'Michael Rivera', commons + 'Georgia_National_Fair_2014_018.JPG', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['Deerfield Run community', 'sunarms', commons + 'DeerfieldRun.jpg', 'CC BY-SA 3.0', shareAlike + '3.0/'],
  ],
  auto: [
    ['Dealership row', 'Pexels', 'https://www.pexels.com/photo/164634/', 'Pexels License', 'https://www.pexels.com/license/'],
    ['Toyota Camry', 'Kevauto', commons + '2018_Toyota_Camry_LE_front_6.13.18.jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['Ford F-150', 'Pexels', 'https://www.pexels.com/photo/33336584/', 'Pexels License', 'https://www.pexels.com/license/'],
    ['Honda CR-V', 'Unsplash', 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b', 'Unsplash License', 'https://unsplash.com/license'],
  ],
}

function DemoFooter({ kind }: { kind: Kind }) {
  const other = kind === 'homes' ? demos.auto : demos.homes
  return (
    <footer className="garza-footer">
      <div className="garza-wrap">
        <div className="garza-footer-row">
          <p>{notice}</p>
          <Link href={other.path} prefetch={false}>{kind === 'homes' ? 'Auto sales demo' : 'Mobile homes demo'}<Icon name="arrow" /></Link>
        </div>
        <details className="garza-credits">
          <summary>Image credits<Icon name="chevron" /></summary>
          {kind === 'homes' && <p>The front-porch scene is an AI-generated concept illustration. Model tour previews are from <a href="https://www.championhomes.com/models/mckenna">Champion Homes</a> and <a href="https://liveoakmanufacturedhomes.com/project/quail-ridge/">Live Oak Homes</a> via Matterport. The Westfield floor plan is from <a href="https://www.cavcohomes.com/our-retailers/us/ga/milledgeville/garza-mobile-home-sales/display-homes/cav260ga25-71154a-westfield-classic">Cavco Homes</a>.</p>}
          <p>Reference photographs are resized and cropped for display. Each photograph retains its listed license.</p>
          <ul>
            {credits[kind].map(([label, author, source, license, url]) => (
              <li key={label}><a href={source}>{label}</a> by {author} · <a href={url}>{license}</a></li>
            ))}
          </ul>
          <p>Business logo from <a href={kind === 'homes' ? 'https://www.garzamobilehomes.com/' : 'https://garzaautomotive.com/'}>{demos[kind].name}</a>.</p>
        </details>
      </div>
    </footer>
  )
}

export function GarzaDemo({ kind, children }: { kind: 'auto'; children?: never } | { kind: 'homes'; children: ReactNode }) {
  const demo = demos[kind]
  const homes = kind === 'homes'
  return (
    <div id="top" className={`garza-demo garza-${kind}`}>
      <div className="garza-notice">{notice}</div>
      <header className="garza-header">
        <div className="garza-wrap garza-nav">
          <a className="garza-brand" href="#top">
            <Image unoptimized src={`${assets}/${demo.logo}.webp`} width={demo.logoWidth} height={demo.logoHeight} alt={demo.name} loading="eager" />
          </a>
          <nav aria-label={`${demo.name} demo navigation`}>
            <a href="#inventory">{homes ? 'Floor plans' : 'Vehicles'}</a>
            <a href="#services">{homes ? 'Home options' : 'Buying guide'}</a>
            <a href="#contact" className="garza-nav-cta">{homes ? 'Plan a visit' : 'Inquiries'}<Icon name="arrow" /></a>
          </nav>
        </div>
      </header>
      <main>
        {homes ? children : <>
          <section className="garza-hero" aria-labelledby="hero-title">
            <div className="garza-wrap garza-hero-grid">
              <div className="garza-hero-copy">
                <p className="garza-location"><Icon name="pin" />Milledgeville, Georgia</p>
                <h1 id="hero-title">Used cars, trucks <em>&amp; SUVs.</em></h1>
                <p>Start with the way you drive. Compare three everyday body styles and see what to look for on a test drive.</p>
                <div className="garza-actions">
                  <a className="garza-button" href="#inventory">Compare vehicles<Icon name="arrow" /></a>
                  <a className="garza-text-link" href="#services">Buying guide</a>
                </div>
              </div>
              <picture className="garza-hero-photo">
                <source media="(max-width: 640px)" srcSet={`${assets}/${demo.hero}-small.webp`} />
                {/* eslint-disable-next-line @next/next/no-img-element -- The picture selects a pre-sized local image before the high-priority fetch. */}
                <img src={`${assets}/${demo.hero}.webp`} width={demo.heroWidth} height={demo.heroHeight} alt={demo.heroAlt} loading="eager" fetchPriority="high" />
              </picture>
            </div>
          </section>
          <Vehicles />
          <BuyingGuide />
          <AutoInquiries />
        </>}
      </main>
      <DemoFooter kind={kind} />
    </div>
  )
}
