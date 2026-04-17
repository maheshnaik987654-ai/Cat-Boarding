import { NavLink } from 'react-router-dom'
import { ArrowRight, Camera, Cat, ClipboardCheck, Shield, Wind } from 'lucide-react'
import { SearchBar } from '../components/SearchBar.jsx'
import { BusinessCard } from '../components/BusinessCard.jsx'
import { listings } from '../data/listings.js'

const quickFilters = [
  { label: 'Cat Boarding', icon: Cat, q: 'Cat Boarding' },
  { label: 'CCTV', icon: Camera, q: 'CCTV' },
  { label: 'Daily Updates', icon: ClipboardCheck, q: 'Daily Updates' },
  { label: 'Quiet Rooms', icon: Wind, q: 'Quiet Rooms' },
  { label: 'Hygiene First', icon: Shield, q: 'Hygiene First' },
]

export function HomePage() {
  const featured = [...listings].sort((a, b) => b.rating - a.rating).slice(0, 6)

  return (
    <div className="space-y-12">
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 shadow-soft sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
              Cat-only boarding directory (demo)
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Find trusted cat boarding — clean, calm, and transparent.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              We’re starting with one Bangalore location. Search by keywords, view the gallery, and send an enquiry in seconds.
            </p>

            <div className="mt-6">
              <SearchBar variant="hero" />
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
              <span className="rounded-full bg-white px-3 py-1.5 border border-slate-200">Ratings</span>
              <span className="rounded-full bg-white px-3 py-1.5 border border-slate-200">Filters</span>
              <span className="rounded-full bg-white px-3 py-1.5 border border-slate-200">Enquiry</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-sm font-semibold text-slate-900">Quick searches</div>
            <p className="mt-1 text-sm text-slate-600">
              Jump to popular filters for cat boarding.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {quickFilters.map((c) => {
                const Icon = c.icon
                const url = `/listings?city=Bangalore&q=${encodeURIComponent(c.q)}`
                return (
                  <NavLink
                    key={c.label}
                    to={url}
                    className="group rounded-2xl border border-slate-200 bg-slate-50 p-3 transition hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white border border-slate-200">
                        <Icon className="h-4 w-4 text-slate-700" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-slate-900">
                          {c.label}
                        </div>
                        <div className="text-xs text-slate-500">Explore</div>
                      </div>
                    </div>
                  </NavLink>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Featured listings
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              High-rated businesses from our demo directory.
            </p>
          </div>
          <NavLink
            to="/listings?city=Bangalore&q=Cat%20Boarding"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 hover:underline"
          >
            View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NavLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((l) => (
            <BusinessCard
              key={l.id}
              listing={l}
              view="grid"
              onEnquire={() => console.log('Enquiry from home', l.id)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

