import Icon from './Icon'

const toneStyles = {
  purple: {
    wrap: 'bg-violet-50 text-violet-600',
  },
  amber: {
    wrap: 'bg-amber-50 text-amber-600',
  },
  green: {
    wrap: 'bg-emerald-50 text-emerald-600',
  },
  blue: {
    wrap: 'bg-sky-50 text-sky-600',
  },
}

export default function StatCard({
  label,
  value,
  helper,
  icon,
  tone = 'purple',
  valueClassName = '',
}) {
  const styles = toneStyles[tone] ?? toneStyles.purple

  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.wrap}`}>
          <Icon name={icon} size="md" />
        </div>
        <div className="min-w-0">
          <p className="text-sm text-slate-500">{label}</p>
          <p className={`mt-1 text-xl font-semibold text-slate-900 ${valueClassName}`}>
            {value}
          </p>
          {helper ? <p className="mt-0.5 text-xs text-slate-400">{helper}</p> : null}
        </div>
      </div>
    </article>
  )
}
