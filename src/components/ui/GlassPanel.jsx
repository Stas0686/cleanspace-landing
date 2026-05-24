export function GlassPanel({ children, className = '' }) {
  return (
    <div
      className={`card-editorial ring-1 ring-white/50 ${className}`}
    >
      {children}
    </div>
  )
}
