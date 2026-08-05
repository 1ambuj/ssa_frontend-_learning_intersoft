export default function ProgressBar({ value = 0, className = '' }) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-slate-200 ${className}`}>
      <div
        className="h-full rounded-full bg-primary-600 transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
