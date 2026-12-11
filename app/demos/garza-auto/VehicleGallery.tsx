'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Icon } from '@/components/GarzaIcon'
import { photoPath, vehicleImage } from './vehicles'
import type { Vehicle, View } from './vehicles'

export function VehicleGallery({ vehicle }: { vehicle: Vehicle }) {
  const [view, setView] = useState<View>('front')
  const photo = vehicleImage(vehicle, view)
  return (
    <div className="ga-gallery">
      <a className="ga-gallery-photo" href={photo} target="_blank" rel="noreferrer" aria-label={`Open full-size ${view} photo of the ${vehicle.name} in a new tab`}>
        <Image unoptimized src={photo} width={1180} height={720} alt={vehicle.photoAlt[view]} priority={view === 'front'} />
        <span className="ga-expand"><Icon name="expand" /></span>
      </a>
      <div role="group" aria-label="Photo angle" className="ga-angles">
        {(['front', 'rear'] as const).map(angle => (
          <button type="button" key={angle} aria-pressed={view === angle} onClick={() => setView(angle)}>
            <Image unoptimized src={`${photoPath}/showroom-${vehicle.id}-${angle}-thumb.webp`} width={68} height={40} alt="" />
            {angle === 'front' ? 'Front view' : 'Rear view'}
          </button>
        ))}
      </div>
    </div>
  )
}

export function CopyVehicleLink({ path, name }: { path: string; name: string }) {
  const [feedback, setFeedback] = useState<'idle' | 'copied' | 'manual'>('idle')
  const [address, setAddress] = useState('')

  async function copy() {
    const url = new URL(path, window.location.origin).href
    try {
      await navigator.clipboard.writeText(url)
      setFeedback('copied')
    } catch {
      setAddress(url)
      setFeedback('manual')
    }
  }
  return (
    <div className="ga-share">
      <button type="button" onClick={copy}><Icon name="link" />Copy vehicle link</button>
      <span role="status">{feedback === 'copied' ? `${name} link copied.` : feedback === 'manual' ? 'Select this link to copy it.' : ''}</span>
      {feedback === 'manual' && <input aria-label={`Share link for the ${name}`} type="url" value={address} readOnly onFocus={event => event.target.select()} />}
    </div>
  )
}
