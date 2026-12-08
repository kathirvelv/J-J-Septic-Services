import React from 'react'
import { Link } from 'react-router-dom'
import { Check, Phone, ShieldCheck } from 'lucide-react'
import { BUSINESS_INFO, PRICING_TIERS } from '../data/siteData'

export default function PricingGuide() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          Upfront Transparent Rates
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
          Tank Pumping Pricing Guide
        </h2>
        <p className="mt-2 text-base text-slate-600">
          Clear upfront pricing builds trust immediately. Here is our standard Wake County
          residential pumping baseline — zero surprise fees.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PRICING_TIERS.map((tier, idx) => (
          <div
            key={tier.id}
            className={`relative rounded-3xl p-6 sm:p-8 transition-shadow hover:shadow-md ${
              idx === 0
                ? 'border-2 border-emerald-500 bg-white shadow-sm'
                : 'border border-slate-200 bg-white shadow-sm'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                  idx === 0
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {tier.badge}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                {tier.frequency}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-extrabold text-slate-900">{tier.tankSize}</h3>
            <p className="mt-1 text-sm text-slate-600">{tier.idealFor}</p>

            <div className="mt-5 flex items-baseline gap-2 border-y border-slate-100 py-4">
              <span className="font-mono text-3xl sm:text-4xl font-extrabold text-slate-900">
                {tier.priceRange}
              </span>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                Estimated Range
              </span>
            </div>

            <ul className="mt-5 space-y-2.5">
              {tier.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-bold text-white hover:bg-navy-800 transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Book Service
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Exact Baseline Reference Table (Clean Responsive Table) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Baseline Residential Rate Summary
          </span>
          <span className="text-xs text-slate-500">Wake County Standard</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-white">
                <th className="px-5 py-3.5">Tank Size</th>
                <th className="px-5 py-3.5">Recommended Frequency</th>
                <th className="px-5 py-3.5">Estimated Pricing Range</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {PRICING_TIERS.map((tier) => (
                <tr key={tier.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-4 font-bold text-slate-900">{tier.tankSize}</td>
                  <td className="px-5 py-4 text-slate-700">{tier.frequency}</td>
                  <td className="px-5 py-4 font-mono font-bold text-emerald-700">
                    {tier.priceRange}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
