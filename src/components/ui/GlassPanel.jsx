export function GlassPanel({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl border border-white/40 bg-white/65 shadow-glass backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  )
}
