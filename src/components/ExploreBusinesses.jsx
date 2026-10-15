import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import cropScienceImg from '../assets/crop-science.jpg'
import pharmaImg from '../assets/pharmaceuticals.jpg'
import consumerHealthImg from '../assets/consumer-health.jpg'

const BUSINESSES = [
  {
    id: 'crop-science',
    title: 'Crop Science',
    image: cropScienceImg,
    description: 'Developing novel bio-nutritional solutions, high-efficiency NPK liquid gels, and sustainable plant care formulations.',
    tag: 'Sustainable Agriculture'
  },
  {
    id: 'pharmaceuticals',
    title: 'Pharmaceuticals',
    image: pharmaImg,
    description: 'Clinical grade active botanical extracts, pharmaceutical ingredients, and advanced healthcare therapeutics.',
    tag: 'Clinical Research'
  },
  {
    id: 'consumer-health',
    title: 'Consumer Health',
    image: consumerHealthImg,
    description: 'Empowering families with daily wellness, preventative herbal health, and chemical-free nutritional essentials.',
    tag: 'Family Wellbeing'
  }
]

export default function ExploreBusinesses() {
  return (
    <section id="companies" className="relative bg-[#f7f9f5] text-gray-800 py-24 px-4 sm:px-6 lg:px-12 overflow-hidden border-t border-gray-100">
      
      {/* 1. BACKGROUND PAINT BRUSH TEXTURE WASH (Matching user screenshot) */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <svg
          className="w-full h-full object-cover"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Organic paint stroke wash across center */}
          <path
            d="M-50 220C150 180 320 280 600 240C920 190 1150 310 1500 230L1500 650C1200 680 980 590 650 630C350 670 120 580 -50 620Z"
            fill="#e7ede5"
            opacity="0.6"
          />
          <path
            d="M50 120C300 90 550 170 850 130C1180 80 1350 180 1550 140L1550 480C1320 510 1100 430 800 460C480 490 220 420 50 450Z"
            fill="#edf3ec"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* 2. LEFT SAGE WAVY BRUSH STROKE (Enclosed in red box on left in screenshot) */}
      <div className="absolute top-12 left-4 sm:left-8 w-24 sm:w-36 pointer-events-none z-0">
        <svg
          viewBox="0 0 98 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-sm opacity-85 rotate-[-12deg]"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M97.85 25.7C96.88 29.3 94.08 35.5 88.25 38.3C80.9 38.4 75.26 36.8 65.49 32.2C58.27 27.6 52.92 24.1 47.96 20.9C47.3 23.4 47.44 26.5 47.85 30C46.5 37 43.47 40.2 38.99 42.7C33.54 43.5 26.54 39 21.45 33.8C16.57 28.1 11.37 21.5 7.45 16C4.36 11.3 1.85 7.1 0.28 2.68C1.17 2.2 4.09 0.29 6.46 1.55C10.14 4.74 15.61 9.62 19.98 13.85C25.15 19.2 30.4 24.3 34.66 28C34.5 25 34.85 20.3 35.53 16.3C36.86 12.1 41.94 7.55 46.85 5.63C52.08 5.23 58.27 10.06 63.32 14.6C72 22.3 85 30.5 97.85 25.7Z"
            fill="#96a896"
          />
        </svg>
      </div>

      {/* 3. RIGHT / TOP DOT CLUSTER & OLIVE LIGHTNING MARK (Enclosed in red box on right) */}
      <div className="absolute top-10 right-12 sm:right-28 flex items-center gap-6 pointer-events-none z-0">
        
        {/* Scattered Dot Cluster (about-small-dot.svg) */}
        <div className="w-16 sm:w-20 opacity-70">
          <svg viewBox="0 0 74 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M73.9 31.4C74.1 32.2 73.1 33.7 68.9 33.9C65.7 34.8 62.3 33 61.2 31.4C61.3 28.4 66 25 68.2 26C73 27 74 29.7 73.9 31.4ZM58.5 15.4C57 18 54.7 19 51.8 19.5C49.3 16.7 50.3 11.7 52.2 10C56.7 11 60 12.6 58.5 15.4ZM53.2 30.7C52.9 34.7 48 35.4 44 33.6C43.4 32.8 47.3 29 51.2 29C52.4 29 53 29.8 53.2 30.7ZM37.6 9.6C34 10.3 30.4 6.3 32 2.8C35.3 0.3 40.8 3 37.6 9.6ZM36.8 17.2C35.1 21.9 29.2 22.6 27.6 21.6C26 18.3 35.5 14 36.8 17.2Z"
              fill="#9eb09e"
            />
          </svg>
        </div>

        {/* Olive Green Zigzag / Lightning Mark */}
        <div className="w-6 sm:w-8 opacity-85">
          <svg viewBox="0 0 24 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path
              d="M14 2L2 26H13L9 48L22 22H11L14 2Z"
              fill="#748b3b"
            />
          </svg>
        </div>
      </div>

      {/* 4. ORGANIC CONTOUR LOOPS (about-rit-vec / contour wireframe in background) */}
      <div className="absolute -bottom-10 right-4 w-72 sm:w-96 opacity-30 pointer-events-none">
        <svg viewBox="0 0 190 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            d="M170 50C190 120 120 180 50 170C-20 160 -10 90 40 40C90 -10 150 -20 170 50Z"
            stroke="#2d5a37"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
        </svg>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Heading (Matching user request & font style) */}
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-black tracking-tight text-[#0a4d25]">
            Explore Our{' '}
            <span className="text-[#f5a623] underline decoration-[#0a4d25]/20 decoration-4 underline-offset-8">
              Businesses
            </span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl font-medium">
            Discover our strategic business verticals advancing sustainable plant nutrition, bio-sciences, and holistic health.
          </p>
        </div>

        {/* 3 Business Visual Cards (Crop Science, Pharmaceuticals, Consumer Health) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BUSINESSES.map((b) => (
            <div
              key={b.id}
              className="group relative aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-200/80 bg-white"
            >
              {/* Photo */}
              <img
                src={b.image}
                alt={b.title}
                className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-108"
              />

              {/* Top Vignette Gradient for Crisp Contrast */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/75 group-hover:via-black/30 transition-all duration-300" />

              {/* Title positioned at top-left inside card */}
              <div className="absolute top-6 left-6 right-6 flex items-start justify-between z-10">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight drop-shadow-md">
                  {b.title}
                </h3>
                <div className="w-9 h-9 rounded-full bg-white/20 group-hover:bg-[#f5a623] text-white group-hover:text-[#052e16] flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 shadow-lg backdrop-blur-sm">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>

              {/* Bottom Tag & Description */}
              <div className="absolute bottom-6 left-6 right-6 z-10 transition-all duration-300">
                <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#f5a623] text-[#052e16] shadow-sm mb-2">
                  {b.tag}
                </span>
                <p className="text-xs sm:text-sm text-gray-100 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300 drop-shadow">
                  {b.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
