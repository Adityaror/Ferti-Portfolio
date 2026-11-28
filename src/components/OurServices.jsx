import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Users, Droplets, Globe, Factory, FlaskConical, Activity, ArrowRight } from 'lucide-react'

const SERVICES_DATA = [
  {
    title: 'Customer services',
    desc: 'It is a vision that has been imbibed into our work ethics from the time we began. With the best in class quality, impeccable performance, and awareness of the market trends, we make it our business to help your business grow, and in turn, help the end-user grow as well.',
    icon: Users,
    highlight: 'Dedicated Field Advisory'
  },
  {
    title: 'Bulk Agriculture Products',
    desc: 'Since the inception of Vian Agro Science, we have been specializing in bulk manufacturing of quality Agriculture Solutions. Nano Fertilizers, NPK Gel Fertilizers, Bio-Fertilizers, Bio-Pesticides, Organic Fertilizers, Water Soluble Fertilizers, etc. are just a few of an extensive list of products that we offer in bulk quantities.',
    icon: Droplets,
    highlight: 'High Tonnage Capacity'
  },
  {
    title: 'Our Export',
    desc: 'With so many encounters with new possibilities, we are determined to broaden the horizons and to reach the corners of the world to Procure and Deliver exemplary quality products. As we spread our boundaries further, we invite you to take advantage of our internationally procured superlative quality products.',
    icon: Globe,
    highlight: 'Global Shipping Ready'
  },
  {
    title: 'Contract Manufacturing',
    desc: 'Boasting an experience of decades in the field of manufacturing and superlative Customer satisfaction, we are confident that our expertise can help you if you are looking for solutions in getting your manufacturing done by competent and qualified professionals. Join us to take your business to new heights.',
    icon: Factory,
    highlight: 'Turnkey Private Label'
  },
  {
    title: 'Research & Development',
    desc: 'In this day and age where innovation defines the path to success, we have a team of talented and zealous professionals working tirelessly towards perfection. Our constant research initiative ensures that we stay ahead of the trends and demands of the customers and the ever evolving market.',
    icon: FlaskConical,
    highlight: 'In-House Laboratory'
  },
  {
    title: 'Retail marketing',
    desc: 'In this day and age where customers have an ever-evolving awareness of their expectations, you need a setup that makes them feel valued. Our time-tested and successful structure of retail marketing keeps us in the game and to win it repeatedly. We have a diverse and wide spread team of professionals.',
    icon: Activity,
    highlight: 'Dealer Network Support'
  }
]

export default function OurServices() {
  const [activeIdx, setActiveIdx] = useState(0)

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % SERVICES_DATA.length)
  }

  const prevSlide = () => {
    setActiveIdx((prev) => (prev === 0 ? SERVICES_DATA.length - 1 : prev - 1))
  }

  const cur = SERVICES_DATA[activeIdx]

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a4d25] text-white relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <span className="text-xs font-bold text-[#f5a623] uppercase tracking-widest">
              End-to-End Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black">
              Our <span className="text-[#f5a623]">Services</span>
            </h2>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#f5a623] hover:text-[#052e16] text-white flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#f5a623] hover:text-[#052e16] text-white flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Service Showcase Card */}
        <div className="rounded-3xl bg-[#052e16] border border-white/15 p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Details (dtl) */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5a623]/20 border border-[#f5a623]/40 text-[#f5a623] text-xs font-bold">
              <cur.icon className="w-4 h-4" />
              <span>{cur.highlight}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-heading font-black text-white">
              {cur.title}
            </h3>

            <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
              {cur.desc}
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#f5a623] hover:text-white uppercase tracking-wider transition-colors"
              >
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Visual Element (service-img) */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
            <div className="w-24 h-24 rounded-3xl bg-[#f5a623] text-[#052e16] flex items-center justify-center shadow-2xl mb-4">
              <cur.icon className="w-12 h-12" />
            </div>
            <h4 className="text-lg font-bold text-white">{cur.title}</h4>
            <p className="text-xs text-gray-300 mt-1 max-w-xs">{cur.highlight} • Certified Standards</p>
          </div>
        </div>

        {/* Thumbnail Selector Indicator */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SERVICES_DATA.map((srv, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`p-3 rounded-xl text-left border transition-all text-xs font-semibold ${
                activeIdx === idx
                  ? 'bg-[#f5a623] text-[#052e16] border-[#f5a623] shadow-lg'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {srv.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
