import { useMemo, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { ChevronLeft, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { listings } from '../data/listings.js'
import { RatingStars } from '../components/RatingStars.jsx'
import { Tag } from '../components/Tag.jsx'
import { Button } from '../components/Button.jsx'
import { EnquiryForm } from '../components/EnquiryForm.jsx'
import { telHref, whatsappHref } from '../utils/contact.js'

function sumBreakdown(b) {
  if (!b) return 0
  return [1, 2, 3, 4, 5].reduce((acc, k) => acc + (b[k] || 0), 0)
}

export function DetailsPage() {
  const { id } = useParams()
  const listing = useMemo(() => listings.find((l) => l.id === id), [id])
  const [activeIdx, setActiveIdx] = useState(0)
  const hasDailyPrice =
    typeof listing?.pricePerDayMin === 'number' && typeof listing?.pricePerDayMax === 'number'
  const dailyPriceText = hasDailyPrice
    ? `₹${listing.pricePerDayMin}–₹${listing.pricePerDayMax}/day`
    : listing?.priceLabel
  const callUrl = listing ? telHref(listing.phone) : null
  const waUrl = listing ? whatsappHref(listing.whatsapp || listing.phone) : null

  if (!listing) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <div className="text-base font-semibold text-slate-900">Listing not found</div>
        <p className="mt-1 text-sm text-slate-600">
          The business you’re looking for doesn’t exist in the hardcoded dataset.
        </p>
        <div className="mt-4">
          <Button as={NavLink} to="/listings" variant="secondary">
            Browse listings
          </Button>
        </div>
      </div>
    )
  }

  const totalRatings = sumBreakdown(listing.ratingBreakdown)
  const gallery = listing.images || []
  const activeImage = gallery[activeIdx] || gallery[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <NavLink
          to={`/listings?city=Bangalore&q=${encodeURIComponent(listing.category)}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Back to results
        </NavLink>
        <div className="text-sm text-slate-400">/</div>
        <div className="text-sm text-slate-600">
          {listing.category} • {listing.city}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <section className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Verified profile (demo)
                  </div>
                </div>
                <h1 className="mt-3 truncate text-2xl font-semibold tracking-tight text-slate-900">
                  {listing.name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                  <RatingStars value={listing.rating} />
                  <span className="font-medium text-slate-900">{listing.rating.toFixed(1)}</span>
                  <span className="text-slate-400">•</span>
                  <span>{listing.reviewsCount} reviews</span>
                  <span className="text-slate-400">•</span>
                  <span>{dailyPriceText}</span>
                  <span className="text-slate-400">•</span>
                  <span>{listing.distanceKm} km away</span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span className="truncate">
                    {listing.address}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => callUrl && (window.location.href = callUrl)}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => waUrl && window.open(waUrl, '_blank', 'noopener,noreferrer')}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </Button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {listing.tags?.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Gallery</div>
            <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <img src={activeImage} alt={listing.name} className="h-[320px] w-full object-cover sm:h-[420px]" />
            </div>
            {gallery.length > 1 ? (
              <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={[
                      'overflow-hidden rounded-xl border bg-slate-100 transition',
                      idx === activeIdx ? 'border-slate-900' : 'border-slate-200 hover:border-slate-300',
                    ].join(' ')}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={src} alt="" className="h-20 w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">About</div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {listing.description}
            </p>
            {listing.highlights?.length ? (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {listing.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-900">Ratings breakdown</div>
                <div className="mt-1 text-sm text-slate-600">
                  Based on {totalRatings} rating entries (demo).
                </div>
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {listing.rating.toFixed(1)}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = listing.ratingBreakdown?.[stars] || 0
                const pct = totalRatings ? Math.round((count / totalRatings) * 100) : 0
                return (
                  <div key={stars} className="flex items-center gap-3 text-sm">
                    <div className="w-16 text-slate-700">{stars} star</div>
                    <div className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-slate-600">{count} ratings</div>
                        <div className="text-xs font-medium text-slate-700">{pct}%</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Send an enquiry</div>
            <p className="mt-1 text-sm text-slate-600">
              Share your requirement and we’ll log it to the console (demo).
            </p>
            <div className="mt-4">
              <EnquiryForm context={listing.name} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white shadow-sm">
            <div className="text-sm font-semibold">Quick contact</div>
            <div className="mt-2 text-sm text-slate-200">
              Phone: <span className="font-medium text-white">{listing.phone}</span>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <Button
                variant="secondary"
                className="justify-center"
                onClick={() => callUrl && (window.location.href = callUrl)}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call now
              </Button>
              <Button
                variant="secondary"
                className="justify-center"
                onClick={() => waUrl && window.open(waUrl, '_blank', 'noopener,noreferrer')}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

