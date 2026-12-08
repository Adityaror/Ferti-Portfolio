import React, { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, X, Check, ShoppingBag, ArrowRight } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { MRUDA_PRODUCTS } from '../data/mrudaProductsData'

const LOT_OPTIONS = [
  'Field Trial Order (Standard Packing Bag)',
  'Orchard / Commercial Plot Supply (10+ Bags)',
  'Multi-Acre Vegetable Program (25+ Bags)',
  'Authorized Dealership / Distributor Lot (100+ Bags)',
  'Custom Crop-Specific Agronomy Schedule'
]

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'pack-asc', label: 'Pack size, low to high' },
  { id: 'pack-desc', label: 'Pack size, high to low' }
]

export default function ProductsPage() {
  const navigate = useNavigate()

  // Pack Size Slider & Apply State (Min 10 kg to Max 50 kg)
  const MIN_PACK = 10
  const MAX_PACK = 50
  const [sliderValue, setSliderValue] = useState(MAX_PACK)
  const [appliedMaxPack, setAppliedMaxPack] = useState(MAX_PACK)

  // Sort By Popover State
  const [sortBy, setSortBy] = useState('featured')
  const [sortOpen, setSortOpen] = useState(false)

  // Dual-Column B2B Quote List Drawer State
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false)
  const [supplyTier, setSupplyTier] = useState('grower-direct')
  const [quoteItems, setQuoteItems] = useState([
    {
      product: MRUDA_PRODUCTS[0],
      pack: LOT_OPTIONS[1],
      qty: 1
    }
  ])

  const filteredAndSortedProducts = useMemo(() => {
    const list = MRUDA_PRODUCTS.filter((p) => p.packKg <= appliedMaxPack)
    if (sortBy === 'pack-asc') {
      return [...list].sort((a, b) => a.packKg - b.packKg)
    }
    if (sortBy === 'pack-desc') {
      return [...list].sort((a, b) => b.packKg - a.packKg)
    }
    return [...list].sort((a, b) => a.featuredRank - b.featuredRank)
  }, [appliedMaxPack, sortBy])

  const openProductDetailPage = (product) => {
    navigate(`/products/${product.slug}`)
  }

  const handleAddToQuoteList = (product, pack = LOT_OPTIONS[1]) => {
    setQuoteItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id)
      if (existingIdx > -1) {
        const updated = [...prev]
        updated[existingIdx] = {
          ...updated[existingIdx],
          qty: updated[existingIdx].qty + 1,
          pack
        }
        return updated
      }
      return [...prev, { product, pack, qty: 1 }]
    })
    setQuoteDrawerOpen(true)
  }

  const updateQuoteQty = (productId, delta) => {
    setQuoteItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, qty: Math.max(0, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  const removeQuoteItem = (productId) => {
    setQuoteItems((prev) => prev.filter((item) => item.product.id !== productId))
  }

  const complementaryProducts = MRUDA_PRODUCTS.filter(
    (p) => !quoteItems.some((q) => q.product.id === p.id)
  )

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.id === sortBy)?.label || 'Featured'

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#1E293B] font-sans selection:bg-[#f5a623] selection:text-[#052e16]">
      <Header />

      {/* =================================================================== */}
      {/* MAIN WRAPPER: VIAN AGRO BOTANICAL OFF-WHITE CANVAS (#FAFBF9) */}
      {/* =================================================================== */}
      <main className="flex-1 bg-[#FAFBF9] pt-14 sm:pt-15">
        {/* ================================================================= */}
        {/* 1. COLLECTION HERO BANNER */}
        {/* ================================================================= */}
        <section
          aria-label="Flagship Crop Nutrition Collection Banner"
          className="relative w-full h-[230px] sm:h-[330px] lg:h-[416px] overflow-hidden bg-[#121212]"
        >
          <img
            src="/Products/ftn-agro-banner.jpg"
            alt="Vian Agro Science Flagship Crop Nutrition Collection Flat-Lay"
            className="w-full h-full object-cover object-center"
          />

          {/* Top-Left Breadcrumb Overlay Pill */}
          <div className="absolute top-4 sm:top-6 left-0 right-0 z-10">
            <div className="max-w-[1560px] mx-auto px-5 md:px-10">
              <nav aria-label="Breadcrumb">
                <ol className="inline-flex items-center gap-2 bg-black/35 backdrop-blur-[2px] px-3 py-1 rounded-none text-[11px] sm:text-[12px] tracking-[1.2px] leading-[20.8px]">
                  <li>
                    <Link
                      to="/"
                      className="text-white/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li className="text-white/90">/</li>
                  <li className="text-white font-semibold">
                    Vian Agro Core Formulations
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. PRODUCTS SECTION CONTAINER (max-w-[1560px]) */}
        {/* ================================================================= */}
        <div className="max-w-[1560px] mx-auto px-5 md:px-10 pt-7 md:pt-10 pb-16 md:pb-24">
          {/* =============================================================== */}
          {/* SINGLE-ROW EDITORIAL UTILITY, PACK SIZE FILTER & SORT BAR */}
          {/* =============================================================== */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 mb-7 border-b border-[#DED9D5]/60">
            {/* Left: Live Product Count + B2B Enquiry Bag Trigger */}
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-4">
              <span className="font-bold text-[13px] sm:text-[14px] uppercase tracking-[1.4px] text-[#282828]">
                {filteredAndSortedProducts.length} PRODUCTS
              </span>

              <button
                type="button"
                onClick={() => setQuoteDrawerOpen(true)}
                className="inline-flex items-center gap-2 h-[34px] px-3.5 bg-[#F4F8F5] hover:bg-[#0B4A38] text-[#0B4A38] hover:text-white border border-[#0B4A38]/20 rounded-none text-[11px] font-bold uppercase tracking-[1.4px] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#7ea937]" />
                <span>B2B Enquiry List ({quoteItems.length})</span>
              </button>
            </div>

            {/* Right: Pack Size Range Filter Group + Sort By Popover */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 lg:min-w-[58%] justify-end">
              {/* Control 1: Pack Size Filter Group */}
              <div className="flex items-center gap-3.5 flex-1 sm:max-w-[460px]">
                <button
                  type="button"
                  id="ftn-pack-apply-btn"
                  onClick={() => setAppliedMaxPack(sliderValue)}
                  className="h-[34px] px-4 bg-[#0B4A38] hover:bg-[#7ea937] text-white border border-[#0B4A38] rounded-none font-bold text-[12px] uppercase tracking-[1.4px] transition-colors shrink-0 cursor-pointer"
                >
                  APPLY
                </button>

                <span className="font-bold text-[13px] uppercase tracking-[1.2px] text-[#282828]/70 shrink-0">
                  PACKING
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[11px] uppercase tracking-[1.2px] text-[#282828]/50 font-bold">
                      RANGE
                    </span>
                    <span
                      id="ftn-pack-range-display"
                      className="font-bold text-[13px] text-[#282828]"
                    >
                      {MIN_PACK} kg – {sliderValue} kg
                    </span>
                  </div>
                  <input
                    id="ftn-pack-range-slider"
                    type="range"
                    min={MIN_PACK}
                    max={MAX_PACK}
                    step={5}
                    value={sliderValue}
                    onChange={(e) => {
                      const val = Number(e.target.value)
                      setSliderValue(val)
                      setAppliedMaxPack(val)
                    }}
                    className="w-full h-[3px] bg-[#DED9D5] accent-[#282828] cursor-pointer block"
                  />
                </div>
              </div>

              {/* Control 2: Sort By Popover */}
              <div className="relative flex items-center shrink-0">
                <span className="font-bold text-[13px] uppercase tracking-[1.2px] text-[#282828]/65 pr-2">
                  SORT BY
                </span>
                <button
                  type="button"
                  id="ftn-sort-popover-trigger"
                  onClick={() => setSortOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 py-1 font-bold text-[13px] uppercase tracking-[1.2px] text-[#282828] cursor-pointer"
                >
                  <span>{currentSortLabel}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      sortOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {sortOpen && (
                  <div className="absolute right-0 top-full mt-2 w-[228px] bg-[#FEF8F4] border border-[#DED9D5] shadow-2xl rounded-none z-30">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#DED9D5]">
                      <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#282828]/70">
                        SORT BY
                      </span>
                      <button
                        type="button"
                        onClick={() => setSortOpen(false)}
                        aria-label="Close sort menu"
                        className="text-[#0B4A38] hover:text-[#7ea937] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="py-1">
                      {SORT_OPTIONS.map((opt) => {
                        const isSelected = sortBy === opt.id
                        return (
                          <button
                            type="button"
                            key={opt.id}
                            onClick={() => {
                              setSortBy(opt.id)
                              setSortOpen(false)
                            }}
                            className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'bg-[#F4F8F5] text-[#0B4A38] font-semibold'
                                : 'text-[#1E293B]/85 hover:bg-[#F4F8F5]/60 font-normal'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#7ea937]" />}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* 3. PRODUCT CARDS & 3-COLUMN GRID (div#ftn-collection-grid) */}
          {/* Exact FTN UI: Zero border, zero radius, 4:5 box, slide-up CTA */}
          {/* =============================================================== */}
          <div
            id="ftn-collection-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 md:gap-y-12"
          >
            {filteredAndSortedProducts.map((product) => (
              <article
                key={product.id}
                className="ftn-collection-card product-item group relative flex flex-col bg-[#FAFBF9] rounded-none"
              >
                {/* 4:5 Vertical Portrait Media Box */}
                <div
                  onClick={() => openProductDetailPage(product)}
                  className={`ftn-product-media-box product-item__image-wrapper relative block w-full aspect-[4/5] overflow-hidden mb-4 md:mb-6 cursor-pointer rounded-none border border-[#0B4A38]/10 ${
                    product.isPlaceholder ? 'bg-[#F1F4EF]' : 'bg-[#F4F8F5]'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className={`product-item__primary-image w-full h-full object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                      product.isPlaceholder ? 'object-contain p-2' : 'object-cover'
                    }`}
                  />

                  {/* Slide-Up Quick CTA Overlay */}
                  <div className="product-item__quick-form hidden lg:block absolute bottom-0 left-0 right-0 p-[10px] z-20 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-in-out">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        openProductDetailPage(product)
                      }}
                      className="w-full h-[44px] bg-[#FAFBF9] text-[#0B4A38] border border-[#0B4A38]/20 hover:bg-[#0B4A38] hover:text-white hover:border-[#0B4A38] text-[12px] font-semibold uppercase tracking-[1.8px] transition-colors rounded-none cursor-pointer"
                    >
                      + VIEW DETAILS &amp; ENQUIRE
                    </button>
                  </div>
                </div>

                {/* Clean Editorial Card Info: Title, Spec/Dosage, Packing Size */}
                <div className="product-item__info flex flex-col justify-start grow text-left">
                  <Link
                    to={`/products/${product.slug}`}
                    className="product-item-meta__title block font-playfair font-semibold text-[15px] sm:text-[16px] leading-[1.5] text-[#0B4A38] hover:text-[#7ea937] transition-colors"
                  >
                    {product.title} — {product.subtitle}
                  </Link>

                  <div className="product-item-meta__price-list-container mt-1.5 inline-flex flex-wrap items-baseline">
                    <span className="price font-bold text-[14px] text-[#282828]">
                      Packing Size: {product.packKg} kg
                    </span>
                    <span className="font-normal text-[13px] text-[#282828]/80 ml-1.5">
                      • Orchard: {product.dosageOrchard} | Vegetable: {product.dosageVegetable}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* =================================================================== */}
      {/* 4. DUAL-COLUMN B2B QUOTE LIST DRAWER (Exact FTN Structure) */}
      {/* =================================================================== */}
      {quoteDrawerOpen && (
        <div
          onClick={() => setQuoteDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[880px] h-full bg-[#FEF8F4] text-[#282828] shadow-2xl border-l border-[#DED9D5] grid grid-cols-1 md:grid-cols-12 overflow-y-auto"
          >
            {/* Left Column: COMPLEMENTARY FORMULATIONS (#F5F2EE) */}
            <aside className="md:col-span-5 bg-[#F5F2EE] p-6 border-b md:border-b-0 md:border-r border-[#DED9D5] space-y-5">
              <div className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#282828]/75 pb-3 border-b border-[#DED9D5]">
                COMPLEMENTARY FORMULATIONS
              </div>

              <div className="space-y-5">
                {(complementaryProducts.length > 0
                  ? complementaryProducts
                  : MRUDA_PRODUCTS.slice(0, 3)
                ).map((comp) => (
                  <div
                    key={comp.id}
                    className="flex items-start gap-3.5 pb-4 border-b border-[#DED9D5]/60"
                  >
                    <img
                      src={comp.image}
                      alt={comp.shortName}
                      className="w-16 h-20 object-cover bg-[#EFECE6] shrink-0 border border-[#DED9D5]"
                    />
                    <div className="space-y-1 min-w-0">
                      <h4 className="font-playfair font-semibold text-[14px] text-[#282828] leading-snug">
                        {comp.shortName}
                      </h4>
                      <p className="text-[11.5px] text-[#282828]/75 leading-snug">
                        {comp.packingSize}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAddToQuoteList(comp, LOT_OPTIONS[1])}
                        className="text-[12px] font-semibold text-[#0B4A38] underline underline-offset-4 hover:text-[#7ea937] cursor-pointer pt-0.5 block"
                      >
                        + Add to enquiry
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Right Column: B2B Quote List (#FAFBF9) */}
            <div className="md:col-span-7 bg-[#FAFBF9] p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#0B4A38]/15">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 bg-[#7ea937] inline-block" />
                    <h3 className="font-playfair font-medium text-[20px] sm:text-[22px] text-[#0B4A38]">
                      B2B Quote List ({quoteItems.length} formulations)
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuoteDrawerOpen(false)}
                    aria-label="Close B2B Quote Drawer"
                    className="text-[#0B4A38] hover:text-[#7ea937] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Selected Line Items */}
                {quoteItems.length === 0 ? (
                  <div className="py-10 text-center text-[14px] text-[#1E293B]/70">
                    Your B2B Quote List is empty. Click any formulation to add it.
                  </div>
                ) : (
                  <div className="space-y-5">
                    {quoteItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-start gap-4 pb-5 border-b border-[#0B4A38]/15"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.shortName}
                          className="w-20 h-24 object-cover bg-[#F4F8F5] border border-[#0B4A38]/15 shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="font-playfair font-semibold text-[15px] text-[#0B4A38] leading-snug">
                            {item.product.title}
                          </h4>
                          <p className="text-[12px] text-[#1E293B]/75">
                            {item.product.specLine}
                          </p>
                          <p className="text-[12px] font-semibold text-[#7ea937]">
                            {item.product.packingSize} • Orchard: {item.product.dosageOrchard} | Vegetable: {item.product.dosageVegetable}
                          </p>

                          <div className="pt-2 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#0B4A38]/20 bg-white">
                              <button
                                type="button"
                                onClick={() => updateQuoteQty(item.product.id, -1)}
                                className="w-7 h-7 flex items-center justify-center text-sm font-bold hover:bg-[#F4F8F5] cursor-pointer"
                              >
                                −
                              </button>
                              <span className="px-3 text-xs font-bold">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuoteQty(item.product.id, 1)}
                                className="w-7 h-7 flex items-center justify-center text-sm font-bold hover:bg-[#F4F8F5] cursor-pointer"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeQuoteItem(item.product.id)}
                              className="text-[12px] text-[#1E293B]/65 hover:text-[#0B4A38] underline cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Custom Agronomy Callout Box */}
                <div className="border border-[#0B4A38]/15 bg-[#F4F8F5] p-4 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="font-playfair font-semibold text-[14px] text-[#0B4A38]">
                      Need Custom Soil-Based Nutrition or Urja Soil Coating Guidance?
                    </h4>
                    <p className="text-[12px] text-[#1E293B]/75">
                      Get stage-wise dosage charts for your orchard or vegetable acreage.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteDrawerOpen(false)
                      navigate('/crop-solutions')
                    }}
                    className="px-3.5 py-2 bg-[#0B4A38] hover:bg-[#7ea937] text-white text-[11px] font-bold uppercase tracking-[1.4px] shrink-0 cursor-pointer transition-colors"
                  >
                    CROP GUIDES →
                  </button>
                </div>

                {/* Supply & Production Tier Radio Group */}
                <div className="space-y-2.5 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#0B4A38]/75">
                    SUPPLY &amp; DISPATCH TIER
                  </div>

                  <label className="flex items-start gap-3 p-3 border border-[#0B4A38]/15 bg-white cursor-pointer">
                    <input
                      type="radio"
                      name="supplyTier"
                      checked={supplyTier === 'grower-direct'}
                      onChange={() => setSupplyTier('grower-direct')}
                      className="mt-1 accent-[#0B4A38]"
                    />
                    <div className="text-[12.5px]">
                      <div className="font-semibold text-[#052e16]">
                        Commercial Grower / Orchard Direct Batch
                      </div>
                      <div className="text-[11.5px] text-[#7ea937] font-medium">
                        100% Quality Tested • Includes Crop-Stage Dosage Sheet
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3 border border-[#0B4A38]/15 bg-white cursor-pointer">
                    <input
                      type="radio"
                      name="supplyTier"
                      checked={supplyTier === 'bulk-distributor'}
                      onChange={() => setSupplyTier('bulk-distributor')}
                      className="mt-1 accent-[#0B4A38]"
                    />
                    <div className="text-[12.5px]">
                      <div className="font-semibold text-[#052e16]">
                        Bulk Distributor / FPO Master Lot (100 – 1000 Bags)
                      </div>
                      <div className="text-[11.5px] text-[#1E293B]/70">
                        Volume dealership tier dispatch &amp; priority regional logistics
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="pt-6 mt-6 border-t border-[#0B4A38]/15 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[1.4px] text-[#0B4A38]/80">
                  <span>{quoteItems.length} LINE ITEMS SELECTED</span>
                  <span>24-HR AGRONOMY RESPONSE</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const summary = quoteItems
                      .map((i) => `${i.product.shortName} (${i.product.packingSize} - ${i.pack} x ${i.qty})`)
                      .join(', ')
                    setQuoteDrawerOpen(false)
                    navigate(`/contact?product=${encodeURIComponent(summary || 'Mruda Core Products')}`)
                  }}
                  className="w-full h-[48px] bg-[#0B4A38] hover:bg-[#7ea937] text-white text-[12px] font-semibold uppercase tracking-[2px] transition-colors rounded-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>SUBMIT B2B RFQ ENQUIRY</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
