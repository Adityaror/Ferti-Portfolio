import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function ContactSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setEmail('')
    }, 4000)
  }

  return (
    <section id="contact" className="relative w-full bg-[#ECE7DF] overflow-hidden">
      {/* Top Banner (Warm Sand/Beige) */}
      <div className="pt-20 sm:pt-24 pb-14 sm:pb-16 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#351c24] max-w-3xl mx-auto leading-[1.25] tracking-tight">
          Join us in building farm viability and <br className="hidden sm:inline" />
          community vitality.
        </h2>
      </div>

      {/* Upward Chevron Peak Divider */}
      <div className="relative w-full leading-none">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12 block"
          preserveAspectRatio="none"
        >
          <path d="M0 48 L720 0 L1440 48 L1440 48 L0 48 Z" fill="#ffffff" />
        </svg>
      </div>

      {/* White Section: Stay in Touch Form */}
      <div className="bg-white pt-10 sm:pt-14 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold text-[#351c24] mb-5 tracking-tight">
            Stay in Touch!
          </h3>

          {submitted ? (
            <div className="p-5 rounded border border-emerald-300 bg-emerald-50 text-emerald-800 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-sm font-medium">
                Thank you for subscribing! We'll keep you updated on latest agricultural developments.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="stay-in-touch-email" className="text-sm font-medium text-gray-900 flex items-center gap-1">
                    Email Address <span className="text-red-500 font-bold">*</span>
                  </label>
                  <span className="text-xs text-gray-500">
                    <span className="text-red-500 font-bold">*</span> indicates required
                  </span>
                </div>

                <input
                  id="stay-in-touch-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-gray-600 text-sm text-gray-900 bg-white transition-colors"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#1c1c1c] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-[3px] transition-colors shadow-xs"
                >
                  Subscribe
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Subtle bottom transition to Dark Footer */}
      <div className="relative w-full leading-none bg-white">
        <svg
          viewBox="0 0 1440 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-5 sm:h-7 block"
          preserveAspectRatio="none"
        >
          <path d="M0 0 L720 24 L1440 0 L1440 24 L0 24 Z" fill="#02170b" />
        </svg>
      </div>
    </section>
  )
}
