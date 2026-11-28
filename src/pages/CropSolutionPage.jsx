import React, { useState, useMemo, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Home,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Sprout,
  Calendar,
  Layers,
  Droplets,
  Sun,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Calculator,
  Download,
  PhoneCall,
  MessageCircle,
  HelpCircle,
  FlaskConical,
  Leaf
} from 'lucide-react'
import Header from '../components/Header'
import CropPillarsShowcase from '../components/CropPillarsShowcase'
import CropSolutionsUI2 from '../components/CropSolutionsUI2'
import Footer from '../components/Footer'
import { CROPS_DATA } from '../data/cropSolutionsData'
import { FMC_CROPS_DETAIL_DATA } from '../data/fmcCropDetailsData'

// Images
import pomegranateOrchardImg from '../assets/pomegranate-orchard.jpg'
import pomegranateFloweringImg from '../assets/pomegranate-flowering.jpg'
import grapeVineyardImg from '../assets/grape-vineyard.jpg'



// ===================================================================
// 4 VIAN AGRO FLAGSHIP FORMULATIONS (USER DEFINED BUSINESS LOGIC)
// ===================================================================
export const VIAN_CORE_PRODUCTS = [
  {
    id: 'all',
    nameHi: 'सभी फसलें',
    nameEn: 'All Crops',
    bagColor: 'All Solutions',
    bagBadge: 'bg-[#0a4d25] text-white',
    shortDesc: 'संपूर्ण फसल पोषण एवं सुरक्षा समाधान',
  },
  {
    id: 'potash',
    nameHi: 'पोटैश',
    nameEn: 'Potash',
    bagColor: 'Blue & Yellow Bag',
    badgeClass: 'bg-gradient-to-r from-blue-700 to-amber-500 text-white',
    borderClass: 'border-blue-500',
    shortDesc: 'फलों का आकार, वजन, चमक व बीमारियों से लड़ने की शक्ति',
    kaam: 'यह एक प्राइमरी न्यूट्रिएंट फर्टिलाइज़र (Potassium) है। पोटैशियम पौधों की अंदरूनी ताकत बढ़ाता है, उन्हें बीमारियों से लड़ने की शक्ति देता है, और फल/फूलों की क्वालिटी, साइज़, चमक व रंग को बेहतर बनाता है।',
    applicableCrops: ['fruits-and-vegetables', 'sugarcane', 'field-crop', 'rice', 'groundnut', 'soybean', 'cereal'],
    stage: 'फल व दाना विकास अवस्था (Fruit Sizing, Grain Filling & Maturity)',
    dose: '10-15 kg/एकड़ (मिट्टी/ड्रिप) या 2-3 gm/Litre (स्प्रे)',
  },
  {
    id: 'bhu-vardhan',
    nameHi: 'भू-वर्धन',
    nameEn: 'Bhu-Vardhan',
    bagColor: 'Green Bag',
    badgeClass: 'bg-emerald-700 text-white',
    borderClass: 'border-emerald-600',
    shortDesc: '100% जैविक खाद (Organic Manure) व जड़ों का तेज विकास',
    kaam: 'यह एक 100% Organic Manure (खाद) है जो मिट्टी की उर्वरक शक्ति (fertility) और टेक्सचर को सुधारने के काम आती है। यह मिट्टी में माइक्रोबियल एक्टिविटी बढ़ाती है जिससे जड़ों (roots) का विकास तेजी से होता है।',
    applicableCrops: ['fruits-and-vegetables', 'sugarcane', 'groundnut', 'pulses', 'field-crop', 'cereal', 'rice', 'soybean', 'plantation'],
    stage: 'बुवाई व खेत तैयारी (Basal Application / Land Preparation / Pruning)',
    dose: '50-100 kg/एकड़ (बुवाई पूर्व मिट्टी में)',
  },
  {
    id: 'carbion',
    nameHi: 'CARBION',
    nameEn: 'Carbion (Carbon)',
    bagColor: 'Brown Bag',
    badgeClass: 'bg-amber-900 text-white',
    borderClass: 'border-amber-800',
    shortDesc: 'ऑर्गेनिक कार्बन, नमी धारण क्षमता व पोषक तत्व अवशोषण',
    kaam: 'यह मिट्टी में ऑर्गेनिक कार्बन की मात्रा को बढ़ाने के लिए होता है। ऑर्गेनिक कार्बन मिट्टी की मॉइस्चर रिटेनिंग कैपेसिटी (पानी रोकने की क्षमता) और न्यूट्रिएंट अपटेक को बेहतर बनाता है ताकि पौधा ज़मीन से जरूरी पोषण आसानी से ले सके।',
    applicableCrops: ['field-crop', 'sugarcane', 'fruits-and-vegetables', 'groundnut', 'cumin', 'soybean', 'pulses', 'cereal'],
    stage: 'खेत तैयारी व शुरुआती बढ़वार (Pre-sowing & Soil Rejuvenation)',
    dose: '2-3 Litre/kg प्रति एकड़ (ड्रिप या मिट्टी में मिलाना)',
  },
  {
    id: 'sanjivani',
    nameHi: 'संजीवनी',
    nameEn: 'Sanjivani',
    bagColor: 'Dark Green / Gold Bag',
    badgeClass: 'bg-gradient-to-r from-emerald-800 to-amber-600 text-white',
    borderClass: 'border-amber-600',
    shortDesc: 'पौधों की जीवन शक्ति, फूल-फल टिकाव व तनाव से सुरक्षा',
    kaam: 'यह एक शक्तिशाली प्लांट वाइटलाइज़र व बायो-स्टिमुलेंट है जो पौधे की अंदरूनी ताकत बढ़ाता है, अत्यधिक गर्मी/सूखे के तनाव से बचाता है, और फूल झड़ने (flower drop) से रोककर बंपer पैदावार सुनिश्चित करता है।',
    applicableCrops: ['fruits-and-vegetables', 'field-crop', 'cumin', 'soybean', 'rice', 'pulses', 'groundnut', 'plantation'],
    stage: 'वानस्पतिक फुटाव व फूल-फल बनते समय (Vegetative, Pre-Flowering & Fruit Set)',
    dose: '1.5 - 2 ml प्रति लीटर पानी (स्प्रे) या 1 Litre/एकड़ (ड्रिप)',
  },
];



// ===================================================================
// EXACT FMC-STYLE 10 CROP CATEGORIES
// ===================================================================
const FMC_CROP_CATEGORIES = [
  { id: 'cereal', name: 'Cereal', hindiName: 'अनाज', image: '/crops/cereal.jpg', matchedCropId: 'banana' },
  { id: 'cumin', name: 'Cumin', hindiName: 'जीरा', image: '/crops/cumin.jpg', matchedCropId: 'cotton' },
  { id: 'field-crop', name: 'Field Crop', hindiName: 'कपास', image: '/crops/field-crop.jpg', matchedCropId: 'cotton' },
  { id: 'fruits-and-vegetables', name: 'Fruits & Vegetables', hindiName: 'फल व सब्जियां', image: '/crops/fruits-hd.jpg', matchedCropId: 'pomegranate' },
  { id: 'groundnut', name: 'Groundnut', hindiName: 'मूंगफली', image: '/crops/groundnut.jpg', matchedCropId: 'cotton' },
  { id: 'plantation', name: 'Plantation', hindiName: 'बागान', image: '/crops/plantation.jpg', matchedCropId: 'grapes' },
  { id: 'pulses', name: 'Pulses', hindiName: 'दलहन', image: '/crops/pulses.jpg', matchedCropId: 'cotton' },
  { id: 'rice', name: 'Rice', hindiName: 'धान', image: '/crops/rice.jpg', matchedCropId: 'banana' },
  { id: 'soybean', name: 'Soybean', hindiName: 'सोयाबीन', image: '/crops/soybean-hd.jpg', matchedCropId: 'cotton' },
  { id: 'sugarcane', name: 'Sugarcane', hindiName: 'गन्ना', image: '/crops/sugarcane.jpg', matchedCropId: 'banana' },
];



// ===================================================================
// FEATURED CROP SOLUTIONS DATA (MATCHING FMC 4-COLUMN CARDS)
// ===================================================================
const FEATURED_CROP_SOLUTIONS = [
  {
    id: 'chili',
    name: 'Chili',
    image: '/crops/chili.jpg',
    matchedCropId: 'tomato-chilli',
    isPrimary: true,
  },
  {
    id: 'cotton',
    name: 'Cotton',
    image: '/crops/field-crop.jpg',
    matchedCropId: 'cotton',
    isPrimary: false,
  },
  {
    id: 'grapes',
    name: 'Grapes',
    image: '/crops/grapes.jpg',
    matchedCropId: 'grapes',
    isPrimary: false,
  },
  {
    id: 'maize',
    name: 'Maize',
    image: '/crops/maize.jpg',
    matchedCropId: 'banana',
    isPrimary: false,
  },
  {
    id: 'rice',
    name: 'Rice',
    image: '/crops/rice.jpg',
    matchedCropId: 'banana',
    isPrimary: false,
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    image: '/crops/sugarcane.jpg',
    matchedCropId: 'banana',
    isPrimary: false,
  },
  {
    id: 'tomato',
    name: 'Tomato',
    image: '/crops/fruits-hd.jpg',
    matchedCropId: 'tomato-chilli',
    isPrimary: false,
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    image: '/crops/pomegranate.jpg',
    matchedCropId: 'pomegranate',
    isPrimary: false,
  },
];

export default function CropSolutionPage({ defaultUi = 'ui2' }) {
  useEffect(() => {
    document.title = 'Crop Solutions | Vian Agro Science'
  }, [])

  const navigate = useNavigate()
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const queryUi = searchParams.get('ui')
  const [uiVersion, setUiVersion] = useState(queryUi || defaultUi || 'ui2')
  const [selectedFmcCropId, setSelectedFmcCropId] = useState('cereal')
  const [selectedBrandFilters, setSelectedBrandFilters] = useState([])
  const [isBrandFilterOpen, setIsBrandFilterOpen] = useState(true)
  const [showTechnicalSchedule, setShowTechnicalSchedule] = useState(false)
  const [selectedCropId, setSelectedCropId] = useState('pomegranate')
  const [selectedFmcCategory, setSelectedFmcCategory] = useState(null)
  const [activeProductFilter, setActiveProductFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeTab, setActiveTab] = useState('schedule') // 'schedule' | 'stages' | 'soil' | 'calculator' | 'faqs'
  const [activeStageIndex, setActiveStageIndex] = useState(0)

  // Interactive Farm Dosage Calculator State
  const [calcAcres, setCalcAcres] = useState(2)
  const [calcStageIdx, setCalcStageIdx] = useState(0)

  // Filter crops based on search & category
  const filteredCrops = useMemo(() => {
    return CROPS_DATA.filter((crop) => {
      const matchesSearch =
        crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crop.hindiName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crop.tagline.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory =
        activeCategory === 'all' ||
        (activeCategory === 'horticulture' && crop.category.includes('Horticulture')) ||
        (activeCategory === 'cash' && crop.category.includes('Cash')) ||
        (activeCategory === 'vegetables' && crop.category.includes('Vegetable'))

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, activeCategory])

  const selectedCrop = useMemo(() => {
    return CROPS_DATA.find((c) => c.id === selectedCropId) || CROPS_DATA[0]
  }, [selectedCropId])

  // Get active stage details
  const activeStage = selectedCrop.growthStages[activeStageIndex] || selectedCrop.growthStages[0]

  // Dynamic image picker
  const getCropDisplayImage = (cropId) => {
    if (cropId === 'pomegranate') return pomegranateOrchardImg
    if (cropId === 'grapes') return grapeVineyardImg
    return pomegranateOrchardImg
  }

  const handleSelectPillar = (pillar) => {
    setSelectedFmcCategory(pillar.id);
    if (pillar.matchedCropId) {
      setSelectedCropId(pillar.matchedCropId);
      setActiveStageIndex(0);
      setCalcStageIdx(0);
    }
    const el = document.getElementById('crop-schedule-details');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrintSchedule = () => {
    window.print()
  }

  const handleWhatsAppConsult = () => {
    const text = encodeURIComponent(
      `Hello Vian Agro Science Agronomy Team, I need detailed schedule & product dosage guidance for my ${selectedCrop.name} (${selectedCrop.hindiName}) farm.`
    )
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-[#f8faf8] text-gray-800 font-sans selection:bg-[#f5a623] selection:text-[#052e16]">
      {/* 1. Header with active state support */}
      <Header />

      <main className="pt-14 sm:pt-16">
        {/* =================================================================== */}
        {/* INTERACTIVE UI VERSION SWITCHER (UI 1 vs UI 2) */}
        {/* =================================================================== */}
        <div className="bg-[#1b3826] text-white py-3 px-4 border-b border-[#2f4d3a]/60 shadow-sm relative z-30">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f7c35f] animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/95">
                Crop Solutions Interface:
              </span>
            </div>

            <div className="inline-flex p-1 bg-black/35 rounded-xl border border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setUiVersion('ui1')}
                className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  uiVersion === 'ui1'
                    ? 'bg-white text-[#0a4d25] shadow-xs'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                UI 1: FMC Layout
              </button>
              <button
                type="button"
                onClick={() => setUiVersion('ui2')}
                className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  uiVersion === 'ui2'
                    ? 'bg-[#f7c35f] text-[#2f4d3a] shadow-xs'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <span>UI 2: ANBR Botanical</span>
                {uiVersion === 'ui2' && (
                  <span className="text-[10px] bg-[#2f4d3a] text-[#f7c35f] px-1.5 py-0.5 rounded-full font-extrabold uppercase tracking-wider">
                    Active
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* HERO SECTION: FMC-STYLE ANGLED PANORAMA WITH POMEGRANATE */}
        {/* (KEPT IN BOTH UI 1 & UI 2 AS REQUESTED) */}
        {/* =================================================================== */}
        <section className="relative w-full h-[320px] sm:h-[370px] md:h-[410px] lg:h-[450px] overflow-hidden bg-gray-950">
          <img
            src={pomegranateOrchardImg}
            alt="Vian Agro Pomegranate Crop Solutions"
            className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
          />

          <div
            className="absolute inset-y-0 left-0 w-full sm:w-[65%] md:w-[58%] lg:w-[54%] bg-black/50 sm:bg-gradient-to-r sm:from-black/65 sm:via-black/45 sm:to-black/25 backdrop-blur-[1px] flex items-center z-10 transition-all duration-300"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)',
            }}
          >
            <div className="relative w-full px-6 sm:px-10 md:px-14 lg:px-20 py-8">
              <div className="max-w-xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-heading font-black text-white uppercase tracking-tight leading-tight mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                  CROP SOLUTIONS
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white font-medium leading-relaxed max-w-lg drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                  Vian Agro is focused on delivering innovative and sustainable solutions to protect your crops.
                </p>
              </div>
            </div>
          </div>

          <div className="sm:hidden absolute inset-0 bg-black/30 z-[5]" />
        </section>

        {/* =================================================================== */}
        {/* SECTIONS BELOW HERO: SWITCHES DYNAMICALLY BETWEEN UI 1 AND UI 2 */}
        {/* =================================================================== */}
        {uiVersion === 'ui2' ? (
          <CropSolutionsUI2
            cropCategories={FMC_CROP_CATEGORIES}
            onCropClick={(id) => navigate('/crops/' + id)}
          />
        ) : (
          <>
            {/* CROP SELECTION SECTION (EXACT 100% MATCH TO FMC SCREENSHOT) */}
            <section className="bg-[#f5f5f3] py-12 sm:py-16 border-b border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                  <div className="lg:col-span-4 flex items-center gap-3.5">
                    <div className="w-1.5 h-8 sm:h-9 bg-[#0a4d25] rounded-xs" />
                    <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-wider uppercase text-slate-900">
                      CROP SELECTION
                    </h2>
                  </div>

                  <div className="lg:col-span-8 space-y-4 font-crop-body text-slate-700 text-[15px] sm:text-base leading-relaxed">
                    <p className="font-normal">
                      At Vian Agro Science, we develop, market and sell all major classes of crop protection and crop nutrition solutions - Insecticides, Herbicides, Fungicides and Plant Health products. Our robust portfolio helps farmers improve crop yield by controlling a broad spectrum of insects, weeds and diseases, and meeting their crop nutritional needs.
                    </p>
                    <p className="font-normal">
                      With powerful brands, extensive distribution network, expertise in local markets, crop segments and successful strategic alliances, Vian Agro is one of the leading Crop Protection companies in India.
                    </p>
                  </div>
                </div>

                <div className="border-b border-gray-300/70" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {FMC_CROP_CATEGORIES.map((crop) => (
                    <div
                      key={crop.id}
                      onClick={() => navigate('/crops/' + crop.id)}
                      className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg transition-all duration-300 px-5 py-3.5 flex items-center h-[90px] cursor-pointer group border border-slate-200/80 hover:border-[#0a4d25]/40"
                    >
                      <div className="w-15 h-15 rounded-full overflow-hidden flex-shrink-0 bg-slate-50 border border-slate-200/80 shadow-xs">
                        <img
                          src={crop.image}
                          alt={crop.name}
                          onError={(e) => {
                            e.currentTarget.src = '/crops/fruits.jpg';
                          }}
                          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>

                      <div className="w-[1px] h-11 bg-slate-200 mx-4.5 flex-shrink-0" />

                      <div className="flex-1 min-w-0 flex items-center flex-wrap gap-x-2">
                        <span className="font-crop-title font-bold text-[#0a4d25] text-base sm:text-[17px] tracking-tight group-hover:text-[#7ea937] transition-colors">
                          {crop.name}
                        </span>
                        <span className="font-crop-body text-xs sm:text-[13px] font-medium text-slate-500 group-hover:text-slate-800 transition-colors">
                          ({crop.hindiName})
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FEATURED CROP SOLUTIONS SECTION (MATCHING FMC SCREENSHOT) */}
            <section className="bg-white py-12 sm:py-16 border-b border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-black tracking-wider uppercase text-gray-900 flex-shrink-0">
                    FEATURED CROP SOLUTIONS
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 max-w-xl font-normal leading-relaxed">
                    Learn about some of our crop solutions below. Talk to your local Vian Agro retailer or agronomy representative if you have additional questions.
                  </p>
                </div>

                <div className="border-b border-gray-200" />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                  {FEATURED_CROP_SOLUTIONS.map((crop) => (
                    <div
                      key={crop.id}
                      onClick={() => navigate('/crops/' + crop.id)}
                      className="bg-white rounded-none shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden border border-gray-100 group cursor-pointer"
                    >
                      <div className="h-48 sm:h-52 w-full overflow-hidden bg-gray-100 relative">
                        <img
                          src={crop.image}
                          alt={crop.name}
                          onError={(e) => {
                            e.currentTarget.src = '/crops/fruits.jpg';
                          }}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                          loading="lazy"
                        />
                      </div>

                      <div className={`p-5 sm:p-6 flex flex-col justify-between flex-1 border-l-4 transition-colors ${
                        crop.isPrimary
                          ? 'border-[#0a4d25]'
                          : 'border-slate-800 group-hover:border-[#0a4d25]'
                      }`}>
                        <div>
                          <h3 className="font-heading font-black text-xl text-[#0a4d25] mb-3 tracking-wide group-hover:text-[#7ea937] transition-colors">
                            {crop.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                            Vian Agro offers a robust portfolio of products for the protection and nutritional needs of your crops. Get to know more on our offerings and recommendations mapped on the phenology of {crop.name} crop in this section.
                          </p>
                        </div>

                        <div className="mt-5 pt-3">
                          <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#0a4d25] transition-colors inline-flex items-center gap-1.5 underline underline-offset-4 decoration-slate-300 group-hover:decoration-[#0a4d25]">
                            Learn more
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
