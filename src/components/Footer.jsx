import React from 'react'
import { Link } from 'react-router-dom'
import { COMPANY_INFO } from '../data/mrudaProductsData'

export default function Footer() {
  return (
    <footer className="bg-[#02170b] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          
          {/* Column 1: Brand & Socials (colum-one) */}
          <div className="space-y-4">
            <Link to="/" className="inline-block py-1">
              <img 
                src="/agro-white.png" 
                alt="Vian Agro Science" 
                className="h-12 sm:h-14 w-auto object-contain" 
              />
            </Link>

            <p className="text-xs sm:text-sm text-gray-300 max-w-sm leading-relaxed">
              Fertilizing not just crops, but the sustainable future of agriculture
            </p>

            {/* Social Block */}
            <div className="flex items-center gap-2.5 pt-2 flex-wrap">
              {['Facebook', 'YouTube', 'Instagram', 'LinkedIn'].map((platform, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#f5a623] hover:text-[#052e16] text-xs font-semibold cursor-pointer transition-all"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Useful Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              <li><Link to="/" className="hover:text-[#f5a623] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#f5a623] transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-[#f5a623] transition-colors">Products</Link></li>
              <li><Link to="/crop-solutions" className="hover:text-[#f5a623] transition-colors">Crop Solutions</Link></li>
              <li><Link to="/gallery" className="hover:text-[#f5a623] transition-colors">Farm Gallery</Link></li>
              <li><Link to="/rnd" className="hover:text-[#f5a623] transition-colors">R&amp;D &amp; Crop Guides</Link></li>
              <li><Link to="/why-choose" className="hover:text-[#f5a623] transition-colors">Why Choose Vian Agro</Link></li>
              <li><Link to="/contact" className="hover:text-[#f5a623] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Official Client Contact Details */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Direct Contact
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-gray-300">
              <p className="font-semibold text-white">
                {COMPANY_INFO.companyName}
              </p>
              <p className="text-xs text-gray-300 leading-relaxed">
                <span className="text-gray-400 block text-[11px] uppercase tracking-wider">Address:</span>
                {COMPANY_INFO.address}
              </p>
              <p>
                <span className="text-gray-400 block text-[11px] uppercase tracking-wider">Mobile:</span>
                <a href={COMPANY_INFO.mobileHref} className="hover:text-[#f5a623] text-white font-medium">
                  {COMPANY_INFO.mobile}
                </a>
              </p>
              <p>
                <span className="text-gray-400 block text-[11px] uppercase tracking-wider">Email:</span>
                <a href={COMPANY_INFO.emailHref} className="hover:text-[#f5a623] text-white font-medium">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <span className="text-gray-400 block text-[11px] uppercase tracking-wider">Website:</span>
                <a
                  href={COMPANY_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f5a623] text-white font-medium"
                >
                  {COMPANY_INFO.website}
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Official Nashik Road Map Embed */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Nashik Office
            </h3>
            <div className="rounded-2xl overflow-hidden border border-white/20 shadow-lg">
              <iframe
                title="Vian Agro Science Pvt. Ltd. Location Map"
                loading="lazy"
                className="w-full h-36 border-0"
                src={COMPANY_INFO.mapEmbedUrl}
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar (copyrit-block) */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>Copyright © {COMPANY_INFO.companyName} All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
