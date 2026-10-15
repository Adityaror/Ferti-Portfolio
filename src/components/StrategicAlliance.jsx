import React from 'react'
import { Award, ShieldCheck, Globe, CheckCircle2 } from 'lucide-react'

const ALLIANCE_PARTNERS = [
  { name: 'ICAR Research Collaboration', category: 'Agricultural Science', icon: Award },
  { name: 'ISO 9001:2015 Quality Certified', category: 'Global Benchmark', icon: ShieldCheck },
  { name: 'FCO Certified Formulations', category: 'Government of India', icon: CheckCircle2 },
  { name: 'Global Agri-Export Network', category: '30+ Countries Port Gateways', icon: Globe }
]

export default function StrategicAlliance() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
        
        {/* Left Heading */}
        <div>
          <span className="text-xs font-bold text-[#f5a623] uppercase tracking-widest block mb-1">
            Certified Alliances
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-black text-[#0a4d25] leading-tight">
            Our Strategic <br />
            <span className="text-[#f5a623]">Alliance</span>
          </h2>
          <p className="text-gray-500 text-sm mt-3">
            Collaborating with leading research institutions and regulatory boards to ensure unmatched product credibility.
          </p>
        </div>

        {/* Right Partner Badges (exact staragic-box grid) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ALLIANCE_PARTNERS.map((partner, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gray-50 hover:bg-emerald-50/50 border border-gray-200 hover:border-[#0a4d25] transition-all flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0a4d25]/10 text-[#0a4d25] flex items-center justify-center shrink-0 group-hover:bg-[#0a4d25] group-hover:text-white transition-colors">
                <partner.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800 group-hover:text-[#0a4d25] transition-colors">{partner.name}</h4>
                <p className="text-xs text-gray-500 mt-0.5">{partner.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
