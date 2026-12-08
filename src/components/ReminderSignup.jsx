import React, { useState } from 'react'
import { BellRing, CheckCircle2, Mail, MessageSquare } from 'lucide-react'
import { saveLeadToDatabase } from '../utils/leadDatabase'

export default function ReminderSignup() {
  const [channel, setChannel] = useState('SMS')
  const [name, setName] = useState('')
  const [contactValue, setContactValue] = useState('')
  const [tankSize, setTankSize] = useState('1,000 Gallon Tank')
  const [error, setError] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!contactValue.trim()) {
      setError(
        channel === 'SMS'
          ? 'Please enter your mobile phone number for SMS reminders.'
          : 'Please enter your email address for reminders.'
      )
      return
    }
    if (channel === 'Email' && !contactValue.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    const record = saveLeadToDatabase('3-Year Maintenance Reminder', {
      name: name.trim(),
      channel,
      contact: contactValue.trim(),
      tankSize,
      cadence: 'Every 3 Years',
    })
    setConfirmation(record)
    setName('')
    setContactValue('')
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-navy-900 text-white p-6 sm:p-10 lg:p-12 shadow-lg bg-dispatch-grid">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Messaging */}
        <div className="lg:col-span-6 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <BellRing className="h-3.5 w-3.5" />
            Automated 3-Year Reminder Program
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            Save Money. Prevent Disasters. Join Our Automated Reminder Program.
          </h2>

          <p className="text-slate-300 text-base leading-relaxed">
            Sign up once, and we&apos;ll automatically notify you via Email or SMS every 3 years
            when your tank is due for a routine cleanout. Keeps your system healthy and secures
            steady home value.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2 max-w-md">
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <p className="font-mono text-lg font-bold text-emerald-400">3 Years</p>
              <p className="text-xs text-slate-300">Automatic cleanout alert</p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <p className="font-mono text-lg font-bold text-amber-400">$0 Cost</p>
              <p className="text-xs text-slate-300">Free reminder enrollment</p>
            </div>
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-white text-slate-900 p-6 sm:p-7 shadow-xl">
            {confirmation ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shrink-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-bold text-emerald-700">
                      ID: {confirmation.id}
                    </p>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      You&apos;re Enrolled in 3-Year Reminders!
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We&apos;ve registered <span className="font-semibold">{confirmation.name}</span>{' '}
                  for <span className="font-semibold">{confirmation.channel}</span> alerts at{' '}
                  <span className="font-mono font-semibold text-slate-900">
                    {confirmation.contact}
                  </span>{' '}
                  ({confirmation.tankSize}).
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
                >
                  Enroll Another Property
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Get Your Free 3-Year Cleanout Alert
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Choose Email or SMS — no spam, ever.
                  </p>
                </div>

                {/* Channel Toggle */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setChannel('SMS')
                      setContactValue('')
                      setError('')
                    }}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold transition-all ${
                      channel === 'SMS'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <MessageSquare className="h-4 w-4" />
                    SMS Text Alert
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setChannel('Email')
                      setContactValue('')
                      setError('')
                    }}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold transition-all ${
                      channel === 'Email'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    Email Reminder
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="reminder-name"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Homeowner / Property Name
                  </label>
                  <input
                    id="reminder-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Jordan Carter"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reminder-contact"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    {channel === 'SMS' ? 'Mobile Phone Number' : 'Email Address'}
                  </label>
                  <input
                    id="reminder-contact"
                    type={channel === 'SMS' ? 'tel' : 'email'}
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
                    placeholder={channel === 'SMS' ? '(919) 555-0144' : 'homeowner@example.com'}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reminder-tank"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Estimated Tank Size
                  </label>
                  <select
                    id="reminder-tank"
                    value={tankSize}
                    onChange={(e) => setTankSize(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option>1,000 Gallon Tank</option>
                    <option>1,500 Gallon Tank</option>
                    <option>Not Sure — Help Me Check</option>
                  </select>
                </div>

                {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-500 transition-colors cursor-pointer"
                >
                  Activate Free 3-Year Reminder
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
