import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    title: 'The key to crop vitality revolves around pure bio-available formulations with zero leaching.',
    body: 'Finding agricultural partners who prioritize nutrient purity and cellular bioavailability is essential. The consistent performance of their emulsion gel formulations has delivered exceptional foliage health and yield consistency across our fields.',
    name: 'Alex Morgan',
    designation: 'Agricultural Operations Lead'
  },
  {
    title: 'A dependable organization known for its commitment to sustainable soil science and crop excellence.',
    body: 'Their technical support team is highly knowledgeable, providing valuable agronomic insights that optimize application timing. Our farm yields have seen measurable gains year over year.',
    name: 'David Sterling',
    designation: 'Commercial Farm Director'
  },
  {
    title: 'The epitome of reliability when it comes to high-efficiency specialty nutrition supply.',
    body: 'With exceptional technical formulation support, they ensure seamless application and enhance overall farm productivity. Delivery timelines are dependable and formulation quality is always top-notch.',
    name: 'Elena Vance',
    designation: 'Agri-Business Manager'
  },
  {
    title: 'Over 5 seasons of partnering together, product consistency and harvest results have been outstanding.',
    body: 'Our collaboration has been seamless. The physical stability of the liquid gel products and their rapid plant absorption have made a dramatic difference during flowering and fruit setting stages.',
    name: 'Marcus Thorne',
    designation: 'Crop Nutrition Consultant'
  },
  {
    title: 'Truly impressed with the responsive communication and high-purity agricultural nutrition.',
    body: 'Modern sustainable farming requires dependable inputs. Their bio-stimulant formulations have made our fields noticeably more resilient against weather stress and soil nutrient depletion.',
    name: 'Sarah Jenkins',
    designation: 'Managing Agronomist'
  }
]

export default function ClientTestimonials() {
  const [idx, setIdx] = useState(0)

  const nextTestimonial = () => {
    setIdx((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const prevTestimonial = () => {
    setIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))
  }

  const cur = TESTIMONIALS[idx]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 text-gray-800 relative">
      <div className="max-w-5xl mx-auto space-y-12">

        {/* Title */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-5xl font-heading font-black text-[#0a4d25]">
            What <span className="text-[#f5a623]">Our Clients</span> Say
          </h2>
          <p className="text-gray-600 text-sm">
            Trusted by agricultural enterprises, cooperative leaders, and farm managers nationwide.
          </p>
        </div>

        {/* Testimonial Card (exact client-box layout from anbr.in) */}
        <div className="rounded-3xl bg-white border border-gray-200 p-8 sm:p-14 shadow-xl relative">
          <Quote className="w-16 h-16 text-[#f5a623]/20 absolute top-8 right-8 pointer-events-none" />

          <div className="space-y-6 max-w-3xl">
            <div className="flex gap-1 text-[#f5a623]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
              {cur.title}
            </h3>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {cur.body}
            </p>

            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-lg font-black text-[#0a4d25]">{cur.name}</p>
                <p className="text-xs text-gray-500 font-medium">{cur.designation}</p>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#0a4d25] hover:text-white text-gray-700 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#0a4d25] hover:text-white text-gray-700 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
