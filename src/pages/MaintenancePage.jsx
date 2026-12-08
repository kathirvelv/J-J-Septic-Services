import React from 'react'
import { AlertTriangle, BellRing, CheckCircle2, DollarSign } from 'lucide-react'
import ReminderSignup from '../components/ReminderSignup'
import { SepticSystemDiagram } from '../components/SepticSystemDiagram'

const WARNING_SIGNS = [
  'Slow-draining sinks, showers, or gurgling plumbing fixtures',
  'Standing water or soggy green patches above the drain field',
  'Sewage odors near the yard access lid or basement drains',
  'More than 3–5 years since your last documented pump-out',
]

export default function MaintenancePage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 bg-dispatch-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <BellRing className="h-3.5 w-3.5" />
            Automated 3-Year Reminder Program
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-white">
            Protect Your Home Value &amp; Drain Field
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-300">
            Routine pumping every 3 to 5 years costs a few hundred dollars — replacing a failed
            Wake County drain field can cost over $15,000. Let us track the schedule for you.
          </p>
        </div>
      </section>

      {/* Educational Value Grid */}
      <section className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <DollarSign className="h-4 w-4" />
              Why 3-Year Cleanouts Matter
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Prevent Backups Before They Start
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              When sludge builds up past capacity, solid waste overflows from the septic tank into
              your drain field gravel trenches — clogging soil pores permanently. Joining our free
              reminder program keeps your system healthy and preserves clean maintenance records for
              future resale.
            </p>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                Signs You May Need Pumping Sooner:
              </div>
              <ul className="space-y-2">
                {WARNING_SIGNS.map((sign) => (
                  <li key={sign} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SepticSystemDiagram />
          </div>
        </div>
      </section>

      {/* Reminder Sign-up */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ReminderSignup />
        </div>
      </section>
    </div>
  )
}
