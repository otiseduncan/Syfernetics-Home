export function Icon({ name }: { name: 'arrow' | 'chevron' | 'pin' | 'external' | 'link' | 'expand' | 'back' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {name === 'arrow' && <path d="M4 12h15m-6-6 6 6-6 6" />}
      {name === 'back' && <path d="M20 12H5m6 6-6-6 6-6" />}
      {name === 'chevron' && <path d="m6 9 6 6 6-6" />}
      {name === 'pin' && <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>}
      {name === 'external' && <path d="M7 17 18 6M8 6h10v10" />}
      {name === 'link' && <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></>}
      {name === 'expand' && <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />}
    </svg>
  )
}
