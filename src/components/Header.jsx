import React, { useState, useEffect } from 'react'
import { Sprout, Menu, X, ChevronDown, ArrowRight, Search } from 'lucide-react'

const PRODUCT_CATEGORIES = [
  {
    title: 'NPK Liquid Gel Fertilizer',
    items: [
      'Liquid Urea N-44',
      'NPK Liquid 14:46:00',
      'NPK Liquid 24:24:00',
      'NPK Liquid 00:00:46.5',
      'NPK Liquid Gel 00:00:50',
      'NPK Liquid Gel 20:10:10',
      'NPK Liquid Gel 10:10:50:2',
      'NPK Liquid 10:00:40',
      'NPK 07:21:00 Liquid',
      'PKB Liquid Gel 35:30:08',
      'NPK Liquid Gel 00:50:50',
      'NPK Liquid Gel 19:19:19',
      'NPK Liquid Gel 20:20:20',
      'NPK Liquid Gel 25:25:25',
      'NPK Liquid Gel 12:32:16',
      'Liquid Nitrogen N-46'
    ]
  },
  {
    title: 'Organic + NPK Liquid Gel',
    items: [
      'Organic + Zincated Urea N-46%',
      'Organic 4% + Liquid Urea N 44%',
      'Organic 20% + Liquid Urea 44%',
      'ORGANIC + DAP Liquid 18:46:00',
      'ORGANIC + Calcium - Magnesium Liquid',
      'Super Phosphoric Acid 70% Liquid',
      'ORGANIC + NPK Liquid Gel 03:50:50',
      'ORGANIC + NPK Liquid Gel 10:26:26',
      'ORGANIC + NPK Liquid Gel 19:19:19',
      'ORGANIC + NPK Liquid Gel 00:50:60'
    ]
  },
  {
    title: 'Micronutrients Liquid Fertilizer',
    items: [
      'Zinc Oxide Suspension (39.5% Zn)',
      'Calcium + Boron Liquid Suspension',
      'Magnesium Silicon Liquid',
      'Boron Ethanolamine 10% Liquid',
      'Zinc Gluconate',
      'Mix Micronutrient with EDTA mixer',
      'Zinc + Boron Suspension Liquid',
      'Fortified Calcium Suspension'
    ]
  },
  {
    title: 'Biostimulants as per FCO',
    items: [
      'Seaweed (Sargassum) 10% Liquid',
      'Ascophyllum nodosum 15% Liquid',
      'Humic acid and seaweed extract',
      'Protein hydrolysate 16.9% Liquid',
      'Amino acid 2% Liquid',
      'Humic substance 16% Liquid',
      'Humic and Fulvic acid (29%)',
      'Kappaphycus alvarezii 24% Liquid'
    ]
  }
]

const COMPANIES = [
  'Eco Agri Solutions Division',
  'Bio-Nutrient Research Labs',
  'Precision Crop Protection',
  'Organic Soil Vitality Labs',
  'Botanical Plant Science',
  'Sustainable Farm Innovation Hub',
  'Agri-Ecology Foundation'
]


export default function Header({ onOpenCatalog }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  // Smooth scroll, track transparency at hero, and track active section dynamically
  useEffect(() => {
    const sections = ['home', 'about', 'companies', 'why-choose', 'contact']
    
    const handleScroll = () => {
      const scrollPos = window.scrollY
      // Transparent at hero section (< 60px), solid when scrolled down
      setIsScrolled(scrollPos > 60)

      const checkPos = scrollPos + 140
      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i]
        const element = document.getElementById(sectionId)
        if (element) {
          const top = element.offsetTop
          if (checkPos >= top) {
            setActiveNav(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setActiveNav(id)
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      const headerOffset = 60
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a4d25] border-b border-emerald-900/60 shadow-md backdrop-blur-none'
          : 'bg-transparent border-b border-white/10 backdrop-blur-[2px]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-15 flex items-center justify-between">
        
        {/* Brand Logo - Clean, Stylish & Minimalist (No Tagline, Non-Bold Font) */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2.5 group shrink-0 py-1"
        >
          {/* Modern Minimalist Leaf & Golden Droplet Emblem */}
          <div className="relative shrink-0 flex items-center justify-center">
            <svg 
              className="w-8 h-8 transition-transform group-hover:scale-105 duration-300 drop-shadow-[0_2px_8px_rgba(126,169,55,0.35)]" 
              viewBox="0 0 36 36" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Crescent Leaf in Vibrant Lime / Emerald */}
              <path
                d="M19 4C10.7 4 4 10.7 4 19C4 27.3 10.7 34 19 34C24 34 28.5 31.5 31.2 27.8C29.2 29 26.5 29.8 23.5 29.8C15.8 29.8 9.5 23.5 9.5 15.8C9.5 11 12 6.8 15.8 4.5C16.8 4.2 17.9 4 19 4Z"
                fill="#7ea937"
              />
              {/* Leaf Spine Accent */}
              <path
                d="M9.5 20C13.5 20 17 16.5 19 11"
                stroke="white"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.8"
              />
              {/* Golden Nutrient Droplet Core */}
              <path
                d="M25 12C25 12 19.5 19.5 19.5 23.5C19.5 26.5 22 29 25 29C28 29 30.5 26.5 30.5 23.5C30.5 19.5 25 12 25 12Z"
                fill="#f5a623"
              />
              {/* Droplet Light Highlight */}
              <path
                d="M23 21C22 22.5 22 24.5 23 26"
                stroke="white"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </div>

          {/* Typography: Stylish, Simple & Non-Bold (Tagline Completely Removed) */}
          <span className="font-heading font-medium text-[22px] tracking-[0.18em] text-white uppercase group-hover:text-[#f5a623] transition-colors leading-none">
            FERTI
          </span>
        </a>

        {/* Desktop Menu - Full Height Tabs with Dynamic Olive-Green Selection */}
        <nav className="hidden lg:flex items-stretch h-14 sm:h-15">
          {/* Home Tab */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className={`h-full flex items-center px-4 xl:px-5 text-xs xl:text-[13px] transition-colors cursor-pointer ${
              activeNav === 'home'
                ? 'bg-[#7ea937] text-white font-bold shadow-sm'
                : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
            }`}
          >
            Home
          </a>
          
          {/* About Us Tab */}
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className={`h-full flex items-center px-3.5 xl:px-4 text-xs xl:text-[13px] transition-colors cursor-pointer ${
              activeNav === 'about'
                ? 'bg-[#7ea937] text-white font-bold shadow-sm'
                : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
            }`}
          >
            About Us
          </a>

          {/* Products Tab with Mega Dropdown */}
          <div className="relative group h-full flex items-stretch">
            <button
              onClick={(e) => handleNavClick(e, 'products')}
              className={`h-full flex items-center gap-1 px-3.5 xl:px-4 text-xs xl:text-[13px] transition-colors cursor-pointer ${
                activeNav === 'products'
                  ? 'bg-[#7ea937] text-white font-bold shadow-sm'
                  : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
              }`}
            >
              <span>Products</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80 group-hover:rotate-180 transition-transform" />
            </button>
            
            <div className="absolute left-[-120px] top-full w-[620px] p-4 bg-white text-gray-800 border border-gray-200 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-2 gap-3.5 z-50">
              {PRODUCT_CATEGORIES.map((cat, i) => (
                <div key={i} className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                  <h4 className="text-xs font-bold text-[#0a4d25] mb-1.5">{cat.title}</h4>
                  <ul className="space-y-0.5">
                    {cat.items.slice(0, 4).map((item, idx) => (
                      <li 
                        key={idx} 
                        onClick={(e) => handleNavClick(e, 'products')}
                        className="text-[11px] text-gray-600 hover:text-[#0a4d25] truncate transition-colors cursor-pointer"
                      >
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="col-span-2 pt-2 border-t border-gray-100 flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">150+ Formulations Certified</span>
                <a 
                  href="#products" 
                  onClick={(e) => handleNavClick(e, 'products')}
                  className="font-bold text-[#0a4d25] hover:text-[#7ea937] flex items-center gap-1"
                >
                  View Lifecycle Stages <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Our Companies Tab with Dropdown */}
          <div className="relative group h-full flex items-stretch">
            <button
              onClick={(e) => handleNavClick(e, 'companies')}
              className={`h-full flex items-center gap-1 px-3.5 xl:px-4 text-xs xl:text-[13px] transition-colors cursor-pointer ${
                activeNav === 'companies'
                  ? 'bg-[#7ea937] text-white font-bold shadow-sm'
                  : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
              }`}
            >
              <span>Our Companies</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full w-64 p-2 bg-white text-gray-800 border border-gray-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              {COMPANIES.map((comp, i) => (
                <div 
                  key={i} 
                  onClick={(e) => handleNavClick(e, 'companies')}
                  className="px-3 py-1.5 text-xs text-gray-700 hover:bg-emerald-50 hover:text-[#0a4d25] rounded-lg cursor-pointer transition-colors"
                >
                  {comp}
                </div>
              ))}
            </div>
          </div>


          {/* Why Choose Tab */}
          <a
            href="#why-choose"
            onClick={(e) => handleNavClick(e, 'why-choose')}
            className={`h-full flex items-center px-3.5 xl:px-4 text-xs xl:text-[13px] transition-colors cursor-pointer ${
              activeNav === 'why-choose'
                ? 'bg-[#7ea937] text-white font-bold shadow-sm'
                : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
            }`}
          >
            Why Choose
          </a>

          {/* Contact Us Tab */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className={`h-full flex items-center px-3.5 xl:px-4 text-xs xl:text-[13px] transition-colors cursor-pointer ${
              activeNav === 'contact'
                ? 'bg-[#7ea937] text-white font-bold shadow-sm'
                : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
            }`}
          >
            Contact Us
          </a>

          {/* Search Icon Button (matching reference) */}
          <div className="flex items-center pl-2">
            <a
              href="#products"
              onClick={(e) => handleNavClick(e, 'products')}
              className="w-8 h-8 rounded bg-[#063319] hover:bg-[#7ea937] text-white flex items-center justify-center transition-colors shadow-inner"
              title="Search Products"
            >
              <Search className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href="#products"
            onClick={(e) => handleNavClick(e, 'products')}
            className="w-8 h-8 rounded bg-[#063319] text-white flex items-center justify-center"
          >
            <Search className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg text-white hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with dynamic selection */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a4d25] border-t border-emerald-800 px-6 py-4 space-y-1.5">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About Us' },
            { id: 'companies', label: 'Our Companies' },
            { id: 'why-choose', label: 'Why Choose Ferti' },
            { id: 'contact', label: 'Contact Us' }
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`block py-2 px-3 rounded text-sm transition-colors cursor-pointer ${
                activeNav === item.id
                  ? 'bg-[#7ea937] text-white font-bold'
                  : 'text-white/90 hover:text-white hover:bg-white/10 font-medium'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
