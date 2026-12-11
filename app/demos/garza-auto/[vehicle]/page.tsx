import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GarzaDemo, garzaMetadata, Icon } from '@/components/GarzaDemo'
import { CopyVehicleLink, VehicleGallery } from '../VehicleGallery'
import { AutoVisit } from '../AutoVisit'
import { photoPath, showroomPath, vehiclePath, vehicles } from '../vehicles'
import '../auto.css'

type PageProps = { params: Promise<{ vehicle: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return vehicles.map(vehicle => ({ vehicle: vehicle.id }))
}

async function getVehicle(props: PageProps) {
  const { vehicle: id } = await props.params
  return vehicles.find(vehicle => vehicle.id === id) ?? notFound()
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const vehicle = await getVehicle(props)
  const meta = garzaMetadata('auto')
  const title = `${vehicle.year} ${vehicle.name} ${vehicle.trim} | Garza Automotive Concept Demo`
  const description = `Explore this illustrative ${vehicle.style.toLowerCase()}, see its photos and plan a test drive in the Syfernetics concept showroom.`
  const path = vehiclePath(vehicle)
  const image = { url: `${photoPath}/showroom-${vehicle.id}-share.jpg`, width: 1200, height: 630, alt: `${vehicle.year} ${vehicle.name} model reference from the Syfernetics concept showroom.` }
  return {
    ...meta, title, description, alternates: { canonical: path },
    openGraph: { ...meta.openGraph, title, description, url: path, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default async function Page(props: PageProps) {
  const vehicle = await getVehicle(props)
  return (
    <GarzaDemo kind="auto" sectionBase={showroomPath}>
      <section className="garza-wrap ga-detail" aria-labelledby="vehicle-title">
        <div className="ga-detail-nav">
          <Link prefetch={false} href={`${showroomPath}#inventory`}><Icon name="back" />All vehicles</Link>
          <nav aria-label="Switch model">{vehicles.map(item => <Link prefetch={false} key={item.id} href={vehiclePath(item)} aria-current={item.id === vehicle.id ? 'page' : undefined}>{item.shortName}</Link>)}</nav>
        </div>
        <div className="ga-feature">
          <div className="ga-feature-heading">
            <p className="ga-kicker">{vehicle.year} <span aria-hidden="true">/</span> {vehicle.style} <span aria-hidden="true">/</span> {vehicle.trim}</p>
            <h1 id="vehicle-title">{vehicle.name}</h1>
            <p className="ga-reference">Model example for comparison</p>
          </div>
          <VehicleGallery key={vehicle.id} vehicle={vehicle} />
          <div className="ga-feature-info">
            <dl className="ga-facts">
              <div><dt>Seats</dt><dd>{vehicle.seats}</dd></div>
              <div><dt>Engine</dt><dd>{vehicle.engine}</dd></div>
              <div><dt>Cargo space</dt><dd>{vehicle.cargo}</dd></div>
            </dl>
            <p>{vehicle.description}</p>
            <div className="ga-resources">
              <a href={vehicle.cabinUrl} target="_blank" rel="noreferrer">Cabin brochure<Icon name="external" /><span className="sr-only"> for this model year (PDF, opens in a new tab)</span></a>
              <a href={vehicle.guideUrl} target="_blank" rel="noreferrer">Factory specs<Icon name="external" /><span className="sr-only"> (new tab)</span></a>
            </div>
            <div className="ga-detail-actions">
              <a className="garza-button" href="#contact">Plan a test drive<Icon name="arrow" /></a>
              <CopyVehicleLink key={vehicle.id} path={vehiclePath(vehicle)} name={vehicle.shortName} />
            </div>
          </div>
        </div>
      </section>
      <AutoVisit key={vehicle.id} initialVehicle={vehicle} />
    </GarzaDemo>
  )
}
