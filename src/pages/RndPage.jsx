import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { PEPPER_CROP_GUIDE } from '../data/brandPagesData'

const KEY_CONSIDERATIONS = [
  {
    title: 'Tailor Nutrition to Growth Stages',
    detail: 'High Phosphorus at establishment, balanced 1:1:1 during vegetative growth, and elevated Potassium + Calcium from flowering through harvest.'
  },
  {
    title: 'Optimal Nitrate Ratio (NO₃⁻ : NH₄⁺ = 4:1)',
    detail: 'Favor nitrate-nitrogen over excess ammonium to support Calcium and Potassium uptake without soft vegetative overgrowth.'
  },
  {
    title: 'Prevent Blossom-End Rot (BER)',
    detail: 'Combine steady drip moisture with bioavailable Calcium and targeted foliar Calcium-Boron sprays during early fruit sizing.'
  },
  {
    title: 'Drip Nutrigation™ & Salinity Control',
    detail: 'Deliver chloride-free nutrients directly to the active root zone, ideal for sandy loam soils (pH 6.5–7.5) and saline water mitigation.'
  },
  {
    title: 'Supplemental Foliar Nutrition',
    detail: 'Use rapid foliar sprays to bypass soil tie-up during cold snaps, heatwaves, or peak reproductive fruit-set windows.'
  },
  {
    title: 'Strategic Biostimulants & Leaf Checks',
    detail: 'Pair FCO-certified marine kelp and humic extracts with periodic leaf diagnostics to safeguard blooms against abiotic stress.'
  }
]

export default function RndPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0)
  const activeStage = PEPPER_CROP_GUIDE.stages[activeStageIdx]

  return (
    <div className="min-h-screen flex flex-col bg-[#FEF8F4] text-[#282828] font-sans selection:bg-[#D3322A] selection:text-white">
      <Header />

      <main className="flex-1 bg-[#FEF8F4] pt-14 sm:pt-15">
        {/* ================================================================= */}
        {/* 1. CLEAN PANORAMIC R&D HERO BANNER (NO STUFFY TEXT OVERLAY) */}
        {/* ================================================================= */}
        <section
          aria-label="R&D Precision Agronomy Collection Banner"
          className="relative w-full h-[230px] sm:h-[330px] lg:h-[416px] overflow-hidden bg-[#121212]"
        >
          <img
            src="/Images/rnd-hero-banner.jpg"
            alt="Vian Agro Science R&D Precision Plant Nutrition Laboratory Flat-Lay"
            className="w-full h-full object-cover object-center"
          />

          {/* Subtle Top-Left Breadcrumb Pill (Matching Products Page) */}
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
                    R&amp;D • Precision Crop Nutrition Guide
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. EDITORIAL AGRONOMY INTRO + KEY CONSIDERATIONS (HAIFA MODEL) */}
        {/* ================================================================= */}
        <div className="max-w-[1560px] mx-auto px-5 md:px-10 pt-10 md:pt-14 pb-16 md:pb-24 space-y-16 md:space-y-20">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-[#DED9D5]/80">
            {/* Left 5 Cols: Editorial Title & Summary */}
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[2px] text-[#D3322A]">
                AGRONOMY R&amp;D • CAPSICUM ANNUUM GUIDE
              </span>
              <h1 className="font-playfair font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#282828] leading-[1.15]">
                Suit Nutrition Plans to Crop Growth Needs
              </h1>
              <p className="text-[15px] text-[#282828]/80 leading-[1.7]">
                {PEPPER_CROP_GUIDE.intro.summary}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#121212] hover:bg-[#D3322A] text-white text-[11px] font-semibold uppercase tracking-[1.8px] transition-colors"
                >
                  <span>Browse Formulations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/crop-solutions"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#FEF8F4] hover:bg-[#F5EFEA] text-[#282828] border border-[#DED9D5] text-[11px] font-semibold uppercase tracking-[1.8px] transition-colors"
                >
                  <span>All Crop Guides</span>
                </Link>
              </div>
            </div>

            {/* Right 7 Cols: Clean 2-Col Key Considerations Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {KEY_CONSIDERATIONS.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-t border-[#DED9D5] pt-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.4px] text-[#D3322A]">
                    <span>0{idx + 1}</span>
                    <span className="text-[#282828]/40">/</span>
                    <span className="text-[#282828]">{item.title}</span>
                  </div>
                  <p className="text-[13.5px] text-[#282828]/80 leading-[1.6]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* =============================================================== */}
          {/* 3. INTERACTIVE 4-STAGE NUTRITION SCHEDULE (CLEAN EDITORIAL) */}
          {/* =============================================================== */}
          <section className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#D3322A] block">
                  STAGE-WISE FERTILIZATION PROTOCOL
                </span>
                <h2 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#282828]">
                  Pepper &amp; Chili Phenological Schedule
                </h2>
              </div>

              {/* Clean 4-Stage Tabs */}
              <div className="flex flex-wrap gap-2">
                {PEPPER_CROP_GUIDE.stages.map((st, idx) => {
                  const isActive = idx === activeStageIdx
                  return (
                    <button
                      type="button"
                      key={st.id}
                      onClick={() => setActiveStageIdx(idx)}
                      className={`px-4 py-2 text-[12px] font-semibold uppercase tracking-[1.2px] border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#282828] text-white border-[#282828]'
                          : 'bg-white text-[#282828] border-[#DED9D5] hover:border-[#282828]'
                      }`}
                    >
                      {st.step}. {st.name.split(' & ')[0]}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Stage Clean 2-Column Spread */}
            <div className="bg-white border border-[#DED9D5] grid grid-cols-1 lg:grid-cols-12">
              {/* Left 5 Cols: Clean 4:3 Field Photograph */}
              <div className="lg:col-span-5 bg-[#F5F2EE] aspect-[4/3] lg:aspect-auto overflow-hidden">
                <img
                  src={activeStage.photo}
                  alt={activeStage.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Right 7 Cols: Spacious Prescription Details */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[1.5px]">
                    <span className="text-[#D3322A]">STAGE {activeStage.step}</span>
                    <span className="text-[#282828]/40">•</span>
                    <span className="text-[#282828]/70">{activeStage.window}</span>
                    <span className="text-[#282828]/40">•</span>
                    <span className="text-[#282828]">{activeStage.npkFocus}</span>
                  </div>

                  <h3 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#282828]">
                    {activeStage.name}
                  </h3>

                  <p className="text-[14.5px] text-[#282828]/80 leading-[1.65]">
                    {activeStage.physiology}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#DED9D5]">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#D3322A] block">
                      Nutrigation™ (Drip)
                    </span>
                    <p className="text-[13.5px] font-semibold text-[#282828]">
                      {activeStage.nutrigation}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#282828]/70 block">
                      Foliar Supplement
                    </span>
                    <p className="text-[13.5px] font-semibold text-[#282828]">
                      {activeStage.foliar}
                    </p>
                  </div>
                </div>

                <div className="bg-[#EDE2D5]/65 border-l-2 border-[#D3322A] px-4 py-3 text-[13px] text-[#282828] flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#D3322A] shrink-0 mt-0.5" />
                  <span>
                    <strong>Agronomist Tip:</strong> {activeStage.tip}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* 4. CLEAN MINERAL ROLES & DEFICIENCY REFERENCE TABLE */}
          {/* =============================================================== */}
          <section className="space-y-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#D3322A] block">
                MINERAL DIAGNOSTIC REFERENCE
              </span>
              <h2 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#282828]">
                Essential Nutrients &amp; Deficiency Prevention
              </h2>
            </div>

            <div className="bg-white border border-[#DED9D5] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F5EFEA] border-b border-[#DED9D5] text-[11px] font-bold uppercase tracking-[1.4px] text-[#282828]">
                    <th className="py-4 px-5">Nutrient</th>
                    <th className="py-4 px-5">Role in Crop Physiology</th>
                    <th className="py-4 px-5">Deficiency Sign</th>
                    <th className="py-4 px-5">Vian Precision Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DED9D5]/70 text-[13.5px]">
                  {PEPPER_CROP_GUIDE.nutrientMatrix.map((row) => (
                    <tr key={row.nutrient} className="hover:bg-[#FEF8F4] transition-colors">
                      <td className="py-4 px-5 font-playfair font-semibold text-[#282828] whitespace-nowrap">
                        {row.nutrient}
                      </td>
                      <td className="py-4 px-5 text-[#282828]/80">{row.role}</td>
                      <td className="py-4 px-5 text-[#282828]/80">{row.deficiency}</td>
                      <td className="py-4 px-5 font-semibold text-[#D3322A]">
                        {row.solution}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
