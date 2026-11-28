import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Sparkles, ChevronRight, Sprout } from 'lucide-react'

export const CROPS_COVERFLOW_DATA = [
  {
    id: 'cereal',
    name: 'Cereal',
    hindiName: 'अनाज',
    season: 'Kharif & Rabi',
    tagline: 'Wheat, Maize, Barley & Millets',
    image: '/crops/cereal.jpg',
    bullet: 'Vian Agro Cereal Care',
    desc: 'Specialized NPK liquid gel formulations and root-activators that increase tillering, prevent lodging, and ensure dense, uniform grain filling.',
  },
  {
    id: 'cumin',
    name: 'Cumin',
    hindiName: 'जीरा',
    season: 'Rabi Cash Crop',
    tagline: 'Cuminum Cyminum Plant Protection',
    image: '/crops/cumin.jpg',
    bullet: 'Vian Agro Cumin Care',
    desc: 'Targeted biological formulations for fusarium wilt resistance, robust flowering umbel multiplication, and aromatic seed weight boost.',
  },
  {
    id: 'field-crop',
    name: 'Field Crop',
    hindiName: 'कपास',
    season: 'Cash & Industrial',
    tagline: 'Cotton, Mustard & Commercial Fields',
    image: '/crops/field-crop.jpg',
    bullet: 'Vian Agro Cotton Shield',
    desc: 'Advanced bollworm defense, canopy vigor stimulants, and boll retention nutrition designed to maximize harvest fiber quality.',
  },
  {
    id: 'fruits-and-vegetables',
    name: 'Fruits & Vegetables',
    hindiName: 'फल व सब्जियां',
    season: 'Perennial & Annual',
    tagline: 'Pomegranate, Tomato, Chili & Grapes',
    image: '/crops/fruits-hd.jpg',
    bullet: 'Vian Agro Horticulture Care',
    desc: 'Export-grade brix enhancers, flower-drop prevention bio-stimulants, and clean organic fungicide protection for commercial orchards.',
  },
  {
    id: 'groundnut',
    name: 'Groundnut',
    hindiName: 'मूंगफली',
    season: 'Kharif & Summer',
    tagline: 'Peanut & Oilseed Nutrition',
    image: '/crops/groundnut.jpg',
    bullet: 'Vian Agro Oilseed Care',
    desc: 'High-phosphorus liquid gel nutrition for rapid pegging, balanced calcium absorption, and superior pod filling without fungal tikka disease.',
  },
  {
    id: 'plantation',
    name: 'Plantation',
    hindiName: 'बागान',
    season: 'Perennial Plantation',
    tagline: 'Tea, Coffee, Rubber & Spices',
    image: '/crops/plantation.jpg',
    bullet: 'Vian Agro Plantation Solutions',
    desc: 'Perennial tissue rejuvenators, slow-release micro-emulsions, and soil conditioner treatments for sustained multi-year plantation yields.',
  },
  {
    id: 'pulses',
    name: 'Pulses',
    hindiName: 'दलहन',
    season: 'Rabi & Zaid',
    tagline: 'Gram, Moong, Urad & Pigeon Pea',
    image: '/crops/pulses.jpg',
    bullet: 'Vian Agro Legume Booster',
    desc: 'Rhizobium microbial stimulants, pod borer protection, and secondary nutrient complexes to maximize protein-rich grain weight.',
  },
  {
    id: 'rice',
    name: 'Rice',
    hindiName: 'धान',
    season: 'Kharif Wetland',
    tagline: 'Paddy Crop Complete Solution',
    image: '/crops/rice.jpg',
    bullet: 'Vian Agro Paddy Shield',
    desc: 'Complete blast defense, stem borer repellent, and balanced potassium gel sprays ensuring golden, heavy panicles and zero discoloration.',
  },
  {
    id: 'soybean',
    name: 'Soybean',
    hindiName: 'सोयाबीन',
    season: 'Kharif Oilseed',
    tagline: 'Commercial Oilseed Solution',
    image: '/crops/soybean-hd.jpg',
    bullet: 'Vian Agro Soybean Solutions',
    desc: 'Early weed knockdown chemistry, defoliator control, and targeted pod-filling sprays to increase oil content and yield per acre.',
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    hindiName: 'गन्ना',
    season: 'Annual Cash Crop',
    tagline: 'Ratoon & Plant Crop Nutrition',
    image: '/crops/sugarcane.jpg',
    bullet: 'Vian Agro Cane Grower',
    desc: 'Deep root architecture stimulants, internode elongation boosters, and red rot preventative biopesticides for maximum sugar recovery.',
  },
]

export default function CropCoverflowUI2({ onCropClick }) {
  const [activeIdx, setActiveIdx] = useState(1) // Default to Cumin (जीरा)
  const navigate = useNavigate()
  const touchStartX = useRef(0)

  const total = CROPS_COVERFLOW_DATA.length

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % total)
  }

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + total) % total)
  }

  const handleCardNavigate = (cropId) => {
    if (onCropClick) {
      onCropClick(cropId)
    } else {
      navigate('/crops/' + cropId)
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Touch Swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (diff > 50) handleNext()
    if (diff < -50) handlePrev()
  }

  return (
    <section className="relative bg-[#163824] py-8 sm:py-10 overflow-hidden border-b border-emerald-950 text-white selection:bg-[#f7c35f] selection:text-[#163824]">
      {/* =================================================================== */}
      {/* BOTANICAL GEOMETRIC PATTERNS & AMBIENT SHAPES */}
      {/* =================================================================== */}
      {/* Left Large Curved Quadrant */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-[#1e482f]/60 pointer-events-none select-none" />
      <div className="absolute -left-36 top-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full border border-emerald-700/20 pointer-events-none select-none" />

      {/* Right Diagonal Striped Accent Shape */}
      <div className="absolute -right-24 bottom-6 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-[#1e482f]/50 pointer-events-none select-none" />
      <div
        className="absolute right-0 top-1/3 w-56 h-56 opacity-15 pointer-events-none select-none"
        style={{
          backgroundImage: 'radial-gradient(#f7c35f 1.5px, transparent 1.5px)',
          backgroundSize: '16px 16px'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 sm:space-y-4">
        
        {/* =================================================================== */}
        {/* CENTER HEADER WITH PLAYFAIR DISPLAY (COMPACT) */}
        {/* =================================================================== */}
        <div className="text-center space-y-1 max-w-xl mx-auto">
          <h2 className="font-playfair font-black text-xl sm:text-2xl md:text-[28px] tracking-tight">
            Crop <span className="text-[#f7c35f]">Selection</span>
          </h2>
          <p className="font-playfair text-[11px] sm:text-xs text-emerald-100/80 font-normal tracking-wide italic">
            &#8220;Targeted Agronomic Science for Every Harvest&#8221;
          </p>
        </div>

        {/* =================================================================== */}
        {/* 3D COVERFLOW SLIDER STAGE WITH COMPACT SIDE NAVIGATION */}
        {/* =================================================================== */}
        <div className="relative w-full">
          {/* Left Navigation Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-1 sm:left-3 md:left-5 lg:left-6 top-1/2 -translate-y-1/2 z-40 w-8 sm:w-9 h-8 sm:h-9 rounded-full border-2 border-[#f7c35f] text-[#f7c35f] bg-[#163824]/90 hover:bg-[#f7c35f] hover:text-[#163824] backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 group"
            title="Previous Crop"
          >
            <ArrowLeft className="w-3.5 sm:w-4 h-3.5 sm:h-4 stroke-[2.5] group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-1 sm:right-3 md:right-5 lg:right-6 top-1/2 -translate-y-1/2 z-40 w-8 sm:w-9 h-8 sm:h-9 rounded-full border-2 border-[#f7c35f] text-[#f7c35f] bg-[#163824]/90 hover:bg-[#f7c35f] hover:text-[#163824] backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 group"
            title="Next Crop"
          >
            <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
          </button>

          <div
            className="relative w-full h-[250px] sm:h-[280px] md:h-[300px] flex items-center justify-center select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {CROPS_COVERFLOW_DATA.map((crop, idx) => {
              // Distance from active card (-2, -1, 0, 1, 2)
              let diff = idx - activeIdx
              // Wrap around for circular slider
              if (diff > total / 2) diff -= total
              if (diff < -total / 2) diff += total

              const isCenter = diff === 0
              const isLeft1 = diff === -1
              const isLeft2 = diff === -2
              const isRight1 = diff === 1
              const isRight2 = diff === 2
              const isVisible = Math.abs(diff) <= 2

              if (!isVisible) return null

              // Calculate 3D transforms matching Coverflow screenshot
              let transform = ''
              let zIndex = 10 - Math.abs(diff)
              let opacity = 1

              if (isCenter) {
                transform = 'translateX(0%) scale(1)'
                opacity = 1
                zIndex = 30
              } else if (isLeft1) {
                transform = 'translateX(-65%) scale(0.85)'
                opacity = 0.55
                zIndex = 20
              } else if (isLeft2) {
                transform = 'translateX(-115%) scale(0.72)'
                opacity = 0.25
                zIndex = 10
              } else if (isRight1) {
                transform = 'translateX(65%) scale(0.85)'
                opacity = 0.55
                zIndex = 20
              } else if (isRight2) {
                transform = 'translateX(115%) scale(0.72)'
                opacity = 0.25
                zIndex = 10
              }

              return (
                <div
                  key={crop.id}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIdx(idx)
                    } else {
                      handleCardNavigate(crop.id)
                    }
                  }}
                  style={{
                    transform,
                    zIndex,
                    opacity,
                    transition: 'all 500ms cubic-bezier(0.25, 1, 0.5, 1)'
                  }}
                  className={`absolute top-0 bottom-0 w-[78%] sm:w-[320px] md:w-[350px] rounded-2xl overflow-hidden cursor-pointer shadow-xl border ${
                    isCenter
                      ? 'border-emerald-500/50 shadow-[0_12px_32px_rgba(0,0,0,0.55)]'
                      : 'border-white/10 hover:opacity-75'
                  }`}
                >
                  {/* Background Image of the Crop */}
                  <div className="absolute inset-0 bg-gray-900">
                    <img
                      src={crop.image}
                      alt={crop.name}
                      onError={(e) => {
                        e.currentTarget.src = '/crops/fruits.jpg'
                      }}
                      className="w-full h-full object-cover object-center scale-105"
                    />
                    {/* Dark Multi-Stop Gradient Overlay (Ensuring Text Readability) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/35" />
                  </div>

                  {/* Vertical Crop Name for Side Cards */}
                  {!isCenter && (
                    <div
                      className={`absolute inset-y-0 ${
                        diff < 0 ? 'right-3' : 'left-3'
                      } flex items-center justify-center pointer-events-none`}
                    >
                      <span
                        className="font-playfair font-bold text-white/90 text-[11px] sm:text-xs tracking-widest uppercase"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: diff < 0 ? 'rotate(180deg)' : 'rotate(0deg)'
                        }}
                      >
                        {crop.name} ({crop.hindiName})
                      </span>
                    </div>
                  )}

                  {/* Center Card Content */}
                  {isCenter && (
                    <div className="relative z-20 h-full p-3 sm:p-5 flex flex-col justify-between items-center text-center">
                      {/* Top Prominent Gold Title with Playfair Display */}
                      <div className="pt-1.5 sm:pt-3">
                        <h3 className="font-playfair font-black text-xl sm:text-2xl md:text-[26px] text-[#f7c35f] tracking-tight drop-shadow-md">
                          {crop.name} <span className="text-white text-base sm:text-lg font-extrabold font-playfair">({crop.hindiName})</span>
                        </h3>
                        <span className="font-playfair text-[10px] sm:text-[11px] font-semibold text-emerald-200/90 tracking-wider uppercase mt-0.5 block drop-shadow-sm">
                          {crop.tagline}
                        </span>
                      </div>

                      {/* Simple Button Inside Card */}
                      <div className="pb-1 sm:pb-2">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#f7c35f] hover:bg-white text-[#163824] text-xs font-bold transition-all shadow-md group">
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* =================================================================== */}
        {/* COUNTER & ACTION BUTTON BELOW SLIDER */}
        {/* =================================================================== */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {/* Slide Indicator */}
          <div className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-[#f7c35f] px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs">
            {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </div>

          {/* Simple Button to Navigate Directly to Crop Details Page */}
          <button
            type="button"
            onClick={() => handleCardNavigate(CROPS_COVERFLOW_DATA[activeIdx]?.id || 'cumin')}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#f7c35f] hover:bg-[#ffcf73] text-[#163824] font-bold text-xs sm:text-sm tracking-wide shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105 active:scale-95 group"
          >
            <span>View {CROPS_COVERFLOW_DATA[activeIdx]?.name} Details</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  )
}
