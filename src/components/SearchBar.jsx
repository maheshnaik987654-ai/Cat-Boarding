import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { MapPin, Search } from 'lucide-react'

const CITIES = ['Bangalore']

export function SearchBar({ variant = 'header' }) {
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const initialCity = useMemo(() => params.get('city') || 'Bangalore', [params])
  const initialQuery = useMemo(() => params.get('q') || 'Cat Boarding', [params])

  const [city, setCity] = useState(initialCity)
  const [query, setQuery] = useState(initialQuery)

  function onSubmit(e) {
    e.preventDefault()
    const url = new URL(window.location.href)
    url.pathname = '/listings'
    url.searchParams.set('city', 'Bangalore')
    url.searchParams.set('q', query.trim())
    navigate(url.pathname + url.search)
  }

  const wrapperClass =
    variant === 'hero'
      ? 'w-full rounded-2xl bg-white shadow-soft border border-slate-200'
      : 'w-full rounded-2xl bg-white shadow-sm border border-slate-200'

  return (
    <form onSubmit={onSubmit} className={wrapperClass}>
      <div className="grid grid-cols-1 gap-2 p-2 sm:grid-cols-[220px_1fr_auto] sm:items-center">
        <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
          <MapPin className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <span className="sr-only">City</span>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-transparent outline-none"
            aria-label="Select city"
            disabled
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
          <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <span className="sr-only">Keyword</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search areas, features, or keywords (cat boarding)"
            className="w-full bg-transparent outline-none placeholder:text-slate-400"
          />
        </label>

        <button
          type="submit"
          className="h-11 rounded-xl bg-slate-900 px-5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Search
        </button>
      </div>
    </form>
  )
}

