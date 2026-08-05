const toneStyles = {
  purple: 'bg-violet-50 text-violet-700',
  blue: 'bg-sky-50 text-sky-700',
  pink: 'bg-pink-50 text-pink-700',
  green: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  orange: 'bg-orange-50 text-orange-700',
  slate: 'bg-slate-100 text-slate-700',
}

export default function Badge({ children, tone = 'slate', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${toneStyles[tone] ?? toneStyles.slate} ${className}`}
    >
      {children}
    </span>
  )
}
