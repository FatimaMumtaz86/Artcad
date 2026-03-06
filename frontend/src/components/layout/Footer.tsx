import { Instagram, Linkedin, ExternalLink } from 'lucide-react'
import Image from 'next/image'

const services = ['Interior Design','Exterior Design','3D Visualization','CAD Drafting','Construction','Graphic Design','Animation']
const company  = ['About Artcad','Our Team','Portfolio','Featured Projects','Tools']

export default function Footer() {
  return (
    <footer className="bg-[#080d12] border-t border-white/5 pt-20 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.jpg"
                alt="ARTCAD logo"
                width={46}
                height={46}
                className="w-[46px] h-[46px] object-contain flex-shrink-0"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg tracking-[3px] text-white">ARTCAD</span>
                <span className="text-[10px] text-gray-500 tracking-[1.5px] uppercase">Design & Build</span>
              </div>
            </a>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-[260px]">
              Full-service design and construction company based in Karachi, Pakistan. We design spaces, we build dreams.
            </p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/artcad14/" target="_blank" rel="noopener"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:border-teal hover:text-teal-light transition-colors">
                <Instagram size={15} />
              </a>
              <a href="https://www.linkedin.com/in/ARamnamumtaz289/" target="_blank" rel="noopener"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:border-teal hover:text-teal-light transition-colors">
                <Linkedin size={15} />
              </a>
              <a href="https://www.linkedin.com/in/artcad91/" target="_blank" rel="noopener"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:border-teal hover:text-teal-light transition-colors">
                <Linkedin size={15} />
              </a>
              <a href="https://www.behance.net/gallery/208208761/GRAPHIC-DESIGNING-PORTFOLIO" target="_blank" rel="noopener"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:border-teal hover:text-teal-light transition-colors">
                <ExternalLink size={15} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-[11px] font-semibold tracking-[2px] uppercase text-white mb-5">Services</h5>
            <div className="flex flex-col gap-2.5">
              {services.map(s => (
                <a key={s} href="#services" className="text-sm text-gray-500 hover:text-teal-light transition-colors">{s}</a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h5 className="text-[11px] font-semibold tracking-[2px] uppercase text-white mb-5">Company</h5>
            <div className="flex flex-col gap-2.5">
              {company.map(c => (
                <a key={c} href={`#${c.toLowerCase().replace(/\s+/g,'').replace('artcad','about')}`}
                  className="text-sm text-gray-500 hover:text-teal-light transition-colors">{c}</a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h5 className="text-[11px] font-semibold tracking-[2px] uppercase text-white mb-5">Connect</h5>
            <div className="flex flex-col gap-2.5">
              <a href="https://www.instagram.com/artcad14/" target="_blank" rel="noopener" className="text-sm text-gray-500 hover:text-teal-light transition-colors">Instagram @artcad14</a>
              <a href="https://www.linkedin.com/in/ARamnamumtaz289/" target="_blank" rel="noopener" className="text-sm text-gray-500 hover:text-teal-light transition-colors">LinkedIn â€” Amna</a>
              <a href="https://www.linkedin.com/in/artcad91/" target="_blank" rel="noopener" className="text-sm text-gray-500 hover:text-teal-light transition-colors">LinkedIn â€” Artcad</a>
              <a href="https://www.behance.net/gallery/208208761/GRAPHIC-DESIGNING-PORTFOLIO" target="_blank" rel="noopener" className="text-sm text-gray-500 hover:text-teal-light transition-colors">Behance Portfolio</a>
              <a href="#contact" className="text-sm text-teal hover:text-teal-light transition-colors font-medium">Get a Quote â†’</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-white/20">
          <span>Â© 2025 Artcad. All rights reserved. Â· Karachi, Pakistan</span>
          <span>Designed & Built by Artcad</span>
        </div>
      </div>
    </footer>
  )
}
