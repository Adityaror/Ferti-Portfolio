import React, { useState } from 'react'

// Assets
import hybridSeedsImg from '../assets/hybrid-seeds.jpg'
import freshFruitsImg from '../assets/fresh-fruits.jpg'
import fieldCropsImg from '../assets/field-crops.jpg'
import blackGranulesImg from '../assets/black-granules.jpg'

const PILLARS_DATA = [
  {
    id: 'seeds',
    nameEn: 'Seeds',
    nameHi: 'उन्नत बीज',
    image: hybridSeedsImg,
    matchedCropId: 'cotton'
  },
  {
    id: 'fruits',
    nameEn: 'Fruits',
    nameHi: 'फल एवं बागवानी',
    image: freshFruitsImg,
    matchedCropId: 'pomegranate'
  },
  {
    id: 'field-crops',
    nameEn: 'Field Crop',
    nameHi: 'मैदानी फसलें',
    image: fieldCropsImg,
    matchedCropId: 'cotton'
  },
  {
    id: 'black-granules',
    nameEn: 'Black Granules',
    nameHi: 'काले दानेदार',
    image: blackGranulesImg,
    matchedCropId: 'pomegranate'
  }
]

export default function CropPillarsShowcase({ onSelectPillar, selectedPillarId }) {
  const [activeCardId, setActiveCardId] = useState(selectedPillarId || 'fruits')
  const [tilts, setTilts] = useState({})

  // Interactive 3D Cursor Tilt & Light Physics
  const handleMouseMove = (e, idx) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Rotation angles (-7 to +7 degrees for subtle luxury 3D tilt)
    const rotateX = ((y - centerY) / centerY) * -7
    const rotateY = ((x - centerX) / centerX) * 7

    setTilts((prev) => ({
      ...prev,
      [idx]: {
        rotateX,
        rotateY,
        spotlightX: x,
        spotlightY: y,
        isHovered: true
      }
    }))
  }

  const handleMouseLeave = (idx) => {
    setTilts((prev) => ({
      ...prev,
      [idx]: {
        rotateX: 0,
        rotateY: 0,
        spotlightX: 50,
        spotlightY: 50,
        isHovered: false
      }
    }))
  }

  const handleCardClick = (pillar) => {
    setActiveCardId(pillar.id)
    if (onSelectPillar) {
      onSelectPillar(pillar)
    }
  }

  return (
    <div className="py-2">
      {/* =================================================================== */}
      {/* 4 CARDS: CLEAN IMAGE ON TOP, HINDI & ENGLISH NAME ON BOTTOM */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {PILLARS_DATA.map((pillar, idx) => {
          const t = tilts[idx] || { rotateX: 0, rotateY: 0, spotlightX: 50, spotlightY: 50, isHovered: false }
          const isSelected = activeCardId === pillar.id

          return (
            <div
              key={pillar.id}
              onClick={() => handleCardClick(pillar)}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              style={{
                transform: t.isHovered
                  ? `perspective(1000px) rotateX(${t.rotateX}deg) rotateY(${t.rotateY}deg) translateY(-8px) scale(1.02)`
                  : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
                transition: t.isHovered
                  ? 'transform 0.12s ease-out'
                  : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease-out'
              }}
              className={`relative rounded-2xl sm:rounded-3xl bg-white flex flex-col overflow-hidden cursor-pointer group border transition-all duration-300 ${
                isSelected
                  ? 'border-[#0a4d25] ring-2 ring-[#0a4d25]/30 shadow-[0_20px_40px_rgba(10,77,37,0.2)]'
                  : t.isHovered
                  ? 'border-[#f5a623] shadow-[0_25px_50px_rgba(0,0,0,0.14)]'
                  : 'border-gray-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.06)]'
              }`}
            >
              {/* Dynamic Interactive Light Spotlight following mouse */}
              {t.isHovered && (
                <div
                  className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-200"
                  style={{
                    background: `radial-gradient(circle 220px at ${t.spotlightX}px ${t.spotlightY}px, rgba(245, 166, 35, 0.2), transparent 75%)`
                  }}
                />
              )}

              {/* ============================================================== */}
              {/* 1. TOP: 100% CLEAN HIGH-RESOLUTION PHOTOGRAPH (upar image) */}
              {/* ============================================================== */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                  src={pillar.image}
                  alt={pillar.nameEn}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                />
              </div>

              {/* ============================================================== */}
              {/* 2. BOTTOM: CLEAN NAME IN ENGLISH & HINDI (niche name) */}
              {/* ============================================================== */}
              <div className="p-4 sm:p-5 text-center bg-white flex flex-col items-center justify-center space-y-1 z-20">
                {/* English Name */}
                <h3 className="text-xl sm:text-2xl font-heading font-black text-gray-900 group-hover:text-[#0a4d25] transition-colors leading-tight tracking-tight">
                  {pillar.nameEn}
                </h3>

                {/* Hindi Name */}
                <p className="text-sm sm:text-base font-bold text-[#d32f2f] tracking-wide">
                  {pillar.nameHi}
                </p>
              </div>

              {/* Bottom Subtle Accent Bar on Hover/Active */}
              {isSelected ? (
                <div className="h-1.5 w-full bg-[#0a4d25]" />
              ) : (
                <div className="h-1 w-full bg-transparent group-hover:bg-[#f5a623] transition-colors" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
