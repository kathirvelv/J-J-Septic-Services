import React from 'react'

/**
 * Custom technical cutaway SVG showing how residential septic pumping &
 * real estate inspections protect the tank, baffles, and Wake County drain field.
 */
export function SepticSystemDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            System Anatomy &amp; Inspection Points
          </span>
          <h3 className="mt-1.5 text-lg font-bold text-slate-900">
            What We Inspect &amp; Pump Every Visit
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500">
          1,000 – 1,500 GAL STANDARD
        </span>
      </div>

      <svg
        viewBox="0 0 640 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto rounded-xl bg-slate-50 border border-slate-100"
        role="img"
        aria-label="Septic tank cutaway showing inlet baffle, sludge layer, outlet filter, and drain field"
      >
        {/* Ground & Grass Line */}
        <rect x="0" y="54" width="640" height="186" fill="#F1F5F9" />
        <rect x="0" y="48" width="640" height="8" fill="#10B981" />

        {/* Home Pipe Inlet */}
        <path d="M16 90H145" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
        <path d="M16 90H145" stroke="#94A3B8" strokeWidth="6" strokeDasharray="8 6" />
        <text x="20" y="74" fill="#334155" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          1. Home Drain Line
        </text>

        {/* Tank Riser & Access Lid */}
        <rect x="230" y="28" width="52" height="44" rx="4" fill="#0B132B" />
        <rect x="222" y="22" width="68" height="10" rx="4" fill="#10B981" />
        <text x="195" y="15" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          2. Access Lid / Riser
        </text>

        {/* Concrete Septic Tank Body */}
        <rect
          x="145"
          y="68"
          width="275"
          height="136"
          rx="12"
          fill="#FFFFFF"
          stroke="#0B132B"
          strokeWidth="5"
        />

        {/* Liquid / Scum / Sludge Layers */}
        <rect x="150" y="102" width="265" height="62" fill="#E0F2FE" />
        <rect x="150" y="164" width="265" height="35" rx="6" fill="#94A3B8" fillOpacity="0.45" />

        {/* Divider Wall & Baffle */}
        <rect x="295" y="72" width="10" height="90" fill="#334155" />
        <rect x="404" y="82" width="12" height="58" rx="4" fill="#10B981" />

        {/* Labels Inside Tank */}
        <text x="160" y="128" fill="#0369A1" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          Effluent &amp; Scum
        </text>
        <text x="160" y="185" fill="#334155" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          Settled Sludge (Pumped Clean)
        </text>
        <text x="313" y="96" fill="#065F46" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
          3. Effluent Filter
        </text>

        {/* Outlet Pipe to Drain Field */}
        <path d="M420 112H500" stroke="#334155" strokeWidth="12" />
        {/* Drain Field Trenches */}
        <rect x="500" y="96" width="118" height="32" rx="6" fill="#D1FAE5" stroke="#10B981" strokeWidth="2.5" />
        <path d="M510 112H608" stroke="#059669" strokeWidth="4" strokeDasharray="6 4" />
        <text x="488" y="78" fill="#065F46" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          4. Drain Field Flow Test
        </text>
      </svg>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
          <p className="font-bold text-slate-900">1. Inlet Check</p>
          <p className="text-slate-600 mt-0.5">Verify smooth household flow</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
          <p className="font-bold text-slate-900">2. Full Pump-Out</p>
          <p className="text-slate-600 mt-0.5">Sludge &amp; scum removed completely</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
          <p className="font-bold text-slate-900">3. Baffles &amp; Filter</p>
          <p className="text-slate-600 mt-0.5">Cleaned &amp; inspected for cracks</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
          <p className="font-bold text-slate-900">4. Drain Field</p>
          <p className="text-slate-600 mt-0.5">Zero backflow / saturation check</p>
        </div>
      </div>
    </div>
  )
}
