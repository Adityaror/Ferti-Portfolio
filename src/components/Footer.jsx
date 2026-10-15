import React from 'react'
import { Sprout } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#02170b] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          
          {/* Column 1: Brand & Socials (colum-one) */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <svg 
                className="w-9 h-9 shrink-0 drop-shadow-[0_2px_8px_rgba(126,169,55,0.35)]" 
                viewBox="0 0 36 36" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 4C10.7 4 4 10.7 4 19C4 27.3 10.7 34 19 34C24 34 28.5 31.5 31.2 27.8C29.2 29 26.5 29.8 23.5 29.8C15.8 29.8 9.5 23.5 9.5 15.8C9.5 11 12 6.8 15.8 4.5C16.8 4.2 17.9 4 19 4Z"
                  fill="#7ea937"
                />
                <path
                  d="M9.5 20C13.5 20 17 16.5 19 11"
                  stroke="white"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.8"
                />
                <path
                  d="M25 12C25 12 19.5 19.5 19.5 23.5C19.5 26.5 22 29 25 29C28 29 30.5 26.5 30.5 23.5C30.5 19.5 25 12 25 12Z"
                  fill="#f5a623"
                />
                <path
                  d="M23 21C22 22.5 22 24.5 23 26"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
              <span className="font-heading font-medium text-[24px] tracking-[0.16em] text-white uppercase leading-none">
                FERTI
              </span>
            </div>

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
              <li><a href="#home" className="hover:text-[#f5a623] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#f5a623] transition-colors">About Us</a></li>
              <li><a href="#companies" className="hover:text-[#f5a623] transition-colors">Our Companies</a></li>
              <li><a href="#why-choose" className="hover:text-[#f5a623] transition-colors">Why Choose Ferti</a></li>
              <li><a href="#contact" className="hover:text-[#f5a623] transition-colors">Stay in Touch</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Details (Dummy Data) */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Direct Contact
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-gray-300">
              <p>
                <span className="text-gray-400 block text-[11px] uppercase tracking-wider">Phone:</span>
                <a href="tel:+15550192834" className="hover:text-[#f5a623] text-white font-medium">+1 (555) 019-2834</a> / <a href="tel:+15550149921" className="hover:text-[#f5a623] text-white font-medium">+1 (555) 014-9921</a>
              </p>
              <p>
                <span className="text-gray-400 block text-[11px] uppercase tracking-wider">Email:</span>
                <a href="mailto:hello@example.com" className="hover:text-[#f5a623] text-white font-medium">hello@example.com</a>
              </p>
              <p className="text-xs text-gray-300 pt-1 leading-relaxed">
                <span className="text-gray-400 block text-[11px] uppercase tracking-wider">Location:</span>
                Suite 400, Green Innovation Hub, Eco Park District
              </p>
            </div>
          </div>

          {/* Column 4: Operational Hub Map Embed (Generic Placeholder) */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Operational Hub
            </h3>
            <div className="rounded-2xl overflow-hidden border border-white/20 shadow-lg">
              <iframe
                title="Location Map"
                loading="lazy"
                className="w-full h-36 border-0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMDA!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar (copyrit-block) */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>Copyright ©FERTI. All Right Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
