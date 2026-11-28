import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Minus, MapPin } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FARM_PHOTOS, COMPARISON_ROWS } from '../data/brandPagesData'

const ADVANTAGE_PILLARS = [
  {
    number: '01',
    title: 'Zero-Chloride Purity',
    stat: '0% Salt Ballast',
    photo: FARM_PHOTOS.tomatoClusters,
    shapeClass: 'rounded-t-[120px] rounded-b-none',
    detail: 'Free of sodium and excess chloride so sensitive orchard roots, polyhouse beds, and drip emitters stay salt-free.'
  },
  {
    number: '02',
    title: '94%+ Uptake Efficiency',
    stat: '35% Less Waste',
    photo: FARM_PHOTOS.mangoDrip,
    shapeClass: 'rounded-tr-[80px] rounded-bl-[80px]',
    detail: 'Synchronized Nutrigation™ and carbon-chelated formulas cut soil fixation and leaching compared to bulk granular blends.'
  },
  {
    number: '03',
    title: 'BER & Cracking Shield',
    stat: '14°+ Brix Finish',
    photo: FARM_PHOTOS.muskmelonMulch,
    shapeClass: 'rounded-tl-[80px] rounded-br-[80px]',
    detail: 'Balanced Calcium-Boron and chloride-free Potash reinforce fruit cell walls for 450g+ export caliber and thick rind.'
  },
  {
    number: '04',
    title: '36+ Field Proofs',
    stat: 'Pan-India Tested',
    photo: FARM_PHOTOS.datePalmClusters,
    shapeClass: 'rounded-b-[120px] rounded-t-none',
    detail: 'Field-validated from arid Kutch date palms and Rajasthan pomegranates to Maharashtra vineyards and chili corridors.'
  }
]

const REGIONAL_PROOFS = [
  {
    id: 'gujarat',
    label: 'Gujarat',
    belt: 'Gujarat Arid & Horticulture Belt',
    crops: 'Date Palm (Kutch), Mango, Papaya & Dragon Fruit',
    result: '100kg+ Date Palm Load',
    photo: FARM_PHOTOS.datePalmClusters,
    summary:
      'In saline and arid Kutch soils, Vian Organic + NPK carbon gels and chloride-free potassium programs sustain 10+ heavy golden-red date clusters per palm without salt burn.',
    points: [
      'Zero root-zone salt accumulation under drip irrigation',
      'Export-grade Barhi date crunch and retail clamshell grading',
      '35+ stacked fruits per tree on commercial Red Lady papaya blocks'
    ]
  },
  {
    id: 'rajasthan',
    label: 'Rajasthan',
    belt: 'Rajasthan Pomegranate & Riverbed Plains',
    crops: 'Bhagwa Pomegranate, Muskmelon & Cauliflower',
    result: '450g+ Export Pomegranate',
    photo: FARM_PHOTOS.pomegranateHarvest,
    summary:
      'Across arid Rajasthan orchards and mulched muskmelon beds, Vian Calcium-Boron and Potash finishers eliminate fruit cracking while pushing muskmelon sweetness past 14° Brix.',
    points: [
      '90%+ hermaphrodite flower retention during Bahar bloom',
      'Ruby-red aril density and sunburn-protected rind elasticity',
      'Dense, crack-free netting across bumper muskmelon harvests'
    ]
  },
  {
    id: 'maharashtra',
    label: 'Maharashtra',
    belt: 'Maharashtra Vineyard & Polyhouse Corridor',
    crops: 'Export Grapes (Nashik), Pomegranate & Polyhouse Strawberry',
    result: 'Zero Residue Export Grade',
    photo: FARM_PHOTOS.strawberryPolyhouse,
    summary:
      'Precision pre-bloom panicle elongation in Nashik vineyards and low-EC polyhouse strawberry feeding deliver uniform berry size, glossy finish, and long cold-chain life.',
    points: [
      'Uniform rachis elongation and berry sizing without residue',
      'High-Brix strawberries under climate-controlled polyhouses',
      'FCO marine biostimulant protection during temperature swings'
    ]
  },
  {
    id: 'central-south',
    label: 'MP & South',
    belt: 'MP & Southern Chili-Vegetable Corridors',
    crops: 'Commercial Chili, Tomato, Banana & Melons',
    result: 'Zero Blossom-End Rot',
    photo: FARM_PHOTOS.tomatoClusters,
    summary:
      'In intensive mulched tomato and chili blocks, alternating high-P/K nutrition with bioavailable Calcium stops Blossom-End Rot and keeps trusses heavy from bottom to top.',
    points: [
      'Thick pericarp walls and zero dark sunken BER tips on trusses',
      'Prolific lateral branching and flower flush in IPM chili fields',
      'Clean drip lateral operation across 120-day vegetable cycles'
    ]
  }
]

export default function WhyChoosePage() {
  const [activeRegionIdx, setActiveRegionIdx] = useState(0)
  const activeRegion = REGIONAL_PROOFS[activeRegionIdx]

  return (
    <div className="min-h-screen flex flex-col bg-[#FEF8F4] text-[#282828] font-sans selection:bg-[#D3322A] selection:text-white">
      <Header />

      <main className="flex-1 bg-[#FEF8F4] pt-14 sm:pt-15">
        {/* ================================================================= */}
        {/* 1. CLEAN PANORAMIC WHY CHOOSE HERO BANNER (NO STUFFY OVERLAY) */}
        {/* ================================================================= */}
        <section
          aria-label="Why Choose Vian Agro Science Collection Banner"
          className="relative w-full h-[230px] sm:h-[330px] lg:h-[416px] overflow-hidden bg-[#121212]"
        >
          <img
            src="/Images/why-choose-hero-banner.jpg"
            alt="Vian Agro Science Harvest Quality and Precision Drip Nutrition Flat-Lay"
            className="w-full h-full object-cover object-center"
          />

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
                    Why Choose Vian Agro Science
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        <div className="max-w-[1560px] mx-auto px-5 md:px-10 pt-10 md:pt-14 pb-16 md:pb-24 space-y-20 md:space-y-24">
          {/* =============================================================== */}
          {/* 2. SHAPED ARCH & LEAF-CURVE ADVANTAGE GALLERY (4 COLUMNS) */}
          {/* Distinct from R&D: sculptural arch/leaf frames + centered intro */}
          {/* =============================================================== */}
          <section className="space-y-12">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[2.2px] text-[#D3322A]">
                THE VIAN ADVANTAGE • BUILT ON PURITY
              </span>
              <h1 className="font-playfair font-semibold text-3xl sm:text-4xl lg:text-[44px] text-[#282828] leading-[1.15]">
                Why Progressive Growers Trust Vian Agro
              </h1>
              <p className="text-[15px] text-[#282828]/80 leading-[1.7]">
                From zero-clogging micro-drip hygiene to export-caliber sugar Brix, every Vian formulation is engineered to outperform conventional bulk fertilizers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {ADVANTAGE_PILLARS.map((item, idx) => (
                <div
                  key={item.number}
                  className={`flex flex-col space-y-4 ${idx % 2 === 1 ? 'lg:mt-10' : ''}`}
                >
                  {/* Sculptural Shaped Image Container */}
                  <div
                    className={`relative aspect-[4/5] overflow-hidden bg-[#F5F2EE] border border-[#DED9D5] group ${item.shapeClass}`}
                  >
                    <img
                      src={item.photo}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                      <span className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#f7c35f]">
                        {item.stat}
                      </span>
                      <span className="font-playfair font-bold text-lg text-white/90">
                        {item.number}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 px-1">
                    <h2 className="font-playfair font-semibold text-xl text-[#282828]">
                      {item.title}
                    </h2>
                    <p className="text-[13.5px] text-[#282828]/75 leading-[1.6]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* =============================================================== */}
          {/* 3. PILL-SHAPED REGIONAL PROOF STAGE WITH CIRCULAR AVATAR SWITCHER */}
          {/* =============================================================== */}
          <section className="bg-[#EDE2D5]/55 border border-[#DED9D5] rounded-[36px] sm:rounded-[56px] p-6 sm:p-10 lg:p-14 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#D3322A] block">
                  CLIMATIC BELT VALIDATION
                </span>
                <h2 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#282828]">
                  Proven Across India’s Key Horticulture Belts
                </h2>
              </div>

              {/* Circular Thumbnail + Pill Region Selector */}
              <div className="flex flex-wrap items-center gap-2.5">
                {REGIONAL_PROOFS.map((reg, idx) => {
                  const isActive = idx === activeRegionIdx
                  return (
                    <button
                      type="button"
                      key={reg.id}
                      onClick={() => setActiveRegionIdx(idx)}
                      className={`inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#121212] text-white border-[#121212] shadow-md'
                          : 'bg-[#FEF8F4] text-[#282828] border-[#DED9D5] hover:border-[#282828]'
                      }`}
                    >
                      <img
                        src={reg.photo}
                        alt={reg.label}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <span className="text-xs font-bold uppercase tracking-[1px]">
                        {reg.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left 6 Cols: Diagonal-Cut Media Frame */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/11] rounded-tl-[72px] rounded-br-[72px] rounded-tr-2xl rounded-bl-2xl overflow-hidden border border-[#DED9D5] shadow-lg bg-[#F5F2EE]">
                  <img
                    src={activeRegion.photo}
                    alt={activeRegion.belt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEF8F4]/95 text-[#282828] text-xs font-bold shadow-sm">
                    <MapPin className="w-3.5 h-3.5 text-[#D3322A]" />
                    <span>{activeRegion.result}</span>
                  </div>
                </div>
              </div>

              {/* Right 6 Cols: Narrative & Points */}
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#D3322A] block">
                    {activeRegion.crops}
                  </span>
                  <h3 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#282828]">
                    {activeRegion.belt}
                  </h3>
                  <p className="text-[14.5px] text-[#282828]/80 leading-[1.7]">
                    {activeRegion.summary}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  {activeRegion.points.map((pt, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-[#FEF8F4] px-4 py-3 rounded-2xl border border-[#DED9D5]/80 text-[13.5px] text-[#282828]"
                    >
                      <Check className="w-4 h-4 text-[#D3322A] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121212] hover:bg-[#D3322A] text-white text-xs font-semibold uppercase tracking-[1.6px] transition-colors"
                  >
                    <span>Explore Field Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* 4. ARCHITECTURAL DUEL CARDS: VIAN VS. CONVENTIONAL BULK */}
          {/* Replaces plain table with contrasting shaped comparison cards */}
          {/* =============================================================== */}
          <section className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#D3322A] block">
                  ARCHITECTURAL COMPARISON
                </span>
                <h2 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#282828]">
                  Precision Liquid Nutrition vs. Bulk Granular Blends
                </h2>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-[#D3322A] hover:text-[#121212] transition-colors"
              >
                <span>Request Custom Farm Comparison</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Card: Vian Precision Nutrition (Dark Editorial Arch-Corner Card) */}
              <div className="bg-[#121212] text-white rounded-tl-[48px] rounded-br-[48px] p-7 sm:p-10 space-y-6 shadow-xl">
                <div className="flex items-center justify-between pb-4 border-b border-white/15">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#f7c35f] block">
                      RECOMMENDED STANDARD
                    </span>
                    <h3 className="font-playfair font-semibold text-2xl text-white mt-1">
                      Vian Precision Nutrition
                    </h3>
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-[#D3322A] text-white text-[11px] font-bold uppercase tracking-wider">
                    94%+ NUE
                  </span>
                </div>

                <div className="space-y-4">
                  {COMPARISON_ROWS.map((row) => (
                    <div
                      key={row.factor}
                      className="flex items-start gap-3 pb-3.5 border-b border-white/10 last:border-b-0 last:pb-0"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#D3322A] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#f7c35f]">
                          {row.factor}
                        </div>
                        <p className="text-[13.5px] text-white/85 mt-0.5 leading-relaxed">
                          {row.vian}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Card: Conventional Bulk Inputs (Soft Stone Corner-Cut Card) */}
              <div className="bg-[#F5F2EE] text-[#282828] rounded-tr-[48px] rounded-bl-[48px] p-7 sm:p-10 border border-[#DED9D5] space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#DED9D5]">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#282828]/55 block">
                      TRADITIONAL APPROACH
                    </span>
                    <h3 className="font-playfair font-semibold text-2xl text-[#282828] mt-1">
                      Conventional Bulk Fertilizers
                    </h3>
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-[#DED9D5]/70 text-[#282828]/75 text-[11px] font-bold uppercase tracking-wider">
                    42–55% NUE
                  </span>
                </div>

                <div className="space-y-4">
                  {COMPARISON_ROWS.map((row) => (
                    <div
                      key={row.factor}
                      className="flex items-start gap-3 pb-3.5 border-b border-[#DED9D5]/70 last:border-b-0 last:pb-0"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#DED9D5] text-[#282828]/70 flex items-center justify-center shrink-0 mt-0.5">
                        <Minus className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#282828]/70">
                          {row.factor}
                        </div>
                        <p className="text-[13.5px] text-[#282828]/70 mt-0.5 leading-relaxed">
                          {row.conventional}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
