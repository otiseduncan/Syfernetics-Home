'use client'

import { useEffect, useRef, useState } from 'react'

export default function CyraHeroMotion() {
  const [enabled, setEnabled] = useState(false)
  const [paused, setPaused] = useState(true)
  const player = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const motion = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const update = () => setEnabled(motion.matches)
    update()
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [])
  if (!enabled) return null
  return (
    <>
      <video
        ref={player}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_43%]"
        autoPlay muted playsInline loop preload="none"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        style={{ maskImage: 'linear-gradient(to right, transparent, black 20%, black 84%, transparent)' }}
      >
        <source src="/videos/cyra-production-loop.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={async () => {
          const video = player.current
          if (!video) return
          if (!video.paused) { video.pause(); return }
          try { await video.play() } catch { setPaused(true) }
        }}
        className="absolute right-4 top-4 z-10 rounded-full border border-cyan-200/40 bg-[#03070d]/90 px-3 py-2 text-xs font-medium text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
      >
        {paused ? 'Play background' : 'Pause background'}
      </button>
    </>
  )
}