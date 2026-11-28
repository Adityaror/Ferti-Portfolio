import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

export default function ContactSection() {
  const [email, setEmail] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    const trimmedEmail = email.trim()
    const trimmedDesc = description.trim()

    if (!trimmedEmail) {
      newErrors.email = 'Email address is required.'
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address (e.g. name@domain.com).'
    }

    if (!trimmedDesc) {
      newErrors.description = 'Description / message is required.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setEmail('')
      setDescription('')
      setErrors({})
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
                Thank you for reaching out! We'll review your details and get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) {
                      if (EMAIL_REGEX.test(e.target.value.trim())) {
                        setErrors((prev) => ({ ...prev, email: '' }))
                      }
                    }
                  }}
                  className={`w-full px-3.5 py-2.5 rounded border ${
                    errors.email
                      ? 'border-red-500 focus:border-red-500 ring-1 ring-red-400'
                      : 'border-gray-300 focus:border-gray-600'
                  } focus:outline-none text-sm text-gray-900 bg-white transition-colors`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Description Input */}
              <div>
                <label htmlFor="stay-in-touch-desc" className="block text-sm font-medium text-gray-900 mb-2">
                  Description / Message <span className="text-red-500 font-bold">*</span>
                </label>
                <textarea
                  id="stay-in-touch-desc"
                  rows={4}
                  required
                  placeholder="Enter your requirement, inquiry, or message description..."
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value)
                    if (errors.description && e.target.value.trim()) {
                      setErrors((prev) => ({ ...prev, description: '' }))
                    }
                  }}
                  className={`w-full px-3.5 py-2.5 rounded border ${
                    errors.description
                      ? 'border-red-500 focus:border-red-500 ring-1 ring-red-400'
                      : 'border-gray-300 focus:border-gray-600'
                  } focus:outline-none text-sm text-gray-900 bg-white transition-colors resize-y`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-red-600 font-medium">
                    {errors.description}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1c1c1c] hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-[3px] transition-colors shadow-xs cursor-pointer"
                >
                  Submit Inquiry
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
