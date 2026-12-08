import React, { useState } from 'react'
import { CheckCircle2, Clock, Database, MapPin, Phone } from 'lucide-react'
import { FacebookIcon } from '../components/SocialIcons'
import { BUSINESS_INFO } from '../data/siteData'
import { saveLeadToDatabase } from '../utils/leadDatabase'

export default function ContactPage({ onOpenLeadViewer }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    serviceType: 'Routine Tank Pumping (1,000–1,500 Gal)',
    message: '',
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please provide your name and phone number so dispatch can reach you.')
      return
    }
    setError('')
    const rec = saveLeadToDatabase('Service Request', {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim() || 'Wake County, NC',
      notes: `${form.serviceType}${form.message ? ` — ${form.message.trim()}` : ''}`,
    })
    setSubmitted(rec)
    setForm({
      name: '',
      phone: '',
      email: '',
      address: '',
      serviceType: 'Routine Tank Pumping (1,000–1,500 Gal)',
      message: '',
    })
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-navy-900 text-white py-14 sm:py-16 bg-dispatch-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Phone className="h-3.5 w-3.5" />
            24/7 Dispatch &amp; Non-Urgent Scheduling
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-white">
            Contact J&amp;J Septic Services
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-300">
            Immediate emergency dispatch across Raleigh &amp; Wake County, or schedule a routine
            pumping appointment online.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-navy-900 text-white p-6 sm:p-7 space-y-5 shadow-md">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                Experiencing a Backup Right Now?
              </div>
              <h2 className="text-2xl font-extrabold">Call Our 24/7 Emergency Line</h2>
              <p className="text-sm text-slate-300">
                Don&apos;t wait for an email reply if your yard is flooding or drains are backing
                up. Call directly for immediate truck dispatch.
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-5 py-3.5 text-base font-extrabold text-slate-950 hover:bg-amber-400 transition-colors"
              >
                <Phone className="h-5 w-5" />
                Call Now: {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xs">
              <h3 className="text-lg font-extrabold text-slate-900">Office &amp; Coverage</h3>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                  <span>
                    <strong className="text-slate-900">{BUSINESS_INFO.name}</strong>
                    <br />
                    Raleigh, NC &bull; Serving all of Wake County
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
                <div className="flex items-start gap-3">
                  <FacebookIcon className="h-4 w-4 text-blue-600 shrink-0 mt-1" />
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-slate-900 hover:text-emerald-700 underline"
                  >
                    Find us on Facebook
                  </a>
                </div>
              </div>

              {onOpenLeadViewer && (
                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onOpenLeadViewer}
                    className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-600"
                  >
                    <Database className="h-4 w-4" />
                    Inspect Central Lead Database Log &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Non-Urgent Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-xs font-mono font-bold text-emerald-800">
                        Reference: {submitted.id}
                      </p>
                      <h2 className="text-xl font-extrabold text-slate-900">
                        Service Request Confirmed
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700">
                    Thank you, <span className="font-semibold">{submitted.name}</span>. Your
                    request has been synced to our central dispatch database and our team will
                    follow up at <span className="font-mono font-semibold">{submitted.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      Schedule Non-Urgent Service
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Need a routine tank pump-out, riser installation, or estimate? Send your
                      details below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="(919) 555-0190"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Service Needed
                      </label>
                      <select
                        value={form.serviceType}
                        onChange={(e) => setForm((p) => ({ ...p, serviceType: e.target.value }))}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      >
                        <option>Routine Tank Pumping (1,000–1,500 Gal)</option>
                        <option>Real Estate Transfer Inspection</option>
                        <option>Tank Locating &amp; Access Risers</option>
                        <option>Drain Field / Baffle Check</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                      Property Address (Wake County)
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                      placeholder="Street address, city, NC"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                      Additional Details
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Preferred days, tank size if known, or yard access details..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-emerald-500 transition-colors cursor-pointer"
                  >
                    Submit Service Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
