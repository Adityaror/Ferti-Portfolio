import React from 'react'
import { Globe, MapPin, Ship, Plane } from 'lucide-react'

const REGIONS = [
  { region: 'Middle East & GCC', hub: 'Direct Container Lines from Mundra Port' },
  { region: 'East & West Africa', hub: 'Specialized Coffee & Tea Nutrition Formulations' },
  { region: 'Southeast Asia', hub: 'Rice Paddy & High-Yield Plantation Blends' },
  { region: 'Europe & CIS Countries', hub: 'Certified Organic Bio-stimulants Compliance' }
]

export default function GlobalPresence() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100 text-gray-800 text-center">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Title Block (exact anbr.in text) */}
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-5xl font-heading font-black text-[#0a4d25]">
            Global <span className="text-[#f5a623]">Presence</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base font-semibold tracking-wider uppercase">
            “THE WORLD IS OUR OYSTER.”
          </p>
        </div>

        {/* Global Map Display (map-box) */}
        <div className="rounded-3xl bg-emerald-50/50 border border-emerald-100 p-8 sm:p-14 shadow-lg relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-6">
            <Globe className="w-16 h-16 text-[#0a4d25] mx-auto animate-pulse" />
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#0a4d25]">
              Export Corridors Reaching Over 30 Countries
            </h3>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed">
              With deep manufacturing capabilities in Ankleshwar, Gujarat, we coordinate international multi-modal sea freight in drums, IBC totes, and bulk flexi-tanks with full COA and phytosanitary clearance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-emerald-100">
            {REGIONS.map((r, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white border border-gray-200 text-left shadow-sm">
                <span className="text-xs font-bold text-[#0a4d25] block">{r.region}</span>
                <span className="text-[11px] text-gray-500 mt-1 block">{r.hub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
