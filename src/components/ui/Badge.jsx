export function Badge({ children, tone = 'brand', className = '' }) {
  const tones = {
    brand: 'bg-brand-500/15 text-brand-800 ring-brand-500/20',
    slate: 'bg-surface-200/80 text-surface-800 ring-surface-300/60',
    dark: 'bg-surface-900 text-white ring-surface-900/20',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ring-inset ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
