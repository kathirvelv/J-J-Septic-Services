import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react'
import { BUSINESS_INFO, SERVICES_LIST } from '../data/siteData'
import PricingGuide from '../components/PricingGuide'
import InspectionForm from '../components/InspectionForm'
import ReminderSignup from '../components/ReminderSignup'
import GoogleReviewsWidget from '../components/GoogleReviewsWidget'
import { SepticSystemDiagram } from '../components/SepticSystemDiagram'

export default function HomePage() {
  return (
    <div>
      {/* 1. 24/7 Emergency Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 text-white bg-dispatch-grid">
        {/* Ambient radial accents */}
        <div
          className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold text-amber-300">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                <span>24/7 Emergency Dispatch &bull; Wake County, NC</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08]">
                Septic Emergency?{' '}
                <span className="text-emerald-400">We are Rolling 24/7.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                Fast, reliable septic pumping, backup resolution, and urgent inspections across
                Wake County. Zero hassle, immediate response.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <Link
                  to="/inspections"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-base font-bold text-white backdrop-blur-xs hover:bg-white/15 transition-colors"
                >
                  <CalendarClock className="h-5 w-5 text-emerald-400 shrink-0" />
                  <span>Schedule Non-Urgent Service</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl bg-white/5 px-3 py-2.5 border border-white/10">
                  <p className="font-mono text-sm font-bold text-emerald-400">90 Min</p>
                  <p className="text-xs text-slate-300">Avg Emergency Dispatch</p>
                </div>
                <div className="rounded-xl bg-white/5 px-3 py-2.5 border border-white/10">
                  <p className="font-mono text-sm font-bold text-white">$350–$570</p>
                  <p className="text-xs text-slate-300">Upfront Tank Pricing</p>
                </div>
                <div className="rounded-xl bg-white/5 px-3 py-2.5 border border-white/10">
                  <p className="font-mono text-sm font-bold text-amber-400">5.0 ★</p>
                  <p className="text-xs text-slate-300">Wake County Reviews</p>
                </div>
                <div className="rounded-xl bg-white/5 px-3 py-2.5 border border-white/10">
                  <p className="font-mono text-sm font-bold text-emerald-400">12 Towns</p>
                  <p className="text-xs text-slate-300">Full County Coverage</p>
                </div>
              </div>
            </div>

            {/* Right Live Dispatch Fleet Telemetry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-navy-800/80 backdrop-blur-md p-6 sm:p-7 shadow-2xl space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400">
                      <Truck className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                        Live Wake County Board
                      </p>
                      <h2 className="text-lg font-bold text-white">Rapid Dispatch Ready</h2>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                    ON CALL
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between rounded-xl bg-white/5 p-3.5 border border-white/10">
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                      <span className="text-slate-200 font-medium">Emergency Yard Flooding</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-amber-300">PRIORITY 1</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-white/5 p-3.5 border border-white/10">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span className="text-slate-200 font-medium">Real Estate Closing Check</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-emerald-300">SAME-WEEK</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-white/5 p-3.5 border border-white/10">
                    <div className="flex items-center gap-2.5">
                      <Wrench className="h-4 w-4 text-sky-400 shrink-0" />
                      <span className="text-slate-200 font-medium">1,000 / 1,500 Gal Pump-Out</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-200">FLAT RANGE</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-navy-950/70 p-4 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Serving Raleigh, Wake Forest, Cary, Apex &amp; Surrounding Towns</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Direct technician line — speak straight to Wake County dispatch, never a
                    national call center.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Strip */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Complete Wake County Solutions
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Built for Urgency, Routine Care &amp; Home Sales
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-600 whitespace-nowrap"
            >
              Explore All Services &amp; Pricing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 hover:bg-white hover:shadow-md transition-all"
              >
                <div>
                  <span className="inline-flex rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    {service.tag}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                </div>
                <Link
                  to={service.slug === 'inspections' ? '/inspections' : '/services'}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 hover:text-emerald-700"
                >
                  Learn More <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Real Estate Septic Inspection Booking Form */}
      <section id="real-estate-inspection" className="py-16 sm:py-20 bg-slate-50 bg-light-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InspectionForm />
        </div>
      </section>

      {/* 3. Tank Pumping Pricing Guide + Cutaway Diagram */}
      <section id="pricing" className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <PricingGuide />
          <SepticSystemDiagram />
        </div>
      </section>

      {/* 4. Maintenance Schedule Reminder Sign-Up */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ReminderSignup />
        </div>
      </section>

      {/* 5. Customer Reviews & Social Proof */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                Customer Reviews &amp; Social Proof
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
                Trusted by Wake County Homeowners
              </h2>
            </div>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-600"
            >
              Read All Reviews <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GoogleReviewsWidget limit={4} />
        </div>
      </section>
    </div>
  )
}
