import React, { useState, useEffect } from 'react'
import { Leaf, HeartHandshake, ShieldCheck, Scale, Sparkles } from 'lucide-react'

const PRINCIPLES = [
  {
    num: '01',
    title: 'Ecology',
    desc: 'We are Implementing sustainable farming practices that work harmoniously with the environment, preserving biodiversity, and minimizing negative impact on natural resources.',
    icon: Leaf
  },
  {
    num: '02',
    title: 'Care',
    desc: 'Nurturing and providing proper attention to crops, livestock, and the overall ecosystem, ensuring their well-being and promoting healthy growth, is a key focus.',
    icon: HeartHandshake
  },
  {
    num: '03',
    title: 'Health',
    desc: 'Prioritizing the production of safe and nutritious food, free from harmful chemicals or additives, while also promoting the health and welfare of farmers and farm workers.',
    icon: ShieldCheck
  },
  {
    num: '04',
    title: 'Fairness',
    desc: 'We are Promoting fair and equitable access to resources, opportunities, and rewards in agriculture, ensuring equal rights for farmers, workers, and consumers alike in the food system.',
    icon: Scale
  }
]

export default function Principles() {
  const [isHovered, setIsHovered] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getCardTransform = (idx) => {
    // When hovered, all cards fan out into their 4 grid columns
    if (isHovered) {
      return {
        transform: 'translateX(0px) translateY(0px) rotate(0deg) scale(1)',
        zIndex: 10 + idx,
        transitionDelay: `${idx * 40}ms`
      }
    }

    // On mobile / smaller screens when not hovered
    if (!isDesktop) {
      const mobileConfigs = [
        { rot: '-3deg', y: '0px', z: 40 },
        { rot: '1deg', y: '4px', z: 30 },
        { rot: '3deg', y: '8px', z: 20 },
        { rot: '-1deg', y: '12px', z: 10 }
      ]
      const m = mobileConfigs[idx]
      return {
        transform: `translateY(${m.y}) rotate(${m.rot}) scale(0.98)`,
        zIndex: m.z,
        transitionDelay: `${(3 - idx) * 30}ms`
      }
    }

    // Desktop stacked deck configuration in center
    const desktopConfigs = [
      { x: 'calc(150% + 36px)', y: '-4px', rot: '-6deg', z: 40 },
      { x: 'calc(50% + 12px)', y: '0px', rot: '-2deg', z: 30 },
      { x: 'calc(-50% - 12px)', y: '4px', rot: '2deg', z: 20 },
      { x: 'calc(-150% - 36px)', y: '8px', rot: '6deg', z: 10 }
    ]

    const cfg = desktopConfigs[idx]
    return {
      transform: `translateX(${cfg.x}) translateY(${cfg.y}) rotate(${cfg.rot}) scale(0.98)`,
      zIndex: cfg.z,
      transitionDelay: `${(3 - idx) * 30}ms`
    }
  }

  return (
    <section id="principles" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#052e16] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Title Block */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-heading font-black">
            Our <span className="text-[#f5a623]">Principles</span>
          </h2>
          <p className="text-gray-300 text-base font-light italic">
            “The Foundation of Vian Agro Science’s Success”
          </p>

          {/* Interactive Hint Badge */}
          <div className="pt-2 flex justify-center">
            <span
              onClick={() => setIsHovered((prev) => !prev)}
              className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                isHovered
                  ? 'bg-[#f5a623] text-[#052e16] border-[#f5a623] shadow-md'
                  : 'bg-white/10 text-white/90 border-white/20 hover:bg-white/15 backdrop-blur-md shadow-sm'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isHovered ? 'Principles Unfolded' : 'Hover over deck to unfold cards'}
            </span>
          </div>
        </div>

        {/* 4 Pillars Interactive Deck / Fan Grid */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsHovered((prev) => !prev)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative min-h-[360px] py-4 cursor-pointer"
        >
          {PRINCIPLES.map((item, idx) => {
            const cardStyle = getCardTransform(idx)

            return (
              <div
                key={idx}
                style={{
                  transform: cardStyle.transform,
                  zIndex: cardStyle.zIndex,
                  transitionDelay: cardStyle.transitionDelay
                }}
                className={`p-8 rounded-3xl bg-[#083a1d] hover:bg-[#0b4825] border transition-all duration-700 ease-[cubic-bezier(0.25,1.25,0.45,1)] flex flex-col justify-between min-h-[320px] group ${
                  isHovered
                    ? 'border-white/15 shadow-xl hover:-translate-y-2 hover:border-[#f5a623]/80 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]'
                    : 'border-white/25 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-4xl font-heading font-black text-white/40 group-hover:text-[#f5a623] transition-colors">
                      {item.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#f5a623] group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#f5a623] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 text-[10px] uppercase font-mono text-[#f5a623] tracking-widest flex items-center justify-between">
                  <span>Vian Agro Standard</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-[11px] font-sans">
                    Explore →
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
