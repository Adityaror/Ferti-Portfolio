import React from 'react'
import farmBgImg from '../assets/why-choose-farm-bg.jpg'
import farmerImg from '../assets/farmer-fertilizer.jpg'

const WHY_CHOOSE_POINTS = [
  'Certified organic & zero-residue liquid gel formulations, free of harmful residues',
  'Advanced slow-release emulsion technology tailored for maximum cellular bioavailability',
  'State-of-the-art manufacturing units compliant with rigorous international quality standards',
  'Trusted excellence serving leading commercial agribusiness brands and cooperatives',
  'Comprehensive technical advisory, custom formulations, and bulk agricultural supply'
]

export default function WhyChoose() {
  return (
    <section id="why-choose" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[700px] flex items-center justify-center">
      {/* 1. Full-Bleed Organic Farm Background */}
      <img
        src={farmBgImg}
        alt="Lush organic farm crops field"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Subtle Natural Tint for Depth */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none" />

      {/* 2. Main Overlapping Showcase Container (Exact planborganicfarms.ca Layout) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Two-Column Overlapping Box */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-0">
          
          {/* Left: Framed Agricultural Farmer Photo with Thick Crisp White Border */}
          <div className="md:col-span-5 relative z-20 flex justify-center md:justify-end">
            <div className="bg-white p-3 sm:p-4 shadow-2xl border-4 sm:border-8 border-white max-w-[340px] sm:max-w-[370px] w-full">
              <img
                src={farmerImg}
                alt="Farmer applying fertilizer nutrition to crops"
                className="w-full h-auto aspect-[3/4] object-cover"
              />
            </div>
          </div>

          {/* Right: Clean White Details Card (with Exact Serif Typography) */}
          <div className="md:col-span-7 bg-white p-8 sm:p-12 lg:p-14 shadow-2xl border border-gray-100 md:-ml-6 relative z-10">
            {/* Heading in Exact Reference Serif Font */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 tracking-tight leading-tight mb-7">
              Why Choose Vian Agro Science
            </h2>

            {/* Checkmarked Project Details */}
            <ul className="space-y-4 sm:space-y-5 text-gray-800 text-sm sm:text-base font-medium">
              {WHY_CHOOSE_POINTS.map((point, index) => (
                <li key={index} className="flex items-start gap-3.5 leading-relaxed">
                  <span className="text-gray-900 font-black text-base sm:text-lg shrink-0 select-none mt-0.5">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 3. Centered Lime-Green Button (Exact planborganicfarms.ca CTA) */}
        <div className="mt-8 relative z-20">
          <a
            href="#about"
            className="inline-block px-9 py-3 bg-[#a2cb3a] hover:bg-[#8eb52f] text-gray-950 font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-lg uppercase"
          >
            About Us
          </a>
        </div>

      </div>
    </section>
  )
}
