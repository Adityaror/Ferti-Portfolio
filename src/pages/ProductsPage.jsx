import React, { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, X, Check, ShoppingBag, ArrowRight } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

// ============================================================================
// THE 5 CORE VIAN AGRO PRODUCTS FROM public/Products/
// With Exact Hindi & English Agronomic Descriptions
// ============================================================================
const FTN_AGRO_PRODUCTS = [
  {
    id: 'ftn-col-01',
    slug: 'mruda-potash',
    title: 'Vian Agro Mruda Potash (मृदा पोटाश) — PDM Potash K₂O Fertilizer',
    shortName: 'Mruda Potash (मृदा पोटाश)',
    image: '/Products/image (3).png',
    netWeight: 'Net Weight: 50 kg',
    specLine: 'Grade: PDM Potash K₂O • Stage: Fruit Sizing, Grain Filling & Maturity',
    shortDesc: 'फलों का आकार, वजन, चमक व बीमारियों से लड़ने की शक्ति',
    kaam: 'यह एक प्राइमरी न्यूट्रिएंट फर्टिलाइज़र (Potassium) है। पोटैशियम पौधों की अंदरूनी ताकत बढ़ाता है, उन्हें बीमारियों से लड़ने की शक्ति देता है, और फल/फूलों की क्वालिटी, साइज़, चमक व रंग को बेहतर बनाता है।',
    dose: '10-15 kg/एकड़ (मिट्टी/ड्रिप) या 2-3 gm/Litre (स्प्रे)',
    price: 1450,
    bestSellingRank: 1
  },
  {
    id: 'ftn-col-02',
    slug: 'bhu-vardhan',
    title: 'Vian Agro Bhu-Vardhan (भू-वर्धन) — 100% NPK Organic Manure',
    shortName: 'Bhu-Vardhan (भू-वर्धन)',
    image: '/Products/image (4).png',
    netWeight: 'Net Weight: 50 kg',
    specLine: 'Grade: 100% NPK Organic Manure • Stage: Basal Application & Land Prep',
    shortDesc: '100% जैविक खाद (Organic Manure) व जड़ों का तेज विकास',
    kaam: 'यह एक 100% Organic Manure (खाद) है जो मिट्टी की उर्वरक शक्ति (fertility) और टेक्सचर को सुधारने के काम आती है। यह मिट्टी में माइक्रोबियल एक्टिविटी बढ़ाती है जिससे जड़ों (roots) का विकास तेजी से होता है।',
    dose: '50-100 kg/एकड़ (बुवाई पूर्व मिट्टी में)',
    price: 1150,
    bestSellingRank: 2
  },
  {
    id: 'ftn-col-03',
    slug: 'mruda-carbion',
    title: 'Vian Agro Mruda CARBION — High-Density Organic Carbon Granules',
    shortName: 'Mruda CARBION (कार्बियन)',
    image: '/Products/image (5).png',
    netWeight: 'Net Weight: 10 kg',
    specLine: 'Grade: Active Organic Carbon Granules • Stage: Soil Rejuvenation & Root Strike',
    shortDesc: 'ऑर्गेनिक कार्बन, नमी धारण क्षमता व पोषक तत्व अवशोषण',
    kaam: 'यह मिट्टी में ऑर्गेनिक कार्बन की मात्रा को बढ़ाने के लिए होता है। ऑर्गेनिक कार्बन मिट्टी की मॉइस्चर रिटेनिंग कैपेसिटी (पानी रोकने की क्षमता) और न्यूट्रिएंट अपटेक को बेहतर बनाता है ताकि पौधा ज़मीन से जरूरी पोषण आसानी से ले सके।',
    dose: '2-3 Litre/kg प्रति एकड़ (ड्रिप या मिट्टी में मिलाना)',
    price: 950,
    bestSellingRank: 3
  },
  {
    id: 'ftn-col-04',
    slug: 'mruda-sanjivani',
    title: 'Vian Agro Mruda Sanjivani (मृदा संजीवनी) — Bio-Vitalizer & Organic Manure',
    shortName: 'Mruda Sanjivani (संजीवनी)',
    image: '/Products/image (6).png',
    netWeight: 'Net Weight: 50 kg',
    specLine: 'Grade: Bio-Stimulant & Organic Manure • Stage: Vegetative, Pre-Flowering & Fruit Set',
    shortDesc: 'पौधों की जीवन शक्ति, फूल-फल टिकाव व तनाव से सुरक्षा',
    kaam: 'यह एक शक्तिशाली प्लांट वाइटलाइज़र व बायो-स्टिमुलेंट है जो पौधे की अंदरूनी ताकत बढ़ाता है, अत्यधिक गर्मी/सूखे के तनाव से बचाता है, और फूल झड़ने (flower drop) से रोककर बंपर पैदावार सुनिश्चित करता है।',
    dose: '50 kg/एकड़ (बेसल) या 1.5 - 2 ml/Litre (स्प्रे)',
    price: 1350,
    bestSellingRank: 4
  },
  {
    id: 'ftn-col-05',
    slug: 'mruda-potash-reserve',
    title: 'Vian Agro Mruda Potash Finisher Edition (मृदा पोटाश) — Export Brix & Luster K₂O',
    shortName: 'Mruda Potash Finisher (पोटाश)',
    image: '/Products/image (7).png',
    netWeight: 'Net Weight: 50 kg',
    specLine: 'Grade: High-K₂O Export Finisher • Stage: Peak Ripening, Color & Brix Surge',
    shortDesc: 'एक्सपोर्ट क्वालिटी फल चमक, शर्करा (Brix) भराव व दाना मजबूती',
    kaam: 'यह विशेष पोटाश फॉर्मूलेशन तुड़ाई से पूर्व फलों और दानों में अधिकतम वजन, गहरा प्राकृतिक रंग, उच्च मिठास (Brix) और भंडारण क्षमता (Shelf-life) बढ़ाने के लिए तैयार किया गया है।',
    dose: '10-15 kg/एकड़ (फल विकास एवं पकने की अवस्था में)',
    price: 1650,
    bestSellingRank: 5
  }
]

const PACK_OPTIONS = [
  '1 Bag — Field Trial Pack (Standard Net Weight)',
  '10 Bags — Commercial Orchard Lot (Recommended)',
  '25 Bags — Multi-Acre Grower / FPO Block',
  '100+ Bags — Regional Dealership / Bulk Tier',
  'Custom Agronomic Schedule & Mixed Pallet'
]

const SORT_OPTIONS = [
  { id: 'best-selling', label: 'Best selling' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' }
]

export default function ProductsPage() {
  const navigate = useNavigate()

  // Price Slider & Apply State (Min ₹950 to Max ₹1,650)
  const MIN_PRICE = 950
  const MAX_PRICE = 1650
  const [sliderValue, setSliderValue] = useState(MAX_PRICE)
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(MAX_PRICE)

  // Sort By Popover State
  const [sortBy, setSortBy] = useState('best-selling')
  const [sortOpen, setSortOpen] = useState(false)

  // Custom Specification Modal State (Triggered on Product Click)
  const [activeModalProduct, setActiveModalProduct] = useState(null)
  const [selectedPackOption, setSelectedPackOption] = useState(PACK_OPTIONS[1])

  // Dual-Column B2B Quote List Drawer State
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false)
  const [supplyTier, setSupplyTier] = useState('grower-direct')
  const [quoteItems, setQuoteItems] = useState([
    {
      product: FTN_AGRO_PRODUCTS[0],
      pack: PACK_OPTIONS[1],
      qty: 1
    }
  ])

  const filteredAndSortedProducts = useMemo(() => {
    const list = FTN_AGRO_PRODUCTS.filter((p) => p.price <= appliedMaxPrice)
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price)
    }
    return [...list].sort((a, b) => a.bestSellingRank - b.bestSellingRank)
  }, [appliedMaxPrice, sortBy])

  const openProductSpecModal = (product) => {
    setActiveModalProduct(product)
    setSelectedPackOption(PACK_OPTIONS[1])
  }

  const handleAddToQuoteList = (product, pack = PACK_OPTIONS[1]) => {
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
    setActiveModalProduct(null)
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

  const complementaryProducts = FTN_AGRO_PRODUCTS.filter(
    (p) => !quoteItems.some((q) => q.product.id === p.id)
  )

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.id === sortBy)?.label || 'Best selling'

  return (
    <div className="min-h-screen flex flex-col bg-[#FEF8F4] text-[#282828] font-sans selection:bg-[#D3322A] selection:text-white">
      <Header />

      {/* =================================================================== */}
      {/* MAIN WRAPPER: EXACT FTN #FEF8F4 WARM ALABASTER / CREAM CANVAS */}
      {/* =================================================================== */}
      <main className="flex-1 bg-[#FEF8F4] pt-14 sm:pt-15">
        {/* ================================================================= */}
        {/* 1. COLLECTION HERO BANNER (GEMINI-GENERATED LUXURY FLAT-LAY) */}
        {/* No centered text overlay; only top-left blurred breadcrumb pill */}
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
                    Flagship Crop Nutrition Edit 2026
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
          {/* SINGLE-ROW EDITORIAL UTILITY, PRICE FILTER & SORT BAR */}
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
                className="inline-flex items-center gap-2 h-[34px] px-3.5 bg-[#F5EFEA] hover:bg-[#121212] text-[#282828] hover:text-white border border-[#DED9D5] rounded-none text-[11px] font-bold uppercase tracking-[1.4px] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#D3322A]" />
                <span>B2B Enquiry List ({quoteItems.length})</span>
              </button>
            </div>

            {/* Right: Price Range Filter Group + Sort By Popover */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 lg:min-w-[58%] justify-end">
              {/* Control 1: Price Range Filter Group */}
              <div className="flex items-center gap-3.5 flex-1 sm:max-w-[460px]">
                <button
                  type="button"
                  id="ftn-price-apply-btn"
                  onClick={() => setAppliedMaxPrice(sliderValue)}
                  className="h-[34px] px-4 bg-[#282828] hover:bg-[#121212] text-white border border-[#282828] rounded-none font-bold text-[12px] uppercase tracking-[1.4px] transition-colors shrink-0 cursor-pointer"
                >
                  APPLY
                </button>

                <span className="font-bold text-[13px] uppercase tracking-[1.2px] text-[#282828]/70 shrink-0">
                  PRICE
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[11px] uppercase tracking-[1.2px] text-[#282828]/50 font-bold">
                      RANGE
                    </span>
                    <span
                      id="ftn-price-range-display"
                      className="font-bold text-[13px] text-[#282828]"
                    >
                      MRP ₹{MIN_PRICE.toLocaleString('en-IN')} – ₹{sliderValue.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    id="ftn-price-range-slider"
                    type="range"
                    min={MIN_PRICE}
                    max={MAX_PRICE}
                    step={50}
                    value={sliderValue}
                    onChange={(e) => {
                      const val = Number(e.target.value)
                      setSliderValue(val)
                      setAppliedMaxPrice(val)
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
                        className="text-[#282828] hover:text-[#D3322A] cursor-pointer"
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
                                ? 'bg-[#F5EFEA] text-[#121212] font-semibold'
                                : 'text-[#282828]/85 hover:bg-[#F5EFEA]/60 font-normal'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#D3322A]" />}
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
          {/* Zero border, zero radius, 4:5 portrait box, slide-up hover CTA */}
          {/* =============================================================== */}
          <div
            id="ftn-collection-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 md:gap-y-12"
          >
            {filteredAndSortedProducts.map((product) => (
              <article
                key={product.id}
                className="ftn-collection-card product-item group relative flex flex-col bg-[#FEF8F4] rounded-none"
              >
                {/* 4:5 Vertical Portrait Media Box */}
                <div
                  onClick={() => openProductSpecModal(product)}
                  className="ftn-product-media-box product-item__image-wrapper relative block w-full aspect-[4/5] overflow-hidden bg-[#F5F2EE] mb-4 md:mb-6 cursor-pointer rounded-none"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-item__primary-image w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Slide-Up Quick CTA Overlay (+ ADD TO CART) */}
                  <div className="product-item__quick-form hidden lg:block absolute bottom-0 left-0 right-0 p-[10px] z-20 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-in-out">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        openProductSpecModal(product)
                      }}
                      className="w-full h-[44px] bg-[#FEF8F4] text-[#282828] border border-[#DED9D5] hover:bg-[#121212] hover:text-white hover:border-[#121212] text-[12px] font-semibold uppercase tracking-[1.8px] transition-colors rounded-none cursor-pointer"
                    >
                      + ADD TO CART
                    </button>
                  </div>
                </div>

                {/* Left-Aligned 3-Line Editorial Metadata + Hindi Description */}
                <div className="product-item__info flex flex-col justify-start grow text-left">
                  <a
                    href={`#${product.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      openProductSpecModal(product)
                    }}
                    className="product-item-meta__title block font-playfair font-semibold text-[15px] sm:text-[16px] leading-[1.5] text-[#282828] hover:text-[#D3322A] transition-colors"
                  >
                    {product.title}
                  </a>

                  <div className="product-item-meta__price-list-container mt-1.5 inline-flex flex-wrap items-baseline">
                    <span className="price font-bold text-[14px] text-[#282828]">
                      MRP ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="font-normal text-[13px] text-[#282828]/80 ml-1">
                      (Incl. of Taxes)
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* =================================================================== */}
      {/* 4. CUSTOM FORMULATION SPECIFICATION MODAL (Warm Parchment #EDE2D5) */}
      {/* =================================================================== */}
      {activeModalProduct && (
        <div
          onClick={() => setActiveModalProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-[460px] bg-[#EDE2D5] text-[#282828] p-7 sm:p-10 shadow-2xl border border-[#DED9D5] rounded-none"
          >
            {/* Close X Button */}
            <button
              type="button"
              onClick={() => setActiveModalProduct(null)}
              aria-label="Close configuration modal"
              className="absolute top-5 right-5 text-[#282828] hover:text-[#D3322A] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block font-bold text-[10px] uppercase tracking-[2px] text-[#D3322A] mb-1.5">
              CUSTOM FORMULATION SPECIFICATION
            </span>

            <h2 className="font-playfair font-medium text-[24px] sm:text-[26px] leading-[1.15] text-[#282828] mb-2.5">
              Select Pack Size &amp; Lot Tier
            </h2>

            <p className="text-[14px] leading-[1.6] text-[#282828]/85 mb-4">
              Configure your required pack volume or dealership lot for{' '}
              <strong className="font-semibold text-[#121212]">
                {activeModalProduct.title}
              </strong>
              .
            </p>

            {/* Full Agronomic Details Box */}
            <div className="bg-[#FEF8F4]/75 border border-[#DED9D5] p-3.5 mb-5 space-y-1.5 text-[12.5px] text-[#282828]">
              <div>
                <strong className="uppercase tracking-wider text-[11px] text-[#D3322A] block">
                  मुख्य कार्य (Agronomic Function):
                </strong>
                <span>{activeModalProduct.kaam}</span>
              </div>
              <div className="pt-1 border-t border-[#DED9D5]/70 flex flex-col gap-0.5 text-[12px]">
                <span>
                  <strong>सिफारिश मात्रा (Dosage):</strong> {activeModalProduct.dose}
                </span>
                <span>
                  <strong>पैकिंग (Net Weight):</strong> {activeModalProduct.netWeight}
                </span>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <label
                htmlFor="ftn-spec-length-select"
                className="block font-bold text-[11px] uppercase tracking-[1.5px] text-[#282828]"
              >
                REQUIRED PACK SIZE / PACKAGING
              </label>
              <select
                id="ftn-spec-length-select"
                value={selectedPackOption}
                onChange={(e) => setSelectedPackOption(e.target.value)}
                className="w-full bg-[#FEF8F4] border border-[#282828] px-4 py-3 text-[14px] text-[#282828] rounded-none focus:outline-none"
              >
                {PACK_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => handleAddToQuoteList(activeModalProduct, selectedPackOption)}
              className="w-full h-[48px] bg-[#121212] hover:bg-[#D3322A] text-white text-[12px] font-semibold uppercase tracking-[2px] transition-colors rounded-none cursor-pointer"
            >
              ADD TO B2B ENQUIRY LIST
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 5. DUAL-COLUMN B2B QUOTE LIST DRAWER (Exact FTN Structure) */}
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
                  : FTN_AGRO_PRODUCTS.slice(0, 3)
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
                        {comp.shortDesc}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAddToQuoteList(comp, PACK_OPTIONS[1])}
                        className="text-[12px] font-semibold text-[#D3322A] underline underline-offset-4 hover:text-[#121212] cursor-pointer pt-0.5 block"
                      >
                        + Add to enquiry
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Right Column: B2B Quote List (#FEF8F4) */}
            <div className="md:col-span-7 bg-[#FEF8F4] p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#DED9D5]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 bg-[#D3322A] inline-block" />
                    <h3 className="font-playfair font-medium text-[20px] sm:text-[22px] text-[#282828]">
                      B2B Quote List ({quoteItems.length} formulations)
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuoteDrawerOpen(false)}
                    aria-label="Close B2B Quote Drawer"
                    className="text-[#282828] hover:text-[#D3322A] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Selected Line Items */}
                {quoteItems.length === 0 ? (
                  <div className="py-10 text-center text-[14px] text-[#282828]/70">
                    Your B2B Quote List is empty. Click any formulation to add it.
                  </div>
                ) : (
                  <div className="space-y-5">
                    {quoteItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-start gap-4 pb-5 border-b border-[#DED9D5]"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.shortName}
                          className="w-20 h-24 object-cover bg-[#F5F2EE] border border-[#DED9D5] shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="font-playfair font-semibold text-[15px] text-[#282828] leading-snug">
                            {item.product.title}
                          </h4>
                          <p className="text-[12px] text-[#282828]/75">
                            {item.product.specLine}
                          </p>
                          <p className="text-[12px] font-semibold text-[#D3322A]">
                            Spec: {item.pack} • Dose: {item.product.dose}
                          </p>

                          <div className="pt-2 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#DED9D5] bg-white">
                              <button
                                type="button"
                                onClick={() => updateQuoteQty(item.product.id, -1)}
                                className="w-7 h-7 flex items-center justify-center text-sm font-bold hover:bg-[#F5EFEA] cursor-pointer"
                              >
                                −
                              </button>
                              <span className="px-3 text-xs font-bold">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuoteQty(item.product.id, 1)}
                                className="w-7 h-7 flex items-center justify-center text-sm font-bold hover:bg-[#F5EFEA] cursor-pointer"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeQuoteItem(item.product.id)}
                              className="text-[12px] text-[#282828]/65 hover:text-[#D3322A] underline cursor-pointer"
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
                <div className="border border-[#DED9D5] bg-[#F5EFEA]/60 p-4 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="font-playfair font-semibold text-[14px] text-[#282828]">
                      Need Custom Soil-Based Fertigation or FPO Branding?
                    </h4>
                    <p className="text-[12px] text-[#282828]/75">
                      Get stage-wise dosage charts for your exact crop acreage.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteDrawerOpen(false)
                      navigate('/crop-solutions')
                    }}
                    className="px-3.5 py-2 bg-[#121212] hover:bg-[#D3322A] text-white text-[11px] font-bold uppercase tracking-[1.4px] shrink-0 cursor-pointer transition-colors"
                  >
                    CROP GUIDES →
                  </button>
                </div>

                {/* Supply & Production Tier Radio Group */}
                <div className="space-y-2.5 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#282828]/75">
                    SUPPLY &amp; DISPATCH TIER
                  </div>

                  <label className="flex items-start gap-3 p-3 border border-[#DED9D5] bg-white cursor-pointer">
                    <input
                      type="radio"
                      name="supplyTier"
                      checked={supplyTier === 'grower-direct'}
                      onChange={() => setSupplyTier('grower-direct')}
                      className="mt-1 accent-[#D3322A]"
                    />
                    <div className="text-[12.5px]">
                      <div className="font-semibold text-[#121212]">
                        Commercial Grower / Orchard Direct Batch
                      </div>
                      <div className="text-[11.5px] text-[#D3322A] font-medium">
                        100% ISO 9001:2015 QC Tested • Includes Stage Dosage Sheet
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3 border border-[#DED9D5] bg-white cursor-pointer">
                    <input
                      type="radio"
                      name="supplyTier"
                      checked={supplyTier === 'bulk-distributor'}
                      onChange={() => setSupplyTier('bulk-distributor')}
                      className="mt-1 accent-[#D3322A]"
                    />
                    <div className="text-[12.5px]">
                      <div className="font-semibold text-[#121212]">
                        Bulk Distributor / FPO Master Lot (100 – 1000 Bags)
                      </div>
                      <div className="text-[11.5px] text-[#282828]/70">
                        Volume B2B dealership tier pricing &amp; priority territory dispatch
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="pt-6 mt-6 border-t border-[#DED9D5] space-y-3">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[1.4px] text-[#282828]/80">
                  <span>{quoteItems.length} LINE ITEMS SELECTED</span>
                  <span>24-HR AGRONOMY RESPONSE</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const summary = quoteItems
                      .map((i) => `${i.product.shortName} (${i.pack} x ${i.qty})`)
                      .join(', ')
                    setQuoteDrawerOpen(false)
                    navigate(`/contact?product=${encodeURIComponent(summary || 'Vian Core Products')}`)
                  }}
                  className="w-full h-[48px] bg-[#D3322A] hover:bg-[#121212] text-white text-[12px] font-semibold uppercase tracking-[2px] transition-colors rounded-none flex items-center justify-center gap-2 cursor-pointer"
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
