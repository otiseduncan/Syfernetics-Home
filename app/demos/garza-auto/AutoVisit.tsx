'use client'

import { useState } from 'react'
import { Icon } from '@/components/GarzaIcon'
import { officialInventory, vehicles } from './vehicles'
import type { Vehicle } from './vehicles'

export function AutoVisit({ initialVehicle = vehicles[0] }: { initialVehicle?: Vehicle }) {
  const [selected, setSelected] = useState<Vehicle['id']>(initialVehicle.id)
  return (
    <section id="contact" className="garza-section garza-wrap ga-visit" aria-labelledby="drive-title">
      <div>
        <h2 id="drive-title">Plan your test drive</h2>
        <p>Choose a vehicle and mark the questions you want to take to the lot. Your checklist stays on this page.</p>
        <a className="ga-official" href={officialInventory} target="_blank" rel="noreferrer">Garza’s official inventory<Icon name="external" /><span className="sr-only"> (opens in a new tab)</span></a>
      </div>
      <div className="ga-visit-list">
        <label className="ga-select-label" htmlFor="drive-vehicle">Vehicle checklist</label>
        <select id="drive-vehicle" value={selected} onChange={event => {
          const vehicle = vehicles.find(item => item.id === event.target.value)
          if (vehicle) setSelected(vehicle.id)
        }}>
          {vehicles.map(vehicle => <option key={vehicle.id} value={vehicle.id}>{vehicle.year} {vehicle.name}</option>)}
        </select>
        {vehicles.map(vehicle => (
          <div key={vehicle.id} hidden={selected !== vehicle.id}>
            <ul>
              {['Can I see the service records for this vehicle?', ...vehicle.questions, 'What is the itemized out-the-door total?'].map(question => (
                <li key={question}><label><input type="checkbox" /><span>{question}</span></label></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
