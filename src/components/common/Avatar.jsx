export default function Avatar({ initials, size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-9 w-9 text-sm',
    lg: 'h-10 w-10 text-sm',
  }

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-sky-100 font-semibold text-sky-700 ${sizes[size]} ${className}`}
      aria-hidden="true"
    >
      {initials}
    </div>
  )
}
