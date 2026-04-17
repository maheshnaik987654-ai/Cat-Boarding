import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpDown, Filter, LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import { BusinessCard } from '../components/BusinessCard.jsx'
import { EnquiryForm } from '../components/EnquiryForm.jsx'
import { Modal } from '../components/Modal.jsx'
import { Button } from '../components/Button.jsx'
import { listings as allListings } from '../data/listings.js'

function matchesQuery(listing, q) {
  if (!q) return true
  const s = q.toLowerCase()
  return (
    listing.name.toLowerCase().includes(s) ||
    listing.category.toLowerCase().includes(s) ||
    listing.area.toLowerCase().includes(s) ||
    listing.tags?.some((t) => t.toLowerCase().includes(s))
  )
}

function priceLabel(level) {
  if (level <= 1) return '₹'
  if (level === 2) return '₹₹'
  if (level === 3) return '₹₹₹'
  return '₹₹₹₹'
}

export function ListingsPage() {
  const [params] = useSearchParams()
  const city = 'Bangalore'
  const q = (params.get('q') || '').trim()

  const [minRating, setMinRating] = useState(0)
  const [maxDistance, setMaxDistance] = useState(15)
  const [minPrice, setMinPrice] = useState(1)
  const [maxPrice, setMaxPrice] = useState(4)
  const [sortBy, setSortBy] = useState('top')
  const [view, setView] = useState('grid')

  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [enquiryListing, setEnquiryListing] = useState(null)

  const results = useMemo(() => {
    if (minPrice > maxPrice) return []
    const filtered = allListings
      .filter((l) => l.city === city)
      .filter((l) => matchesQuery(l, q))
      .filter((l) => l.rating >= minRating)
      .filter((l) => l.distanceKm <= maxDistance)
      .filter((l) => l.priceLevel >= minPrice && l.priceLevel <= maxPrice)

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'near') return a.distanceKm - b.distanceKm
      if (b.rating !== a.rating) return b.rating - a.rating
      return b.reviewsCount - a.reviewsCount
    })

    return sorted
  }, [city, q, minRating, maxDistance, minPrice, maxPrice, sortBy])

  const title = q ? `${q} in ${city}` : `Listings in ${city}`
  const subtitle = 'Single location • Cat boarding only'

  const hasAnyFilters =
    minRating !== 0 || maxDistance !== 15 || minPrice !== 1 || maxPrice !== 4

  function resetFilters() {
    setMinRating(0)
    setMaxDistance(15)
    setMinPrice(1)
    setMaxPrice(4)
  }

  function onEnquire(listing) {
    setEnquiryListing(listing)
    setEnquiryOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-medium text-slate-500">Results</div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {results.length} business found
          </p>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
            <ArrowUpDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <label className="sr-only">Sort</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent outline-none"
              aria-label="Sort results"
            >
              <option value="top">Top Rated</option>
              <option value="near">Nearest</option>
            </select>
          </div>

          <div className="inline-flex overflow-hidden rounded-xl border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setView('grid')}
              className={[
                'inline-flex items-center gap-2 px-3 py-2 text-sm transition',
                view === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50',
              ].join(' ')}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              className={[
                'inline-flex items-center gap-2 px-3 py-2 text-sm transition',
                view === 'list' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50',
              ].join(' ')}
              aria-label="List view"
            >
              <List className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-600" aria-hidden="true" />
              <div className="text-sm font-semibold text-slate-900">Filters</div>
            </div>
            {hasAnyFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                Reset
              </button>
            ) : null}
          </div>

          <div className="mt-4 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-slate-800">Minimum rating</div>
                <div className="text-xs text-slate-500">{minRating.toFixed(1)}+</div>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={0.5}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full accent-slate-900"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>0</span>
                <span>5</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-slate-800">Price range</div>
                <div className="text-xs text-slate-500">
                  {priceLabel(minPrice)} – {priceLabel(maxPrice)}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <div className="text-xs text-slate-500">Min</div>
                  <select
                    value={minPrice}
                    onChange={(e) => setMinPrice(Number(e.target.value))}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
                    aria-label="Minimum price"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {priceLabel(n)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <div className="text-xs text-slate-500">Max</div>
                  <select
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
                    aria-label="Maximum price"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {priceLabel(n)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {minPrice > maxPrice ? (
                <div className="text-xs text-rose-600">Min price cannot exceed max price.</div>
              ) : null}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-slate-800">Distance</div>
                <div className="text-xs text-slate-500">Up to {maxDistance} km</div>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="w-full accent-slate-900"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>1 km</span>
                <span>20 km</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
              <div className="flex items-center gap-2 font-medium text-slate-700">
                <Filter className="h-4 w-4" aria-hidden="true" />
                Tip
              </div>
              <div className="mt-1">
                Use the header search to change city or refine your cat-boarding keyword.
              </div>
            </div>
          </div>
        </aside>

        <section className="space-y-4">
          {minPrice > maxPrice ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              Please adjust your price range filter.
            </div>
          ) : null}

          {results.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <div className="text-base font-semibold text-slate-900">No results found</div>
              <div className="mt-1 text-sm text-slate-600">
                Try reducing filters or search a different keyword.
              </div>
              <div className="mt-4">
                <Button variant="secondary" onClick={resetFilters}>
                  Clear filters
                </Button>
              </div>
            </div>
          ) : (
            <div
              className={[
                view === 'grid'
                  ? 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'
                  : 'grid gap-4',
              ].join(' ')}
            >
              {results.map((l) => (
                <BusinessCard key={l.id} listing={l} view={view} onEnquire={onEnquire} />
              ))}
            </div>
          )}
        </section>
      </div>

      <Modal
        open={enquiryOpen}
        title={enquiryListing ? `Send an enquiry to ${enquiryListing.name}` : 'Send an enquiry'}
        onClose={() => setEnquiryOpen(false)}
      >
        <EnquiryForm context={enquiryListing?.name} />
      </Modal>
    </div>
  )
}

