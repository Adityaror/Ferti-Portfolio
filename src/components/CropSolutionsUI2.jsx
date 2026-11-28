import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles, Sprout, ShieldCheck, Award } from 'lucide-react'
import CropCoverflowUI2 from './CropCoverflowUI2'

// Featured crops for UI 2
const FEATURED_CROPS = [
  {
    id: 'chili',
    name: 'Chili',
    hindiName: 'मिर्च',
    image: '/crops/chili.jpg',
    desc: 'Comprehensive nutritional and pest-defense solutions designed specifically for chili crops to maximize fruit set and yield.',
    badge: 'Popular'
  },
  {
    id: 'cotton',
    name: 'Cotton',
    hindiName: 'कपास',
    image: '/crops/field-crop.jpg',
    desc: 'Targeted biological formulations for bollworm resistance, robust canopy growth, and enhanced fiber quality.',
    badge: 'High Yield'
  },
  {
    id: 'grapes',
    name: 'Grapes',
    hindiName: 'अंगूर',
    image: '/crops/grapes.jpg',
    desc: 'Export-standard crop nutrition, bunch elongation, berry sizing, and disease protection programs.',
    badge: 'Premium'
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    hindiName: 'अनार',
    image: '/crops/pomegranate.jpg',
    desc: 'Advanced bactericide, blossom retention, and rind color enhancers tailored for commercial orchards.',
    badge: 'Recommended'
  }
]

export default function CropSolutionsUI2({ cropCategories, onCropClick }) {
  const navigate = useNavigate()

  const handleCardClick = (id) => {
    if (onCropClick) {
      onCropClick(id)
    } else {
      navigate('/crops/' + id)
    }
  }

  return (
    <div className="bg-white text-gray-800 font-sans selection:bg-[#f7c35f] selection:text-[#2f4d3a]">
      {/* =================================================================== */}
      {/* EXACT ANBR.IN ABOUT INTRO SECTION WITH AUTHENTIC BOTANICAL SVGS */}
      {/* =================================================================== */}
      <section className="relative bg-white pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden border-b border-gray-200">
        
        {/* Botanical Vector Decorations matching anbr.in */}
        <img
          src="/anbr/about-vactor-left.svg"
          alt=""
          className="absolute left-0 top-16 sm:top-20 w-32 sm:w-52 pointer-events-none select-none z-0 opacity-85"
        />
        <img
          src="/anbr/mini-leaf-about.svg"
          alt=""
          className="absolute left-8 sm:left-24 top-32 sm:top-36 w-12 sm:w-16 pointer-events-none select-none z-10 animate-bounce duration-1000"
          style={{ animationDuration: '6s' }}
        />
        <img
          src="/anbr/about-sub-dots.svg"
          alt=""
          className="absolute right-6 sm:right-32 top-6 sm:top-10 w-24 sm:w-32 pointer-events-none select-none z-0 opacity-75"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Top 2-Column Block matching screenshot 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            
            {/* Left Column: Big Quotation Headline for Crop Solutions */}
            <div className="lg:col-span-6">
              <h2 className="font-playfair font-black text-3xl sm:text-4xl lg:text-[46px] text-[#2f4d3a] leading-[1.2] tracking-tight">
                &#8221; Advanced Bio & Chemical<br className="hidden sm:inline" /> Solutions for <br className="hidden sm:inline" />
                <span className="text-[#f7c35f]">Every Crop </span>&#8220;
              </h2>
            </div>

            {/* Right Column: Crop Solutions Heading + Intro Paragraph */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-playfair font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#2f4d3a] tracking-tight">
                Crop <span className="text-[#f7c35f]">Solutions</span>
              </h3>
              <p className="text-[15px] sm:text-base text-[#3b3b3b] leading-[1.75] font-normal">
                At Vian Agro Science, we develop, market, and supply all major classes of crop protection and specialized nutrition solutions—Insecticides, Herbicides, Fungicides, Bio-stimulants, and high-efficiency NPK Liquid Gels. Our proven crop portfolio helps farmers maximize yield by controlling pests, weeds, and diseases while meeting complete crop nutritional demands.
              </p>
            </div>

          </div>

          {/* Bottom Narrative / 3 Extended Crop Solution Paragraphs */}
          <div className="pt-2 space-y-5 text-[15px] sm:text-base text-[#3b3b3b] leading-[1.75] font-normal max-w-5xl">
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

        </div>
      </section>

      {/* =================================================================== */}
      {/* CROP SELECTION 3D COVERFLOW CAROUSEL (MATCHING ANBR MILESTONES SLIDER) */}
      {/* =================================================================== */}
      <CropCoverflowUI2 onCropClick={handleCardClick} />

      {/* =================================================================== */}
      {/* FEATURED SOLUTIONS SPOTLIGHT (UI 2 MODERN CARDS) */}
      {/* =================================================================== */}
      <section className="bg-white py-16 sm:py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#2f4d3a] bg-amber-50 px-3 py-1 rounded-full mb-3 border border-amber-100">
                <Sparkles className="w-3.5 h-3.5 text-[#f7c35f]" />
                Agronomic Excellence
              </div>
              <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#2f4d3a] tracking-tight">
                Featured Crop <span className="text-[#f7c35f]">Solutions</span>
              </h3>
            </div>
            <p className="text-sm sm:text-base text-gray-600 max-w-xl font-normal leading-relaxed">
              Explore our highest performing bio-stimulation and crop protection programs trusted by growers across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_CROPS.map((crop) => (
              <div
                key={crop.id}
                className="bg-white rounded-2xl shadow-[0_3px_12px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col justify-between overflow-hidden border border-gray-200/90 group cursor-default select-none"
              >
                {/* Photo with Badge */}
                <div className="h-52 w-full overflow-hidden bg-gray-100 relative">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    onError={(e) => {
                      e.currentTarget.src = '/crops/fruits.jpg'
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#2f4d3a]/90 backdrop-blur-xs text-[#f7c35f] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    {crop.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <h4 className="font-heading font-black text-2xl text-[#2f4d3a]">
                        {crop.name}
                      </h4>
                      <span className="text-xs font-bold text-slate-500">
                        ({crop.hindiName})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {crop.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#2f4d3a]/75">
                    <span>View Treatment Plan</span>
                    <ArrowRight className="w-4 h-4 text-[#2f4d3a]/50" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  )
}
