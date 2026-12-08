import React from 'react'
import { CheckCircle2, Quote, Star } from 'lucide-react'
import { REVIEWS } from '../data/siteData'

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.86-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.22 7.22 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.63H1.29A11.99 11.99 0 0 0 0 12c0 1.93.46 3.76 1.29 5.37l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.63l3.98 3.09c.95-2.85 3.6-4.97 6.73-4.97z"
      />
    </svg>
  )
}

/**
 * Live Google Reviews Widget Container.
 * Drop a third-party Google Place widget script/iframe into `#google-reviews-live-embed`
 * while displaying Wake County verified social proof seamlessly.
 */
export default function GoogleReviewsWidget({ limit = 4 }) {
  const displayed = REVIEWS.slice(0, limit)

  return (
    <div id="google-reviews-live-embed" className="space-y-6">
      {/* Widget Summary Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-200">
            <GoogleMark />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold text-slate-900">
                Google Customer Reviews
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                Verified Local Pros
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-mono text-base font-bold text-slate-900">5.0</span>
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs text-slate-500">
                Wake County Homeowners &amp; Realtors
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-mono font-semibold text-slate-600 self-start sm:self-auto">
          Raleigh &bull; Wake Forest &bull; Apex &bull; Knightdale
        </span>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {displayed.map((rev) => (
          <article
            key={rev.id}
            className={`relative rounded-2xl p-6 transition-shadow hover:shadow-md ${
              rev.featured
                ? 'border-2 border-emerald-500/60 bg-emerald-50/30 shadow-xs'
                : 'border border-slate-200 bg-white shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(rev.rating)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                {rev.service}
              </span>
            </div>

            <blockquote className="relative text-slate-800 text-base font-medium leading-relaxed">
              <Quote className="h-5 w-5 text-emerald-500/40 mb-1.5" />
              &ldquo;{rev.quote}&rdquo;
            </blockquote>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-900">{rev.author}</p>
                <p className="text-slate-500">{rev.location}</p>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <GoogleMark />
                <span>{rev.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
