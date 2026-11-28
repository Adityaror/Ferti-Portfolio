import React from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SubPageLayout, {
  SubPageHero,
  SectionHeader,
  SubPageCTA
} from '../components/SubPageLayout'
import { FARM_PHOTOS, COMPANY_DIVISIONS } from '../data/brandPagesData'

const LIFECYCLE_STEPS = [
  { step: '01', label: 'Soil & Root Prep', detail: 'Organic humates & root biostimulants' },
  { step: '02', label: 'Precision Nutrition', detail: 'Chloride-free NPK & chelated traces' },
  { step: '03', label: 'Grading & Packing', detail: 'Clamshell & export caliber sorting' },
  { step: '04', label: 'Global Corridors', detail: '30+ domestic & export destinations' }
]

export default function CompaniesPage() {
  return (
    <SubPageLayout title="Our Companies">
      <SubPageHero
        breadcrumb="Our Companies"
        eyebrow="Integrated Agri-Value Ecosystem"
        title="Connecting Plant Science to"
        titleAccent="Global Markets"
        description="Across specialty fertilizer manufacturing, on-farm agronomy, post-harvest grading, and export logistics, Vian Agro divisions operate as one unified agricultural chain."
        image={FARM_PHOTOS.pomegranateOrchard}
        imageAlt="Multi-acre commercial pomegranate orchard ecosystem"
        imageCaption="Commercial Horticulture Network • India"
        primaryCta={{ label: 'Explore Formulations', to: '/products' }}
        secondaryCta={{ label: 'Partner With Us', to: '/contact' }}
        metrics={[
          { value: '04', label: 'Integrated Operating Divisions' },
          { value: '150+', label: 'Specialty Nutrition Products' },
          { value: '30+', label: 'National & Export Corridors' }
        ]}
      />

      {/* Clean Alternating Editorial Bands for 4 Divisions */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-20">
          {COMPANY_DIVISIONS.map((div, index) => {
            const isEven = index % 2 === 1
            return (
              <div
                key={div.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-[28px] overflow-hidden border border-[#0B4A38]/12 shadow-lg">
                    <img
                      src={div.photo}
                      alt={div.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F29B2E]">
                    <span>Division {div.number}</span>
                    <span className="text-[#0B4A38]/30">•</span>
                    <span className="text-[#0B4A38]">{div.tagline}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-[#0B4A38] leading-tight">
                    {div.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#4B4F52] leading-relaxed">
                    {div.desc}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {div.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#4B4F52]">
                        <CheckCircle2 className="w-4 h-4 text-[#7EA937] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A38] hover:text-[#F29B2E] transition-colors"
                    >
                      <span>Connect with {div.title.split(' ')[1]} Team</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Clean Horizontal 4-Step Farm-to-Global Strip */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#FAFBF9] border-t border-[#0B4A38]/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <SectionHeader
            eyebrow="End-to-End Integration"
            title="From Root Zone Science to Export Shelf"
            description="Seamless alignment across input formulation, agronomic execution, harvest grading, and market delivery."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LIFECYCLE_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-[#0B4A38]/10 space-y-2"
              >
                <span className="text-xs font-bold tracking-widest text-[#F29B2E]">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-playfair font-bold text-[#0B4A38]">
                  {item.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B4F52]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SubPageCTA
        title="Explore Dealership, FPO & Export Partnerships"
        description="Collaborate with Vian Agro Science across regional distribution, contract orchard agronomy, or international commodity trade."
        primaryTo="/contact"
        primaryLabel="Become a Partner"
        secondaryTo="/gallery"
        secondaryLabel="Inspect Field Proof"
      />
    </SubPageLayout>
  )
}
