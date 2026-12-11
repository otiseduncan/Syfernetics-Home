import Image from 'next/image'
import Link from 'next/link'
import { GarzaDemo, garzaMetadata, Icon } from '@/components/GarzaDemo'
import { AutoVisit } from './AutoVisit'
import { photoPath, vehiclePath, vehicles } from './vehicles'
import type { Vehicle } from './vehicles'
import './auto.css'

export const metadata = garzaMetadata('auto')

const comparison: { label: string; value: (vehicle: Vehicle) => string | number }[] = [
  { label: 'Body style', value: vehicle => vehicle.style },
  { label: 'Seats', value: vehicle => vehicle.seats },
  { label: 'Engine', value: vehicle => vehicle.engine },
  { label: 'Load through', value: vehicle => vehicle.cargoAccess },
  { label: 'Cargo space', value: vehicle => vehicle.cargo },
]

export default function Page() {
  return (
    <GarzaDemo kind="auto">
      <section className="ga-hero" aria-labelledby="auto-title">
        <div className="ga-hero-image">
          <picture>
            <source media="(max-width: 719px)" srcSet={`${photoPath}/georgia-vehicle-lot-small.webp`} />
            {/* eslint-disable-next-line @next/next/no-img-element -- The phone and desktop use pre-sized local crops. */}
            <img src={`${photoPath}/georgia-vehicle-lot.webp`} alt="Concept scene of a red pickup, silver sedan and gray SUV on a pine-lined vehicle lot at dusk." width={1520} height={760} fetchPriority="high" loading="eager" />
          </picture>
          <span className="ga-image-note">AI concept lot scene</span>
        </div>
        <div className="garza-wrap ga-hero-copy">
          <p className="ga-location"><Icon name="pin" />Milledgeville, Georgia</p>
          <h1 id="auto-title">Used cars,<br />trucks &amp; <em>SUVs.</em></h1>
          <p>See front and rear photos, compare cargo space, and plan what to try on your test drive.</p>
          <div className="garza-actions">
            <a className="garza-button" href="#inventory">Browse vehicles<Icon name="arrow" /></a>
            <a className="garza-text-link" href="#services">Compare vehicles</a>
          </div>
        </div>
      </section>
      <section className="garza-section garza-wrap ga-showroom" id="inventory" aria-labelledby="showroom-title">
        <h2 id="showroom-title">Vehicle showroom</h2>
        <p className="garza-intro">Explore three model-year examples. Open a vehicle for its photo gallery, factory specifications and test-drive checklist.</p>
        <div className="ga-cards">
          {vehicles.map(vehicle => (
            <article key={vehicle.id} className="ga-card">
              <Link href={vehiclePath(vehicle)} prefetch={false} aria-label={`Explore the ${vehicle.year} ${vehicle.name} ${vehicle.trim}`}>
                <div className="ga-card-photo">
                  <Image unoptimized src={`${photoPath}/showroom-${vehicle.id}-card.webp`} alt={vehicle.photoAlt.front} width={640} height={384} />
                  <span>{vehicle.style}</span>
                </div>
                <div className="ga-card-copy">
                  <p className="ga-kicker">{vehicle.year} <span aria-hidden="true">/</span> {vehicle.trim}</p>
                  <h3>{vehicle.name}</h3>
                  <p>{vehicle.engine} <span aria-hidden="true">·</span> {vehicle.seats} seats</p>
                  <span className="ga-card-action">Explore vehicle<Icon name="arrow" /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="ga-compare-band" id="services" aria-labelledby="compare-title">
        <div className="garza-wrap garza-section">
          <h2 id="compare-title">Compare the vehicles</h2>
          <p className="garza-intro">All three seat five. The differences show up when you load the trunk, bed or cargo area.</p>
          <table className="ga-compare">
            <caption className="sr-only">U.S. manufacturer specifications for the three illustrative vehicles</caption>
            <thead><tr><th scope="col">Feature</th>{vehicles.map(vehicle => <th scope="col" key={vehicle.id}><Link prefetch={false} href={vehiclePath(vehicle)}>{vehicle.shortName}</Link><small>{vehicle.year}</small></th>)}</tr></thead>
            <tbody>{comparison.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{vehicles.map(vehicle => <td key={vehicle.id}>{row.value(vehicle)}</td>)}</tr>)}</tbody>
          </table>
          <p className="ga-source-note">U.S. model-year specifications. Check the equipment and configuration on the vehicle you visit.</p>
        </div>
      </section>
      <AutoVisit />
    </GarzaDemo>
  )
}
