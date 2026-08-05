export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center">
      <h3 className="text-base font-semibold text-slate-800">{title}</h3>
      {description ? (
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">{description}</p>
      ) : null}
    </div>
  )
}
