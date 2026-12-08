import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Phone, ShieldCheck, X, Clock } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { BUSINESS_INFO } from '../data/siteData'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Pricing & Services' },
  { to: '/inspections', label: 'Real Estate' },
  { to: '/maintenance', label: '3-Yr Reminders' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top 24/7 Emergency Bar */}
      <div className="bg-navy-950 text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-semibold text-amber-300 uppercase tracking-wider shrink-0">
              24/7 Emergency
            </span>
            <span className="hidden sm:inline text-slate-300 truncate">
              • Rapid Pumping &amp; Backup Dispatch Across Wake County, NC
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Licensed &amp; Insured
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap"
            >
              <Phone className="h-3 w-3" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-[72px] items-center justify-between gap-2 sm:gap-4">
            {/* Logo */}
            <Link
              to="/"
              className="min-w-0 shrink sm:shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
              aria-label="J&J Septic Services Home"
            >
              <BrandLogo variant="dark" size="md" showSubtext hideSubtextOnMobile />
            </Link>

            {/* Desktop Nav Links */}
            <nav
              className="hidden xl:flex items-center gap-1.5 shrink-0"
              aria-label="Main Navigation"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Action CTAs */}
            <div className="hidden xl:flex items-center gap-2.5 shrink-0">
              <Link
                to="/inspections"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Schedule Service
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-sm hover:bg-amber-400 transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span className="font-mono">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Mobile & Tablet Right Controls */}
            <div className="flex xl:hidden items-center gap-2 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs sm:text-sm font-bold text-slate-950 shadow-xs hover:bg-amber-400 transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="sm:hidden">Call 24/7</span>
                <span className="hidden sm:inline font-mono">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="xl:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-slate-400">&rarr;</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-slate-100">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-xs"
              >
                <Phone className="h-4 w-4" />
                Call Now: {BUSINESS_INFO.phoneDisplay}
              </a>
              <Link
                to="/inspections"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white"
              >
                <Clock className="h-4 w-4 text-emerald-400" />
                Schedule Non-Urgent Service
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
