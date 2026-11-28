import React, { useState, useRef, useEffect } from 'react'
import { ArrowRight, ArrowLeft, RotateCw, Volume2, VolumeX } from 'lucide-react'

// ============================================================================
// 3-STEP SEQUENTIAL LIFECYCLE
// Change 'video' when you upload your custom videos to public/Video/!
// ============================================================================
const STAGES = [
  {
    step: '01',
    id: 'crop-science',
    title: 'Crop Science & Farm Input',
    mediumTitle: 'Farm Input',
    shortTitle: 'Farm Input',
    badge: 'Step 01 • Production',
    desc: 'Developing high-efficiency NPK liquid gels, bio-stimulants, and AI precision farming tools to multiply crop yields.',
    nextName: 'Food Processing & FMCG',
    video: '/Video 2/First.mp4',
    fallbackVideo: '/video2/First.mp4'
  },
  {
    step: '02',
    id: 'food-processing',
    title: 'Food Processing & FMCG',
    mediumTitle: 'Food & FMCG',
    shortTitle: 'FMCG Food',
    badge: 'Step 02 • Value Addition',
    desc: 'Transforming raw farm harvest into export-grade spices, edible oils, grains, fruit beverages, and packaged foods.',
    nextName: 'Supply Chain & Global Trade',
    video: '/Video 2/Second.mp4',
    fallbackVideo: '/video2/Second.mp4'
  },
  {
    step: '03',
    id: 'supply-chain',
    title: 'Supply Chain & Global Trade',
    mediumTitle: 'Global Trade',
    shortTitle: 'Global Trade',
    badge: 'Step 03 • Global Reach',
    desc: 'Connecting processed goods to domestic markets and 30+ international export corridors with cold chain logistics.',
    nextName: 'Loopback to Crop Science',
    video: '/Video 2/Third.mp4',
    fallbackVideo: '/video2/Third.mp4'
  }
]

export default function ExploreBusinesses() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  // Animation states for video slide exit & enter
  const [animState, setAnimState] = useState('idle') // 'idle' | 'exiting' | 'entering'
  const [direction, setDirection] = useState('next') // 'next' | 'prev'
  const [isShootingArrow, setIsShootingArrow] = useState(false)

  const videoRef = useRef(null)
  const currentStage = STAGES[activeIdx]

  // Play video when idle
  useEffect(() => {
    if (animState === 'idle' && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }, [activeIdx, animState])

  // Track playback time
  const handleTimeUpdate = (e) => {
    const v = e.target
    if (v.duration) {
      setProgress((v.currentTime / v.duration) * 100)
    }
  }

  // Trigger smooth exit & enter animation
  const triggerTransition = (targetIdx, dir = 'next') => {
    if (animState !== 'idle') return

    setDirection(dir)
    setAnimState('exiting')
    setIsShootingArrow(true)

    // Flash background arrow for 600ms
    setTimeout(() => {
      setIsShootingArrow(false)
    }, 700)

    // After card slides off-screen, change data and slide in from opposite side
    setTimeout(() => {
      setActiveIdx(targetIdx)
      setProgress(0)
      setAnimState('entering')

      requestAnimationFrame(() => {
        setTimeout(() => {
          setAnimState('idle')
        }, 40)
      })
    }, 450)
  }

  // Automatic Lifecycle Advance when video ends
  const handleVideoEnded = () => {
    const nextIdx = (activeIdx + 1) % STAGES.length
    triggerTransition(nextIdx, 'next')
  }

  const handleNext = () => {
    const nextIdx = (activeIdx + 1) % STAGES.length
    triggerTransition(nextIdx, 'next')
  }

  const handlePrev = () => {
    const prevIdx = activeIdx === 0 ? STAGES.length - 1 : activeIdx - 1
    triggerTransition(prevIdx, 'prev')
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  // Calculate dynamic transform styles for slide exit and enter
  const getCardStyle = () => {
    if (animState === 'exiting') {
      const exitX = direction === 'next' ? '-115%' : '115%'
      return {
        transform: `translateX(${exitX}) scale(0.92) rotate(${direction === 'next' ? '-2deg' : '2deg'})`,
        opacity: 0,
        filter: 'blur(6px)',
        transition: 'all 450ms cubic-bezier(0.4, 0, 0.2, 1)'
      }
    }

    if (animState === 'entering') {
      const enterX = direction === 'next' ? '115%' : '-115%'
      return {
        transform: `translateX(${enterX}) scale(0.92) rotate(${direction === 'next' ? '2deg' : '-2deg'})`,
        opacity: 0,
        filter: 'blur(6px)',
        transition: 'none'
      }
    }

    return {
      transform: 'translateX(0) scale(1) rotate(0deg)',
      opacity: 1,
      filter: 'blur(0)',
      transition: 'all 500ms cubic-bezier(0.16, 1, 0.3, 1)'
    }
  }

  return (
    <section
      id="companies"
      className="relative bg-[#f7f9f5] text-gray-800 py-12 sm:py-20 px-3.5 sm:px-6 lg:px-12 overflow-hidden border-t border-gray-100 flex flex-col justify-center"
    >
      {/* Dynamic Keyframes for Background Arrow Streams */}
      <style>{`
        @keyframes pulseArrowFlow {
          0%, 100% { opacity: 0.35; transform: translateX(0); }
          50% { opacity: 1; transform: translateX(8px); }
        }
        @keyframes shootingBeamEffect {
          0% { transform: translateX(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(250%); opacity: 0; }
        }
      `}</style>

      {/* =================================================================== */}
      {/* 1. FULL-WIDTH BACKGROUND LIFECYCLE ARROW BEAM (Desktop & Tablet only) */}
      {/* =================================================================== */}
      <div className="absolute left-0 right-0 top-[52%] -translate-y-1/2 pointer-events-none z-0 hidden sm:flex items-center justify-between overflow-hidden">
        
        {/* Left Screen Arrow Flow (Pointing into the video) */}
        <div className="flex-1 flex items-center justify-end pr-4 sm:pr-8">
          <div className="w-full max-w-sm h-[3px] bg-gradient-to-r from-transparent via-[#7ea937]/50 to-[#f5a623]" />
          <div
            className="flex items-center text-[#f5a623] text-2xl font-black shrink-0 -ml-1"
            style={{ animation: 'pulseArrowFlow 1.6s ease-in-out infinite' }}
          >
            <span className="opacity-40">➔</span>
            <span className="opacity-70 -ml-1">➔</span>
            <span className="opacity-100 -ml-1">➔</span>
          </div>
        </div>

        {/* Center Buffer (Where video card sits) */}
        <div className="w-[320px] sm:w-[600px] lg:w-[840px] shrink-0" />

        {/* Right Screen Arrow Flow (Pointing outward across screen - matching user red arrow!) */}
        <div className="flex-1 flex items-center justify-start pl-4 sm:pl-8">
          <div
            className="flex items-center text-[#f5a623] text-2xl font-black shrink-0 -mr-1"
            style={{ animation: 'pulseArrowFlow 1.6s ease-in-out infinite' }}
          >
            <span className="opacity-100">➔</span>
            <span className="opacity-70 -ml-1">➔</span>
            <span className="opacity-40 -ml-1">➔</span>
          </div>
          <div className="w-full max-w-sm h-[3px] bg-gradient-to-r from-[#f5a623] via-[#7ea937]/50 to-transparent" />
        </div>

        {/* Dynamic Shooting Energy Beam when Video Changes */}
        {isShootingArrow && (
          <div
            className="absolute inset-x-0 h-[4px] bg-gradient-to-r from-transparent via-[#f5a623] to-transparent shadow-[0_0_20px_#f5a623]"
            style={{ animation: 'shootingBeamEffect 0.65s ease-out forwards' }}
          />
        )}
      </div>

      {/* 2. BACKGROUND PAINT BRUSH TEXTURE (Original Aesthetic) */}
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

      {/* =================================================================== */}
      {/* MAIN CONTAINER */}
      {/* =================================================================== */}
      <div className="max-w-5xl mx-auto space-y-5 sm:space-y-8 relative z-10 w-full">
        
        {/* Section Header: Clean & Aesthetic */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-playfair font-bold tracking-tight text-[#0a4d25]">
            Explore Our{' '}
            <span className="text-[#f5a623]">
              Lifecycle
            </span>
          </h2>
        </div>

        {/* =================================================================== */}
        {/* HORIZONTAL LIFECYCLE STEPPER BAR (Fully Responsive Single-Row Layout) */}
        {/* =================================================================== */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-1.5 sm:p-2 border border-gray-200/90 shadow-md w-full">
          <div className="grid grid-cols-3 gap-1 sm:gap-2 items-center">
            {STAGES.map((st, i) => {
              const isActive = activeIdx === i

              return (
                <button
                  key={st.id}
                  onClick={() => triggerTransition(i, i > activeIdx ? 'next' : 'prev')}
                  className={`w-full flex items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-1 sm:px-3 rounded-xl sm:rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#0a4d25] text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70'
                  }`}
                >
                  <span
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-mono font-bold text-[10px] sm:text-xs shrink-0 ${
                      isActive ? 'bg-[#f5a623] text-[#052e16]' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {st.step}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold truncate">
                    <span className="hidden md:inline">{st.title}</span>
                    <span className="hidden sm:inline md:hidden">{st.mediumTitle}</span>
                    <span className="sm:hidden">{st.shortTitle}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Progress Bar of Current Active Video */}
          <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden mt-1.5">
            <div
              className="bg-[#f5a623] h-full transition-all duration-200 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* =================================================================== */}
        {/* ANIMATED VIDEO STAGE (Slides Out of Screen & Enters Dynamically) */}
        {/* =================================================================== */}
        <div className="relative">
          
          {/* Animated Card Container that physically exits and enters the screen */}
          <div
            style={getCardStyle()}
            className="rounded-2xl sm:rounded-[2rem] overflow-hidden bg-black shadow-2xl border-2 border-emerald-900/40 relative w-full aspect-[16/10] sm:aspect-[16/9] transition-all duration-500"
          >
            {/* Main Stage Video Player (Full Frame Edge-to-Edge) */}
            <video
              ref={videoRef}
              key={currentStage.id}
              muted={isMuted}
              playsInline
              autoPlay
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleVideoEnded}
              className="w-full h-full object-cover object-center relative z-10 transition-all duration-300"
            >
              <source src={currentStage.video} type="video/mp4" />
              <source src={currentStage.fallbackVideo} type="video/mp4" />
            </video>

            {/* Subtle Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none z-10" />

            {/* Top Badge: Current Stage */}
            <div className="absolute top-3.5 left-4 z-20 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-ping" />
                <span>{currentStage.badge}</span>
              </span>
            </div>

            {/* Top-Right Controls: Audio Toggle */}
            <div className="absolute top-3.5 right-4 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer transition-transform hover:scale-110"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#f5a623]" />}
              </button>
            </div>

            {/* Floating Bottom Prompt */}
            <div className="absolute bottom-3 right-4 z-10 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-[11px] text-gray-300">
              <span>Auto-slides on completion</span>
              <RotateCw className="w-3 h-3 text-[#f5a623]" />
            </div>

            {/* Previous / Next Manual Overlay Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-white text-white hover:text-black flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer shadow-lg"
              title="Previous Stage"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#f5a623] hover:bg-white text-[#052e16] flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 font-bold"
              title="Next Stage"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>
          </div>

        </div>

        {/* =================================================================== */}
        {/* DETAILS BELOW VIDEO: STRICTLY 2 LINES OF CLEAN TEXT */}
        {/* =================================================================== */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200/90 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          
          {/* Strictly 2 Lines of Text */}
          <div className="space-y-1 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0a4d25]" />
              <h3 className="font-heading font-bold text-base sm:text-lg text-gray-900 leading-snug">
                {currentStage.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-2">
              {currentStage.desc}
            </p>
          </div>

          {/* Next Stage Link Button */}
          <button
            onClick={handleNext}
            className="shrink-0 w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0a4d25] hover:bg-[#07381b] text-white text-xs font-bold transition-all shadow-sm hover:shadow-md cursor-pointer group"
          >
            <span>Next: {currentStage.nextName}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>

        </div>

        {/* Subtle Closed-Loop Lifecycle Note */}
        <div className="text-center pt-1">
          <span className="inline-flex items-center gap-2 text-xs text-gray-500 font-medium">
            <RotateCw className="w-3.5 h-3.5 text-[#f5a623] animate-spin [animation-duration:12s]" />
            <span>
              Continuous 360° Value Chain: Step 01 ➔ Step 02 ➔ Step 03 ➔ Loops back to Step 01
            </span>
          </span>
        </div>

      </div>
    </section>
  )
}
