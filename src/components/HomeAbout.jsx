import React from 'react'
import aboutAgroImg from '../assets/about-ferti.jpg'

export default function HomeAbout() {
  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden border-b border-gray-100">
      <div className="max-w-6xl mx-auto">
        
        {/* 1. Centered Header & Intro (Matching Exact Centech Reference) */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0a4d25] tracking-tight leading-tight">
            Welcome to Vian Agro Science
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-500 leading-relaxed">
            Dedicated to advancing sustainable plant care through biological innovation and high-efficiency crop nutrition solutions that support grower prosperity and soil vitality.
          </p>
        </div>

        {/* 2. Two-Column Layout (Matching Exact Centech Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: About Us & Read More */}
          <div className="space-y-5">
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 tracking-tight leading-snug">
              About Us
            </h3>
            
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              We specialize in the research and formulation of high-performance liquid gel fertilizers, bio-stimulants, and specialty micronutrients engineered for maximum cellular bioavailability.
            </p>
            
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Our advanced eco-certified manufacturing facilities ensure consistent nutrient purity, zero leaching, and optimized crop yields across diverse climates and cultivation styles.
            </p>

            <div className="pt-2">
              <a
                href="#why-choose"
                className="inline-flex items-center justify-center px-8 py-2.5 bg-[#0a4d25] hover:bg-[#07381b] text-white text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition-all"
              >
                Read More
              </a>
            </div>
          </div>

          {/* Right Column: Soft Tinted Card & Organic Curved Image (Matching Screenshot) */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-lg bg-gradient-to-br from-[#f2f7ef] to-[#e4efe0] p-6 sm:p-8 rounded-[2.5rem] border border-[#d6ebd0] relative shadow-sm">
              <div className="relative p-2 rounded-[2.2rem] border border-[#9fcb8b]/60 bg-white/40">
                <img
                  src={aboutAgroImg}
                  alt="Vian Agro Science sustainable crop nutrition seedling and fertilizer"
                  className="w-full h-[280px] sm:h-[340px] object-cover rounded-[1.8rem] shadow-md transition-transform duration-300 hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
