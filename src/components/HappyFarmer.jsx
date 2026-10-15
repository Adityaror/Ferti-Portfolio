import React from 'react'
import { Award, Factory, Layers, ShieldCheck, Building2, Users, FlaskConical, Sparkles } from 'lucide-react'

const IMPACT_CARDS = [
  {
    num: '15+',
    label: 'Years of\nExpertise',
    icon: Award
  },
  {
    num: '4',
    label: 'Manufacturing\nUnits',
    icon: Factory
  },
  {
    num: '150+',
    label: 'Product\nRange',
    icon: Layers
  },
  {
    num: 'ISO',
    label: '9001:2015\nCertificate',
    icon: ShieldCheck
  },
  {
    num: '500+',
    label: 'B2B\nCompanies',
    icon: Building2
  },
  {
    num: '500000+',
    label: 'Happy\nFarmers',
    icon: Users
  },
  {
    num: 'In-House',
    label: 'R&D\nFacility',
    icon: FlaskConical
  },
  {
    num: 'Patented',
    label: 'Liquid Gel\nTechnology',
    icon: Sparkles
  }
]

export default function HappyFarmer() {
  return (
    <section className="relative bg-[#052e16] text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Background Graphic Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(10,77,37,0.8),_rgba(5,46,22,1))] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#f5a623] uppercase tracking-widest">
            Milestones of Trust
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-black">
            Serving Over <span className="text-[#f5a623]">500,000+ Happy Farmers</span>
          </h2>
          <p className="text-gray-300 text-sm">
            Our measurable footprint across commercial plantations, farmer cooperatives, and bulk distributors.
          </p>
        </div>

        {/* 8 Impact Cards (exact cards 1-8 from anbr.in) */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {IMPACT_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between min-h-[170px] group"
            >
              <div className="flex justify-between items-start">
                <card.icon className="w-8 h-8 text-[#f5a623] group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono font-bold text-white/40">0{idx + 1}</span>
              </div>

              <div className="mt-4">
                <p className="text-2xl sm:text-3xl font-heading font-black text-white tracking-tight">
                  {card.num}
                </p>
                <p className="text-xs text-gray-300 font-medium whitespace-pre-line mt-1">
                  {card.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
