import React from 'react'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import ExploreBusinesses from './components/ExploreBusinesses'
import SyngentaShowcase from './components/SyngentaShowcase'
import HomeAbout from './components/HomeAbout'
import WhyChoose from './components/WhyChoose'
import Principles from './components/Principles'
import StrategicAlliance from './components/StrategicAlliance'
import ClientTestimonials from './components/ClientTestimonials'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-[#f5a623] selection:text-[#052e16]">
      {/* 1. Header & Navigation */}
      <Header />

      <main>
        {/* 3. Hero Banner & Product Search */}
        <HeroBanner />

        {/* 4. Second Section: About Ferti ("Welcome to Ferti" matching reference) */}
        <HomeAbout />

        {/* 5. Explore Our Businesses (Following About Ferti) */}
        <ExploreBusinesses />

        {/* 6. Syngenta Style Panoramic Showcase with 4 Hover Pillars */}
        <SyngentaShowcase />

        {/* 7. Why Choose Ferti (Matching planborganicfarms.ca) */}
        <WhyChoose />


        {/* 9. Our Four Principles */}
        <Principles />

        {/* 10. Strategic Alliance Partners */}
        <StrategicAlliance />

        {/* 11. Client Testimonials Carousel */}
        <ClientTestimonials />


        {/* 13. Stay in Touch Newsletter & Contact Section */}
        <ContactSection />
      </main>

      {/* 14. Footer with Live Google Map Embed */}
      <Footer />
    </div>
  )
}
