import React, { useRef, useEffect } from 'react'

export default function HeroBanner() {
  const videoRef = useRef(null)

  // Play the full video from the very beginning (0s)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.play().catch(() => { })
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen sm:min-h-[720px] lg:min-h-[820px] w-full flex flex-col justify-between items-center text-white pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 1. Background Video with High Visibility / Opacity */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none opacity-100"
      >
        <source src="/Video new/WhatsApp%20Video%202026-10-16%20at%2017.25.32.mp4" type="video/mp4" />
        <source src="/Video new/WhatsApp Video 2026-10-16 at 17.25.32.mp4" type="video/mp4" />
        <source src="/Video/hero-banner.mp4" type="video/mp4" />
        <source src="/Video/hero.mp4" type="video/mp4" />
      </video>

      {/* 2. Light Subtle Gradient Overlay (Much clearer video visibility) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

      {/* Top Spacer for Fixed Header */}
      <div className="w-full h-10 shrink-0" />

      {/* 3. Central Hero Content (Headline + Buttons Only) */}
      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10 my-auto">

        {/* Hero Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-heading font-black tracking-tight leading-[1.1] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            Experience the Future of <br className="hidden sm:inline" />
            <span className="text-[#f5a623] drop-shadow-[0_4px_16px_rgba(245,166,35,0.4)]">
              Plant Care
            </span>
          </h1>
        </div>

        {/* CTA Buttons */}
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <a
            href="#products"
            className="anbr-btn shadow-2xl hover:scale-105 transition-transform"
          >
            <span>Explore Products</span>
          </a>
          <a
            href="#about"
            className="px-8 py-3 rounded-full border-2 border-white/70 hover:border-white bg-black/30 backdrop-blur-md text-white font-bold text-xs uppercase tracking-wider transition-all hover:bg-white/20 shadow-xl"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* 4. Bottom Scroll Down Indicator */}
      <div className="relative z-10 pt-4 flex flex-col items-center justify-center text-gray-200 hover:text-[#f5a623] transition-colors cursor-pointer shrink-0">
        <p className="text-[11px] uppercase font-bold tracking-widest mb-1.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          Scroll Down
        </p>
        <div className="w-5 h-8 rounded-full border-2 border-white/70 flex justify-center pt-1.5 bg-black/20 backdrop-blur-sm shadow-md">
          <div className="w-1.5 h-2 bg-[#f5a623] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
