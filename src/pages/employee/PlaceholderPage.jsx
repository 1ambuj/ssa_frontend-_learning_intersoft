export default function PlaceholderPage({ title, description }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
      <p className="mt-2 max-w-xl text-sm text-slate-500">
        {description ??
          'This page is ready for the next build step. UI and API wiring will be added here.'}
      </p>
    </div>
  )
}
