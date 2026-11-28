import React, { useState, useEffect, useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Camera,
  Layers,
  LayoutGrid,
  SlidersHorizontal,
  MapPin,
  Sprout,
  ArrowRight
} from 'lucide-react'

// ============================================================================
// 36 AUTHENTIC FARM PHOTOGRAPHS CATALOG WITH AGRONOMIC METADATA
// ============================================================================
const GALLERY_ITEMS = [
  // 1. Pomegranate
  {
    id: 'pom-1',
    src: '/Images/PXL_20260306_063548973.MP~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Ruby-Red Pomegranates on Low Branches',
    hindiName: 'अनार का बंपर फलन',
    crop: 'Pomegranate (अनार)',
    stage: 'Harvest Ready (तुड़ाई अवस्था)',
    location: 'Commercial Orchard, Rajasthan',
    desc: 'Heavy fruit cluster load on secondary branches supported by high-calcium rind elasticity and zero skin cracking.',
    featured: true
  },
  {
    id: 'pom-2',
    src: '/Images/PXL_20260730_112749737.PORTRAIT~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Macro Portrait of Export Specimen',
    hindiName: 'उत्कृष्ट एक्सपोर्ट क्वालिटी अनार',
    crop: 'Pomegranate (अनार)',
    stage: 'Export Quality (450g+ Caliber)',
    location: 'Precision Drip Block, Gujarat',
    desc: 'Flawless ruby-red coloration, intact crown calyx, and superior fruit density powered by Mruda Potash.',
    featured: true
  },
  {
    id: 'pom-3',
    src: '/Images/PXL_20260218_062748770.PORTRAIT~3.jpg.jpeg',
    category: 'pomegranate',
    title: 'Glossy Red Pomegranate Triplet',
    hindiName: 'चमकदार लाल अनार के फल',
    crop: 'Pomegranate (अनार)',
    stage: 'Peak Coloration (रंग भराव)',
    location: 'Solapur Corridor, Maharashtra',
    desc: 'Uniform anthocyanin accumulation and high sugar Brix achieved with targeted Potassium-Boron fertigation.',
    featured: false
  },
  {
    id: 'pom-4',
    src: '/Images/PXL_20251209_112208984.MP~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Multi-Acre Pomegranate Plantation',
    hindiName: 'विस्तृत अनार बागवानी',
    crop: 'Pomegranate (अनार)',
    stage: 'Full Orchard View',
    location: 'Commercial Orchard, MP',
    desc: 'Multi-acre commercial orchard demonstrating uniform heavy fruit stacking across every row.',
    featured: true
  },
  {
    id: 'pom-5',
    src: '/Images/PXL_20261021_041422014~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Scarlet Pomegranate Flower Anthesis',
    hindiName: 'गहरे लाल रंग का अनार पुष्प',
    crop: 'Pomegranate (अनार)',
    stage: 'Flower Bloom (फूल अवस्था)',
    location: 'Orchard Field, Gujarat',
    desc: 'Healthy hermaphrodite (female) blossom with thick petals and rich nectar cup for 90%+ fruit set.',
    featured: true
  },
  {
    id: 'pom-6',
    src: '/Images/PXL_20261021_041649265~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Orchard Canopy in Blossom Flush',
    hindiName: 'फूलों से लदा अनार का बगीचा',
    crop: 'Pomegranate (अनार)',
    stage: 'Mass Bahar Bloom (बहार ब्लोम)',
    location: 'Commercial Farm, Rajasthan',
    desc: 'Spectacular red floral flush across the orchard following root awakening bio-drenching.',
    featured: false
  },
  {
    id: 'pom-7',
    src: '/Images/PXL_20261010_063433501.PORTRAIT~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Four-Point Floral Calyx Formation',
    hindiName: 'अनार पुष्प कलिका व कली विकास',
    crop: 'Pomegranate (अनार)',
    stage: 'Bud Differentiation',
    location: 'Breeding Block, Maharashtra',
    desc: 'Hermaphrodite flower buds primed with Vian PKB 35:30:08 to prevent calyx drop.',
    featured: false
  },
  {
    id: 'pom-8',
    src: '/Images/PXL_20260218_100348696.MP~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Canopy-Protected Ripening Fruit',
    hindiName: 'घनी पत्तियों में सुरक्षित फल',
    crop: 'Pomegranate (अनार)',
    stage: 'Sunburn Defense (धूप से सुरक्षा)',
    location: 'Commercial Orchard, Gujarat',
    desc: 'Healthy broad foliage protecting fruit skin from sunburn while Potassium drives internal aril weight.',
    featured: false
  },
  {
    id: 'pom-9',
    src: '/Images/PXL_20251118_043657299.MP~2.jpg.jpeg',
    category: 'pomegranate',
    title: 'Early Stage Pomegranates in Sunlight',
    hindiName: 'धूप में खिलते अनार के फल',
    crop: 'Pomegranate (अनार)',
    stage: 'Cell Division Stage',
    location: 'Arid Zone Orchard, Rajasthan',
    desc: 'Early fruit transformation stage with healthy rind firmness and zero fungal spotting.',
    featured: false
  },
  {
    id: 'pom-10',
    src: '/Images/PXL_20261017_131929941.jpg.jpeg',
    category: 'pomegranate',
    title: 'Dusk Flowering Pomegranate Tree',
    hindiName: 'संध्या वेला में अनार का फूलना',
    crop: 'Pomegranate (अनार)',
    stage: 'Twilight Pollination Window',
    location: 'Commercial Farm, Gujarat',
    desc: 'Active tree respiration and flower vigor captured at dusk under clear agricultural skies.',
    featured: false
  },

  // 2. Date Palm
  {
    id: 'dat-1',
    src: '/Images/PXL_20260613_053437487.jpg.jpeg',
    category: 'date-palm',
    title: 'Ripening Red Dates on Desert Palm',
    hindiName: 'खजूर के भारी लाल गुच्छे',
    crop: 'Date Palm (खजूर)',
    stage: 'Khalal Stage (खलाल अवस्था)',
    location: 'Desert Agro Farm, Kutch',
    desc: 'Massive date cluster protected by moisture wrapping, yielding crisp sweet fruit with minimal seed size.',
    featured: true
  },
  {
    id: 'dat-2',
    src: '/Images/PXL_20260703_122755570.jpg.jpeg',
    category: 'date-palm',
    title: 'Heavy Clusters on Mature Date Palm',
    hindiName: 'खजूर के विशाल फलदार वृक्ष',
    crop: 'Date Palm (खजूर)',
    stage: 'Bumper Crop Load (100kg+ Yield)',
    location: 'Desert Oasis Plantation, Rajasthan',
    desc: '10+ heavy fruiting bunches supported per palm through deep organic manure and Carbion soil conditioning.',
    featured: true
  },
  {
    id: 'dat-3',
    src: '/Images/PXL_20260703_122654697.jpg.jpeg',
    category: 'date-palm',
    title: 'Golden Barhi Dates in Orchard Crate',
    hindiName: 'क्रैट में ताज़ा पीले बरही खजूर',
    crop: 'Date Palm (खजूर)',
    stage: 'Field Sorting & Grading',
    location: 'Commercial Harvest, Kutch',
    desc: 'Freshly clipped golden yellow Barhi dates exhibiting exceptional crunch and natural honey-sweet flavor.',
    featured: false
  },
  {
    id: 'dat-4',
    src: '/Images/PXL_20260618_083739771.jpg.jpeg',
    category: 'date-palm',
    title: 'Export-Grade Fresh Clamshell Packing',
    hindiName: 'पैक्ड फ्रेश खजूर एक्सपोर्ट बॉक्स',
    crop: 'Date Palm (खजूर)',
    stage: 'Cold Chain Retail Packaging',
    location: 'Processing Hub, Gujarat',
    desc: 'Hygienically sorted and packaged premium fresh dates ready for national supply and international export.',
    featured: false
  },

  // 3. Papaya
  {
    id: 'pap-1',
    src: '/Images/PXL_20251108_101558001.jpg.jpeg',
    category: 'papaya',
    title: 'High-Caliber Papaya Trunk Stacking',
    hindiName: 'पपीता फलन व तना विकास',
    crop: 'Papaya (पपीता)',
    stage: 'Fruit Stacking (सघन फलन)',
    location: 'Horticulture Block, Gujarat',
    desc: 'Superb fruit stack of 35+ fruits per tree with thick pseudostem girth and zero collar disease.',
    featured: true
  },
  {
    id: 'pap-2',
    src: '/Images/PXL_20260108_091404973.jpg.jpeg',
    category: 'papaya',
    title: 'Heavy Elongated Red Lady Papayas',
    hindiName: 'पपीते की सघन पैदावार',
    crop: 'Papaya (पपीता)',
    stage: 'Continuous Fruit Sizing',
    location: 'Precision Drip Farm, MP',
    desc: 'Uniform elongated fruit geometry and thick pulp development fueled by high bioavailable Potash.',
    featured: false
  },
  {
    id: 'pap-3',
    src: '/Images/PXL_20260108_091424379.MP.jpg.jpeg',
    category: 'papaya',
    title: 'Lush Papaya Tree Canopy & Health',
    hindiName: 'पपीता कैनोपी व फल भराव',
    crop: 'Papaya (पपीता)',
    stage: 'Canopy Architecture',
    location: 'Commercial Orchard, Karnataka',
    desc: 'Healthy, virus-free green foliage providing sustained photosynthates for continuous fruit sweetness.',
    featured: false
  },
  {
    id: 'pap-4',
    src: '/Images/PXL_20261010_065316263.jpg.jpeg',
    category: 'papaya',
    title: 'Young Papaya Node & Flower Emergence',
    hindiName: 'पपीता तना नोड्स व फूल निर्माण',
    crop: 'Papaya (पपीता)',
    stage: 'Vegetative to Floral Transition',
    location: 'Experimental Farm, Gujarat',
    desc: 'Tight internode spacing and prolific female flower buds emerging from the thick green main stalk.',
    featured: false
  },

  // 4. Melon & Vines
  {
    id: 'mel-1',
    src: '/Images/PXL_20251225_092259955.MP.jpg.jpeg',
    category: 'melon',
    title: 'Muskmelon on Silver Mulching Film',
    hindiName: 'मल्चिंग पर खरबूजा फलन',
    crop: 'Muskmelon (खरबूजा)',
    stage: 'Fruit Set & Netting',
    location: 'Commercial Field, Gujarat',
    desc: 'Active vine running with bright yellow pollination flowers and developing melons with clean rind finish.',
    featured: true
  },
  {
    id: 'mel-2',
    src: '/Images/PXL_20260227_111521674.MP.jpg.jpeg',
    category: 'melon',
    title: 'Uniform Muskmelon Lineup in Bed',
    hindiName: 'कतारबद्ध पके खरबूजे',
    crop: 'Muskmelon (खरबूजा)',
    stage: 'Ripening & Brix Surge (14°+)',
    location: 'Riverbed Basin Farm, Rajasthan',
    desc: 'Row after row of crack-free, dense-netted melons showing top market caliber and intense sweetness.',
    featured: true
  },
  {
    id: 'mel-3',
    src: '/Images/PXL_20260316_070637285.MP.jpg.jpeg',
    category: 'melon',
    title: 'Record Muskmelon Harvest Pile',
    hindiName: 'खरबूजे का रिकॉर्ड उत्पादन ढेर',
    crop: 'Muskmelon (खरबूजा)',
    stage: 'Bumper Harvest Heap (बंपर पैदावार)',
    location: 'Mandi Dispatch Yard, Gujarat',
    desc: 'Hundreds of uniform export-grade muskmelons harvested from a single block under Vian Agro nutrition.',
    featured: true
  },
  {
    id: 'mel-4',
    src: '/Images/PXL_20260220_065309140.MP.jpg.jpeg',
    category: 'melon',
    title: 'Lush Creeper Vine Bed Architecture',
    hindiName: 'मल्चिंग व ड्रिप बेड संरचना',
    crop: 'Cucurbits / Melon',
    stage: 'Ground Cover & Branching',
    location: 'Drip Irrigated Field, MP',
    desc: 'Raised bed soil architecture maintaining root zone aeration and moisture retention during dry spells.',
    featured: false
  },

  // 5. Vegetables & Exotics
  {
    id: 'veg-1',
    src: '/Images/PXL_20251208_071326424.jpg.jpeg',
    category: 'vegetables',
    title: 'Prolific Green Tomato Truss Clusters',
    hindiName: 'टमाटर के भारी गुच्छे व फलन',
    crop: 'Tomato (टमाटर)',
    stage: 'Fruit Sizing Stage (गुच्छा भराव)',
    location: 'Commercial Vegetable Farm, Gujarat',
    desc: 'High-firmness green tomato trusses with zero Blossom End Rot and maximum pericarp thickness.',
    featured: true
  },
  {
    id: 'veg-2',
    src: '/Images/PXL_20260226_102218543.MP.jpg.jpeg',
    category: 'vegetables',
    title: 'Commercial Chili Field with IPM Traps',
    hindiName: 'कीट ट्रैप युक्त मिर्च प्रक्षेत्र',
    crop: 'Chili (मिर्च)',
    stage: 'Branching & Continuous Flowering',
    location: 'Open Field Farm, Andhra Corridor',
    desc: 'Healthy dark green chili canopy with blue and yellow sticky insect traps for bio-secure farming.',
    featured: true
  },
  {
    id: 'veg-3',
    src: '/Images/PXL_20251119_055059753.MP.jpg.jpeg',
    category: 'vegetables',
    title: 'Vibrant Magenta Dragon Fruit (कमलम)',
    hindiName: 'ड्रैगन फ्रूट (कमलम) बंपर फल',
    crop: 'Dragon Fruit (ड्रैगन फ्रूट)',
    stage: 'Hand-Harvested Specimen',
    location: 'Exotic Fruit Trellis, Gujarat',
    desc: 'Export-grade 550g dragon fruit specimen with brilliant magenta scales and deep red antioxidant flesh.',
    featured: true
  },
  {
    id: 'veg-4',
    src: '/Images/PXL_20260109_064552191.MP.jpg.jpeg',
    category: 'vegetables',
    title: 'Polyhouse Fresh Strawberry Pickings',
    hindiName: 'पॉलीहाउस स्ट्रॉबेरी तुड़ाई',
    crop: 'Strawberry (स्ट्रॉबेरी)',
    stage: 'Peak Harvest Picking',
    location: 'Climate-Controlled Farm, Maharashtra',
    desc: 'Vibrant red, heart-shaped strawberries harvested at optimum Brix with excellent post-harvest firmness.',
    featured: false
  },
  {
    id: 'veg-5',
    src: '/Images/PXL_20260205_115757393.MP.jpg.jpeg',
    category: 'vegetables',
    title: 'Dense Pure White Cauliflower Curd',
    hindiName: 'सफेद व ठोस फूलगोभी',
    crop: 'Cauliflower (फूलगोभी)',
    stage: 'Curd Maturity Stage',
    location: 'Cold Season Field, Rajasthan',
    desc: 'Compact, button-tight snow-white curd shielded by healthy waxy leaves, free of browning.',
    featured: false
  },

  // 6. Mango & Grapes Orchards
  {
    id: 'mg-1',
    src: '/Images/PXL_20260214_103434457.jpg.jpeg',
    category: 'orchards',
    title: 'Mango Orchard in Heavy Blossom (बौर)',
    hindiName: 'आम के पेड़ों पर बंपर बौर',
    crop: 'Mango (आम)',
    stage: 'Panicle Flush (बौर अवस्था)',
    location: 'Kesar Mango Belt, Gujarat',
    desc: 'Massive panicle emergence with prolonged stigma receptivity to secure maximum hermaphrodite fruit set.',
    featured: true
  },
  {
    id: 'mg-2',
    src: '/Images/PXL_20260220_061124098.MP.jpg.jpeg',
    category: 'orchards',
    title: 'Young Mango Trees with Drip Lateral Lines',
    hindiName: 'ड्रिप सिंचित आम बागवानी',
    crop: 'Mango (आम)',
    stage: 'Bloom Maintenance & Irrigation',
    location: 'Commercial Orchard, MP',
    desc: 'Precision micro-irrigation keeping soil moisture balanced to prevent premature pea-stage drop.',
    featured: false
  },
  {
    id: 'mg-3',
    src: '/Images/PXL_20261014_074430701.jpg.jpeg',
    category: 'orchards',
    title: 'Grapevine Inflorescence Hand Inspection',
    hindiName: 'अंगूर का फूल गुच्छा व बौर निरीक्षण',
    crop: 'Grapes (अंगूर)',
    stage: 'Pre-Bloom Inflorescence',
    location: 'Nashik Grape Corridor, Maharashtra',
    desc: 'VAS agronomist examining early bunch elongation and bud development for premium berry spacing.',
    featured: true
  },

  // 7. Landscapes & Protected Cultivation
  {
    id: 'lan-1',
    src: '/Images/PXL_20260121_123508125.MP~2.jpg.jpeg',
    category: 'landscapes',
    title: 'Golden Sunset over Agricultural Horizons',
    hindiName: 'स्वर्णिम सूर्यास्त व कृषि विस्तार',
    crop: 'Open Farmland (विस्तृत खेत)',
    stage: 'Sunset Panorama (सूर्यास्त दृश्य)',
    location: 'Western India Agricultural Plains',
    desc: 'Panoramic golden hour view across thriving commercial crop beds revitalized with Vian Bio-Nutrition.',
    featured: true
  },
  {
    id: 'lan-2',
    src: '/Images/PXL_20260121_121901888.MP.jpg.jpeg',
    category: 'landscapes',
    title: 'Field Row Inspection in Golden Hour Light',
    hindiName: 'संध्याकालीन प्रक्षेत्र निरीक्षण',
    crop: 'Field Crops / Vegetables',
    stage: 'Agronomic Field Walk',
    location: 'Commercial Crop Bed, Gujarat',
    desc: 'Lush green agricultural rows with clean furrows, optimal plant canopy, and zero weed interference.',
    featured: true
  },
  {
    id: 'lan-3',
    src: '/Images/PXL_20261010_061059711.jpg.jpeg',
    category: 'landscapes',
    title: 'Protected Greenhouse Banana Plantation',
    hindiName: 'संरक्षित शेडनेट केला बागान',
    crop: 'Banana (केला)',
    stage: 'Protected Cultivation',
    location: 'Hi-Tech Polyhouse, Gujarat',
    desc: 'Modern climate-controlled shade netting protecting lush banana foliage from wind damage and sun stress.',
    featured: false
  },
  {
    id: 'lan-4',
    src: '/Images/PXL_20261010_060255065.jpg.jpeg',
    category: 'landscapes',
    title: 'Vegetative Seedling Flush on Plastic Mulch',
    hindiName: 'सिल्वर मल्च पर पौधे की नई शुरुआत',
    crop: 'Seedling Nursery Stage',
    stage: 'Root Strike & Early Flush',
    location: 'Mulched Farm Bed, Rajasthan',
    desc: 'Zero transplant shock and vigorous early root strike supported by Vian Root Activation Bio-Complex.',
    featured: false
  },
  {
    id: 'lan-5',
    src: '/Images/PXL_20251112_091910630.jpg.jpeg',
    category: 'landscapes',
    title: 'Creeper Crop Farmland with Wind Turbines',
    hindiName: 'पवन चक्की व विस्तृत कृषि प्रक्षेत्र',
    crop: 'Commercial Farmland',
    stage: 'Full Vegetative Carpet',
    location: 'Wind Energy Farming Belt, Gujarat',
    desc: 'Sustainable commercial cultivation thriving under clean natural airflow and renewable energy backdrop.',
    featured: false
  }
]

// ============================================================================
// GALLERY CATEGORIES
// ============================================================================
const CATEGORIES = [
  { id: 'all', label: 'All Captures', hindiLabel: 'सभी तस्वीरें', count: 36 },
  { id: 'pomegranate', label: 'Pomegranate', hindiLabel: 'अनार बागवानी', count: 10 },
  { id: 'date-palm', label: 'Date Palm', hindiLabel: 'खजूर की खेती', count: 4 },
  { id: 'papaya', label: 'Papaya', hindiLabel: 'पपीता फलन', count: 4 },
  { id: 'melon', label: 'Melons', hindiLabel: 'खरबूजा व बेलें', count: 4 },
  { id: 'vegetables', label: 'Vegetables & Exotics', hindiLabel: 'सब्जियां व ड्रैगन फ्रूट', count: 5 },
  { id: 'orchards', label: 'Mango & Grapes', hindiLabel: 'आम व अंगूर', count: 3 },
  { id: 'landscapes', label: 'Fields & Landscapes', hindiLabel: 'कृषि परिदृश्य', count: 5 }
]

export default function FarmGallery({ activeCategory, onCategoryChange }) {
  const [internalCategory, setInternalCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'coverflow'
  const [coverflowIdx, setCoverflowIdx] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(false)
  const touchStartX = useRef(0)

  const selectedCategory = activeCategory !== undefined ? activeCategory : internalCategory

  const handleCategorySelect = (catId) => {
    setCoverflowIdx(0)
    setLightboxIndex(null)
    if (onCategoryChange) {
      onCategoryChange(catId)
    } else {
      setInternalCategory(catId)
    }
  }

  // Filter items
  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory)

  // Auto-play coverflow
  useEffect(() => {
    if (!isAutoPlay || viewMode !== 'coverflow') return
    const timer = setInterval(() => {
      setCoverflowIdx((prev) => (prev + 1) % filteredItems.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [isAutoPlay, viewMode, filteredItems.length])

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') setLightboxIndex(null)
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev + 1) % filteredItems.length)
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, filteredItems.length])

  const handlePrevCoverflow = () => {
    setCoverflowIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
  }

  const handleNextCoverflow = () => {
    setCoverflowIdx((prev) => (prev + 1) % filteredItems.length)
  }

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null

  return (
    <section
      id="gallery"
      className="relative bg-[#f7f9f5] text-gray-800 py-16 sm:py-24 px-4 sm:px-6 lg:px-12 overflow-hidden border-t border-gray-100"
    >

      {/* Decorative Botanical Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        <svg className="w-full h-full object-cover" viewBox="0 0 1440 800" fill="none">
          <path
            d="M-50 220C150 180 320 280 600 240C920 190 1150 310 1500 230L1500 650C1200 680 980 590 650 630C350 670 120 580 -50 620Z"
            fill="#e7ede5"
            opacity="0.6"
          />
          <path
            d="M50 120C300 90 550 170 850 130C1180 80 1350 180 1550 140L1550 480C1320 510 1100 430 800 460C480 490 220 420 50 450Z"
            fill="#edf3ec"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-10 sm:space-y-12">
        {/* =================================================================== */}
        {/* HEADER: FMC / ANBR BOTANICAL AESTHETIC */}
        {/* =================================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-gray-200/80 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a4d25]/10 border border-[#0a4d25]/20 text-[#0a4d25] text-xs font-bold tracking-wide uppercase">
              <Camera className="w-3.5 h-3.5 text-[#7ea937]" />
              <span>Direct Field Documentation • 100% Real Farm Results</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-black text-[#0a4d25] tracking-tight leading-[1.15]">
              Real Farms.{' '}
              <span className="text-[#f5a623] italic font-serif">Real Yields.</span>
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              Explore authentic high-resolution field photography captured across commercial orchards,
              plantations, and vegetable beds nourished with Vian Agro Science bio-nutrition formulations.
            </p>
          </div>

          {/* Quick Stats & View Mode Toggle */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            {/* View Mode Toggle */}
            <div className="inline-flex p-1 bg-white rounded-xl border border-gray-200 shadow-xs text-xs">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#0a4d25] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Masonry Grid</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('coverflow')}
                className={`px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'coverflow'
                    ? 'bg-[#0a4d25] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>3D Spotlight</span>
              </button>
            </div>

            {/* Total Photo Pill */}
            <div className="px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 shadow-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#7ea937] animate-pulse" />
              <span>{GALLERY_ITEMS.length} Original Captures</span>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* INTERACTIVE CATEGORY FILTER PILLS */}
        {/* =================================================================== */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer border ${
                  isActive
                    ? 'bg-[#0a4d25] text-white border-[#0a4d25] shadow-md shadow-[#0a4d25]/20 scale-[1.02]'
                    : 'bg-white text-gray-700 hover:text-[#0a4d25] border-gray-200 hover:border-[#7ea937]/50 shadow-xs hover:bg-emerald-50/40'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-[#f5a623]'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* =================================================================== */}
        {/* VIEW MODE 1: 3D SPOTLIGHT / COVERFLOW EXPERIENCE */}
        {/* =================================================================== */}
        {viewMode === 'coverflow' && (
          <div className="relative py-6 sm:py-10 select-none">
            {/* 3D Coverflow Container */}
            <div
              className="relative h-[420px] sm:h-[500px] md:h-[540px] flex items-center justify-center overflow-hidden"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX
              }}
              onTouchEnd={(e) => {
                const diff = touchStartX.current - e.changedTouches[0].clientX
                if (diff > 45) handleNextCoverflow()
                if (diff < -45) handlePrevCoverflow()
              }}
            >
              {filteredItems.map((item, idx) => {
                const total = filteredItems.length
                // Calculate circular offset
                let offset = (idx - coverflowIdx) % total
                if (offset > total / 2) offset -= total
                if (offset < -total / 2) offset += total

                const isCenter = offset === 0
                const isLeft = offset === -1
                const isRight = offset === 1
                const isFarLeft = offset === -2
                const isFarRight = offset === 2
                const isVisible = Math.abs(offset) <= 2

                if (!isVisible) return null

                let transform = ''
                let zIndex = 10
                let opacity = 0.4
                let scale = 0.75

                if (isCenter) {
                  transform = 'translateX(0) translateZ(0) rotateY(0deg)'
                  zIndex = 40
                  opacity = 1
                  scale = 1
                } else if (isLeft) {
                  transform = 'translateX(-55%) translateZ(-120px) rotateY(22deg)'
                  zIndex = 30
                  opacity = 0.75
                  scale = 0.88
                } else if (isRight) {
                  transform = 'translateX(55%) translateZ(-120px) rotateY(-22deg)'
                  zIndex = 30
                  opacity = 0.75
                  scale = 0.88
                } else if (isFarLeft) {
                  transform = 'translateX(-95%) translateZ(-240px) rotateY(38deg)'
                  zIndex = 20
                  opacity = 0.35
                  scale = 0.76
                } else if (isFarRight) {
                  transform = 'translateX(95%) translateZ(-240px) rotateY(-38deg)'
                  zIndex = 20
                  opacity = 0.35
                  scale = 0.76
                }

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (isCenter) {
                        setLightboxIndex(idx)
                      } else {
                        setCoverflowIdx(idx)
                      }
                    }}
                    style={{
                      transform: `${transform} scale(${scale})`,
                      zIndex,
                      opacity,
                      transition: 'all 500ms cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    className={`absolute w-[280px] sm:w-[380px] md:w-[460px] h-[360px] sm:h-[440px] md:h-[480px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl bg-gray-900 border ${
                      isCenter ? 'border-[#7ea937] ring-4 ring-[#7ea937]/30' : 'border-white/10'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                    {/* Stage & Category Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-[#f5a623] border border-white/15">
                        {item.crop}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#0a4d25]/85 backdrop-blur-md text-[11px] font-semibold text-white border border-white/15">
                        {item.stage}
                      </span>
                    </div>

                    {/* Caption Info */}
                    <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                      <h3 className="font-heading font-extrabold text-lg sm:text-xl leading-snug drop-shadow-md">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#f5a623] font-medium">
                        {item.hindiName}
                      </p>
                      {isCenter && (
                        <p className="text-xs text-white/80 line-clamp-2 pt-1 font-normal leading-relaxed">
                          {item.desc}
                        </p>
                      )}
                    </div>

                    {/* Center Lightbox Zoom Prompt */}
                    {isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setLightboxIndex(idx)
                        }}
                        className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-gray-900 flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer"
                        title="Click to view Fullscreen"
                      >
                        <Maximize2 className="w-4 h-4 text-[#0a4d25]" />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Coverflow Navigation Bar */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                type="button"
                onClick={handlePrevCoverflow}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#0a4d25] hover:text-white text-gray-700 shadow-md border border-gray-200 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Position indicator */}
              <div className="text-xs font-bold text-gray-600 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-xs">
                {coverflowIdx + 1} / {filteredItems.length}
              </div>

              <button
                type="button"
                onClick={handleNextCoverflow}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#0a4d25] hover:text-white text-gray-700 shadow-md border border-gray-200 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className={`text-xs px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer border ${
                  isAutoPlay
                    ? 'bg-[#7ea937] text-white border-[#7ea937]'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {isAutoPlay ? 'Auto-Slide: ON' : 'Auto-Slide'}
              </button>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* VIEW MODE 2: CURATED MASONRY / BENTO GRID */}
        {/* =================================================================== */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 pt-2">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 border border-gray-200/90 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
              >
                {/* Image Area */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />

                  {/* Gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                  {/* Top Badge: Crop Tag */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-[#f5a623] border border-white/20">
                      {item.crop}
                    </span>
                  </div>

                  {/* Zoom Icon Button */}
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/80 group-hover:bg-white text-[#0a4d25] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>

                  {/* Bottom Stage Pill over image */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px]">
                    <span className="font-semibold text-white/95 line-clamp-1 drop-shadow-sm">
                      {item.stage}
                    </span>
                  </div>
                </div>

                {/* Card Bottom Content */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-black text-sm sm:text-[15px] text-[#0a4d25] group-hover:text-[#7ea937] transition-colors line-clamp-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#b45309] font-medium line-clamp-1 pt-0.5">
                      {item.hindiName}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-2 pt-1.5 font-normal leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                    <span className="flex items-center gap-1 font-medium">
                      <MapPin className="w-3 h-3 text-[#7ea937]" />
                      <span className="line-clamp-1">{item.location}</span>
                    </span>
                    <span className="text-[#0a4d25] font-bold group-hover:translate-x-0.5 transition-transform">
                      View →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* =================================================================== */}
        {/* BOTTOM MOTTO BANNER */}
        {/* =================================================================== */}
        <div className="bg-gradient-to-r from-[#0a4d25] via-[#14532d] to-[#0a4d25] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left z-10">
            <span className="text-xs uppercase tracking-wider font-extrabold text-[#f5a623] inline-flex items-center gap-1.5">
              <Sprout className="w-4 h-4" /> Vian Agro Agronomy Network
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-black">
              Want Similar High Yields on Your Farm?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-normal">
              Get personalized phenological spray schedules, soil carbon mapping, and custom liquid gel nutrition from our senior agronomists.
            </p>
          </div>

          <div className="shrink-0 z-10">
            <a
              href="/crop-solutions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5a623] hover:bg-[#e09612] text-gray-950 font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <span>Explore Crop Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Decorative Background Leaves */}
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-[radial-gradient(ellipse_at_top_right,#7ea937_0%,transparent_70%)] opacity-30 pointer-events-none" />
        </div>
      </div>

      {/* =================================================================== */}
      {/* HIGH-DEFINITION LIGHTBOX MODAL */}
      {/* =================================================================== */}
      {currentLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-50 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/30 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((prev) => (prev + 1) % filteredItems.length)
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/30 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Modal Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full max-h-[92vh] bg-gray-900 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
          >
            {/* Left/Top: High-Res Image Display */}
            <div className="flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[300px] sm:min-h-[420px] md:min-h-[540px] relative">
              <img
                src={currentLightboxItem.src}
                alt={currentLightboxItem.title}
                className="w-full h-full object-contain max-h-[75vh]"
              />

              {/* Watermark Branding */}
              <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-[11px] text-white/90 font-bold border border-white/10">
                Vian Agro Science • Direct Field Documentation
              </div>
            </div>

            {/* Right/Bottom: Agronomic Details Sidebar */}
            <div className="w-full md:w-80 lg:w-96 bg-[#0a1a0f] p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 text-white space-y-5 overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#f5a623] text-gray-950 text-xs font-black uppercase tracking-wider">
                    {currentLightboxItem.crop}
                  </span>
                  <span className="text-xs text-white/60 font-semibold">
                    {lightboxIndex + 1} of {filteredItems.length}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-black text-white leading-tight">
                    {currentLightboxItem.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#7ea937] pt-1">
                    {currentLightboxItem.hindiName}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-white/90">
                    <Layers className="w-4 h-4 text-[#f5a623] shrink-0" />
                    <span><strong className="text-white">Phenology Stage:</strong> {currentLightboxItem.stage}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <MapPin className="w-4 h-4 text-[#7ea937] shrink-0" />
                    <span><strong className="text-white">Location:</strong> {currentLightboxItem.location}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed font-normal bg-white/5 p-3.5 rounded-xl border border-white/5">
                  {currentLightboxItem.desc}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <a
                  href="/crop-solutions"
                  className="w-full py-2.5 rounded-xl bg-[#7ea937] hover:bg-[#6b922d] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
                >
                  <span>View Crop Protection Protocol</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 font-semibold text-xs transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
