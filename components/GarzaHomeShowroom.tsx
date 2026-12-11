'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

const imagePath = '/images/garza-demo'
const models = [
  {
    id: 'mckenna', name: 'McKenna', maker: 'Champion Homes', type: 'Double-wide',
    beds: 3, baths: 2, area: 1930, image: 'mckenna-tour.webp',
    alt: 'The entry opens onto the McKenna living room, with a fireplace and wide windows.',
    layout: 'A covered porch leads into the living room. A kitchen island gives you room to cook while talking with someone at the counter.',
    modelUrl: 'https://www.championhomes.com/models/mckenna',
    tour: 'https://my.matterport.com/show/?m=5oLqtYmCyGA',
  },
  {
    id: 'westfield', name: 'Westfield Classic', maker: 'Cavco Homes', type: 'Single-wide',
    beds: 3, baths: 2, area: 902, image: 'westfield-plan.webp',
    alt: 'Westfield Classic 14663I floor plan, with the main bedroom at the left end, kitchen and living room in the middle, and two bedrooms at the right.',
    layout: 'The kitchen opens into the living room. The main bedroom and bath sit at one end of this single-wide, with two bedrooms at the other.',
    modelUrl: 'https://www.cavcohomes.com/our-retailers/us/ga/milledgeville/garza-mobile-home-sales/display-homes/cav260ga25-71154a-westfield-classic',
    tour: '',
  },
  {
    id: 'quail-ridge', name: 'Quail Ridge', maker: 'Live Oak Homes', type: 'Double-wide',
    beds: 4, baths: 3.5, area: 2254, image: 'quail-ridge-tour.webp',
    alt: 'A bright living room inside the Quail Ridge, with sofas facing each other around a coffee table.',
    layout: 'A separate family room gives the household two places to gather. Four bedrooms and a half bath for guests make this the largest of the three examples.',
    modelUrl: 'https://liveoakmanufacturedhomes.com/project/quail-ridge/',
    tour: 'https://my.matterport.com/show/?m=bRHSgnm9UZK',
  },
]
const bySize = [...models].sort((a, b) => a.area - b.area)
const areaFormat = new Intl.NumberFormat('en-US')

function MediaIcon({ tour }: { tour: boolean }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      {tour ? <path d="m8 4 12 8-12 8Z" fill="currentColor" stroke="none" /> : <><path d="M3 4h18v16H3zM3 12h8V4m0 8v8m0-12h10" /></>}
    </svg>
  )
}

export function GarzaHomeShowroom() {
  const [selected, setSelected] = useState(0)
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const [shareUrl, setShareUrl] = useState('')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const model = models[selected]

  useEffect(() => {
    function readModelLink() {
      const index = models.findIndex(item => location.hash === `#plan-${item.id}`)
      if (index !== -1) {
        setSelected(index)
        setShareStatus('idle')
        document.getElementById('inventory')?.scrollIntoView({ behavior: 'instant' })
      }
    }
    readModelLink()
    window.addEventListener('hashchange', readModelLink)
    return () => window.removeEventListener('hashchange', readModelLink)
  }, [])

  function choose(index: number) {
    setSelected(index)
    setShareStatus('idle')
    history.replaceState(history.state, '', `#plan-${models[index].id}`)
  }

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % models.length, ArrowLeft: (index + models.length - 1) % models.length,
      Home: 0, End: models.length - 1,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    choose(next)
    tabs.current[next]?.focus()
  }

  async function copyPlanLink() {
    const url = new URL(window.location.href)
    url.hash = `plan-${model.id}`
    try {
      await navigator.clipboard.writeText(url.href)
      setShareStatus('copied')
    } catch {
      setShareUrl(url.href)
      setShareStatus('manual')
    }
  }

  return (
    <section className="gh-showroom garza-section garza-wrap" id="inventory" aria-labelledby="plans-title">
      <h2 id="plans-title">Floor plan showroom</h2>
      <p className="garza-intro">Explore three manufacturer models. These examples show layout options. Check with the dealer for current availability.</p>
      <div role="tablist" aria-label="Choose a floor plan" className="gh-tabs">
        {models.map((item, index) => (
          <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-selected={selected === index}
            aria-controls="model-view" tabIndex={selected === index ? 0 : -1}
            ref={element => { tabs.current[index] = element }} onClick={() => choose(index)} onKeyDown={event => navigateTabs(event, index)}>
            {item.name}
          </button>
        ))}
      </div>
      <article id="model-view" role="tabpanel" aria-labelledby={`tab-${model.id}`} className="gh-model" tabIndex={0}>
        <a key={model.image} className={`gh-model-media${model.tour ? '' : ' gh-plan-media'}`}
          href={model.tour || `${imagePath}/${model.image}`} target="_blank" rel="noreferrer"
          aria-label={`${model.tour ? 'Open the 3D tour' : 'Open the full floor plan'} for ${model.name} in a new tab`}>
          <Image unoptimized src={`${imagePath}/${model.image}`} fill sizes="(max-width: 719px) 100vw, 60vw" alt={model.alt} />
          <span className="gh-media-action"><MediaIcon tour={Boolean(model.tour)} />{model.tour ? 'Start 3D tour' : 'Open floor plan'}</span>
        </a>
        <div className="gh-model-copy">
          <p className="gh-maker">{model.maker} <span aria-hidden="true">/</span> {model.type}</p>
          <h3>{model.name}</h3>
          <dl className="gh-specs">
            <div><dt>Beds</dt><dd>{model.beds}</dd></div>
            <div><dt>Baths</dt><dd>{model.baths}</dd></div>
            <div><dt>Sq ft</dt><dd>{areaFormat.format(model.area)}</dd></div>
          </dl>
          <p>{model.layout}</p>
          <div className="gh-model-links">
            <a href={model.modelUrl} target="_blank" rel="noreferrer">Builder details<span aria-hidden="true"> ↗</span><span className="sr-only"> for {model.name}, opens in a new tab</span></a>
            <button type="button" onClick={copyPlanLink}>Copy plan link</button>
          </div>
          <span className="gh-copy-feedback" role="status">{shareStatus === 'copied' ? 'Plan link copied.' : shareStatus === 'manual' ? 'Select the link below to copy it.' : ''}</span>
          {shareStatus === 'manual' && <input type="url" aria-label={`Share link for ${model.name}`} value={shareUrl} readOnly onFocus={event => event.target.select()} />}
        </div>
      </article>
      <details className="gh-compare">
        <summary>Compare all three floor plans<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 9 7 7 7-7" /></svg></summary>
        <table>
          <caption className="sr-only">Manufacturer example floor plans by size, bedrooms and bathrooms</caption>
          <thead><tr><th scope="col">Floor plan</th><th scope="col">Beds</th><th scope="col">Baths</th><th scope="col">Sq ft</th></tr></thead>
          <tbody>{bySize.map(item =>
            <tr key={item.id}><th scope="row">{item.name}<small>{item.type}</small></th><td>{item.beds}</td><td>{item.baths}</td><td>{areaFormat.format(item.area)}</td></tr>
          )}</tbody>
        </table>
      </details>
    </section>
  )
}
