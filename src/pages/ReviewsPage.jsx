import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, ShieldCheck, Star } from 'lucide-react'
import GoogleReviewsWidget from '../components/GoogleReviewsWidget'
import { BUSINESS_INFO } from '../data/siteData'

export default function ReviewsPage() {
  return (
    <div>
      <section className="bg-navy-900 text-white py-14 sm:py-16 bg-dispatch-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            5.0 Rated in Wake County
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-white">
            Customer Reviews &amp; Social Proof
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-300">
            See why Wake Forest, Raleigh, Apex, and Knightdale homeowners and realtors trust J&amp;J
            Septic Services for urgent dispatch and clean, honest pumping.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <GoogleReviewsWidget limit={4} />

          {/* Bottom Callout */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Need That Same 90-Minute Wake County Response?
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Call our 24/7 dispatch line directly or book an upcoming inspection online.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <Link
                to="/inspections"
                className="inline-flex items-center rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white hover:bg-navy-800 transition-colors"
              >
                Schedule Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
