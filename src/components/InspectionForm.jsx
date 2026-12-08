import React, { useState } from 'react'
import { Calendar, CheckCircle2, FileCheck2, MapPin, Phone, ShieldAlert, User } from 'lucide-react'
import { saveLeadToDatabase } from '../utils/leadDatabase'
import { BUSINESS_INFO } from '../data/siteData'

const INITIAL_FORM = {
  contactName: '',
  role: 'Realtor',
  phone: '',
  email: '',
  propertyAddress: '',
  closingDate: '',
  lidExposed: 'Unknown',
  accessNotes: '',
}

export default function InspectionForm({ compact = false }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submittedRecord, setSubmittedRecord] = useState(null)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.contactName.trim()) next.contactName = 'Please enter a contact name.'
    if (!form.phone.trim()) next.phone = 'Phone number is required.'
    if (!form.email.trim() || !form.email.includes('@'))
      next.email = 'Please enter a valid email address.'
    if (!form.propertyAddress.trim())
      next.propertyAddress = 'Property address in Wake County is required.'
    if (!form.closingDate) next.closingDate = 'Please select your closing date or deadline.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const record = saveLeadToDatabase('Real Estate Inspection', {
      name: `${form.contactName.trim()} (${form.role})`,
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.propertyAddress.trim(),
      closingDate: form.closingDate,
      lidExposed: form.lidExposed,
      notes: form.accessNotes.trim() || 'No extra gate/access notes',
    })

    setSubmittedRecord(record)
    setForm(INITIAL_FORM)
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <FileCheck2 className="h-3.5 w-3.5" />
            Real Estate Transfer Verification
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            Trusted Real Estate Transfer Inspections
          </h2>

          <p className="text-slate-600 text-base leading-relaxed">
            Fast web verification for realtors, buyers, and sellers. Don&apos;t let a septic
            issue delay your closing.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <Calendar className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-900">Priority Closing Scheduling</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  We prioritize active Wake County due-diligence &amp; closing deadlines.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <MapPin className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-900">Lid Locating Available</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Tank lid buried or unknown? Let us know below and our crew brings locating gear.
                </p>
              </div>
            </div>

            {!compact && (
              <div className="flex items-start gap-3 rounded-2xl bg-amber-50/80 p-3.5 border border-amber-200/70">
                <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Closing Within 48 Hours?</p>
                  <p className="text-xs text-slate-700 mt-0.5">
                    Submit this form and call{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-mono font-bold text-slate-900 underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>{' '}
                    for immediate rush assignment.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          {submittedRecord ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shrink-0">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                    Request ID: {submittedRecord.id}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    Inspection Request Received!
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                Thank you, <span className="font-semibold">{submittedRecord.name}</span>. Your
                real estate inspection for{' '}
                <span className="font-semibold">{submittedRecord.address}</span> (Deadline:{' '}
                <span className="font-mono font-semibold">{submittedRecord.closingDate}</span>) has
                been logged in our central dispatch database.
              </p>

              <div className="rounded-xl bg-white/90 border border-emerald-200 p-4 text-xs text-slate-600 space-y-1">
                <p>
                  <span className="font-semibold text-slate-800">Tank Lid Exposed:</span>{' '}
                  {submittedRecord.lidExposed}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Contact:</span>{' '}
                  {submittedRecord.phone} &bull; {submittedRecord.email}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Database Status:</span>{' '}
                  <span className="text-emerald-700 font-semibold">{submittedRecord.status}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
                >
                  Book Another Inspection
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <Phone className="h-4 w-4 text-emerald-600" />
                  Call Dispatch: {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Role Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  I am a (Realtor / Buyer / Seller)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Realtor', 'Buyer', 'Seller'].map((roleOption) => {
                    const active = form.role === roleOption
                    return (
                      <button
                        key={roleOption}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, role: roleOption }))}
                        className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                          active
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {roleOption}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inspection-name"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Contact Name *
                  </label>
                  <div className="relative">
                    <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="inspection-name"
                      type="text"
                      value={form.contactName}
                      onChange={handleChange('contactName')}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  {errors.contactName && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.contactName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inspection-phone"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="inspection-phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="(919) 555-0199"
                      className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inspection-email"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="inspection-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inspection-date"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Closing Date / Deadline *
                  </label>
                  <input
                    id="inspection-date"
                    type="date"
                    value={form.closingDate}
                    onChange={handleChange('closingDate')}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.closingDate && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{errors.closingDate}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inspection-address"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Property Address (Wake County Area) *
                </label>
                <input
                  id="inspection-address"
                  type="text"
                  value={form.propertyAddress}
                  onChange={handleChange('propertyAddress')}
                  placeholder="123 Oak Ridge Ln, Wake Forest, NC 27587"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                {errors.propertyAddress && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    {errors.propertyAddress}
                  </p>
                )}
              </div>

              {/* Access Notes: Is the tank lid exposed? */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Access Notes — Is the tank lid exposed?
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2.5">
                  {['Yes', 'No', 'Unknown'].map((option) => {
                    const selected = form.lidExposed === option
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, lidExposed: option }))}
                        className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                          selected
                            ? 'border-navy-900 bg-navy-900 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
                <textarea
                  rows={2}
                  value={form.accessNotes}
                  onChange={handleChange('accessNotes')}
                  placeholder="Gate code, pets in yard, approximate tank location, or preferred inspection time..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors cursor-pointer"
              >
                Request Real Estate Septic Inspection
              </button>
              <p className="text-center text-xs text-slate-500">
                Submissions sync directly to our central customer database for rapid Wake County
                dispatch.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
