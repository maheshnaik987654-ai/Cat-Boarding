import { Star, StarHalf } from 'lucide-react'

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

export function RatingStars({ value, className = '' }) {
  const v = clamp(Number(value) || 0, 0, 5)
  const rounded = Math.round(v * 2) / 2
  const full = Math.floor(rounded)
  const hasHalf = rounded - full === 0.5

  return (
    <div className={'flex items-center gap-1 ' + className} aria-label={`Rating ${v} out of 5`}>
      {Array.from({ length: full }).map((_, idx) => (
        <Star
          key={'f' + idx}
          className="h-4 w-4 fill-amber-400 text-amber-400"
          aria-hidden="true"
        />
      ))}
      {hasHalf ? <StarHalf className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" /> : null}
      {Array.from({ length: 5 - full - (hasHalf ? 1 : 0) }).map((_, idx) => (
        <Star key={'e' + idx} className="h-4 w-4 text-slate-300" aria-hidden="true" />
      ))}
    </div>
  )
}

