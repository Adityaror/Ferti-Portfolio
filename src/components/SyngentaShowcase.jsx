import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import syngentaBannerImg from '../assets/syngenta-banner.jpg'

const SYNGENTA_PILLARS = [
  {
    id: 'company',
    title: 'Company',
    description:
      'We empower millions of farmers with sustainable technologies to grow resilient crops while preserving natural agro-ecosystems.',
    link: '#about'
  },
  {
    id: 'crop-solution',
    title: 'Vian Crop Solution',
    description:
      "We deliver innovative crop solutions, keeping plants healthy, nourished and safe from planting to harvesting.",
    link: '/crop-solutions'
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    description:
      'Championing sustainable practices, precision liquid bio-nutrition, and soil rejuvenation for the future of farming.',
    link: '#principles'
  },
  {
    id: 'import-export',
    title: 'Import & Export',
    description:
      'Robust interstate logistics and global export infrastructure delivering quality agro commodities and formulations across states and 30+ countries.',
    link: '#companies'
  }
]

export default function SyngentaShowcase() {
  const [activeCol, setActiveCol] = useState(0) // Default to first pillar (Agriculture)

  return (
    <section className="relative w-full overflow-hidden bg-[#032210]">
      {/* Full-bleed Panoramic Landscape Container */}
      <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] w-full flex flex-col justify-end">

        {/* Panoramic Landscape Background */}
        <img
          src={syngentaBannerImg}
          alt="Agricultural farmland horizon"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Bottom Baseline Dark Gradient so white text remains crisp */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

        {/* 4 Full-Height Vertical Columns (Direct on image, No Cards) */}
        <div className="relative z-10 w-full h-full min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {SYNGENTA_PILLARS.map((pillar, index) => {
            const isActive = activeCol === index

            return (
              <div
                key={pillar.id}
                onMouseEnter={() => setActiveCol(index)}
                onClick={() => setActiveCol(index)}
                className={`relative flex flex-col justify-end p-6 sm:p-8 lg:p-10 transition-all duration-500 cursor-pointer select-none ${isActive
                  ? 'backdrop-blur-md bg-black/45 border-x border-white/10'
                  : 'bg-transparent hover:bg-black/20'
                  }`}
              >
                {/* Title (Exact Syngenta Typography) */}
                <h3 className="font-heading font-black text-2xl lg:text-3xl xl:text-4xl text-white leading-tight mb-3">
                  {pillar.title}
                </h3>

                {/* Description (Smoothly expands on hover/click with vertical blur) */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? 'max-h-48 opacity-100 mb-4' : 'max-h-0 opacity-0 mb-0'
                    }`}
                >
                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-sm">
                    {pillar.description}
                  </p>
                </div>

                {/* "KNOW MORE →" Link (Exact Syngenta Yellow/Golden active highlight) */}
                {pillar.link.startsWith('/') ? (
                  <Link
                    to={pillar.link}
                    onClick={(e) => e.stopPropagation()}
                    className={`inline-flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider transition-colors pt-1 cursor-pointer ${isActive ? 'text-[#f5a623]' : 'text-white hover:text-[#f5a623]'
                      }`}
                  >
                    <span>KNOW MORE</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'translate-x-1.5' : ''
                        }`}
                    />
                  </Link>
                ) : (
                  <a
                    href={pillar.link}
                    className={`inline-flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider transition-colors pt-1 ${isActive ? 'text-[#f5a623]' : 'text-white hover:text-[#f5a623]'
                      }`}
                  >
                    <span>KNOW MORE</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'translate-x-1.5' : ''
                        }`}
                    />
                  </a>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
