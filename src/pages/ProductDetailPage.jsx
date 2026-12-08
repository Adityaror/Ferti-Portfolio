import React, { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Check, ChevronRight, ArrowLeft, Plus, Minus } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { MRUDA_PRODUCTS, COMPANY_INFO, getMrudaProductBySlug } from '../data/mrudaProductsData'

const TABS = [
  { id: 'highlights', label: 'KEY HIGHLIGHTS & BENEFITS' },
  { id: 'specifications', label: 'SPECIFICATIONS' },
  { id: 'dosage', label: 'RECOMMENDED DOSAGE' }
]

export default function ProductDetailPage() {
  const { productId } = useParams()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  return <ProductDetailContent key={productId || 'missing'} productId={productId} />
}

function ProductDetailContent({ productId }) {
  const navigate = useNavigate()

  const product = useMemo(() => getMrudaProductBySlug(productId), [productId])

  const [bagQty, setBagQty] = useState(1)
  const [activeTab, setActiveTab] = useState('highlights')
  const [openMobileAccordion, setOpenMobileAccordion] = useState('highlights')

  const relatedProducts = useMemo(() => {
    if (!product) return MRUDA_PRODUCTS.slice(0, 3)
    return MRUDA_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3)
  }, [product])

  const handleEnquireNow = () => {
    if (!product) return
    const queryText = `${product.title} — ${product.packingSize} — Qty: ${bagQty} bag(s)`
    navigate(`/contact?product=${encodeURIComponent(queryText)}`)
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#1E293B] font-sans">
        <Header />
        <main className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-10 max-w-[1360px] mx-auto w-full flex flex-col items-start justify-center">
          <h1 className="font-playfair font-medium text-[30px] sm:text-[38px] text-[#0B4A38] mb-4">
            Product Not Found
          </h1>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 h-[48px] px-7 bg-[#0B4A38] hover:bg-[#7ea937] text-white text-[12px] font-bold uppercase tracking-[1.8px] transition-colors rounded-none"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ALL PRODUCTS</span>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#1E293B] font-sans selection:bg-[#f5a623] selection:text-[#052e16]">
      <Header />

      <main id="ftn-pdp-root" className="bg-[#FAFBF9] text-[#1E293B] flex-1 pt-14 sm:pt-15 pb-24 lg:pb-0">
        {/* Mobile Top Back Bar */}
        <div className="lg:hidden border-b border-[#0B4A38]/15 bg-[#FAFBF9] px-4 py-3 flex items-center justify-between">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[1.5px] text-[#0B4A38] hover:text-[#7ea937] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Products</span>
          </Link>
          <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#0B4A38]">
            {product.packKg} kg
          </span>
        </div>

        {/* Desktop Breadcrumb */}
        <div className="hidden lg:block max-w-[1360px] mx-auto px-10 pt-7 pb-2">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-[12px] tracking-[0.8px] text-[#1E293B]/70">
              <li>
                <Link to="/" className="hover:text-[#0B4A38] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#0B4A38]/40" />
              </li>
              <li>
                <Link to="/products" className="hover:text-[#0B4A38] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#0B4A38]/40" />
              </li>
              <li className="text-[#0B4A38] font-semibold">{product.title}</li>
            </ol>
          </nav>
        </div>

        {/* ================================================================= */}
        {/* SECTION A: 12-COLUMN SPLIT SHOWCASE (FULL-BLEED PRODUCT PHOTO) */}
        {/* ================================================================= */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-4 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 6 Columns: Full-Bleed Image Covering Complete Container */}
          <div className="lg:col-span-6 lg:sticky lg:top-[92px]">
            <div
              className={`relative aspect-[4/3] w-full border border-[#0B4A38]/15 overflow-hidden rounded-none ${
                product.isPlaceholder ? 'bg-[#F1F4EF]' : 'bg-[#F4F8F5]'
              }`}
            >
              <img
                src={product.image}
                alt={`${product.title} — ${product.packingSize}`}
                className={`w-full h-full object-center block ${
                  product.isPlaceholder ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>
          </div>

          {/* Right 6 Columns: Official User-Provided Product Content (Logo Theme) */}
          <div className="lg:col-span-6">
            <h1 className="font-playfair font-medium text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.15] text-[#0B4A38] mb-2.5">
              {product.title}
            </h1>

            <p className="text-[13px] font-semibold uppercase tracking-[1px] text-[#7ea937] mb-4">
              {product.subtitle}
            </p>

            <div className="text-[20px] sm:text-[24px] font-bold text-[#052e16] mb-4">
              {product.packingSize}
            </div>

            {/* Official Description */}
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#1E293B]/90 pb-5 mb-5 border-b border-[#0B4A38]/15">
              {product.description}
            </p>

            {/* Official Recommended Dosage & Note (Strict User Content) */}
            <div className="pb-5 mb-5 border-b border-[#0B4A38]/15 space-y-1.5 text-[14px] text-[#1E293B]">
              <h2 className="text-[12px] font-bold uppercase tracking-[1.8px] text-[#0B4A38] mb-2">
                Recommended Dosage
              </h2>
              <div>
                <span className="font-bold text-[#052e16]">A) Fruit Crops / Orchards : </span>
                <span>{product.dosageOrchard}</span>
              </div>
              <div>
                <span className="font-bold text-[#052e16]">B) Vegetable : </span>
                <span>{product.dosageVegetable}</span>
              </div>
              {product.dosageNote && (
                <div className="pt-2 font-semibold text-[#0B4A38] leading-relaxed">
                  {product.dosageNote}
                </div>
              )}
              <div className="pt-1 font-bold text-[#052e16]">
                {product.packingSize}
              </div>
            </div>

            {/* Quantity Stepper + Vian Agro Forest Green Primary Action Button */}
            <div className="flex items-stretch gap-3">
              <div className="inline-flex items-center border border-[#0B4A38] h-[52px] bg-white shrink-0">
                <button
                  type="button"
                  onClick={() => setBagQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease bag quantity"
                  className="w-11 h-full flex items-center justify-center text-[#0B4A38] hover:bg-[#F4F8F5] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-[14px] font-bold text-[#052e16] select-none">
                  {bagQty}
                </span>
                <button
                  type="button"
                  onClick={() => setBagQty((q) => q + 1)}
                  aria-label="Increase bag quantity"
                  className="w-11 h-full flex items-center justify-center text-[#0B4A38] hover:bg-[#F4F8F5] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleEnquireNow}
                className="flex-1 h-[52px] bg-[#0B4A38] hover:bg-[#7ea937] text-white text-[12px] font-semibold uppercase tracking-[2px] transition-colors rounded-none cursor-pointer"
              >
                ENQUIRE / REQUEST QUOTE
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION B: EDITORIAL TABS (DESKTOP) & ACCORDIONS (MOBILE) */}
        {/* ================================================================= */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 border-t border-[#0B4A38]/15">
          {/* Desktop Tab Bar */}
          <div className="hidden lg:flex border-b border-[#0B4A38]/15 gap-10 mb-8">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3.5 text-[12px] font-bold uppercase tracking-[1.8px] transition-colors cursor-pointer ${
                    isActive ? 'text-[#0B4A38]' : 'text-[#1E293B]/55 hover:text-[#0B4A38]'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#7ea937]" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Desktop Active Tab Content */}
          <div className="hidden lg:block">
            {activeTab === 'highlights' && (
              <div className="space-y-4">
                <div className="bg-[#F4F8F5] border border-[#0B4A38]/15 p-6 sm:p-8 space-y-4">
                  <h3 className="text-[12px] font-bold uppercase tracking-[1.8px] text-[#0B4A38]">
                    {product.highlightsTitle}
                  </h3>
                  <ul className="space-y-3 text-[14.5px] leading-[1.7] text-[#1E293B]/90">
                    {product.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-[#7ea937] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {product.dosageNote && (
                  <div className="bg-[#FFF8EE] border border-[#F29B2E]/40 p-4 text-[14px] font-semibold text-[#052e16]">
                    {product.dosageNote}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="border border-[#0B4A38]/15 bg-[#F4F8F5]">
                {product.specRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-12 px-6 py-4 text-[14px] ${
                      idx !== product.specRows.length - 1 ? 'border-b border-[#0B4A38]/15' : ''
                    }`}
                  >
                    <div className="col-span-4 font-bold text-[#0B4A38] uppercase tracking-[0.8px] text-[12px] flex items-center">
                      {row.label}
                    </div>
                    <div className="col-span-8 text-[#1E293B]/90 leading-relaxed">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'dosage' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-[#F4F8F5] border border-[#0B4A38]/15 p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#7ea937] block mb-2">
                      A) FRUIT CROPS / ORCHARDS
                    </span>
                    <div className="font-playfair font-medium text-[24px] text-[#0B4A38]">
                      {product.dosageOrchard}
                    </div>
                  </div>

                  <div className="bg-[#F4F8F5] border border-[#0B4A38]/15 p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#7ea937] block mb-2">
                      B) VEGETABLE
                    </span>
                    <div className="font-playfair font-medium text-[24px] text-[#0B4A38]">
                      {product.dosageVegetable}
                    </div>
                  </div>

                  <div className="bg-[#F4F8F5] border border-[#0B4A38]/15 p-6">
                    <span className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#7ea937] block mb-2">
                      AVAILABLE PACKING SIZE
                    </span>
                    <div className="font-playfair font-medium text-[24px] text-[#0B4A38]">
                      {product.packKg} kg
                    </div>
                  </div>
                </div>

                {product.dosageNote && (
                  <div className="bg-[#FFF8EE] text-[#052e16] p-5 border border-[#F29B2E]/40 text-[14px] font-semibold leading-relaxed">
                    {product.dosageNote}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Accordions (+ / -) */}
          <div className="lg:hidden divide-y divide-[#0B4A38]/15 border-y border-[#0B4A38]/15">
            {TABS.map((tab) => {
              const isOpen = openMobileAccordion === tab.id
              return (
                <div key={tab.id}>
                  <button
                    type="button"
                    onClick={() => setOpenMobileAccordion(isOpen ? '' : tab.id)}
                    className="w-full py-4 flex items-center justify-between text-left text-[12px] font-bold uppercase tracking-[1.8px] text-[#0B4A38] cursor-pointer"
                  >
                    <span>{tab.label}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#7ea937]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#0B4A38]" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="pb-5 text-[14px] leading-[1.7] text-[#1E293B]/90 space-y-3">
                      {tab.id === 'highlights' && (
                        <>
                          <div className="bg-[#F4F8F5] border border-[#0B4A38]/15 p-4 space-y-2">
                            <div className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#0B4A38]">
                              {product.highlightsTitle}
                            </div>
                            <ul className="space-y-1.5 text-[13px]">
                              {product.highlights.map((h, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <Check className="w-3.5 h-3.5 text-[#7ea937] shrink-0 mt-1" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          {product.dosageNote && (
                            <div className="bg-[#FFF8EE] border border-[#F29B2E]/40 p-3.5 text-[13px] font-semibold text-[#052e16]">
                              {product.dosageNote}
                            </div>
                          )}
                        </>
                      )}

                      {tab.id === 'specifications' && (
                        <div className="border border-[#0B4A38]/15 bg-[#F4F8F5] divide-y divide-[#0B4A38]/15">
                          {product.specRows.map((row) => (
                            <div key={row.label} className="p-3.5 space-y-1">
                              <div className="text-[11px] font-bold uppercase tracking-[1px] text-[#0B4A38]">
                                {row.label}
                              </div>
                              <div className="text-[13.5px] text-[#1E293B]">{row.value}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {tab.id === 'dosage' && (
                        <div className="space-y-2.5 bg-[#F4F8F5] border border-[#0B4A38]/15 p-4">
                          <div>
                            <strong className="text-[#052e16]">A) Fruit Crops / Orchards :</strong>{' '}
                            {product.dosageOrchard}
                          </div>
                          <div>
                            <strong className="text-[#052e16]">B) Vegetable :</strong>{' '}
                            {product.dosageVegetable}
                          </div>
                          <div>
                            <strong className="text-[#0B4A38]">{product.packingSize}</strong>
                          </div>
                          {product.dosageNote && (
                            <div className="pt-2 border-t border-[#0B4A38]/15 font-semibold text-[#0B4A38]">
                              {product.dosageNote}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Official Client Company & Contact Details Block */}
          <div className="mt-8 bg-[#F4F8F5] border border-[#0B4A38]/15 p-6 sm:p-8">
            <div className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#7ea937] mb-2">
              {COMPANY_INFO.heading}
            </div>
            <h3 className="font-playfair font-medium text-[22px] sm:text-[26px] text-[#0B4A38] mb-2">
              {COMPANY_INFO.companyName}
            </h3>
            <p className="text-[14px] text-[#1E293B]/90 leading-relaxed mb-4">
              {COMPANY_INFO.address}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#0B4A38]/15 text-[13.5px]">
              <div>
                <span className="font-bold text-[#052e16]">Mobile : </span>
                <a href={COMPANY_INFO.mobileHref} className="text-[#0B4A38] hover:text-[#7ea937] font-medium">
                  {COMPANY_INFO.mobile}
                </a>
              </div>
              <div>
                <span className="font-bold text-[#052e16]">Email : </span>
                <a href={COMPANY_INFO.emailHref} className="text-[#0B4A38] hover:text-[#7ea937] font-medium">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div>
                <span className="font-bold text-[#052e16]">Website : </span>
                <a
                  href={COMPANY_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0B4A38] hover:text-[#7ea937] font-medium"
                >
                  {COMPANY_INFO.website}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION C: OTHER PRODUCTS FROM YOUR CATALOG */}
        {/* ================================================================= */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 border-t border-[#0B4A38]/15">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-playfair font-medium text-[26px] sm:text-[32px] text-[#0B4A38] leading-tight">
              Other Products
            </h2>

            <Link
              to="/products"
              className="text-[12px] font-bold uppercase tracking-[1.6px] text-[#0B4A38] hover:text-[#7ea937] underline underline-offset-4 shrink-0"
            >
              VIEW ALL →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedProducts.map((peer) => (
              <Link
                key={peer.id}
                to={`/products/${peer.slug}`}
                className="group flex flex-col bg-white border border-[#0B4A38]/15 hover:border-[#0B4A38] transition-colors rounded-none"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden ${
                    peer.isPlaceholder ? 'bg-[#F1F4EF]' : 'bg-[#F4F8F5]'
                  }`}
                >
                  <img
                    src={peer.image}
                    alt={peer.title}
                    className={`w-full h-full object-center transition-transform duration-500 group-hover:scale-[1.03] ${
                      peer.isPlaceholder ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-playfair font-semibold text-[16px] text-[#0B4A38] group-hover:text-[#7ea937] transition-colors">
                      {peer.title}
                    </h3>
                    <p className="text-[12px] text-[#1E293B]/75 mt-1">
                      Orchard: {peer.dosageOrchard} | Vegetable: {peer.dosageVegetable}
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#0B4A38]/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-[1.2px]">
                    <span className="text-[#052e16]">{peer.packingSize}</span>
                    <span className="text-[#0B4A38] group-hover:text-[#7ea937]">VIEW →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Mobile Fixed Sticky Action Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#0B4A38]/15 px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
          <div className="min-w-0">
            <div className="font-playfair font-semibold text-[14px] text-[#0B4A38] truncate">
              {product.title}
            </div>
            <div className="text-[11.5px] font-bold text-[#1E293B]/75">
              {product.packingSize}
            </div>
          </div>
          <button
            type="button"
            onClick={handleEnquireNow}
            className="h-[44px] px-5 bg-[#0B4A38] hover:bg-[#7ea937] text-white text-[11px] font-bold uppercase tracking-[1.6px] shrink-0 transition-colors rounded-none cursor-pointer"
          >
            ENQUIRE NOW
          </button>
        </div>
      </main>

      <Footer />
    </div>
  )
}
