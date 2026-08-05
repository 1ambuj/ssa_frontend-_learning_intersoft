import { Link } from 'react-router-dom'
import Badge from '../common/Badge'
import Button from '../common/Button'
import Icon from '../common/Icon'

export default function HeroBanner({ badge, title, description, ctaLabel, ctaPath }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-violet-600 to-indigo-600 px-6 py-8 text-white shadow-sm sm:px-8">
      <div className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-sky-300/20 blur-2xl" />

      <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-xl">
          <Badge tone="slate" className="!bg-white/15 !text-white">
            {badge}
          </Badge>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-indigo-100 sm:text-base">
            {description}
          </p>
          <div className="mt-6">
            <Link to={ctaPath}>
              <Button variant="soft" size="md">
                {ctaLabel}
                <Icon name="arrowRight" size="sm" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="hidden justify-end lg:flex">
          <div className="w-full max-w-xs rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
            <div className="rounded-xl bg-slate-900/40 p-3">
              <div className="mb-3 flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400/40 to-violet-500/40">
                <Icon name="play" size="lg" className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
