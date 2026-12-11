import Image from 'next/image'
import { GarzaDemo, garzaMetadata, Icon } from '@/components/GarzaDemo'
import { GarzaHomeShowroom } from '@/components/GarzaHomeShowroom'
import './homes.css'

export const metadata = garzaMetadata('homes')

const imagePath = '/images/garza-demo'
const paths = [
  {
    id: 'buy', title: 'Manufactured-home sales', link: 'Buying checklist',
    image: 'porch-single-wide', alt: 'A red single-wide manufactured home on a display lot, with a white railing around its end porch.',
    copy: 'Walk a single-wide and a double-wide with your furniture measurements in hand. Check the doorways, storage and space around the table.',
    questions: ['Will my sofa and dining table fit with room to walk around them?', 'Which features in the display home come with the base model?', 'What does the written quote include for delivery and setup?'],
  },
  {
    id: 'land', title: 'Land-home packages', link: 'Land checklist',
    image: 'manufactured-home-small', alt: 'A landscaped manufactured home with front steps, a green lawn and a paved driveway.',
    copy: 'Start with the parcel. Driveway access, utility connections and the foundation can shape which floor plan works on your land.',
    questions: ['Can the home reach the site through my driveway and gates?', 'Who evaluates grading, drainage and utility connections?', 'Which site-work costs are included in the written package?'],
  },
  {
    id: 'rent', title: 'Rental homes', link: 'Rental checklist',
    image: 'rental-community', alt: 'Manufactured homes on individual lawns beside a community pond.',
    copy: 'Look beyond the number of bedrooms. Ask how the lease handles the lot, utilities, parking and everyday maintenance.',
    questions: ['What does the rent cover, including the lot and utilities?', 'Who handles lawn care and maintenance requests?', 'What are the lease term, move-in costs and parking rules?'],
  },
]

export default function Page() {
  return (
    <GarzaDemo kind="homes">
      <section className="gh-hero" aria-labelledby="hero-title">
        <div className="gh-hero-image">
          <picture>
            <source media="(max-width: 719px)" srcSet={`${imagePath}/georgia-porch-small.webp`} />
            {/* eslint-disable-next-line @next/next/no-img-element -- Art-directed local crops for phones and wider screens. */}
            <img src={`${imagePath}/georgia-porch.webp`} width={1520} height={855} alt="Concept exterior of a green double-wide with a shaded front porch, brick skirting and a gravel drive under Georgia pines." fetchPriority="high" loading="eager" />
          </picture>
          <span className="gh-image-note">AI concept exterior</span>
        </div>
        <div className="garza-wrap gh-hero-copy">
          <p className="gh-location"><Icon name="pin" />Milledgeville, Georgia</p>
          <h1 id="hero-title">Find your <span>floor plan.</span></h1>
          <p>Step inside manufactured homes, compare layouts, and explore options for your land or your next rental.</p>
          <div className="garza-actions">
            <a className="garza-button" href="#inventory">Browse floor plans<Icon name="arrow" /></a>
            <a className="garza-text-link" href="#services">Home options</a>
          </div>
        </div>
      </section>
      <GarzaHomeShowroom />
      <section className="garza-band gh-paths" id="services" aria-labelledby="options-title">
        <div className="garza-section garza-wrap">
          <h2 id="options-title">Buying, land &amp; rentals</h2>
          <div className="garza-grid">
            {paths.map(path => (
              <article key={path.id} className="gh-path">
                <Image unoptimized src={`${imagePath}/${path.image}.webp`} alt={path.alt} width={760} height={475} />
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.copy}</p>
                  <a href={`#visit-${path.id}`}>{path.link}<Icon name="arrow" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="garza-section garza-wrap gh-visit" id="contact" aria-labelledby="visit-title">
        <div className="gh-visit-intro">
          <h2 id="visit-title">Plan your visit</h2>
          <p>Pick the questions you want to bring to a dealer. Your checklist stays on this page.</p>
          <figure>
            <Image unoptimized src={`${imagePath}/georgia-display.webp`} alt="Visitors walking among manufactured display homes at the Georgia National Fair." width={760} height={500} />
            <figcaption>Manufactured-home display in Perry, Georgia</figcaption>
          </figure>
        </div>
        <div className="gh-checklists">
          {paths.map(path => (
            <details key={path.id}>
              <summary>{path.link}<Icon name="chevron" /></summary>
              <ul id={`visit-${path.id}`}>
                {path.questions.map(question => <li key={question}><label><input type="checkbox" /><span>{question}</span></label></li>)}
              </ul>
            </details>
          ))}
        </div>
      </section>
    </GarzaDemo>
  )
}
