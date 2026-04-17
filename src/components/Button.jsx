function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function Button({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/15 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary:
      'bg-slate-900 text-white hover:bg-slate-800 shadow-sm shadow-slate-900/10',
    secondary:
      'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50',
    ghost: 'text-slate-900 hover:bg-slate-100',
    danger:
      'bg-rose-600 text-white hover:bg-rose-500 shadow-sm shadow-rose-600/15',
  }

  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-11 px-5 text-base',
  }

  return (
    <Comp
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}

