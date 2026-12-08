import React from 'react'

/**
 * Custom geometric emblem + wordmark for J&J Septic Services.
 * Supports light (for dark nav/footer) and dark (for light backgrounds) variants.
 */
export default function BrandLogo({
  variant = 'dark',
  size = 'md',
  showSubtext = true,
  hideSubtextOnMobile = false,
}) {
  const isLightText = variant === 'light'
  const iconSizes = {
    sm: 'h-8 w-8 sm:h-9 sm:w-9',
    md: 'h-9 w-9 sm:h-11 sm:w-11',
    lg: 'h-12 w-12',
  }

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none min-w-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size] || iconSizes.md} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#0B132B" />
        <path
          d="M32 8L52 16.5V31.5C52 44.2 43.3 54.4 32 58C20.7 54.4 12 44.2 12 31.5V16.5L32 8Z"
          fill="#132247"
          stroke="#10B981"
          strokeWidth="2.5"
        />
        {/* Left J */}
        <path
          d="M25 21V34.5C25 37.5 23 39.5 20 39.5C18.3 39.5 17 38.9 16 38"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Right J */}
        <path
          d="M39 21V34.5C39 37.5 37 39.5 34 39.5C32.3 39.5 31 38.9 30 38"
          stroke="#10B981"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Flow / Tank Seal Arc */}
        <path
          d="M18.5 44.5C22.5 47.2 27.1 48.5 32 48.5C36.9 48.5 41.5 47.2 45.5 44.5"
          stroke="#34D399"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* 24/7 Dispatch Beacon */}
        <circle cx="46" cy="18" r="4.5" fill="#F59E0B" />
      </svg>

      <div className="flex flex-col leading-none text-left min-w-0">
        <span
          className={`font-display text-sm sm:text-lg font-extrabold tracking-tight whitespace-nowrap ${
            isLightText ? 'text-white' : 'text-slate-900'
          }`}
        >
          J&amp;J <span className="text-emerald-500">Septic</span> Services
        </span>
        {showSubtext && (
          <span
            className={`mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] whitespace-nowrap ${
              hideSubtextOnMobile ? 'hidden sm:block' : ''
            } ${isLightText ? 'text-slate-300' : 'text-slate-500'}`}
          >
            Raleigh &amp; Wake County, NC
          </span>
        )}
      </div>
    </div>
  )
}
