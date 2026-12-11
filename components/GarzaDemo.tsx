import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from './GarzaIcon'
import './GarzaDemo.css'

export { Icon }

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
    hero: 'georgia-vehicle-lot',
    heroAlt: 'Concept lot scene with a red pickup, sedan and SUV in Middle Georgia.',
    description: 'Compare a Camry, Tacoma and CR-V, explore the photos and plan a test drive in this unofficial Syfernetics concept.',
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
    ['Camry front', 'Kevauto', commons + '2018_Toyota_Camry_LE_front_6.13.18.jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['Camry rear', 'Kevauto', commons + '2018_Toyota_Camry_LE_rear_6.13.18.jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['Tacoma front', 'Mr.choppers', commons + '2023_Toyota_Tacoma_TRD_Off-Road_Double_Cab_in_Black,_front_left.jpg', 'CC BY-SA 3.0', shareAlike + '3.0/'],
    ['Tacoma rear', 'Mr.choppers', commons + '2023_Toyota_Tacoma_TRD_Off-Road_Double_Cab_in_Black,_rear_right.jpg', 'CC BY-SA 3.0', shareAlike + '3.0/'],
    ['CR-V front', 'Elise240SX', commons + '2015_Honda_CR-V_EX-L_in_Modern_Steel_Metallic,_Front_Right,_09-04-2022.jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
    ['CR-V rear', 'Elise240SX', commons + '2015_Honda_CR-V_EX-L_in_Modern_Steel_Metallic,_Rear_Left,_09-04-2022.jpg', 'CC BY-SA 4.0', shareAlike + '4.0/'],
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
          {kind === 'auto' && <p>The header lot scene is an AI-generated concept illustration. The model galleries feature real vehicles photographed independently of Garza.</p>}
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

export function GarzaDemo({ kind, children, sectionBase = '' }: { kind: Kind; children: ReactNode; sectionBase?: string }) {
  const demo = demos[kind]
  const homes = kind === 'homes'
  return (
    <div id="top" className={`garza-demo garza-${kind}`}>
      <div className="garza-notice">{notice}</div>
      <header className="garza-header">
        <div className="garza-wrap garza-nav">
          <a className="garza-brand" href={sectionBase || '#top'}>
            <Image unoptimized src={`${assets}/${demo.logo}.webp`} width={demo.logoWidth} height={demo.logoHeight} alt={demo.name} loading="eager" />
          </a>
          <nav aria-label={`${demo.name} demo navigation`}>
            <a href={`${sectionBase}#inventory`}>{homes ? 'Floor plans' : 'Showroom'}</a>
            <a href={`${sectionBase}#services`}>{homes ? 'Home options' : 'Compare'}</a>
            <a href="#contact" className="garza-nav-cta">{homes ? 'Plan a visit' : 'Test-drive plan'}<Icon name="arrow" /></a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <DemoFooter kind={kind} />
    </div>
  )
}
