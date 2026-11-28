import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FMC_CROPS_DETAIL_DATA } from '../data/fmcCropDetailsData'
import { CROP_AGRONOMIC_PROFILES } from '../data/cropAgronomicProfiles'

export default function CropDetailPage() {
  const { cropId } = useParams()

  // Find crop data in FMC_CROPS_DETAIL_DATA, fallback to 'cereal'
  const validCropKey = (cropId && FMC_CROPS_DETAIL_DATA[cropId.toLowerCase()])
    ? cropId.toLowerCase()
    : 'cereal'
  
  const currentCropData = FMC_CROPS_DETAIL_DATA[validCropKey]
  const cropProfile = CROP_AGRONOMIC_PROFILES[validCropKey] || {}

  const paragraphs = (cropProfile.paragraphs && cropProfile.paragraphs.length > 0)
    ? cropProfile.paragraphs
    : currentCropData.paragraphs

  // Filter state for Related Products
  const [selectedBrandFilters, setSelectedBrandFilters] = useState([])
  const [isBrandFilterOpen, setIsBrandFilterOpen] = useState(true)

  // Scroll to top on crop change
  useEffect(() => {
    window.scrollTo(0, 0)
    setSelectedBrandFilters([])
  }, [cropId])

  const totalProductsCount = currentCropData.products.length
  const filteredProducts = currentCropData.products.filter((p) => {
    if (selectedBrandFilters.length === 0) return true
    return selectedBrandFilters.includes(p.brand)
  })

  const toggleBrandFilter = (brandId) => {
    if (selectedBrandFilters.includes(brandId)) {
      setSelectedBrandFilters(selectedBrandFilters.filter((b) => b !== brandId))
    } else {
      setSelectedBrandFilters([...selectedBrandFilters, brandId])
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-[#f5a623] selection:text-[#052e16]">
      {/* Header */}
      <Header />

      <main className="pt-14 sm:pt-16">
        {/* =================================================================== */}
        {/* ULTRA HIGH-RESOLUTION PANORAMIC FIELD BANNER (EXACT FMC HERO) */}
        {/* =================================================================== */}
        <div className="w-full h-[320px] sm:h-[400px] md:h-[460px] overflow-hidden relative bg-gray-100 border-b border-gray-200">
          <img
            src={currentCropData.bannerImage}
            alt={currentCropData.name}
            onError={(e) => {
              e.currentTarget.src = '/crops/cereal.jpg'
            }}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* =================================================================== */}
        {/* CROP INTRO & EXACT FMC AGRONOMIC PARAGRAPHS */}
        {/* =================================================================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-14 space-y-6">
          
          {/* Subtle FMC Decorative Pattern & Lead-in */}
          <div className="space-y-1">
            <div className="w-14 h-6 opacity-30 bg-[radial-gradient(#222_1.5px,transparent_1.5px)] [background-size:6px_6px] mb-3" />
            <div className="text-[12px] font-black tracking-wider uppercase text-gray-800">
              {currentCropData.cropType || 'CROP TYPE'}
            </div>
            
            {/* Thin Horizontal Divider Line Matching Screenshot */}
            <div className="border-b border-gray-300 w-full pt-1 pb-2" />
          </div>

          {/* Main Crop Heading (Clean, Bold Charcoal matching FMC) */}
          <div className="pt-1">
            <h1 className="text-4xl sm:text-5xl font-heading font-black text-[#222222] tracking-tight">
              {currentCropData.name}
            </h1>
          </div>

          {/* Paragraphs Matching FMC Text and Spacing Exactly */}
          <div className="space-y-6 text-[#3a3a3a] text-[15px] sm:text-base leading-relaxed max-w-5xl font-normal pt-2">
            {paragraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? 'text-[#222222] font-medium' : ''}>
                {p}
              </p>
            ))}
          </div>

        </div>

        {/* =================================================================== */}
        {/* EXACT RELATED PRODUCTS SECTION (SCREENSHOT MATCHING FMC) */}
        {/* =================================================================== */}
        <div className="border-t border-gray-200 pt-10 pb-20 bg-[#ffffff]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            {/* Section Title Matching FMC */}
            <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 border-b border-gray-200 pb-4">
              <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-wider uppercase text-[#222222]">
                RELATED PRODUCTS
              </h2>
              <span className="text-xs sm:text-sm text-gray-500 font-normal">
                Select a product to learn how it can be used for this crop.
              </span>
            </div>

            {/* 2-Column Grid: Left Sidebar Filter + Right Product Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Sidebar Filter */}
              <div className="lg:col-span-3 space-y-4">
                <div className="flex items-center gap-2 text-xs font-black tracking-wider uppercase text-gray-900 pb-2 border-b border-gray-300">
                  <SlidersHorizontal className="w-4 h-4 text-gray-700" />
                  <span>FILTER</span>
                </div>

                {/* BRAND Filter Box */}
                <div className="border border-gray-200 bg-white p-4 space-y-3 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setIsBrandFilterOpen(!isBrandFilterOpen)}
                    className="w-full flex items-center justify-between text-left text-xs font-black tracking-wider uppercase text-gray-900 cursor-pointer"
                  >
                    <span>BRAND</span>
                    <span className="w-5 h-5 rounded-full border border-[#0a4d25] text-[#0a4d25] flex items-center justify-center text-[10px] font-bold">
                      {isBrandFilterOpen ? '▲' : '▼'}
                    </span>
                  </button>

                  {isBrandFilterOpen && (
                    <div className="space-y-2.5 pt-2 border-t border-gray-100">
                      {[
                        { id: 'Potash', label: 'Potash (पोटैश)' },
                        { id: 'Bhu-Vardhan', label: 'Bhu-Vardhan (भू-वर्धन)' },
                        { id: 'Carbion', label: 'Carbion (कार्बियन)' },
                        { id: 'Sanjivani', label: 'Sanjivani (संजीवनी)' }
                      ].map((brand) => {
                        const isChecked = selectedBrandFilters.includes(brand.id)
                        return (
                          <label
                            key={brand.id}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer hover:text-gray-900 select-none"
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleBrandFilter(brand.id)}
                              className="w-4 h-4 rounded border-gray-300 text-[#0a4d25] focus:ring-[#0a4d25] cursor-pointer"
                            />
                            <span>{brand.label}</span>
                          </label>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Products Listing Grid */}
              <div className="lg:col-span-9 space-y-4">
                {/* Result count line matching FMC */}
                <div className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
                  DISPLAYING 1-{filteredProducts.length} OF {totalProductsCount} RESULTS
                </div>

                {/* Product Cards Grid: Product Image on Top, Category + Name on Bottom */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-white border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                    >
                      {/* Top: Product Visual Banner with Brand Pill & Packaging Image */}
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-gray-900 flex items-center justify-center p-4">
                        {/* Crop Background Image */}
                        <img
                          src={prod.cardBg}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.src = '/crops/card-wheat.jpg'
                          }}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/35" />

                        {/* FMC-Style Brand Pill Badge */}
                        <div className="relative z-10 text-center w-full max-w-[210px] pl-1">
                          <div className={`${prod.pillBg} rounded-xl px-3.5 py-2 text-white shadow-lg backdrop-blur-xs border border-white/20 mx-auto`}>
                            <div className="font-heading font-black text-sm sm:text-base tracking-wide uppercase drop-shadow">
                              {prod.pillName}
                            </div>
                            <div className="text-[10px] text-white/90 font-medium tracking-wide">
                              {prod.pillCategory}
                            </div>
                          </div>
                        </div>

                        {/* Physical Product Pack Image */}
                        <div className="absolute right-2 bottom-1 w-20 sm:w-24 h-28 sm:h-32 z-20 drop-shadow-2xl pointer-events-none group-hover:scale-110 transition-transform duration-300">
                          <img
                            src={prod.packImage}
                            alt={prod.title}
                            className="w-full h-full object-contain filter drop-shadow-lg"
                          />
                        </div>
                      </div>

                      {/* Bottom: Category & Product Name with FMC Left Accent Strip */}
                      <div className={`p-4 sm:p-5 border-l-4 ${prod.leftBorderColor} bg-white flex flex-col justify-center min-h-[90px]`}>
                        {/* Category */}
                        <div className={`text-[11px] font-black tracking-wider uppercase ${prod.categoryColor} mb-1.5`}>
                          {prod.category}
                        </div>

                        {/* Product Title in Deep Brand Green */}
                        <h3 className="font-heading font-black text-base sm:text-lg text-[#0a4d25] leading-snug group-hover:text-[#7ea937] transition-colors">
                          {prod.title}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
