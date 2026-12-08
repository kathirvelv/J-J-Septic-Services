import React from 'react'
import { CheckCircle2, ClipboardCheck, FileText, Phone } from 'lucide-react'
import InspectionForm from '../components/InspectionForm'
import { BUSINESS_INFO } from '../data/siteData'

const INSPECTION_STEPS = [
  {
    step: '01',
    title: 'Fast Online Scheduling',
    desc: 'Submit your property address, closing deadline, and tank lid access status in under 60 seconds.',
  },
  {
    step: '02',
    title: 'On-Site Pump & Visual Inspection',
    desc: 'We locate and open the tank, pump it down so structural walls and baffles can be properly inspected, and check drain field absorption.',
  },
  {
    step: '03',
    title: 'Closing-Ready Report',
    desc: 'Clear documentation delivered directly to the realtor, buyer, or seller — keeping your Wake County closing right on schedule.',
  },
]

export default function InspectionsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 bg-dispatch-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <ClipboardCheck className="h-3.5 w-3.5" />
              Realtors &bull; Buyers &bull; Sellers
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-white">
              Real Estate Septic Inspections
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-300">
              Fast web verification for realtors, buyers, and sellers across Wake County. Don&apos;t
              let an uninspected tank or buried lid delay your closing date.
            </p>
          </div>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-amber-400 transition-colors self-start lg:self-auto shrink-0"
          >
            <Phone className="h-4 w-4" />
            Rush Closing Line: {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </section>

      {/* Process Cards */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSPECTION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-2.5"
              >
                <span className="font-mono text-sm font-extrabold text-emerald-700">
                  STEP {item.step}
                </span>
                <h2 className="text-lg font-extrabold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                <span className="font-bold text-slate-900">What Our Report Covers:</span> Liquid
                operating level, inlet/outlet tees &amp; baffles, effluent filter condition, tank
                wall integrity, and drain field hydraulic load check.
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 whitespace-nowrap">
              <CheckCircle2 className="h-4 w-4" /> Wake County Compliant
            </span>
          </div>
        </div>
      </section>

      {/* Main Booking Form */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InspectionForm />
        </div>
      </section>
    </div>
  )
}
