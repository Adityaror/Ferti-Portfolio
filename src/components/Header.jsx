import React, { useState, useEffect, useRef, useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight, Search } from 'lucide-react'

const PRODUCT_CATEGORIES = [
  {
    id: 'mruda-sanjivani',
    title: 'Mruda Sanjivani (Packing: 50 kg)',
    items: [
      '13 Potent Organic Ingredients Compost Blend',
      'Orchards: 2–5 kg/plant • Vegetable: 10 bag/Acre'
    ]
  },
  {
    id: 'mruda-bhu-dhan',
    title: 'Mruda Bhu Dhan (Packing: 50 kg)',
    items: [
      'Granular Organic NPK (N 0.5%, P 0.5%, K 0.5%)',
      'Orchards: 1–3 kg/plant • Vegetable: 5 bag/Acre'
    ]
  },
  {
    id: 'mruda-carbion',
    title: 'Mruda Carbion (Packing: 10 kg)',
    items: [
      'Leonardite Humic + Ascophyllum Seaweed + Amino',
      'Orchards: 50–100 gm/plant • Vegetable: 2 bag/Acre'
    ]
  },
  {
    id: 'mruda-potash',
    title: 'Mruda Potash (Packing: 50 kg)',
    items: [
      'PDM Molasses Potash • Min. 14.5% Water-Soluble K₂O',
      'Orchards: 50–100 gm/plant • Vegetable: 2 bag/Acre'
    ]
  },
  {
    id: 'mruda-trishakti',
    title: 'Mruda Trishakti (Packing: 25 kg)',
    items: [
      'Complete NPK + Secondary + Micronutrients',
      'Orchards: 50–100 gm/plant • Vegetable: 2 bag/Acre'
    ]
  },
  {
    id: 'mruda-zyme',
    title: 'Mruda Zyme (Packing: 25 kg)',
    items: [
      'Microbial Consortium + Seaweed, Enzymes & Auxins',
      'Orchards: 100–150 gm/plant • Vegetable: 2 bag/Acre'
    ]
  }
]

const NAV_LINKS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About Us', to: '/about' },
  { id: 'products', label: 'Products', to: '/products', hasDropdown: true },
  { id: 'crop-solutions', label: 'Crop Solutions', to: '/crop-solutions' },
  { id: 'gallery', label: 'Farm Gallery', to: '/gallery' },
  { id: 'rnd', label: 'R&D', to: '/rnd' },
  { id: 'why-choose', label: 'Why Choose', to: '/why-choose' },
  { id: 'contact', label: 'Contact Us', to: '/contact' }
]

const SEARCH_INDEX = [
  {
    type: 'Product',
    title: 'Mruda Sanjivani — 13-Ingredient Organic Blend',
    subtitle: 'Packing: 50 kg • Orchard: 2–5 kg/plant | Veg: 10 bag/Acre',
    keywords: 'mruda sanjivani sanjeevani 13 organic neem soybean castor cow poultry',
    to: '/products/mruda-sanjivani',
    image: '/Products/image (6).png'
  },
  {
    type: 'Product',
    title: 'Mruda Bhu Dhan — Granular Organic NPK (0.5:0.5:0.5)',
    subtitle: 'Packing: 50 kg • Orchard: 1–3 kg/plant | Veg: 5 bag/Acre',
    keywords: 'mruda bhu dhan bhu-dhan bhu vardhan npk urja soil granular',
    to: '/products/mruda-bhu-dhan',
    image: '/Products/no-product-image.jpg'
  },
  {
    type: 'Product',
    title: 'Mruda Carbion — Humic, Seaweed & Amino Granular',
    subtitle: 'Packing: 10 kg • Orchard: 50–100 gm/plant | Veg: 2 bag/Acre',
    keywords: 'mruda carbion leonardite humic ascophyllum seaweed amino trace',
    to: '/products/mruda-carbion',
    image: '/Products/image (5).png'
  },
  {
    type: 'Product',
    title: 'Mruda Potash — PDM Potash (Min. 14.5% K₂O)',
    subtitle: 'Packing: 50 kg • Orchard: 50–100 gm/plant | Veg: 2 bag/Acre',
    keywords: 'mruda potash pdm molasses 14.5 k2o sweetness shelf life',
    to: '/products/mruda-potash',
    image: '/Products/image (3).png'
  },
  {
    type: 'Product',
    title: 'Mruda Trishakti — NPK + Secondary + Micronutrients',
    subtitle: 'Packing: 25 kg • Orchard: 50–100 gm/plant | Veg: 2 bag/Acre',
    keywords: 'mruda trishakti npk secondary micronutrients all rounder sujalam',
    to: '/products/mruda-trishakti',
    image: '/Products/no-product-image.jpg'
  },
  {
    type: 'Product',
    title: 'Mruda Zyme — Microbial Consortium, Seaweed & Auxins',
    subtitle: 'Packing: 25 kg • Orchard: 100–150 gm/plant | Veg: 2 bag/Acre',
    keywords: 'mruda zyme microbial consortium biofertilizer enzymes auxins drought',
    to: '/products/mruda-zyme',
    image: '/Products/image (11).png'
  },
  {
    type: 'Crop Guide',
    title: 'Pomegranate (अनार) Crop Solution',
    subtitle: 'Stage-by-stage Bahar bloom, fruit set & rind care',
    keywords: 'pomegranate anar bahar orchard',
    to: '/crops/pomegranate',
    image: '/crops/pomegranate.jpg'
  },
  {
    type: 'Crop Guide',
    title: 'Chili & Pepper (मिर्च) Nutrition Guide',
    subtitle: 'Capsicum annuum Nutrigation™, Calcium & BER defense',
    keywords: 'chili pepper capsicum ber calcium blossom end rot',
    to: '/rnd',
    image: '/crops/chili.jpg'
  },
  {
    type: 'Crop Guide',
    title: 'Grapes (अंगूर) & Cotton (कपास) Solutions',
    subtitle: 'Export viticulture & commercial field crop schedules',
    keywords: 'grapes cotton angoor kapas vineyard field',
    to: '/crop-solutions',
    image: '/crops/grapes.jpg'
  },
  {
    type: 'Page',
    title: 'Farm Gallery — 36 Real Field Captures',
    subtitle: 'Pomegranate, Date Palm, Muskmelon, Papaya & Polyhouse',
    keywords: 'gallery photos date palm muskmelon papaya dragon fruit',
    to: '/gallery',
    image: '/Images/gallery-hero-banner.jpg'
  },
  {
    type: 'Page',
    title: 'Why Choose Vian Agro Science',
    subtitle: 'Zero-chloride purity, 94%+ NUE & regional proofs',
    keywords: 'why choose purity nue drip emitter comparison',
    to: '/why-choose',
    image: '/Images/why-choose-hero-banner.jpg'
  },
  {
    type: 'Page',
    title: 'About Us & Contact Agronomy Desk',
    subtitle: 'Our mission, story & direct 24h consultation',
    keywords: 'about us contact phone email dealership inquiry',
    to: '/contact',
    image: '/Images/contact-hero-banner.jpg'
  }
]

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const searchInputRef = useRef(null)

  const pathname = location.pathname
  const isHomePage = pathname === '/'
  const isSolid = !isHomePage || isScrolled

  // Derive active route cleanly without setState inside useEffect
  const getIsActive = (item) => {
    if (item.to === '/') return pathname === '/'
    if (item.to === '/crop-solutions') {
      return pathname.startsWith('/crop') || pathname.startsWith('/crops')
    }
    if (item.to === '/gallery') {
      return pathname.startsWith('/gallery') || pathname.startsWith('/farm-gallery')
    }
    return pathname.startsWith(item.to)
  }

  useEffect(() => {
    if (!isHomePage) return

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHomePage])

  useEffect(() => {
    if (!searchOpen) return
    const timer = setTimeout(() => {
      searchInputRef.current?.focus()
    }, 60)
    const onKey = (e) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [searchOpen])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return SEARCH_INDEX.slice(0, 6)
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    )
  }, [searchQuery])

  const handleSearchResultClick = (to) => {
    setSearchOpen(false)
    setSearchQuery('')
    navigate(to)
  }

  const tabClass = (active) =>
    `h-full flex items-center gap-1.5 px-2.5 xl:px-4 text-xs xl:text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
      active
        ? 'bg-[#7ea937] text-white font-bold shadow-sm'
        : isSolid
        ? 'text-slate-700 hover:text-[#0B4A38] hover:bg-slate-200/60 font-semibold'
        : 'text-white/95 hover:text-white hover:bg-white/10 font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
    }`

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolid
            ? 'bg-white/95 border-b border-slate-200/80 shadow-md backdrop-blur-md'
            : 'bg-transparent border-b border-white/10 backdrop-blur-[2px]'
        }`}
      >
        <div className="relative w-full px-4 sm:px-6 lg:px-8 h-14 sm:h-15 flex items-center justify-between gap-4">
          {/* Official Vian Agro Science Logo (Far Left) */}
          <Link
            to="/"
            className="flex items-center group shrink-0 py-1 transition-transform duration-200 hover:scale-105"
          >
            <img
              src="/agro.png"
              alt="Vian Agro Science"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation (Centered / Balanced) */}
          <nav className="hidden lg:flex items-stretch h-14 sm:h-15 mx-auto">
            {NAV_LINKS.map((item) => {
              const active = getIsActive(item)

              if (item.hasDropdown) {
                return (
                  <div key={item.id} className="relative group h-full flex items-stretch">
                    <button
                      type="button"
                      onClick={() => navigate('/products')}
                      className={tabClass(active)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform group-hover:rotate-180 ${
                          active
                            ? 'text-white'
                            : isSolid
                            ? 'text-slate-500 group-hover:text-[#0B4A38]'
                            : 'text-white/80 group-hover:text-white'
                        }`}
                      />
                    </button>

                    <div className="absolute left-[-120px] top-full w-[620px] p-4 bg-white text-gray-800 border border-[#0B4A38]/12 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-2 gap-3.5 z-50">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products/${cat.id}`}
                          className="p-3 bg-[#FAFBF9] hover:bg-[#FFF8EE] rounded-xl border border-[#0B4A38]/10 hover:border-[#F29B2E]/50 transition-colors block"
                        >
                          <h4 className="text-xs font-bold text-[#0B4A38] mb-1.5">{cat.title}</h4>
                          <ul className="space-y-0.5">
                            {cat.items.map((prod) => (
                              <li key={prod} className="text-[11px] text-gray-600 truncate">
                                • {prod}
                              </li>
                            ))}
                          </ul>
                        </Link>
                      ))}
                      <div className="col-span-2 pt-2.5 border-t border-gray-100 flex justify-between items-center text-xs">
                        <span className="text-gray-500 font-medium">
                          6 Core Mruda Formulations
                        </span>
                        <div className="flex items-center gap-4">
                          <Link
                            to="/crop-solutions"
                            className="font-semibold text-[#4B4F52] hover:text-[#0B4A38]"
                          >
                            Crop Solutions
                          </Link>
                          <Link
                            to="/products"
                            className="font-bold text-[#0B4A38] hover:text-[#F29B2E] flex items-center gap-1"
                          >
                            Explore Full Catalog <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              }

              return (
                <Link key={item.id} to={item.to} className={tabClass(active)}>
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Far Right Corner: Functional Search Button (Desktop) + Mobile Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 rounded-lg bg-[#0B4A38] hover:bg-[#7ea937] text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              title="Search Products, Crops & Guides"
              aria-label="Open Global Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className={`lg:hidden p-1.5 rounded-lg transition-colors ${
                isSolid ? 'text-slate-800 hover:bg-slate-200' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#f1f5f9] border-t border-slate-200 px-6 py-4 space-y-1.5 shadow-lg">
            {NAV_LINKS.map((item) => {
              const active = getIsActive(item)
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm transition-colors ${
                    active
                      ? 'bg-[#7ea937] text-white font-bold'
                      : 'text-slate-700 hover:text-[#0B4A38] hover:bg-slate-200 font-semibold'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        )}
      </header>

      {/* =================================================================== */}
      {/* FUNCTIONAL GLOBAL SEARCH SLIDE-OVER DRAWER */}
      {/* =================================================================== */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] h-full bg-[#FAFBF9] text-[#1E293B] shadow-2xl border-l border-[#0B4A38]/15 flex flex-col"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-[#0B4A38]/15 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#7ea937] block">
                  VIAN AGRO CATALOG
                </span>
                <h2 className="font-playfair font-semibold text-xl text-[#0B4A38]">
                  Search Products &amp; Crops
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close Search"
                className="w-9 h-9 flex items-center justify-center text-[#0B4A38] hover:text-[#7ea937] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="p-5 border-b border-[#0B4A38]/15 bg-white">
              <div className="relative">
                <Search className="w-4 h-4 text-[#0B4A38]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Sanjivani, Bhu Dhan, Carbion, Potash, Trishakti, Zyme..."
                  className="w-full h-[46px] pl-10 pr-9 bg-[#FAFBF9] border border-[#0B4A38] text-[13.5px] text-[#1E293B] placeholder:text-[#1E293B]/50 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0B4A38]/60 hover:text-[#7ea937] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Live Search Results */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#0B4A38]/60 pb-1">
                {searchQuery.trim()
                  ? `${searchResults.length} Matching Results`
                  : 'Featured Formulations & Guides'}
              </div>

              {searchResults.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="text-sm text-[#1E293B]/70">
                    No matching items found for “{searchQuery}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 bg-[#0B4A38] hover:bg-[#7ea937] text-white text-xs font-bold uppercase tracking-[1.4px] cursor-pointer transition-colors"
                  >
                    Reset Search
                  </button>
                </div>
              ) : (
                searchResults.map((item) => (
                  <button
                    type="button"
                    key={item.title}
                    onClick={() => handleSearchResultClick(item.to)}
                    className="w-full text-left flex items-center gap-3.5 p-3 bg-white hover:bg-[#F4F8F5] border border-[#0B4A38]/15 transition-colors cursor-pointer group"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-16 object-cover bg-[#F4F8F5] border border-[#0B4A38]/15 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#7ea937] block">
                        {item.type}
                      </span>
                      <div className="font-playfair font-semibold text-[14px] text-[#0B4A38] group-hover:text-[#7ea937] truncate transition-colors">
                        {item.title}
                      </div>
                      <div className="text-[11.5px] text-[#1E293B]/70 truncate">
                        {item.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0B4A38]/40 group-hover:text-[#7ea937] shrink-0" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
