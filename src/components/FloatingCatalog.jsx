import React, { useState } from 'react'
import { FileText, Download, X, BookOpen, ExternalLink } from 'lucide-react'

const CATALOG_ITEMS = [
  {
    title: 'Speciality Fertilizer',
    url: 'https://heyzine.com/flip-book/b51f07040a.html',
    fileSize: '4.8 MB'
  },
  {
    title: 'Micronutrients Fertilizer',
    url: 'https://heyzine.com/flip-book/15b43c71ca.html',
    fileSize: '3.6 MB'
  },
  {
    title: 'NPK Fertilizer',
    url: 'https://heyzine.com/flip-book/417d9e4573.html',
    fileSize: '6.2 MB'
  },
  {
    title: 'Biological Product',
    url: 'https://heyzine.com/flip-book/4096e6091d.html',
    fileSize: '5.1 MB'
  },
  {
    title: 'Company Profile',
    url: 'https://heyzine.com/flip-book/66424ba764.html',
    fileSize: '8.4 MB'
  },
  {
    title: 'Bio-Stimulants Products',
    url: 'https://heyzine.com/flip-book/34688c2f35.html',
    fileSize: '4.2 MB'
  }
]

export default function FloatingCatalog({ isOpen, onClose }) {
  const [panelOpen, setPanelOpen] = useState(false)

  return (
    <>
      {/* Sticky Right-Hand Catalog Tab */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40">
        <button
          onClick={() => setPanelOpen(!panelOpen)}
          className="flex items-center gap-2 py-4 px-2.5 bg-[#f5a623] hover:bg-[#e59b1f] text-[#052e16] font-black text-xs [writing-mode:vertical-rl] rounded-l-2xl shadow-xl transition-all cursor-pointer group"
        >
          <BookOpen className="w-4 h-4 mb-2 -rotate-90 group-hover:scale-110 transition-transform" />
          <span className="tracking-widest">OUR CATALOGS</span>
        </button>
      </div>

      {/* Slide-out Catalog Drawer / Modal */}
      {(panelOpen || isOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => {
                setPanelOpen(false)
                if (onClose) onClose()
              }}
              className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0a4d25]/10 flex items-center justify-center text-[#0a4d25]">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-[#0a4d25]">Download & View Catalogs</h3>
                <p className="text-xs text-gray-500">Official product flipbooks and certified technical dossiers</p>
              </div>
            </div>

            <div className="space-y-3">
              {CATALOG_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-gray-100 hover:border-[#f5a623] hover:bg-amber-50/30 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-xs">
                      PDF
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 group-hover:text-[#0a4d25]">{item.title}</h4>
                      <span className="text-[11px] text-gray-500">{item.fileSize} • Interactive Flipbook</span>
                    </div>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-[#0a4d25] hover:bg-[#07361a] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Flipbook</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-500">
                Need bulk export MSDS or custom technical specifications?{' '}
                <a
                  href="#contact"
                  onClick={() => {
                    setPanelOpen(false)
                    if (onClose) onClose()
                  }}
                  className="font-bold text-[#f5a623] hover:underline"
                >
                  Contact Our Technical Desk
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
