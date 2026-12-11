import type { Metadata } from 'next'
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
    hero: 'manufactured-home', heroWidth: 1280, heroHeight: 853,
    heroAlt: 'A modern manufactured home with a low roofline, front steps and a landscaped lawn.',
    description: 'Explore example manufactured homes, floor plans, land-home packages and rentals in this unofficial Syfernetics concept.',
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

const homePlans = [
  {
    type: 'Single-wide', title: 'Porch-entry plan', specs: '2 bedrooms · 1 bath',
    copy: 'Step in from a covered end porch. The living room and kitchen share one open space.',
    photo: 'porch-single-wide', alt: 'A long red single-wide display home with a covered end porch and white railings.',
    drawing: 'single-wide-plan', drawingAlt: 'Sample single-wide layout with the porch and living room at one end, a central kitchen and bath, and two bedrooms toward the back.',
  },
  {
    type: 'Double-wide', title: 'Split-bedroom plan', specs: '3 bedrooms · 2 baths',
    copy: 'The kitchen and living area sit between the main bedroom and two smaller bedrooms.',
    photo: 'double-wide', alt: 'A double-wide manufactured display home with pale siding, a low front gable and black shutters.',
    drawing: 'double-wide-plan', drawingAlt: 'Sample double-wide layout with the main bedroom and its bath on the left, open living space in the middle, and two bedrooms and a shared bath on the right.',
  },
]

const homeOptions = [
  {
    title: 'Manufactured-home sales', image: 'georgia-display',
    alt: 'People walking between manufactured display homes at the Georgia National Fair in Perry.',
    copy: 'On a display lot, walk through a single-wide and a double-wide. Compare the room widths, storage and entry steps in person.',
  },
  {
    title: 'Land-home packages', image: 'land-home',
    alt: 'A manufactured home section with a recessed porch arriving at a prepared homesite bordered by trees.',
    copy: 'Start with the parcel. Driveway access, the foundation and utility connections all help determine how a home fits the land.',
  },
  {
    title: 'Rental homes', image: 'rental-community',
    alt: 'A row of manufactured homes on lawns around a community pond.',
    copy: 'Ask what the lease covers, who maintains the lot, which utilities are included and how to request repairs.',
  },
]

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

const inquiries = {
  homes: [
    ['A floor-plan walkthrough', 'Could I walk through a single-wide and a double-wide to compare the kitchen, bedrooms and storage?'],
    ['A home on my land', 'I already have a parcel. What would you need to know about the driveway, utilities and home site?'],
    ['Renting a home', 'Which costs would the lease cover, and who would I contact about maintenance?'],
  ],
  auto: [
    ['A closer look at a vehicle', 'Could I see the service history and compare the cargo space with another vehicle?'],
    ['Planning a test drive', 'What should I bring for a test drive, and could I try the vehicle on both town streets and the highway?'],
    ['Comparing purchase costs', 'Could I see an itemized total and review the terms before deciding how to pay?'],
  ],
}

function Icon({ name }: { name: 'arrow' | 'chevron' | 'pin' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {name === 'arrow' && <path d="M4 12h15m-6-6 6 6-6 6" />}
      {name === 'chevron' && <path d="m6 9 6 6 6-6" />}
      {name === 'pin' && <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>}
    </svg>
  )
}

function FloorPlans() {
  return (
    <section className="garza-section garza-wrap" id="inventory" aria-labelledby="plans-title">
      <h2 id="plans-title">Featured floor plans</h2>
      <p className="garza-intro">Compare two illustrative layouts. Each photograph shows the home type, and each sketch is a concept drawn for this demo.</p>
      <div className="garza-plans">
        {homePlans.map(plan => (
          <article key={plan.type} className="garza-plan">
            <div className="garza-plan-overview">
              <Image unoptimized src={`${assets}/${plan.photo}.webp`} width={760} height={507} alt={plan.alt} />
              <div className="garza-plan-copy">
                <span className="garza-type">{plan.type}</span>
                <h3>{plan.title}</h3>
                <p className="garza-spec">{plan.specs}</p>
                <p>{plan.copy}</p>
              </div>
            </div>
            <details className="garza-plan-detail">
              <summary>View sample layout<span className="sr-only"> for the {plan.type.toLowerCase()}</span><Icon name="chevron" /></summary>
              <Image unoptimized src={`${assets}/${plan.drawing}.svg`} width={460} height={182} alt={plan.drawingAlt} />
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}

function HomeOptions() {
  return (
    <section className="garza-band" id="services" aria-labelledby="options-title">
      <div className="garza-section garza-wrap">
        <h2 id="options-title">Home sales, land and rentals</h2>
        <div className="garza-grid">
          {homeOptions.map(option => (
            <article className="garza-option" key={option.title}>
              <Image unoptimized src={`${assets}/${option.image}.webp`} width={760} height={500} alt={option.alt} />
              <h3>{option.title}</h3>
              <p>{option.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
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

function Inquiries({ kind }: { kind: Kind }) {
  return (
    <section className="garza-section garza-wrap garza-inquiries" id="contact" aria-labelledby="inquiry-title">
      <div>
        <h2 id="inquiry-title">Customer inquiries</h2>
        <p className="garza-intro">Choose a topic to preview a sample question. This demonstration stays in your browser.</p>
      </div>
      <div className="garza-questions">
        {inquiries[kind].map(([topic, question]) => (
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
    ['Double-wide display home', 'Riverview Homes, Inc.', commons + 'Exterior_Sectional.jpg', 'CC BY-SA 3.0', shareAlike + '3.0/'],
    ['Display homes in Perry, Georgia', 'Michael Rivera', commons + 'Georgia_National_Fair_2014_018.JPG', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['Home at its installation site', 'Jim Heaphy', commons + 'Manufactured_house_1.jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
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

export function GarzaDemo({ kind }: { kind: Kind }) {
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
            <a href="#contact" className="garza-nav-cta">Inquiries<Icon name="arrow" /></a>
          </nav>
        </div>
      </header>
      <main>
        <section className="garza-hero" aria-labelledby="hero-title">
          <div className="garza-wrap garza-hero-grid">
            <div className="garza-hero-copy">
              <p className="garza-location"><Icon name="pin" />Milledgeville, Georgia</p>
              <h1 id="hero-title">{homes ? <>Manufactured homes for <em>Middle Georgia.</em></> : <>Used cars, trucks <em>&amp; SUVs.</em></>}</h1>
              <p>{homes
                ? 'Walk through single-wide and double-wide layouts, explore a home on your own land, or see what to ask before renting.'
                : 'Start with the way you drive. Compare three everyday body styles and see what to look for on a test drive.'}</p>
              <div className="garza-actions">
                <a className="garza-button" href="#inventory">{homes ? 'Explore floor plans' : 'Compare vehicles'}<Icon name="arrow" /></a>
                <a className="garza-text-link" href="#services">{homes ? 'Buying & renting' : 'Buying guide'}</a>
              </div>
            </div>
            <picture className="garza-hero-photo">
              <source media="(max-width: 640px)" srcSet={`${assets}/${demo.hero}-small.webp`} />
              {/* eslint-disable-next-line @next/next/no-img-element -- The picture selects a pre-sized local image before the high-priority fetch. */}
              <img src={`${assets}/${demo.hero}.webp`} width={demo.heroWidth} height={demo.heroHeight} alt={demo.heroAlt} loading="eager" fetchPriority="high" />
            </picture>
          </div>
        </section>
        {homes ? <><FloorPlans /><HomeOptions /></> : <><Vehicles /><BuyingGuide /></>}
        <Inquiries kind={kind} />
      </main>
      <DemoFooter kind={kind} />
    </div>
  )
}
