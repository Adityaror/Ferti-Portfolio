import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  MapPin,
  Phone,
  Mail,
  Send,
  ChevronRight,
  CheckCircle2
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const LOCATIONS = [
  {
    id: 'hq',
    pillLabel: 'OPERATIONAL HUB (ECO PARK)',
    addressLabel: 'HUB ADDRESS',
    address: 'Suite 400, Green Innovation Hub, Eco Park District',
    phone: '+1 (555) 019-2834',
    hours: 'Mon - Sat: 10:00 AM - 7:00 PM',
    email: 'hello@example.com',
    sla: 'Agronomy response within 24h',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMDA!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus'
  },
  {
    id: 'field-lab',
    pillLabel: 'AGRONOMY & DISPATCH CENTER (GUJARAT)',
    addressLabel: 'DISPATCH ADDRESS',
    address: 'Plot 14, Agro-Tech Park, Western Horticulture Corridor, Gujarat',
    phone: '+1 (555) 014-9921',
    hours: 'Mon - Sat: 9:00 AM - 6:30 PM',
    email: 'hello@example.com',
    sla: 'Direct field & dealer dispatch desk',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9!2d72.5714!3d23.0225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAxJzIxLjAiTiA3MsKwMzQnMTcuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin'
  }
]

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const preselectedProduct = searchParams.get('product') || ''

  const [activeLocId, setActiveLocId] = useState('hq')
  const activeLoc = LOCATIONS.find((l) => l.id === activeLocId) || LOCATIONS[0]

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: preselectedProduct ? `Product Enquiry: ${preselectedProduct}` : '',
    message: preselectedProduct
      ? `Please share technical datasheet, dosage, and B2B supply details for ${preselectedProduct}.`
      : ''
  })
  const [submitted, setSubmitted] = useState(false)

  const scrollToForm = () => {
    const el = document.getElementById('contact-form-card')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0b1f3a] font-sans selection:bg-[#0284c7] selection:text-white">
      <Header />

      <main className="flex-1 bg-white pt-14 sm:pt-15">
        {/* ================================================================= */}
        {/* BAND 1: FULL-BLEED DARK EDITORIAL HERO BANNER (CRISP, NO BLUR) */}
        {/* ================================================================= */}
        <section className="relative min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] flex flex-col justify-between overflow-hidden bg-[#050B14] text-white">
          {/* Full-Bleed Tack-Sharp Studio Backdrop (No Blur, Full Clarity) */}
          <img
            src="/Images/contact-hero-banner.jpg"
            alt="Vian Agro Science Global Agronomy Partner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B14]/85 via-[#050B14]/35 to-transparent" />

          {/* Hero Content Container */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16 pt-16 sm:pt-24 pb-10 my-auto">
            <div className="max-w-2xl">
              {/* Eyebrow: 01 | CONTACT */}
              <div className="flex items-center gap-3.5 mb-5">
                <span className="text-[15px] font-bold tracking-[3px] leading-[1.2] text-[#38BDF8] pb-1.5 border-b-2 border-[#0284c7]">
                  01
                </span>
                <span className="text-[15px] font-semibold tracking-[3px] uppercase text-white/65">
                  CONTACT
                </span>
              </div>

              {/* Heading */}
              <h1 className="font-playfair font-medium text-[38px] sm:text-[54px] lg:text-[68px] leading-[1.1] tracking-[-0.02em] text-white mb-5">
                Contact Us
              </h1>

              {/* Subtitle */}
              <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-light leading-[1.8] text-white/80 max-w-[540px] mb-8">
                Partner with Vian Agro Science for precision plant nutrition, chloride-free NPK liquid gels, stage-wise agronomy schedules, and dealership supply globally.
              </p>

              {/* Glassmorphic Pill CTA Button */}
              <button
                type="button"
                id="contactHeroCta"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2.5 h-[52px] px-8 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/40 backdrop-blur-[8px] text-white text-[13px] font-semibold uppercase tracking-[2px] transition-all duration-300 cursor-pointer"
              >
                <span>CONTACT US</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Centered Scroll Indicator */}
          <div className="relative z-10 pb-7 flex flex-col items-center justify-center gap-2">
            <div className="w-5 h-8 rounded-full border border-white/45 flex items-start justify-center p-1.5">
              <span className="w-1 h-1.5 rounded-full bg-white/80 animate-bounce" />
            </div>
            <span className="text-[11px] font-semibold tracking-[3px] uppercase text-white/60">
              SCROLL
            </span>
          </div>
        </section>

        {/* ================================================================= */}
        {/* BAND 2: CENTERED CONTACT FORM CARD (max-w-[838px] bg-white) */}
        {/* ================================================================= */}
        <section className="py-16 sm:py-24 px-5 sm:px-10 bg-white">
          <div
            id="contact-form-card"
            className="max-w-[838px] mx-auto bg-white rounded-[24px] border border-[#E2E8F0] shadow-[0_20px_60px_-15px_rgba(11,31,58,0.08)] p-7 sm:p-12"
          >
            <h2 className="font-playfair font-medium text-[28px] sm:text-[32px] leading-[1.2] text-[#0B1F3A] mb-8 text-left">
              Contact Form
            </h2>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#0B1F3A] text-[#38BDF8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-playfair font-medium text-2xl text-[#0B1F3A]">
                  Message Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name || 'Partner'}</strong>. Our agronomy and trade concierge will reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      subject: '',
                      message: ''
                    })
                  }}
                  className="inline-flex items-center justify-center h-[48px] px-8 rounded-full bg-[#0B1F3A] text-white text-[12px] font-bold uppercase tracking-[0.14em] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form id="mainForm" onSubmit={handleSubmit} className="space-y-5">
                {/* 2x2 Input Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    id="txtName"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name*"
                    className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#E2E8F0] focus:border-[#0284C7] rounded-[12px] text-[14px] text-[#0B1F3A] placeholder:text-slate-400 outline-none transition-all duration-250"
                  />

                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter E-mail*"
                    className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#E2E8F0] focus:border-[#0284C7] rounded-[12px] text-[14px] text-[#0B1F3A] placeholder:text-slate-400 outline-none transition-all duration-250"
                  />

                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter Phone*"
                    className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#E2E8F0] focus:border-[#0284C7] rounded-[12px] text-[14px] text-[#0B1F3A] placeholder:text-slate-400 outline-none transition-all duration-250"
                  />

                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Subject*"
                    className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#E2E8F0] focus:border-[#0284C7] rounded-[12px] text-[14px] text-[#0B1F3A] placeholder:text-slate-400 outline-none transition-all duration-250"
                  />
                </div>

                {/* Full-Width Message Textarea */}
                <textarea
                  id="txtContactMsg"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Message*"
                  className="w-full min-h-[140px] h-[140px] px-[18px] py-3.5 bg-white border border-[#E2E8F0] focus:border-[#0284C7] rounded-[12px] text-[14px] text-[#0B1F3A] placeholder:text-slate-400 outline-none resize-y transition-all duration-250"
                />

                {/* Left-Aligned Pill Submit Button */}
                <div className="pt-2 text-left">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 h-[52px] px-9 rounded-full bg-[#0B1F3A] hover:bg-[#07172b] text-white text-[13px] font-bold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer shadow-sm"
                  >
                    <span>SEND MESSAGE</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* ================================================================= */}
        {/* BAND 3: FIND US HEADER, LOCATION PILLS, 3 INFO CARDS & FULL MAP */}
        {/* ================================================================= */}
        <section className="pb-20 sm:pb-24 px-6 sm:px-10 lg:px-16 bg-white">
          <div className="max-w-[1440px] mx-auto text-center">
            {/* Find Us Title + Short Cyan Divider */}
            <h2 className="font-playfair font-normal text-3xl sm:text-[36px] leading-[40px] text-[#0B1F3A] mb-3">
              Find Us
            </h2>
            <div className="w-12 h-[2px] bg-[#00B9E4] mx-auto mb-7" />

            {/* Location Pill Switcher */}
            <div className="inline-flex flex-wrap justify-center bg-slate-100 rounded-full p-1 mb-9">
              {LOCATIONS.map((loc) => {
                const isActive = loc.id === activeLocId
                return (
                  <button
                    type="button"
                    key={loc.id}
                    onClick={() => setActiveLocId(loc.id)}
                    className={`px-5 py-2 text-[12px] font-bold uppercase tracking-[0.6px] rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0B1F3A] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {loc.pillLabel}
                  </button>
                )
              })}
            </div>

            {/* 3-Column Contact Info Cards */}
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-8">
              {/* Card 1: Address */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.6px] text-[#0284C7]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{activeLoc.addressLabel}</span>
                </div>
                <p className="text-[12px] font-medium leading-[1.625] text-[#0B1F3A]">
                  {activeLoc.address}
                </p>
              </div>

              {/* Card 2: Phone */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.6px] text-[#0284C7]">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>PHONE NUMBER</span>
                </div>
                <a
                  href={`tel:${activeLoc.phone.replace(/[^+\d]/g, '')}`}
                  className="block text-[12px] font-bold text-[#0B1F3A] hover:text-[#0284C7] transition-colors"
                >
                  {activeLoc.phone}
                </a>
                <p className="text-[11px] text-slate-500">{activeLoc.hours}</p>
              </div>

              {/* Card 3: Email */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.6px] text-[#0284C7]">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>EMAIL ADDRESS</span>
                </div>
                <a
                  href={`mailto:${activeLoc.email}`}
                  className="block text-[12px] font-bold text-[#0B1F3A] hover:text-[#0284C7] transition-colors"
                >
                  {activeLoc.email}
                </a>
                <p className="text-[11px] text-slate-500">{activeLoc.sla}</p>
              </div>
            </div>

            {/* Full-Width Embedded Map */}
            <div className="leading-none">
              <iframe
                key={activeLoc.id}
                title={`Vian Agro Science Map - ${activeLoc.pillLabel}`}
                loading="lazy"
                src={activeLoc.mapSrc}
                allowFullScreen
                className="w-full h-[420px] sm:h-[480px] border-0 rounded-[24px] contrast-[1.05] transition-all duration-300 shadow-sm"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
