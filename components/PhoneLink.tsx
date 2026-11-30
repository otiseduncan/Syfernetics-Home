'use client'

export default function PhoneLink({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a href="tel:+14783435252" className={className} onClick={() => {
      // Best effort only: a logging failure must never delay opening the dialer.
      try {
        navigator.sendBeacon('/api/site-event')
      } catch {}
    }}>
      {children}
    </a>
  )
}
