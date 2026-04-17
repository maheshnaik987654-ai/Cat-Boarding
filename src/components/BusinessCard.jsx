import { NavLink, useNavigate } from 'react-router-dom'
import { MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { Button } from './Button.jsx'
import { RatingStars } from './RatingStars.jsx'
import { Tag } from './Tag.jsx'
import { telHref, whatsappHref } from '../utils/contact.js'

export function BusinessCard({ listing, view = 'grid', onEnquire }) {
  const navigate = useNavigate()
  const isList = view === 'list'
  const hasDailyPrice =
    typeof listing.pricePerDayMin === 'number' && typeof listing.pricePerDayMax === 'number'
  const dailyPriceText = hasDailyPrice
    ? `₹${listing.pricePerDayMin}–₹${listing.pricePerDayMax}/day`
    : listing.priceLabel
  const callUrl = telHref(listing.phone)
  const waUrl = whatsappHref(listing.whatsapp || listing.phone)

  function onCardClick(e) {
    const interactive = e.target.closest('a,button,input,select,textarea,label')
    if (interactive) return
    navigate(`/details/${listing.id}`)
  }

  return (
    <article
      className={[
        'group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition',
        'hover:-translate-y-0.5 hover:shadow-card',
        isList ? 'md:flex' : '',
      ].join(' ')}
      onClick={onCardClick}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          navigate(`/details/${listing.id}`)
        }
      }}
      aria-label={`Open details for ${listing.name}`}
    >
      <div className={isList ? 'md:w-64' : ''}>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <img
            src={listing.images?.[0]}
            alt={listing.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 backdrop-blur">
            {dailyPriceText} • {listing.distanceKm} km
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <NavLink
              to={`/details/${listing.id}`}
              className="block truncate text-base font-semibold text-slate-900 hover:underline"
            >
              {listing.name}
            </NavLink>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <RatingStars value={listing.rating} />
              <span className="font-medium text-slate-900">{listing.rating.toFixed(1)}</span>
              <span className="text-slate-400">•</span>
              <span>{listing.reviewsCount} reviews</span>
            </div>
          </div>

          <div className="hidden shrink-0 text-right text-xs text-slate-500 sm:block">
            <div className="font-medium text-slate-700">{listing.category}</div>
            <div className="mt-0.5">{listing.city}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <span className="truncate">
            {listing.area}, {listing.city}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {listing.tags?.slice(0, 4).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-1 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => callUrl && (window.location.href = callUrl)}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => waUrl && window.open(waUrl, '_blank', 'noopener,noreferrer')}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onEnquire?.(listing)}
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Enquiry
          </Button>
        </div>
      </div>
    </article>
  )
}

