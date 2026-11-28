import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown, ArrowRight, Search } from 'lucide-react'

const PRODUCT_CATEGORIES = [
  {
    id: 'mruda-potash',
    title: 'मृदा पोटाश (Mruda Potash — PDM K₂O)',
    items: [
      'फलों का आकार, वजन व चमक बढ़ाता है',
      'Net Weight: 50 kg • Primary Potassium'
    ]
  },
  {
    id: 'bhu-vardhan',
    title: 'भू-वर्धन (Bhu-Vardhan — NPK Organic Manure)',
    items: [
      '100% जैविक खाद व जड़ों का तेज विकास',
      'Net Weight: 50 kg • Basal & Soil Health'
    ]
  },
  {
    id: 'mruda-carbion',
    title: 'मृदा कार्बियन (Mruda CARBION — Granules)',
    items: [
      'ऑर्गेनिक कार्बन व नमी धारण क्षमता',
      'Net Weight: 10 kg • Active Carbon Granules'
    ]
  },
  {
    id: 'mruda-sanjivani',
    title: 'मृदा संजीवनी (Mruda Sanjivani — Manure)',
    items: [
      'पौधों की जीवन शक्ति व फूल-फल टिकाव',
      'Net Weight: 50 kg • Vitalizer & Stress Shield'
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

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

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

  const tabClass = (active) =>
    `h-full flex items-center gap-1.5 px-2.5 xl:px-4 text-xs xl:text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
      active
        ? 'bg-[#7ea937] text-white font-bold shadow-sm'
        : isSolid
        ? 'text-slate-700 hover:text-[#0B4A38] hover:bg-slate-200/60 font-semibold'
        : 'text-white/95 hover:text-white hover:bg-white/10 font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
    }`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? 'bg-white/95 border-b border-slate-200/80 shadow-md backdrop-blur-md'
          : 'bg-transparent border-b border-white/10 backdrop-blur-[2px]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-15 flex items-center justify-between gap-2">
        {/* Official Vian Agro Science Logo */}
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

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-stretch h-14 sm:h-15">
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
                        to={`/products?category=${cat.id}`}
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
                        150+ Formulations Certified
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

          {/* Search Icon Button */}
          <div className="flex items-center pl-2">
            <Link
              to="/products?focus=search"
              className="w-8 h-8 rounded-lg bg-[#0B4A38] hover:bg-[#7ea937] text-white flex items-center justify-center transition-colors shadow-sm"
              title="Search Formulations"
            >
              <Search className="w-3.5 h-3.5" />
            </Link>
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            to="/products?focus=search"
            className="w-8 h-8 rounded-lg bg-[#0B4A38] text-white flex items-center justify-center"
            aria-label="Search Formulations"
          >
            <Search className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className={`p-1.5 rounded-lg transition-colors ${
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
  )
}
