import React, { useState } from 'react'
import { ArrowRight, ArrowLeft, FlaskConical, Cpu, UtensilsCrossed, Users, CheckCircle2 } from 'lucide-react'

// Import assets for R&D Pillars
import cropScienceImg from '../assets/crop-science.jpg'
import hybridSeedsImg from '../assets/hybrid-seeds.jpg'
import freshFruitsImg from '../assets/fresh-fruits.jpg'
import farmerFertilizerImg from '../assets/farmer-fertilizer.jpg'

const RND_PILLARS = [
  {
    id: 'crop-productivity',
    step: '01',
    shortTitle: 'Crop & Soil',
    mediumTitle: 'Crop & Soil Science',
    title: 'Increase Agricultural Productivity & Soil Vitality',
    badge: 'Pillar 01 • Agronomic Science',
    icon: FlaskConical,
    image: cropScienceImg,
    summary:
      'Our primary objective is boosting productivity through modern farming techniques, improved organic and inorganic formulations, and innovative fertilizers, pesticides, and fungicides to sustainably increase crop yields and protect ecosystems.',
    points: [
      {
        title: 'Innovative Fertilizer & Crop Protection',
        desc: 'Advanced organic, inorganic, and bio-stimulant formulations engineered for maximum bioavailability, higher yields, and targeted pest/disease management.'
      },
      {
        title: 'Sustainable Resource & Soil Management',
        desc: 'Practices that conserve natural resources (land, water, biodiversity), build long-term soil fertility, and minimize environmental impact.'
      },
      {
        title: 'Biodiversity & Native Crop Conservation',
        desc: 'Protecting agro-biodiversity by promoting native, traditional crop varieties and resilient agronomic practices that safeguard local pollinators.'
      }
    ]
  },
  {
    id: 'agritech-climate',
    step: '02',
    shortTitle: 'Tech & Climate',
    mediumTitle: 'Smart Tech & AI',
    title: 'Modern Technology Adoption & Climate Adaptation',
    badge: 'Pillar 02 • Tech & Precision',
    icon: Cpu,
    image: hybridSeedsImg,
    summary:
      'Encouraging the rapid adoption of modern agricultural technologies, precision tools, and high-yielding seeds to maximize efficiency while developing climate-resilient solutions to tackle emerging environmental challenges.',
    points: [
      {
        title: 'Digital AI & Precision Agriculture',
        desc: 'Introducing digital AI tools, advanced machinery, and high-tech equipment for accurate field diagnostics, soil mapping, and optimized input dosing.'
      },
      {
        title: 'High-Yielding (HY) Resilient Seeds',
        desc: 'Developing and distributing high-performing seed genetics with higher germination rates, drought tolerance, and enhanced nutrient uptake.'
      },
      {
        title: 'Climate Change Adaptation & Mitigation',
        desc: 'Promoting climate-smart agricultural practices that reduce greenhouse gas emissions and conserve vital water and land resources.'
      }
    ]
  },
  {
    id: 'food-processing',
    step: '03',
    shortTitle: 'Food Processing',
    mediumTitle: 'Food Processing',
    title: 'Food Processing, Preservation & Value Engineering',
    badge: 'Pillar 03 • Processing Science',
    icon: UtensilsCrossed,
    image: freshFruitsImg,
    summary:
      'Transforming raw farm harvests into premium finished food products and beverages through advanced processing and preservation techniques that ensure food safety, extend shelf life, and enhance consumer nutrition.',
    points: [
      {
        title: 'Advanced Preservation Techniques',
        desc: 'Utilizing pasteurization, fermentation, canning, freezing, and dehydration to enhance safety, extend shelf life, and maintain peak nutritional value.'
      },
      {
        title: 'Agro Foods & Packaged Commodities',
        desc: 'Manufacturing, processing, and exporting quality spices, edible oils, grains, vegetables, herbs, pickles, and consumer staples.'
      },
      {
        title: 'Beverages & Value-Added Products',
        desc: 'Producing fruit drinks, carbonated beverages, mineral water, squashes, syrups, and packaged milk products for domestic and global markets.'
      }
    ]
  },
  {
    id: 'farmer-value-chain',
    step: '04',
    shortTitle: 'Farmer Welfare',
    mediumTitle: 'Farmer & Market',
    title: 'Poverty Alleviation, Training & Value Chain Access',
    badge: 'Pillar 04 • Socio-Economic Impact',
    icon: Users,
    image: farmerFertilizerImg,
    summary:
      'Focusing on farmer empowerment and food security by providing continuous stakeholder capacity building, direct market connectivity, fair price realization, and rural infrastructure development.',
    points: [
      {
        title: 'Capacity Building & Farmer Training',
        desc: 'Structured training programs educating growers on modern agronomic practices, market dynamics, sustainable inputs, and climate resilience.'
      },
      {
        title: 'Poverty Alleviation & Food Security',
        desc: 'Increasing quality crop yield accessibility to combat hunger and malnutrition while empowering smallholder farmers with sustainable incomes.'
      },
      {
        title: 'Fair Market Access & Value Chain Integration',
        desc: 'Connecting farmers directly to premium markets and cold chain logistics to secure fair commodity pricing and maximize value addition.'
      }
    ]
  }
]

export default function ResearchAndDevelopment() {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = RND_PILLARS[activeIdx]

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % RND_PILLARS.length)
  }

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? RND_PILLARS.length - 1 : prev - 1))
  }

  return (
    <section
      id="rnd"
      className="relative bg-[#f7f9f5] text-gray-800 py-16 sm:py-24 px-3.5 sm:px-6 lg:px-12 overflow-hidden border-t border-gray-100 flex flex-col justify-center"
    >
      {/* Background Decorative Wash (Consistent with ExploreBusinesses aesthetic) */}
      <div className="absolute inset-0 pointer-events-none opacity-30 z-0">
        <svg className="w-full h-full object-cover" viewBox="0 0 1440 800" fill="none">
          <path
            d="M-50 220C150 180 320 280 600 240C920 190 1150 310 1500 230L1500 650C1200 680 980 590 650 630C350 670 120 580 -50 620Z"
            fill="#e7ede5"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 relative z-10 w-full">
        {/* Section Header: Clean & Aesthetic */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#d6ebd0] text-[#0a4d25] text-xs font-bold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#f5a623]" />
            <span>R&D • Research & Development</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight text-[#0a4d25]">
            Innovating For{' '}
            <span className="text-[#f5a623]">
              Sustainable Growth
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
            From molecular bio-nutrition and precision AI farming to advanced food processing and farmer empowerment.
          </p>
        </div>

        {/* =================================================================== */}
        {/* HORIZONTAL SEGMENTED STEPPER BAR (Matches Above Section UI) */}
        {/* =================================================================== */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-1.5 sm:p-2 border border-gray-200/90 shadow-md w-full">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2 items-center">
            {RND_PILLARS.map((p, idx) => {
              const isActive = activeIdx === idx

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-2 sm:px-3 rounded-xl sm:rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#0a4d25] text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70'
                  }`}
                >
                  <span
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-mono font-bold text-[10px] sm:text-xs shrink-0 ${
                      isActive ? 'bg-[#f5a623] text-[#052e16]' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {p.step}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold truncate">
                    <span className="hidden md:inline">{p.mediumTitle}</span>
                    <span className="md:hidden">{p.shortTitle}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* =================================================================== */}
        {/* MAIN R&D CONTENT CARD (Clean 2-Column Responsive Layout) */}
        {/* =================================================================== */}
        <div className="bg-white rounded-2xl sm:rounded-[2rem] border border-gray-200/90 shadow-xl overflow-hidden p-5 sm:p-8 lg:p-10 transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            
            {/* Left Content (7 Cols) */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              
              {/* Badge */}
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#f2f7ef] border border-[#d6ebd0] text-[#0a4d25] text-xs font-bold inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623]" />
                  <span>{current.badge}</span>
                </span>
              </div>

              {/* Title & Summary */}
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-gray-900 tracking-tight leading-snug">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {current.summary}
                </p>
              </div>

              {/* 3 Crisp Highlight Points */}
              <div className="space-y-3 pt-1">
                {current.points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7ea937] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                        {pt.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed mt-0.5">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Visual Image (5 Cols) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-gradient-to-br from-[#f2f7ef] to-[#e4efe0] p-3 sm:p-4 rounded-2xl sm:rounded-3xl border border-[#d6ebd0] shadow-sm">
                <div className="overflow-hidden rounded-xl sm:rounded-2xl relative aspect-[4/3] bg-black/10">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover object-center transform transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#f5a623] block">
                      {current.badge}
                    </span>
                    <span className="text-xs font-semibold text-white/95 truncate block">
                      {current.shortTitle}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* =================================================================== */}
        {/* BOTTOM NAVIGATION CONTROLS */}
        {/* =================================================================== */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-gray-200/90 shadow-md flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0a4d25]" />
            <span className="text-xs sm:text-sm font-semibold text-gray-700">
              Pillar {current.step} of 04: <span className="font-bold text-gray-900">{current.mediumTitle}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#0a4d25] text-gray-700 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
              title="Previous Pillar"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="px-3.5 py-1.5 rounded-full bg-[#0a4d25] hover:bg-[#07381b] text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
              title="Next Pillar"
            >
              <span>Next Pillar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
