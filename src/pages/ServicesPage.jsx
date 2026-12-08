import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Home, MapPin, Phone } from 'lucide-react'
import PricingGuide from '../components/PricingGuide'
import { SepticSystemDiagram } from '../components/SepticSystemDiagram'
import { BUSINESS_INFO, SERVICES_LIST } from '../data/siteData'

export default function ServicesPage() {
  const [bedrooms, setBedrooms] = useState(3)

  const estimatedTank = bedrooms <= 3 ? '1,000 Gallon Tank' : '1,500 Gallon Tank'
  const estimatedPrice = bedrooms <= 3 ? '$350 - $450' : '$450 - $570'
  const estimatedFreq = bedrooms <= 3 ? 'Every 3 Years' : 'Every 3 - 5 Years'

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 bg-dispatch-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            Pricing &amp; Services
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-white">
            Septic Pumping &amp; Emergency Services
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-300">
            Honest, upfront pricing for 1,000 and 1,500 gallon residential tanks across Raleigh and
            Wake County — backed by 24/7 emergency dispatch.
          </p>
        </div>
      </section>

      {/* Main Pricing Guide */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <PricingGuide />

          {/* Interactive Tank Size Estimator */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <Home className="h-3.5 w-3.5" />
                  Quick Home Estimator
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Not Sure What Size Septic Tank You Have?
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  In North Carolina, Wake County permits generally size septic tanks based on the
                  number of bedrooms in your home. Select your bedroom count to see your likely
                  tier:
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {[2, 3, 4, 5].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setBedrooms(count)}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${
                        bedrooms === count
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {count} {count === 5 ? '+ Bedrooms' : 'Bedrooms'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-navy-900 text-white p-6 space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                    Estimated Wake County Match ({bedrooms} Bedrooms)
                  </p>
                  <p className="text-2xl font-extrabold">{estimatedTank}</p>
                  <div className="flex flex-wrap items-baseline gap-4 border-t border-white/10 pt-3">
                    <div>
                      <p className="text-xs text-slate-400">Estimated Price Range</p>
                      <p className="font-mono text-xl font-bold text-amber-400">{estimatedPrice}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Recommended Cleanout</p>
                      <p className="font-mono text-base font-bold text-emerald-300">
                        {estimatedFreq}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full Services Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES_LIST.map((srv) => (
              <div
                key={srv.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    {srv.tag}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{srv.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{srv.summary}</p>
                <ul className="space-y-2 pt-1">
                  {srv.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <SepticSystemDiagram />

          {/* Wake County Service Cities */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <MapPin className="h-3.5 w-3.5" />
                Local Fleet Coverage
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Dispatching Across All of Wake County
              </h3>
              <p className="text-sm text-slate-600">
                {BUSINESS_INFO.serviceAreas.join(' • ')}
              </p>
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
                to="/contact"
                className="inline-flex items-center rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white hover:bg-navy-800 transition-colors"
              >
                Request Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
