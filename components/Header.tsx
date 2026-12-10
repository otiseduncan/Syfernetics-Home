'use client'

import Link from 'next/link'
import { useState } from 'react'
import { topLevelPages } from '@/lib/siteConfig'
import { getButtonClassName } from '@/components/ButtonLink'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-3 leading-tight">
          <img src="/images/brand/emblem.png" alt="" width="48" height="48" className="shrink-0 rounded-lg"/>
          <span>
            <span className="block text-lg font-extrabold tracking-tight text-fg sm:text-xl">Syfernetics</span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-muted">AI · Software · Web</span>
          </span>
        </Link>

        <button
          className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-semibold text-fg lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-controls="mobile-navigation"
          aria-expanded={open}
        >
          Menu
        </button>

        <div className="hidden items-center gap-4 lg:gap-6 lg:flex">
          {topLevelPages.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-muted transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`${getButtonClassName('secondary')} px-4 py-2 text-sm`}
          >
            Request a free review
          </Link>
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="max-h-[calc(100dvh-80px)] overflow-auto border-t border-white/10 bg-bg2 px-6 py-4 lg:hidden">
          <div className="mx-auto grid max-w-6xl gap-3">
            {topLevelPages.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg border border-white/10 bg-card/60 px-4 py-3 text-sm font-semibold text-muted transition hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`${getButtonClassName('secondary')} justify-center px-4 py-3 text-sm`}
              onClick={() => setOpen(false)}
            >
              Request a free review
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
