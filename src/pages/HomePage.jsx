import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import HeroBanner from '../components/HeroBanner'
import ExploreBusinesses from '../components/ExploreBusinesses'
import ResearchAndDevelopment from '../components/ResearchAndDevelopment'
import SyngentaShowcase from '../components/SyngentaShowcase'
import HomeAbout from '../components/HomeAbout'
import WhyChoose from '../components/WhyChoose'
import Principles from '../components/Principles'
import StrategicAlliance from '../components/StrategicAlliance'
import ClientTestimonials from '../components/ClientTestimonials'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import StartingPageIntro from '../components/StartingPageIntro'

// Persists across SPA route changes; resets automatically on browser page reload
let hasPlayedIntroThisPageLoad = false

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(() => !hasPlayedIntroThisPageLoad)

  useEffect(() => {
    hasPlayedIntroThisPageLoad = true
    document.title = 'Vian Agro Science'
  }, [])

  const handleFinishIntro = () => {
    hasPlayedIntroThisPageLoad = true
    setShowIntro(false)
  }

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-[#f5a623] selection:text-[#052e16]">
      {/* 0. Starting Page Intro Video (Plays only on initial page load / hard reload) */}
      {showIntro && (
        <StartingPageIntro onFinish={handleFinishIntro} />
      )}

      {/* 1. Header & Navigation */}
      <Header />

      <main>
        {/* 2. Hero Banner & Product Search */}
        <HeroBanner />

        {/* 3. Second Section: About Vian Agro Science ("Welcome to Vian Agro Science") */}
        <HomeAbout />

        {/* 4. Sequential 3-Step Lifecycle: Crop Science -> FMCG Food -> Supply Chain */}
        <ExploreBusinesses />

        {/* 5. Research & Development Innovations (Agri-Science, Climate & Food Processing) */}
        <ResearchAndDevelopment />

        {/* 6. Panoramic Showcase with 4 Hover Pillars (Vian Crop Solution links to /crop-solutions) */}
        <SyngentaShowcase />

        {/* 6. Why Choose Vian Agro Science */}
        <WhyChoose />

        {/* 7. Our Four Principles */}
        <Principles />

        {/* 8. Strategic Alliance Partners */}
        <StrategicAlliance />

        {/* 9. Client Testimonials Carousel */}
        <ClientTestimonials />

        {/* 10. Stay in Touch Newsletter & Contact Section */}
        <ContactSection />
      </main>

      {/* 11. Footer with Live Google Map Embed */}
      <Footer />
    </div>
  )
}
