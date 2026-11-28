import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Play, X } from 'lucide-react'
import SubPageLayout from '../components/SubPageLayout'
import { FARM_PHOTOS } from '../data/brandPagesData'

// ============================================================================
// EXISTING ABOUT US CONTENT (PRESERVED 100% AS REQUESTED)
// ============================================================================
const STORY_CHAPTERS = [
  {
    id: 'genesis',
    number: '01',
    tag: 'Our Genesis & Emblem',
    title: 'The Nurturing Hand & The Rising Sun',
    hindiTitle: 'किसान-केंद्रित कृषि विज्ञान',
    photo: FARM_PHOTOS.sunsetHorizon,
    caption: 'Western India Agricultural Horizon • Golden Hour',
    quote: '“True agronomy begins where laboratory purity meets the living rhizosphere.”',
    body: 'Vian Agro Science was founded to solve a critical gap in Indian horticulture: traditional bulk fertilizers were locking up in alkaline soils, salinizing root zones, and clogging modern drip lines. Inspired by our emblem—a nurturing green hand cradling a rising farmer beneath a golden sun—we set out to engineer 100% plant-available nutrition.',
    metrics: [
      { label: 'Formulations Certified', value: '150+' },
      { label: 'Chloride & Sodium Ballast', value: '0%' }
    ],
    points: [
      'Formulated specifically for calcareous, arid, and high-pH Indian soils.',
      'Direct collaboration with commercial orchardists and polyhouse growers.',
      'End-to-end commitment from root strike to export harvest grading.'
    ]
  },
  {
    id: 'chemistry',
    number: '02',
    tag: 'Liquid Gel Engineering',
    title: 'Flowable NPK Gels & Zero-Clogging Nutrigation™',
    hindiTitle: '100% घुलनशील लिक्विड जेल तकनीक',
    photo: FARM_PHOTOS.mangoDrip,
    caption: 'Precision Micro-Drip Lateral Lines • Commercial Orchard',
    quote: '“Synchronizing mineral delivery with every drop of irrigation water.”',
    body: 'Inspired by international specialty plant nutrition benchmarks, our NPK Liquid Gel range delivers macro-nutrients in an acid-buffered, hyper-soluble matrix. Every grade flows cleanly through micro-emitters without precipitation, feeding active feeder roots in exact proportion to phenological demand.',
    metrics: [
      { label: 'Water Solubility', value: '100%' },
      { label: 'Nutrient Uptake Gain', value: '+35%' }
    ],
    points: [
      'Eliminates emitter scaling and reduces acid-flushing maintenance.',
      'Dedicated stage ratios for root strike, canopy frame, bloom, and Brix.',
      'Low salt index protects delicate root hairs during summer heatwaves.'
    ]
  },
  {
    id: 'rhizosphere',
    number: '03',
    tag: 'Bio-Carbon & Marine Kelp',
    title: 'Revitalizing Soil Biology With Organic Hybrids',
    hindiTitle: 'जैविक कार्बन एवं समुद्री बायोस्टिमुलेंट',
    photo: FARM_PHOTOS.mulchSeedling,
    caption: 'Root Strike on Silver Mulch • Zero Transplant Shock',
    quote: '“Mineral nutrition performs best when buffered by biologically active carbon.”',
    body: 'Chemical nutrients alone cannot sustain multi-year orchard vigor. Our Organic + NPK hybrids and FCO-certified marine biostimulants (Ascophyllum nodosum & Kappaphycus alvarezii) chelate immobile soil minerals, stimulate dense white-root proliferation, and shield blooms from abiotic stress.',
    metrics: [
      { label: 'Bio-Carbon & Humic Complex', value: 'Up to 29%' },
      { label: 'FCO Biostimulant Grades', value: '8 Core Lines' }
    ],
    points: [
      'Prevents phosphorus fixation in high-calcium and saline soils.',
      'Natural cytokinins and betaines curb flower abortion under thermal stress.',
      'Builds long-term soil cation exchange capacity (CEC) and moisture retention.'
    ]
  },
  {
    id: 'corridors',
    number: '04',
    tag: 'Farm-to-Global Reach',
    title: 'Empowering Export-Caliber Horticulture',
    hindiTitle: 'एक्सपोर्ट गुणवत्ता एवं वैश्विक आपूर्ति',
    photo: FARM_PHOTOS.datePackaging,
    caption: 'Cold-Chain Export Clamshell Packing • Fresh Harvest',
    quote: '“From higher sugar Brix in the field to longer shelf life across 30+ corridors.”',
    body: 'Whether producing 450g+ ruby pomegranates, crisp golden Barhi dates, crack-free muskmelons, or residue-free chilies, Vian Agro programs are designed around final market value—delivering thicker fruit walls, uniform anthocyanin color, and international export compliance.',
    metrics: [
      { label: 'Trade & Export Corridors', value: '30+' },
      { label: 'Field Proof Plots', value: '36+ Captures' }
    ],
    points: [
      'Targeted Calcium-Boron and Potash finishers extend cold-chain shelf life.',
      'Zero harmful residue profiles ideal for premium domestic and export retail.',
      'Field advisory teams stationed across major horticulture belts.'
    ]
  }
]

// Exact 10x10 Dotted Square Shape Divider SVG from farmdroid.com/how-it-works/
function FarmDroidDotGridSvg() {
  const rows = [0, 8, 16, 24, 32, 40, 48, 56, 64, 72]
  const cols = [0, 8, 16, 24, 32, 40, 48, 56, 64, 72]
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      viewBox="0 0 76 76"
      className="w-full h-full fill-[#cee9c8]"
      aria-hidden="true"
    >
      <g fillRule="evenodd">
        {rows.map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            {cols.map((x) => (
              <rect key={x} width="4" height="4" x={x} rx="2" />
            ))}
          </g>
        ))}
      </g>
    </svg>
  )
}

export default function AboutPage() {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false)

  // 4 photos used in the tilted -6deg 2-column masonry collage (fr-content-section-hotel)
  const hotelCollagePhotos = [
    { src: FARM_PHOTOS.fieldWalk, alt: 'On-Farm Agronomy Field Walk' },
    { src: FARM_PHOTOS.pomegranateFlower, alt: 'Bloom Science Anthesis' },
    { src: FARM_PHOTOS.windSustainability, alt: 'Eco-Stewardship Farmland' },
    { src: FARM_PHOTOS.mangoDrip, alt: 'Precision Micro-Drip Lateral Lines' }
  ]

  return (
    <SubPageLayout title="About Us">
      {/* =================================================================== */}
      {/* SECTION 1: EXACT .fr-blog-hero-alpha */}
      {/* Centered Minimalist Full-Bleed Hero with rgba(19, 36, 15, 0.80) Overlay */}
      {/* =================================================================== */}
      <section className="relative min-h-[380px] sm:min-h-[450px] lg:min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src={FARM_PHOTOS.sunsetHorizon}
          alt="Where Clean Chemistry Meets Living Farmland"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Exact --primary-ultra-dark-trans-80 (#13240f at 80% opacity) */}
        <div className="absolute inset-0 bg-[#13240f]/80" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white space-y-4">
          <p className="text-xs sm:text-sm uppercase tracking-[0.095em] text-[#cee9c8] font-medium">
            About Vian Agro Science • Our Story
          </p>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-[58px] text-white tracking-tight leading-[1.12]">
            Where Clean Chemistry Meets Living Farmland
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            150+ Certified Formulations • 100% Drip-Safe Solubility • 30+ Supply Corridors
          </p>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: EXACT .fr-content-section-hotel */}
      {/* Pale Sage (#eff8ed) Section: Left Narrative + Right -6deg Tilted 2-Col Masonry */}
      {/* =================================================================== */}
      <section className="relative bg-[#eff8ed] overflow-hidden py-14 sm:py-20 lg:py-0">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            {/* Left Column: .fr-content-section-hotel__content-column */}
            <div className="lg:py-28 space-y-6 text-[#1a1a1a]">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-[38px] text-[#13240f] uppercase tracking-tight leading-[1.18]">
                THE NURTURING HAND &amp; THE RISING SUN
              </h2>

              <div className="space-y-5 text-[15px] sm:text-[17px] text-[#1a1a1a]/90 leading-[1.65]">
                <p>
                  {STORY_CHAPTERS[0].body}
                </p>
                <p>
                  {STORY_CHAPTERS[1].body}
                </p>
                <p>
                  {STORY_CHAPTERS[2].body}
                </p>
              </div>
            </div>

            {/* Right Column: .fr-content-section-hotel__media-column */}
            {/* Exact FarmDroid 2-Column Staggered Portrait Masonry Rotated -6deg */}
            <div className="relative flex items-center justify-center lg:min-h-[760px]">
              <div className="w-full grid grid-cols-2 gap-4 sm:gap-6 lg:-rotate-6 lg:scale-105">
                {/* Masonry Column 1 (Offset downward like :first-of-type margin-top) */}
                <div className="space-y-4 sm:space-y-6 lg:mt-20">
                  <figure className="rounded-2xl overflow-hidden shadow-xl aspect-[4/6] bg-[#13240f]">
                    <img
                      src={hotelCollagePhotos[0].src}
                      alt={hotelCollagePhotos[0].alt}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                  <figure className="rounded-2xl overflow-hidden shadow-xl aspect-[4/6] bg-[#13240f]">
                    <img
                      src={hotelCollagePhotos[1].src}
                      alt={hotelCollagePhotos[1].alt}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                </div>

                {/* Masonry Column 2 */}
                <div className="space-y-4 sm:space-y-6">
                  <figure className="rounded-2xl overflow-hidden shadow-xl aspect-[4/6] bg-[#13240f]">
                    <img
                      src={hotelCollagePhotos[2].src}
                      alt={hotelCollagePhotos[2].alt}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                  <figure className="rounded-2xl overflow-hidden shadow-xl aspect-[4/6] bg-[#13240f]">
                    <img
                      src={hotelCollagePhotos[3].src}
                      alt={hotelCollagePhotos[3].alt}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: EXACT section.has-shape */}
      {/* Rotated 30deg 10x10 Dotted Shape Divider + Wide Video/Field Showcase */}
      {/* =================================================================== */}
      <section className="relative bg-white py-16 sm:py-24 overflow-hidden">
        {/* Exact .bricks-shape-divider-inner (height: 30em; width: 30em; left: -10em; transform: rotate(30deg)) */}
        <div
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 -left-36 sm:-left-28 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] opacity-90 z-0"
          style={{ transform: 'translateY(-50%) rotate(30deg)' }}
        >
          <FarmDroidDotGridSvg />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-[0_25px_70px_-15px_rgba(0,0,0,0.22)] bg-[#13240f] group">
            {isPlayingVideo ? (
              <div className="relative w-full h-full bg-black">
                <video
                  src="/Video/hero.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(false)}
                  aria-label="Close Video"
                  className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsPlayingVideo(true)}
                className="w-full h-full relative block text-left cursor-pointer"
              >
                <img
                  src={FARM_PHOTOS.pomegranateOrchard}
                  alt="Perennial Orchards: Pomegranate, Mango, Date Palm & Vineyards"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#13240f]/35 group-hover:bg-[#13240f]/25 transition-colors" />

                {/* Exact Centered Circular Play Button (.bricks-video-overlay-icon) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/95 group-hover:bg-[#5ab147] text-[#13240f] group-hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-1" />
                  </div>
                </div>

                {/* Subtle Bottom Caption */}
                <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-white text-xs sm:text-sm font-semibold drop-shadow">
                  <span>{STORY_CHAPTERS[0].quote}</span>
                  <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-xs text-[#cee9c8]">
                    36+ Field Proof Captures
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: EXACT .fr-content-section-foxtrot (#brxe-kpicbo) */}
      {/* Left Overlapping +7deg / -7deg Dual Portrait Images + Right Ordered List + CTA */}
      {/* =================================================================== */}
      <section className="bg-white py-16 sm:py-28 px-4 sm:px-8 lg:px-14 overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column (7 cols): .fr-content-grid-foxtrot__image-group */}
          {/* Exact FarmDroid Dual 3:4 Portrait Cards Rotated +7deg and -7deg */}
          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[560px] flex items-center justify-center">
            <div className="relative w-full max-w-xl h-[420px] sm:h-[540px]">
              {/* Image 1: Rotated +7deg, top-right offset */}
              <figure
                className="w-[58%] sm:w-[300px] aspect-[3/4] rounded-2xl overflow-hidden shadow-[2px_2px_40px_-5px_rgba(26,26,26,0.18)] absolute top-0 right-2 sm:right-8 z-10 border-4 border-white"
                style={{ transform: 'rotate(7deg)' }}
              >
                <img
                  src={FARM_PHOTOS.pomegranateHarvest}
                  alt={STORY_CHAPTERS[1].title}
                  className="w-full h-full object-cover"
                />
              </figure>

              {/* Image 2: Rotated -7deg, bottom-left offset */}
              <figure
                className="w-[58%] sm:w-[300px] aspect-[3/4] rounded-2xl overflow-hidden shadow-[2px_2px_40px_-5px_rgba(26,26,26,0.22)] absolute bottom-0 left-2 sm:left-8 z-20 border-4 border-white"
                style={{ transform: 'rotate(-7deg)' }}
              >
                <img
                  src={FARM_PHOTOS.datePackaging}
                  alt={STORY_CHAPTERS[3].title}
                  className="w-full h-full object-cover"
                />
              </figure>
            </div>
          </div>

          {/* Right Column (5 cols): .fr-content-grid-foxtrot__content-wrapper */}
          <div className="lg:col-span-5 space-y-6 text-[#1a1a1a]">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#13240f] tracking-tight leading-tight">
              Four Chapters of Agronomic Leadership
            </h2>

            <div className="space-y-4 text-[15px] sm:text-[16px] text-[#1a1a1a]/90 leading-[1.65]">
              <p>
                {STORY_CHAPTERS[3].body}
              </p>

              <p className="font-bold text-[#13240f]">
                Our core agronomic pillars across every growing environment:
              </p>

              {/* Exact FarmDroid <ol> Numbered Sequence with Our 4 Chapters */}
              <ol className="list-decimal pl-5 space-y-2.5 text-[#1a1a1a]/90">
                {STORY_CHAPTERS.map((ch) => (
                  <li key={ch.id} className="pl-1">
                    <strong className="text-[#13240f]">{ch.title} ({ch.hindiTitle}):</strong>{' '}
                    {ch.points[0]} {ch.points[1]}
                  </li>
                ))}
              </ol>

              <p className="font-medium text-[#13240f]">
                Zero Sodium. Zero Chloride. 100% Plant Nutrition – built for every growing environment!
              </p>
            </div>

            {/* Exact FarmDroid .btn--action (#2e5b24 -> hover #13240f) */}
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#2e5b24] hover:bg-[#13240f] text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
              >
                Explore Product Lines
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border-2 border-[#5ab147] text-[#2e5b24] hover:bg-[#5ab147] hover:text-white font-bold text-sm sm:text-base transition-colors"
              >
                Contact Agronomy Desk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: EXACT .fr-feature-section-alpha (#brxe-duglcf) */}
      {/* 2-1 Intro Echo Header + 4-Column Centered Phosphor SVG Icon Grid */}
      {/* =================================================================== */}
      <section className="bg-white pt-10 pb-20 sm:pb-28 px-4 sm:px-8 lg:px-14 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto space-y-14 sm:space-y-18">
          {/* Top 2:1 Intro Echo (.fr-intro-echo) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs sm:text-sm uppercase tracking-[0.095em] text-[#404040] font-normal">
                Integrated Agro-Ecosystem • 150+ Certified Formulations
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#13240f] tracking-tight leading-tight">
                Built for Every Growing Environment
              </h2>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[15px] sm:text-base text-[#404040] leading-relaxed">
                We engineer chloride-free NPK liquid gels, carbon-buffered organic hybrids, and marine biostimulants that feed crops with stage-by-stage precision while regenerating soil health.
              </p>
            </div>
          </div>

          {/* Bottom 4-Column Feature Grid (ul.fr-feature-grid-alpha) with Exact FarmDroid 60x60 SVGs */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 list-none p-0 m-0">
            {/* Feature Card 1: Perennial Orchards & Shade Nets (Exact FarmDroid SVG 2) */}
            <li className="flex flex-col items-center text-center space-y-4">
              <div className="text-[#3d3d3d]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="60"
                  height="60"
                  fill="#3d3d3d"
                  viewBox="0 0 256 256"
                >
                  <path d="M176,18H80A22,22,0,0,0,58,40V216a22,22,0,0,0,22,22h96a22,22,0,0,0,22-22V40A22,22,0,0,0,176,18ZM70,62H186V194H70ZM80,30h96a10,10,0,0,1,10,10V50H70V40A10,10,0,0,1,80,30Zm96,196H80a10,10,0,0,1-10-10V206H186v10A10,10,0,0,1,176,226Z" />
                </svg>
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#13240f]">
                  Perennial Orchards &amp; Shade Nets
                </h3>
                <p className="text-sm text-[#404040] leading-relaxed">
                  Pomegranate, Mango, Date Palm, Vineyards &amp; Protected Polyhouse Crops with Bahar bloom synchronization and rind cracking defense.
                </p>
              </div>
            </li>

            {/* Feature Card 2: On-Farm Agronomy Support (Exact FarmDroid SVG 3) */}
            <li className="flex flex-col items-center text-center space-y-4">
              <div className="text-[#3d3d3d]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="60"
                  height="60"
                  fill="#3d3d3d"
                  viewBox="0 0 256 256"
                >
                  <path d="M200.47,56.07A101.37,101.37,0,0,0,128.77,26H128A102,102,0,0,0,26,128v56a22,22,0,0,0,22,22H64a22,22,0,0,0,22-22V144a22,22,0,0,0-22-22H38.2A90,90,0,0,1,128,38h.68a89.71,89.71,0,0,1,89.13,84H192a22,22,0,0,0-22,22v40a22,22,0,0,0,22,22h26v2a26,26,0,0,1-26,26H136a6,6,0,0,0,0,12h56a38,38,0,0,0,38-38V128A101.44,101.44,0,0,0,200.47,56.07ZM64,134a10,10,0,0,1,10,10v40a10,10,0,0,1-10,10H48a10,10,0,0,1-10-10V134Zm118,50V144a10,10,0,0,1,10-10h26v60H192A10,10,0,0,1,182,184Z" />
                </svg>
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#13240f]">
                  On-Farm Agronomy Support
                </h3>
                <p className="text-sm text-[#404040] leading-relaxed">
                  Direct field diagnostics &amp; trials with field advisory teams stationed across major horticulture belts and 30+ supply corridors.
                </p>
              </div>
            </li>

            {/* Feature Card 3: Farmer-Centric Purity Guarantee (Exact FarmDroid SVG 4) */}
            <li className="flex flex-col items-center text-center space-y-4">
              <div className="text-[#3d3d3d]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="60"
                  height="60"
                  fill="#3d3d3d"
                  viewBox="0 0 256 256"
                >
                  <path d="M243.6,148.8a6,6,0,0,1-8.4-1.2A53.58,53.58,0,0,0,192,126a6,6,0,0,1,0-12,26,26,0,1,0-25.18-32.5,6,6,0,0,1-11.62-3,38,38,0,1,1,59.91,39.63A65.69,65.69,0,0,1,244.8,140.4,6,6,0,0,1,243.6,148.8ZM189.19,213a6,6,0,0,1-2.19,8.2,5.9,5.9,0,0,1-3,.81,6,6,0,0,1-5.2-3,59,59,0,0,0-101.62,0,6,6,0,1,1-10.38-6A70.1,70.1,0,0,1,103,182.55a46,46,0,1,1,50.1,0A70.1,70.1,0,0,1,189.19,213ZM128,178a34,34,0,1,0-34-34A34,34,0,0,0,128,178ZM70,120a6,6,0,0,0-6-6A26,26,0,1,1,89.18,81.49a6,6,0,1,0,11.62-3,38,38,0,1,0-59.91,39.63A65.69,65.69,0,0,0,11.2,140.4a6,6,0,1,0,9.6,7.2A53.58,53.58,0,0,1,64,126,6,6,0,0,0,70,120Z" />
                </svg>
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#13240f]">
                  Purity Guarantee for Farmers
                </h3>
                <p className="text-sm text-[#404040] leading-relaxed">
                  Zero Sodium. Zero Chloride. 100% Plant Nutrition. Every batch is tested for low electrical conductivity (EC) and drip-safe solubility.
                </p>
              </div>
            </li>

            {/* Feature Card 4: Bio-Stimulant & Mulched Bed Pioneer (Exact FarmDroid SVG 5) */}
            <li className="flex flex-col items-center text-center space-y-4">
              <div className="text-[#3d3d3d]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="60"
                  height="60"
                  fill="#3d3d3d"
                  viewBox="0 0 256 256"
                >
                  <path d="M245.63,40A6,6,0,0,0,240,34.37c-51-3-91.88,12.42-109.35,41.26-11.63,19.21-11.38,42.68.53,65a69.42,69.42,0,0,0-15.48,30.59L95.9,151.41c8.15-16.1,8.1-32.95-.32-46.85C82.77,83.41,53,72.07,15.9,74.27a6,6,0,0,0-5.63,5.64C8.09,117,19.41,146.77,40.56,159.58A43.75,43.75,0,0,0,63.44,166a53.17,53.17,0,0,0,24-6L114,186.48V216a6,6,0,0,0,12,0V186.51A57.55,57.55,0,0,1,139.76,149c11.21,5.93,22.72,8.91,33.82,8.91a58.9,58.9,0,0,0,30.79-8.57C233.21,131.89,248.63,91,245.63,40ZM46.78,149.31C30.47,139.44,21.39,116,22,86c30-.65,53.41,8.44,63.28,24.75,5.68,9.37,6.16,20.38,1.54,31.59L60.24,115.75a6,6,0,0,0-8.49,8.49l26.62,26.61C67.16,155.47,56.15,155,46.78,149.31Zm151.38-10.22c-14.74,8.92-32.14,9.18-49.67.9l55.76-55.75a6,6,0,0,0-8.49-8.49L140,131.51c-8.28-17.53-8-34.93.9-49.66,14.52-24,49.06-37.18,93-35.75C235.33,90,222.14,124.56,198.16,139.09Z" />
                </svg>
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#13240f]">
                  Bio-Stimulant &amp; Mulch Lab
                </h3>
                <p className="text-sm text-[#404040] leading-relaxed">
                  FCO-compliant cold-water seaweed extracts, humic-fulvic acids, and protein hydrolysates proven on vegetables, melons, and chilies.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </SubPageLayout>
  )
}
