import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Home,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Sparkles
} from 'lucide-react'
import Header from './Header'
import Footer from './Footer'

// ============================================================================
// 1. CROP-SOLUTIONS STYLE TOP STATUS BAR + ANGLED PANORAMIC HERO BANNER
// ============================================================================
export function SubPageHero({
  breadcrumb,
  eyebrow = 'ANBR Botanical • Precision Agronomy',
  title,
  titleAccent,
  description,
  image,
  imageAlt,
  imageCaption,
  primaryCta,
  secondaryCta
}) {
  const fullHeading = titleAccent ? `${title} ${titleAccent}` : title

  return (
    <>
      {/* Top Dark Botanical Interface Bar (Exact match to Crop Solutions top strip) */}
      <div className="bg-[#1b3826] text-white py-3 px-4 border-b border-[#2f4d3a]/60 shadow-sm relative z-30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f7c35f] animate-pulse" />
            <Link
              to="/"
              className="text-white/80 hover:text-[#f7c35f] flex items-center gap-1.5 font-semibold transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-[#f7c35f]" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="font-semibold tracking-wide text-white">{breadcrumb}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-[#f7c35f] text-[#2f4d3a] text-xs font-bold shadow-xs">
            <span>{imageCaption || eyebrow}</span>
            <span className="text-[10px] bg-[#2f4d3a] text-[#f7c35f] px-1.5 py-0.5 rounded-full font-extrabold uppercase tracking-wider">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* FMC / Crop Solutions Style Angled Panorama Hero */}
      <section className="relative w-full h-[320px] sm:h-[370px] md:h-[410px] lg:h-[450px] overflow-hidden bg-gray-950">
        <img
          src={image}
          alt={imageAlt || breadcrumb}
          className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
        />

        <div
          className="absolute inset-y-0 left-0 w-full sm:w-[68%] md:w-[60%] lg:w-[56%] bg-black/55 sm:bg-gradient-to-r sm:from-black/75 sm:via-black/50 sm:to-black/25 backdrop-blur-[1px] flex items-center z-10 transition-all duration-300"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)'
          }}
        >
          <div className="relative w-full px-6 sm:px-10 md:px-14 lg:px-20 py-8">
            <div className="max-w-xl space-y-3.5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-heading font-black text-white uppercase tracking-tight leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                {fullHeading}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/95 font-medium leading-relaxed max-w-lg drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                {description}
              </p>

              {(primaryCta || secondaryCta) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {primaryCta && (
                    <Link
                      to={primaryCta.to}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f7c35f] hover:bg-white text-[#163824] text-xs sm:text-sm font-bold shadow-md transition-all"
                    >
                      <span>{primaryCta.label}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  {secondaryCta && (
                    <Link
                      to={secondaryCta.to}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/45 hover:bg-white/20 text-white border border-white/40 text-xs sm:text-sm font-semibold backdrop-blur-xs transition-all"
                    >
                      <span>{secondaryCta.label}</span>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="sm:hidden absolute inset-0 bg-black/30 z-[5]" />
      </section>
    </>
  )
}

// ============================================================================
// 2. EXACT ANBR.IN BOTANICAL QUOTE + 2-COLUMN INTRO SECTION WITH VECTOR SVGS
// ============================================================================
export function BotanicalIntroSection({
  quoteMain,
  quoteHighlight,
  headingMain,
  headingHighlight,
  leadParagraph,
  paragraphs = []
}) {
  return (
    <section className="relative bg-white pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden border-b border-gray-200">
      {/* Authentic Botanical Vector Decorations matching Crop Solutions UI 2 */}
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top 2-Column Quotation + Heading Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Big Quotation Headline */}
          <div className="lg:col-span-6">
            <h2 className="font-playfair font-black text-3xl sm:text-4xl lg:text-[46px] text-[#2f4d3a] leading-[1.2] tracking-tight">
              &#8221; {quoteMain}{' '}
              <span className="text-[#f7c35f]">{quoteHighlight} </span>&#8220;
            </h2>
          </div>

          {/* Right Column: Section Heading + Lead Paragraph */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-playfair font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#2f4d3a] tracking-tight">
              {headingMain} <span className="text-[#f7c35f]">{headingHighlight}</span>
            </h3>
            <p className="text-[15px] sm:text-base text-[#3b3b3b] leading-[1.75] font-normal">
              {leadParagraph}
            </p>
          </div>
        </div>

        {/* Extended Narrative Paragraphs */}
        {paragraphs.length > 0 && (
          <div className="pt-2 space-y-4 text-[15px] sm:text-base text-[#3b3b3b] leading-[1.75] font-normal max-w-5xl">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ============================================================================
// 3. EXACT CROP-SOLUTIONS 3D COVERFLOW CAROUSEL IN DEEP BOTANICAL GREEN (#163824)
// ============================================================================
export function BotanicalCoverflowSection({
  titleMain = 'Agronomic',
  titleHighlight = 'Spotlight',
  subtitle = '“Targeted Agronomic Science for Every Harvest”',
  items = [],
  onSelectItem,
  ctaLabelPrefix = 'Explore'
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const touchStartX = useRef(0)
  const total = items.length

  const handleNext = () => {
    if (!total) return
    setActiveIdx((prev) => (prev + 1) % total)
  }

  const handlePrev = () => {
    if (!total) return
    setActiveIdx((prev) => (prev - 1 + total) % total)
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (diff > 50) handleNext()
    if (diff < -50) handlePrev()
  }

  if (!total) return null
  const activeItem = items[activeIdx] || items[0]

  return (
    <section className="relative bg-[#163824] py-10 sm:py-12 overflow-hidden border-b border-emerald-950 text-white selection:bg-[#f7c35f] selection:text-[#163824]">
      {/* Ambient Botanical Geometric Shapes matching CropCoverflowUI2 */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-[#1e482f]/60 pointer-events-none select-none" />
      <div className="absolute -left-36 top-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full border border-emerald-700/20 pointer-events-none select-none" />
      <div className="absolute -right-24 bottom-6 w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-[#1e482f]/50 pointer-events-none select-none" />
      <div
        className="absolute right-0 top-1/3 w-56 h-56 opacity-15 pointer-events-none select-none"
        style={{
          backgroundImage: 'radial-gradient(#f7c35f 1.5px, transparent 1.5px)',
          backgroundSize: '16px 16px'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Center Header with Playfair Display */}
        <div className="text-center space-y-1 max-w-xl mx-auto">
          <h2 className="font-playfair font-black text-2xl sm:text-3xl tracking-tight">
            {titleMain} <span className="text-[#f7c35f]">{titleHighlight}</span>
          </h2>
          <p className="font-playfair text-xs sm:text-sm text-emerald-100/80 font-normal tracking-wide italic">
            {subtitle}
          </p>
        </div>

        {/* 3D Coverflow Slider Stage */}
        <div className="relative w-full">
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-1 sm:left-3 md:left-5 lg:left-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full border-2 border-[#f7c35f] text-[#f7c35f] bg-[#163824]/90 hover:bg-[#f7c35f] hover:text-[#163824] backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 group"
            title="Previous"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5] group-hover:-translate-x-0.5 transition-transform" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="absolute right-1 sm:right-3 md:right-5 lg:right-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full border-2 border-[#f7c35f] text-[#f7c35f] bg-[#163824]/90 hover:bg-[#f7c35f] hover:text-[#163824] backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 group"
            title="Next"
          >
            <ArrowRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
          </button>

          <div
            className="relative w-full h-[260px] sm:h-[290px] md:h-[310px] flex items-center justify-center select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {items.map((item, idx) => {
              let diff = idx - activeIdx
              if (diff > total / 2) diff -= total
              if (diff < -total / 2) diff += total

              const isCenter = diff === 0
              const isLeft1 = diff === -1
              const isLeft2 = diff === -2
              const isRight1 = diff === 1
              const isRight2 = diff === 2
              const isVisible = Math.abs(diff) <= 2

              if (!isVisible) return null

              let transform = ''
              let zIndex = 10 - Math.abs(diff)
              let opacity = 1

              if (isCenter) {
                transform = 'translateX(0%) scale(1)'
                opacity = 1
                zIndex = 30
              } else if (isLeft1) {
                transform = 'translateX(-65%) scale(0.85)'
                opacity = 0.55
                zIndex = 20
              } else if (isLeft2) {
                transform = 'translateX(-115%) scale(0.72)'
                opacity = 0.25
                zIndex = 10
              } else if (isRight1) {
                transform = 'translateX(65%) scale(0.85)'
                opacity = 0.55
                zIndex = 20
              } else if (isRight2) {
                transform = 'translateX(115%) scale(0.72)'
                opacity = 0.25
                zIndex = 10
              }

              return (
                <div
                  key={item.id || idx}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIdx(idx)
                    } else if (onSelectItem) {
                      onSelectItem(item, idx)
                    }
                  }}
                  style={{
                    transform,
                    zIndex,
                    opacity,
                    transition: 'all 500ms cubic-bezier(0.25, 1, 0.5, 1)'
                  }}
                  className={`absolute top-0 bottom-0 w-[78%] sm:w-[330px] md:w-[360px] rounded-2xl overflow-hidden cursor-pointer shadow-xl border ${
                    isCenter
                      ? 'border-emerald-500/50 shadow-[0_12px_32px_rgba(0,0,0,0.55)]'
                      : 'border-white/10 hover:opacity-75'
                  }`}
                >
                  <div className="absolute inset-0 bg-gray-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-center scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/35" />
                  </div>

                  {/* Vertical Side Card Title */}
                  {!isCenter && (
                    <div
                      className={`absolute inset-y-0 ${
                        diff < 0 ? 'right-3' : 'left-3'
                      } flex items-center justify-center pointer-events-none`}
                    >
                      <span
                        className="font-playfair font-bold text-white/90 text-[11px] sm:text-xs tracking-widest uppercase"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: diff < 0 ? 'rotate(180deg)' : 'rotate(0deg)'
                        }}
                      >
                        {item.name} {item.hindiName ? `(${item.hindiName})` : ''}
                      </span>
                    </div>
                  )}

                  {/* Center Card Overlay Content */}
                  {isCenter && (
                    <div className="relative z-20 h-full p-4 sm:p-5 flex flex-col justify-between items-center text-center">
                      <div className="pt-1.5 sm:pt-2">
                        <h3 className="font-playfair font-black text-xl sm:text-2xl text-[#f7c35f] tracking-tight drop-shadow-md">
                          {item.name}{' '}
                          {item.hindiName && (
                            <span className="text-white text-sm sm:text-base font-extrabold font-playfair">
                              ({item.hindiName})
                            </span>
                          )}
                        </h3>
                        <span className="font-playfair text-[10px] sm:text-[11px] font-semibold text-emerald-200/90 tracking-wider uppercase mt-1 block drop-shadow-sm">
                          {item.tagline}
                        </span>
                      </div>

                      {item.desc && (
                        <p className="text-xs text-white/85 line-clamp-2 max-w-xs leading-relaxed">
                          {item.desc}
                        </p>
                      )}

                      <div className="pb-1">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#f7c35f] hover:bg-white text-[#163824] text-xs font-bold transition-all shadow-md">
                          <span>{item.actionLabel || 'Inspect Focus'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Counter & Action Button Below Slider */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <div className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-[#f7c35f] px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-xs">
            {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </div>

          {activeItem?.to ? (
            <Link
              to={activeItem.to}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#f7c35f] hover:bg-[#ffcf73] text-[#163824] font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
            >
              <span>
                {ctaLabelPrefix} {activeItem.name}
              </span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          ) : (
            onSelectItem && (
              <button
                type="button"
                onClick={() => onSelectItem(activeItem, activeIdx)}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#f7c35f] hover:bg-[#ffcf73] text-[#163824] font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all cursor-pointer"
              >
                <span>
                  {ctaLabelPrefix} {activeItem.name}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            )
          )}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 4. FEATURED 4-COLUMN SPOTLIGHT CARDS (EXACT MATCH TO CROP SOLUTIONS UI 2)
// ============================================================================
export function FeaturedSpotlightSection({
  badge = 'Agronomic Excellence',
  titleMain = 'Featured',
  titleHighlight = 'Solutions',
  description,
  cards = []
}) {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#2f4d3a] bg-amber-50 px-3 py-1 rounded-full mb-3 border border-amber-100">
              <Sparkles className="w-3.5 h-3.5 text-[#f7c35f]" />
              <span>{badge}</span>
            </div>
            <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#2f4d3a] tracking-tight">
              {titleMain} <span className="text-[#f7c35f]">{titleHighlight}</span>
            </h3>
          </div>
          {description && (
            <p className="text-sm sm:text-base text-gray-600 max-w-xl font-normal leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={card.id || idx}
              className="bg-white rounded-2xl shadow-[0_3px_12px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden border border-gray-200/90 group"
            >
              <div className="h-52 w-full overflow-hidden bg-gray-100 relative">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                {card.badge && (
                  <div className="absolute top-3 left-3 bg-[#2f4d3a]/90 backdrop-blur-xs text-[#f7c35f] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    {card.badge}
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div>
                  <div className="flex items-baseline flex-wrap gap-1.5 mb-2">
                    <h4 className="font-heading font-black text-xl text-[#2f4d3a]">
                      {card.name}
                    </h4>
                    {card.hindiName && (
                      <span className="text-xs font-bold text-slate-500">
                        ({card.hindiName})
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>

                <Link
                  to={card.to || '/contact'}
                  className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#2f4d3a] hover:text-[#f5a623] transition-colors"
                >
                  <span>{card.linkLabel || 'View Details'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SectionHeader({ eyebrow, title, titleHighlight, description, align = 'left' }) {
  const isCenter = align === 'center'
  return (
    <div className={`space-y-2.5 ${isCenter ? 'max-w-2xl mx-auto text-center' : 'max-w-2xl'}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#2f4d3a] bg-amber-50 px-3 py-1 rounded-full border border-amber-100 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#f7c35f]" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-black text-[#2f4d3a] tracking-tight leading-[1.2]">
        {title} {titleHighlight && <span className="text-[#f7c35f]">{titleHighlight}</span>}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-[#3b3b3b] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}

export function SubPageCTA({
  eyebrow = 'Partner With Vian Agro Science',
  title,
  description,
  primaryTo = '/contact',
  primaryLabel = 'Consult an Agronomist',
  secondaryTo = '/crop-solutions',
  secondaryLabel = 'Explore Crop Solutions'
}) {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-[#163824] text-white px-6 sm:px-12 py-12 sm:py-16 overflow-hidden shadow-xl border border-emerald-900">
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#1e482f]/60 pointer-events-none" />
          <div
            className="absolute right-0 top-0 w-56 h-56 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#f7c35f 1.5px, transparent 1.5px)',
              backgroundSize: '16px 16px'
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f7c35f]">
                <Sparkles className="w-3.5 h-3.5 text-[#f7c35f]" />
                <span>{eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-black text-white leading-tight">
                {title}
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                to={primaryTo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f7c35f] hover:bg-[#ffcf73] text-[#163824] text-sm font-bold shadow-md transition-all"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold transition-all"
              >
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function SubPageLayout({ title, children }) {
  useEffect(() => {
    document.title = title ? `${title} | Vian Agro Science` : 'Vian Agro Science'
  }, [title])

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf8] text-gray-800 font-sans selection:bg-[#f7c35f] selection:text-[#2f4d3a]">
      <Header />
      <main className="flex-1 pt-14 sm:pt-15">{children}</main>
      <Footer />
    </div>
  )
}
