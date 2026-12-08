import React, { useEffect, useState } from 'react'
import { Database, Trash2, X } from 'lucide-react'
import { clearLeads, getAllLeads } from '../utils/leadDatabase'

export default function LeadDatabaseModal({ onClose }) {
  const [leads, setLeads] = useState(() => getAllLeads())

  useEffect(() => {
    const sync = () => setLeads(getAllLeads())
    window.addEventListener('jj-lead-added', sync)
    return () => window.removeEventListener('jj-lead-added', sync)
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-db-title"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between bg-navy-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Database className="h-5 w-5 text-emerald-400" />
            <div>
              <h2 id="lead-db-title" className="text-base font-bold">
                Central Customer &amp; Lead Database
              </h2>
              <p className="text-xs text-slate-300">
                Auto-populated from inspections, 3-year reminders &amp; contact forms
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close database log"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-3 bg-slate-50">
          {leads.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-sm font-semibold text-slate-800">
                No captured leads in this browser session yet.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Submit a Real Estate Inspection or 3-Year Reminder signup to see live records
                auto-populate here.
              </p>
            </div>
          ) : (
            leads.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs text-xs space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700">
                    {item.leadType}
                  </span>
                  <span className="font-mono text-slate-500">
                    {item.id} &bull; {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">{item.name}</p>
                {item.address && <p className="text-slate-600">Property: {item.address}</p>}
                {item.closingDate && (
                  <p className="text-slate-600">
                    Closing Deadline: <span className="font-mono">{item.closingDate}</span> | Lid
                    Exposed: {item.lidExposed}
                  </p>
                )}
                {item.contact && (
                  <p className="text-slate-600">
                    Reminder ({item.channel}): {item.contact} &bull; {item.tankSize}
                  </p>
                )}
                {item.phone && (
                  <p className="text-slate-600">
                    Phone: {item.phone} {item.email ? `• Email: ${item.email}` : ''}
                  </p>
                )}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-3.5">
          <button
            type="button"
            onClick={() => {
              clearLeads()
              setLeads([])
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Local Demo Records
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
