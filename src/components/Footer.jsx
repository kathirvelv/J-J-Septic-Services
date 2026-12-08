import React from 'react'
import { Link } from 'react-router-dom'
import { Database, MapPin, Phone, ShieldCheck } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { FacebookIcon } from './SocialIcons'
import { BUSINESS_INFO } from '../data/siteData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onOpenLeadViewer }) {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" size="md" showSubtext />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              24/7 emergency septic pumping, backup resolution, real estate transfer
              inspections, and automated 3-year maintenance across Raleigh and Wake County.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <FacebookIcon className="h-4 w-4 text-blue-400" />
                Find us on Facebook
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">
                  24/7 Emergency Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-emerald-400 transition-colors">
                  Tank Pumping Pricing Guide
                </Link>
              </li>
              <li>
                <Link to="/inspections" className="hover:text-emerald-400 transition-colors">
                  Real Estate Septic Inspections
                </Link>
              </li>
              <li>
                <Link to="/maintenance" className="hover:text-emerald-400 transition-colors">
                  3-Year Reminder Program
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-emerald-400 transition-colors">
                  Wake County Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors">
                  Contact &amp; Dispatch
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Wake County Coverage
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-400">
              {BUSINESS_INFO.serviceAreas.map((town) => (
                <span key={town} className="inline-flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-emerald-400" />
                  {town}
                </span>
              ))}
            </div>
          </div>

          {/* Column 4: Direct Dispatch & Lead Sync */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Dispatch &amp; Office
            </h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_INFO.name}
                  <br />
                  {BUSINESS_INFO.city} • {BUSINESS_INFO.region}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono font-bold text-white hover:text-amber-300 transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>24/7 Emergency Rolling Fleet</span>
              </div>
            </div>

            {onOpenLeadViewer && (
              <button
                type="button"
                onClick={onOpenLeadViewer}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
              >
                <Database className="h-3.5 w-3.5" />
                View Central Lead Database Log
              </button>
            )}
          </div>
        </div>

        {/* Bottom Copyright Strip matching Word Doc Footer */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            {BUSINESS_INFO.name} | {BUSINESS_INFO.city} | Phone:{' '}
            <a href={BUSINESS_INFO.phoneHref} className="text-white font-mono hover:underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>{' '}
            |{' '}
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 hover:underline"
            >
              Find us on Facebook
            </a>
          </p>
          <p className="text-slate-500">
            &copy; {CURRENT_YEAR} J&amp;J Septic Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
