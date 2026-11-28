import React, { useState } from 'react'
import { Sprout, ArrowRight, CheckCircle2 } from 'lucide-react'

const STAGES = [
  {
    id: 1,
    stageName: 'Leafy Stage',
    category: 'NPK Liquid Gel Fertilizer',
    title: 'Liquid Nitrogen N-46',
    desc: 'Liquid Nitrogen N 46 is a high-efficiency nitrogen fertilizer designed to provide sustained and controlled nitrogen release for optimal crop growth. Formulated with 35% Nitrogen (Wt/Wt) and 46% Nitrogen (Wt/Vol), this innovative liquid fertilizer ensures an extended nutrient availability period, reducing nitrogen losses and maximizing plant uptake efficiency.',
    highlights: ['Controlled nitrogen release', '35% Wt/Wt & 46% Wt/Vol', 'Zero volatilization loss']
  },
  {
    id: 2,
    stageName: 'Vegetative Stage',
    category: 'Organic + NPK Liquid Gel Fertilizer',
    title: 'ORGANIC + DAP Liquid 18:46:00',
    desc: 'Since this NP mixture has Phosphorus in principal amounts, it also helps in cell division and facilitates growth during root development stages. Similarly, it plays a vital role in seed production stages. It is a very commonly used NP mixture in the form of DAP (Di Ammonium Phosphate).',
    highlights: ['18:46:00 DAP balanced NP', 'Accelerates root architecture', 'Organic fortifiers included']
  },
  {
    id: 3,
    stageName: 'Full Growth Of Plant',
    category: 'NPK Liquid Gel Fertilizer',
    title: 'NPK Liquid Gel 25:25:25',
    desc: 'NPK Liquid Gel 25:25:25 an emulsion-based liquid fertilizer is a balanced nutrient formulation that provides plants with essential nitrogen (N), phosphorus (P), and potassium (K) in a convenient liquid form. This fertilizer offers farmers a range of benefits, including balanced nutrition for healthy plant growth, ease of application, uniform nutrient distribution, and versatility across crops.',
    highlights: ['1:1:1 balanced nutrition', '100% water-soluble emulsion', 'Enhances overall plant vigor']
  },
  {
    id: 4,
    stageName: 'Bud & Flower Initiation',
    category: 'NPK Liquid Gel Fertilizer',
    title: 'PKB Liquid Gel 35:30:08',
    desc: 'PKB 35:30:08, an emulsion-based liquid fertilizer is a high-quality formulation designed to meet the nutritional needs of plants. It contains a precise combination of essential nutrients, including phosphorus (P), potassium (K), and boron (B). This specific ratio supports robust growth, healthy root development, and improved crop yield.',
    highlights: ['High P & K with Boron', 'Promotes floral differentiation', 'Prevents early flower drop']
  },
  {
    id: 5,
    stageName: 'Flowering & Fruit',
    category: 'Organic + NPK Liquid Gel Fertilizer',
    title: 'ORGANIC + NPK Liquid Gel 03:50:50',
    desc: 'The ORGANIC + NPK Liquid Gel 03:50:50 is a highly concentrated emulsion, combining macro and chelated micro elements along with an organic component proven to stimulate root development and flower-to-fruit transformation in plants.',
    highlights: ['03:50:50 Ultra concentration', 'Chelated trace micronutrients', 'Maximizes fruit set ratio']
  },
  {
    id: 6,
    stageName: 'Fruit Size',
    category: 'NPK Liquid Gel Fertilizer',
    title: 'NPK Liquid Gel 10:10:50:2',
    desc: 'Vian Agro’s emulsion-based slow-release liquid gel fertilizer, NPK 10:10:50:02, is specifically formulated to address potassium deficiency or requirements in plants. It provides an equal portion of nitrogen and phosphorus, along with high potassium and the added benefit of the micronutrient boron.',
    highlights: ['High Potassium (50%)', 'Boron fortified (2%)', 'Fruit enlargement & brix boost']
  },
  {
    id: 7,
    stageName: 'Post Harvest Stage',
    category: 'Micronutrients Liquid Fertilizer',
    title: 'Calcium + Boron Liquid Suspension',
    desc: 'Vian Agro’s Calcium Boron Liquid is a micronutrient product that delivers both Calcium and Boron to plants. A perfect combination of a secondary nutrient and a micronutrient that play vital roles in the plant growth process and orchard tissue reinforcement after harvesting.',
    highlights: ['Dual secondary & trace formula', 'Fortifies woody tissue reserves', 'Prepares perennial plants for next cycle']
  }
]

export default function OurProductStages() {
  const [activeStageId, setActiveStageId] = useState(1)

  const curStage = STAGES.find((s) => s.id === activeStageId) || STAGES[0]

  return (
    <section id="products" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 text-gray-800 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Title */}
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-[#f5a623] uppercase tracking-widest">
            Targeted Crop Nutrition
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-black text-[#0a4d25]">
            Our <span className="text-[#f5a623]">Product</span>
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto">
            Explore stage-specific nutrient formulations aligned with natural plant phenology.
          </p>
        </div>

        {/* Tree Stage Tabs (exact productnew-tab-slider from anbr.in) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 justify-start lg:justify-center no-scrollbar">
          {STAGES.map((stg) => (
            <button
              key={stg.id}
              onClick={() => setActiveStageId(stg.id)}
              className={`px-5 py-3.5 rounded-2xl whitespace-nowrap text-xs font-bold transition-all flex items-center gap-2.5 border-2 ${
                activeStageId === stg.id
                  ? 'bg-[#0a4d25] text-white border-[#0a4d25] shadow-lg'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
              }`}
            >
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                activeStageId === stg.id ? 'bg-[#f5a623] text-[#052e16]' : 'bg-gray-100 text-gray-600'
              }`}>
                {stg.id}
              </div>
              <span>{stg.stageName}</span>
            </button>
          ))}
        </div>

        {/* Product Details Container (productnew-info-slider) */}
        <div className="rounded-3xl bg-white border border-gray-200 p-8 sm:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          {/* Left Product Image Box */}
          <div className="rounded-2xl bg-gradient-to-tr from-emerald-50 to-amber-50/50 border border-gray-100 p-10 flex flex-col items-center justify-center text-center min-h-[340px]">
            <div className="w-36 h-48 rounded-2xl bg-gradient-to-b from-[#0a4d25] to-[#042412] text-white p-4 shadow-2xl flex flex-col justify-between border-2 border-[#f5a623]/60 relative">
              <div className="flex justify-between items-center text-[10px] font-bold text-[#f5a623]">
                <Sprout className="w-4 h-4" />
                <span>VIAN AGRO</span>
              </div>
              <div className="my-auto">
                <span className="text-[10px] text-gray-300 uppercase tracking-widest block font-mono">Stage 0{curStage.id}</span>
                <span className="text-xs font-black text-white leading-tight block">{curStage.title}</span>
              </div>
              <div className="text-[9px] text-[#f5a623] text-center font-bold">
                100% Water Soluble
              </div>
            </div>
            <div className="mt-4">
              <span className="text-xs font-bold text-[#0a4d25] uppercase tracking-wider">{curStage.category}</span>
            </div>
          </div>

          {/* Right Product Information */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-[#f5a623] uppercase tracking-wider block mb-1">
                {curStage.category}
              </span>
              <h3 className="text-2xl sm:text-4xl font-heading font-black text-[#0a4d25]">
                {curStage.title}
              </h3>
            </div>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {curStage.desc}
            </p>

            <div className="space-y-2 pt-1">
              {curStage.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-[#0a4d25]" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a href="#contact" className="anbr-btn">
                <span>View More</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
