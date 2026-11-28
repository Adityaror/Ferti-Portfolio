import React, { useState, useRef, useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export default function StartingPageIntro({ onFinish }) {
  const [isMuted, setIsMuted] = useState(true)
  const [isFadingOut, setIsFadingOut] = useState(false)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768
    }
    return false
  })

  const videoRef = useRef(null)

  // Track responsive screen resize (laptop vs mobile view)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Auto-play when video mounts or switches between desktop / mobile
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      const playPromise = videoRef.current.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {})
      }
    }
  }, [isMobile])

  const handleVideoEnded = () => {
    handleSkip()
  }

  const handleSkip = () => {
    setIsFadingOut(true)
    setTimeout(() => {
      if (onFinish) {
        onFinish()
      }
    }, 600)
  }

  const toggleMute = (e) => {
    e.stopPropagation()
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden transition-all duration-700 ease-in-out ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* 
        Responsive Video Switcher:
        - Laptop / Desktop View (>= 768px): WhatsApp Video 2026-10-13 at 11.47.40 PM.mp4 (1920x1080 Widescreen)
        - Mobile View (< 768px): intro.mp4 / Logo Reveal (1080x1920 Vertical Portrait)
      */}
      <video
        ref={videoRef}
        key={isMobile ? 'mobile-intro-video' : 'desktop-intro-video'}
        playsInline
        muted={isMuted}
        autoPlay
        onEnded={handleVideoEnded}
        className="w-full h-full object-cover"
      >
        {isMobile ? (
          <>
            <source src="/Video/intro.mp4" type="video/mp4" />
            <source src="/Video/intro-mobile.mp4" type="video/mp4" />
            <source src="/Video new/Vian_Agro_logo_reveal_animation_20261016173932_gwr_video_mvp.mp4" type="video/mp4" />
          </>
        ) : (
          <>
            <source src="/Video/WhatsApp%20Video%202026-10-13%20at%2011.47.40%20PM.mp4" type="video/mp4" />
            <source src="/Video/WhatsApp Video 2026-10-13 at 11.47.40 PM.mp4" type="video/mp4" />
            <source src="/Video/intro-desktop.mp4" type="video/mp4" />
          </>
        )}
      </video>

      {/* Top Right: Transparent Skip Button and Transparent Sound Toggle */}
      <div className="absolute top-6 right-6 sm:right-10 z-30 flex items-center gap-3">
        {/* Subtle Transparent Audio Toggle */}
        <button
          type="button"
          onClick={toggleMute}
          className="p-2 sm:px-3 sm:py-2 rounded-full bg-black/40 hover:bg-white/20 text-white/90 hover:text-white border border-white/35 backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5 text-xs font-medium shadow-lg"
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-white/90" />
          ) : (
            <Volume2 className="w-4 h-4 text-emerald-400" />
          )}
          <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound On'}</span>
        </button>

        {/* Transparent Skip Button */}
        <button
          type="button"
          onClick={handleSkip}
          className="px-5 py-2 rounded-full bg-black/40 hover:bg-white/25 text-white font-bold text-sm border border-white/60 hover:border-white backdrop-blur-md transition-all tracking-wider uppercase cursor-pointer hover:scale-105 shadow-lg"
        >
          Skip
        </button>
      </div>
    </div>
  )
}
