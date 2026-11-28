import React from 'react'

export default function AboutIntroUI2() {
  return (
    <section className="relative bg-white py-14 sm:py-20 overflow-hidden border-b border-gray-200/80">
      {/* Botanical Vector Decorations matching anbr.in */}
      <img
        src="/anbr/about-vactor-left.svg"
        alt=""
        className="absolute left-0 top-24 sm:top-20 w-28 sm:w-48 pointer-events-none select-none z-0 opacity-80"
      />
      <img
        src="/anbr/mini-leaf-about.svg"
        alt=""
        className="absolute left-8 sm:left-24 top-36 sm:top-32 w-10 sm:w-14 pointer-events-none select-none z-10 animate-bounce duration-1000"
        style={{ animationDuration: '6s' }}
      />
      <img
        src="/anbr/about-sub-dots.svg"
        alt=""
        className="absolute right-8 sm:right-36 top-6 sm:top-8 w-20 sm:w-28 pointer-events-none select-none z-0 opacity-75"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 2-Column Block matching anbr.in */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Column: Big Quotation Headline */}
          <div className="lg:col-span-6">
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-[44px] text-[#2f4d3a] leading-[1.2] tracking-tight">
              &#8221; Empowering<br className="hidden sm:inline" /> Innovations for a <br className="hidden sm:inline" />
              <span className="text-[#f7c35f]">Brighter Tomorrow </span>&#8220;
            </h2>
          </div>

          {/* Right Column: About Heading + Intro Paragraph */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#2f4d3a]">
              About <span className="text-[#f7c35f]">Vian Agro</span>
            </h3>
            <p className="text-[15px] sm:text-base text-[#3b3b3b] leading-[1.7] font-normal">
              Vian Agro Science is a pathfinder committed to developing novel solutions that strengthen farmers&#8217; livelihoods and plant health alike. Our adventure began with a basic desire to create sustainable advances in agriculture. The foundation of our efforts is innovation and science.
            </p>
          </div>

        </div>

        {/* Bottom Narrative / More Details matching anbr.in */}
        <div className="mt-8 pt-8 border-t border-gray-100/90 space-y-4 text-[15px] sm:text-base text-[#3b3b3b] leading-[1.7] font-normal max-w-5xl">
          <p>
            Our main objective is to provide long-term crop health solutions that will benefit current and future generations. Our own innovative processes have delivered pathbreaking products such as best-in-class NPK liquid and gel-based fertilizers, organic + NPK liquid fertilizers, and a range of exceptional agricultural products such as granules, micronutrient fertilizers, plant growth promoters, etc. Organic and biofertilizers, soil conditioners, biostimulants, biopesticides, and biofungicides are just a few of the environmentally friendly goods we endorse. With unbreakable passion, we work to provide farmers with the best resources possible to help them overcome the obstacles facing the modern agricultural landscape.
          </p>
          <p>
            In a time when farmers, merchants, and consumers all place a high value on sustainability, Vian Agro Science strives to provide biological products with exceptional levels of sustainability. Our products increase plant vitality and stimulate the soil microbiome by utilizing the potential of naturally occurring microbes and nutrients.
          </p>
          <p>
            Our goal continues to be to develop agricultural inputs that provide our clients with significant financial returns in addition to observable environmental advantages. We enable growers to improve nutrient efficiency and soil quality by increasing crop output and quality.
          </p>
        </div>

      </div>
    </section>
  )
}
