export function Badge({ children, tone = 'brand', className = '' }) {
  const tones = {
    brand: 'bg-brand-500/12 text-brand-800 ring-brand-500/25',
    slate: 'bg-surface-200/90 text-surface-900 ring-surface-300/80',
    dark: 'bg-surface-900 text-surface-50 ring-surface-900/30',
    gold: 'bg-accent-500/18 text-accent-600 ring-accent-500/35',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] ring-1 ring-inset ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
