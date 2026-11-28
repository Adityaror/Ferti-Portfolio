import React from 'react'
import CropCoverflowUI2 from './CropCoverflowUI2'

export default function CropSelectionUI2({ cropCategories, onCropClick }) {
  return (
    <section className="relative bg-white py-14 sm:py-20 overflow-hidden border-b border-gray-200">
      {/* Botanical Vector Decorations matching anbr.in */}
      <img
        src="/anbr/about-vactor-left.svg"
        alt=""
        className="absolute left-0 top-20 sm:top-24 w-28 sm:w-48 pointer-events-none select-none z-0 opacity-80"
      />
      <img
        src="/anbr/mini-leaf-about.svg"
        alt=""
        className="absolute left-6 sm:left-20 top-36 sm:top-40 w-10 sm:w-14 pointer-events-none select-none z-10 animate-bounce duration-1000"
        style={{ animationDuration: '6s' }}
      />
      <img
        src="/anbr/about-sub-dots.svg"
        alt=""
        className="absolute right-6 sm:right-32 top-8 w-20 sm:w-28 pointer-events-none select-none z-0 opacity-75"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* =================================================================== */}
        {/* EXACT ANBR.IN ABOUT INTRO GRID */}
        {/* =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Column: Big Quotation Headline for Crop Solutions */}
          <div className="lg:col-span-6">
            <h2 className="font-playfair font-black text-3xl sm:text-4xl lg:text-[46px] text-[#2f4d3a] leading-[1.2] tracking-tight">
              &#8221; Advanced Bio & Chemical<br className="hidden sm:inline" /> Solutions for <br className="hidden sm:inline" />
              <span className="text-[#f7c35f]">Every Crop </span>&#8220;
            </h2>
          </div>

          {/* Right Column: Crop Solutions Heading + Intro Paragraph */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="font-playfair font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#2f4d3a] tracking-tight">
              Crop <span className="text-[#f7c35f]">Solutions</span>
            </h3>
            <p className="text-[15px] sm:text-base text-[#3b3b3b] leading-[1.7] font-normal">
              At Vian Agro Science, we develop, market, and supply all major classes of crop protection and specialized nutrition solutions—Insecticides, Herbicides, Fungicides, Bio-stimulants, and high-efficiency NPK Liquid Gels. Our proven crop portfolio helps farmers maximize yield by controlling pests, weeds, and diseases while meeting complete crop nutritional demands.
            </p>
          </div>

        </div>

        {/* Narrative / 3 Extended Crop Solution Paragraphs */}
        <div className="pt-2 space-y-4 text-[15px] sm:text-base text-[#3b3b3b] leading-[1.7] font-normal max-w-5xl">
          <p>
            Our complete crop solution portfolio is engineered to protect and nourish plants across every phenological stage—from seed treatment and root architecture development to vegetative growth, floral differentiation, and final harvest. With powerful brands, an extensive rural distribution network, and local agronomic expertise, Vian Agro delivers tailor-made crop defense strategies that suit Indian soil and weather conditions.
          </p>
          <p>
            In modern agriculture, balancing rapid pest control with environmental sustainability is vital. Vian Agro Science provides next-generation biological products, micronutrient complexes, and organic biofertilizers that revitalize the soil microbiome while improving plant resilience against severe drought, heat, and pathogen stress.
          </p>
          <p>
            We empower growers to enhance nutrient uptake efficiency, reduce application loss, and achieve premium marketable produce with higher brix and weight. Select your crop below to explore targeted treatment schedules and scientifically verified product recommendations.
          </p>
        </div>

        {/* =================================================================== */}
        {/* CROP SELECTION 3D COVERFLOW (EXACT MATCH TO ANBR MILESTONES SLIDER) */}
        {/* =================================================================== */}
        <div className="pt-8 border-t border-gray-200/80 -mx-4 sm:-mx-6 lg:-mx-8">
          <CropCoverflowUI2 onCropClick={onCropClick} />
        </div>
      </div>
    </section>
  )
}
