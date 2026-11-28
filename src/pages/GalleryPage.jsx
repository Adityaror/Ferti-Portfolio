import React, { useState } from 'react'
import SubPageLayout from '../components/SubPageLayout'
import FarmGallery from '../components/FarmGallery'
import { FARM_PHOTOS } from '../data/brandPagesData'

const HERO_FILMSTRIP = [
  {
    id: 'all-harvest',
    crop: 'All Harvests',
    galleryCategory: 'all',
    image: '/Images/gallery-hero-banner.jpg'
  },
  {
    id: 'dragon',
    crop: 'Exotic Horticulture',
    galleryCategory: 'vegetables',
    image: FARM_PHOTOS.dragonFruit
  },
  {
    id: 'pomegranate',
    crop: 'Pomegranate (अनार)',
    galleryCategory: 'pomegranate',
    image: FARM_PHOTOS.pomegranateHarvest
  },
  {
    id: 'dates',
    crop: 'Date Palm (खजूर)',
    galleryCategory: 'date-palm',
    image: FARM_PHOTOS.datePalmClusters
  },
  {
    id: 'melon',
    crop: 'Muskmelon (खरबूजा)',
    galleryCategory: 'melon',
    image: FARM_PHOTOS.muskmelonHarvest
  },
  {
    id: 'sunset',
    crop: 'Multi-Acre Crop Belt',
    galleryCategory: 'landscapes',
    image: FARM_PHOTOS.sunsetHorizon
  }
]

export default function GalleryPage() {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0)
  const [galleryCategory, setGalleryCategory] = useState('all')
  const activeSlide = HERO_FILMSTRIP[activeSlideIdx]

  const handleReelCardClick = (idx, slide) => {
    setActiveSlideIdx(idx)
    setGalleryCategory(slide.galleryCategory)
  }

  const handleGalleryCategoryChange = (catId) => {
    setGalleryCategory(catId)
    const matchedIdx = HERO_FILMSTRIP.findIndex((s) => s.galleryCategory === catId)
    if (matchedIdx !== -1) {
      setActiveSlideIdx(matchedIdx)
    }
  }

  return (
    <SubPageLayout title="Farm Gallery">
      {/* =================================================================== */}
      {/* 1. CLEAN FULL-BLEED PANORAMIC BANNER (NO TEXT OVERLAY) */}
      {/* =================================================================== */}
      <section
        aria-label="Farm Gallery Harvest Banner"
        className="relative w-full h-[230px] sm:h-[330px] lg:h-[416px] overflow-hidden bg-[#121212]"
      >
        <img
          key={activeSlide.image}
          src={activeSlide.image}
          alt={activeSlide.crop}
          className="w-full h-full object-cover object-center transition-all duration-700"
        />
      </section>

      {/* =================================================================== */}
      {/* 2. FEATURED FIELD REEL CARD STRIP (SYNCS HERO ABOVE & GALLERY BELOW) */}
      {/* =================================================================== */}
      <section className="bg-white border-b border-gray-200 py-7 sm:py-9 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3.5 text-xs font-bold uppercase tracking-widest text-[#2f4d3a]">
            <span>Featured Field Reel — Click Any Card to Preview &amp; Filter Gallery Below</span>
            <span className="text-[#f5a623] font-mono">
              0{activeSlideIdx + 1} / 0{HERO_FILMSTRIP.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {HERO_FILMSTRIP.map((slide, idx) => {
              const isSelected = idx === activeSlideIdx
              return (
                <button
                  type="button"
                  key={slide.id}
                  onClick={() => handleReelCardClick(idx, slide)}
                  className={`group relative rounded-2xl overflow-hidden aspect-[16/10] border-2 transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'border-[#0a4d25] ring-2 ring-[#f5a623]/60 scale-[1.02] shadow-lg'
                      : 'border-gray-200 opacity-85 hover:opacity-100 hover:border-[#f5a623]'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.crop}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-2.5 flex items-end">
                    <span className="text-[11px] font-bold text-white truncate">
                      {slide.crop.split(' (')[0]}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Complete 36-Photo Interactive Gallery (Synced Category State) */}
      <FarmGallery
        activeCategory={galleryCategory}
        onCategoryChange={handleGalleryCategoryChange}
      />
    </SubPageLayout>
  )
}
