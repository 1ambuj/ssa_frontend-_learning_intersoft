const variants = {
  primary:
    'bg-primary-600 text-white hover:bg-primary-500 disabled:bg-primary-600/50',
  secondary:
    'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 disabled:bg-slate-50',
  ghost:
    'bg-transparent text-slate-600 hover:bg-slate-100 disabled:text-slate-400',
  soft:
    'bg-white text-primary-600 hover:bg-primary-50 disabled:bg-white/70',
}

const sizes = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
