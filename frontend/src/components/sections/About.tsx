'use client'
import Image from 'next/image'
import { Trophy, MapPin } from 'lucide-react'
import { useReveal } from '@/lib/useReveal'

export default function About() {
  const { ref, visible } = useReveal()
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Visual */}
          <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
            <div className="relative h-[420px] rounded-xl overflow-hidden shadow-2xl mb-4">
              <Image src="/images/exterior-sunset.png" alt="Artcad Architecture Project" fill className="object-cover" />
              <div className="absolute bottom-5 left-5 bg-teal text-white px-5 py-3 rounded">
                <div className="font-display text-3xl leading-none">150+</div>
                <div className="text-[11px] uppercase tracking-wider opacity-90 mt-0.5">Projects Delivered</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-4 flex gap-3 items-start border border-black/5">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-teal/10 text-teal">
                  <Trophy size={16} strokeWidth={2} />
                </span>
                <div>
                  <strong className="text-sm font-semibold text-ink block">Award-Winning</strong>
                  <p className="text-xs text-gray-500 leading-relaxed">Tribeca Office - Zamzama Mall</p>
                </div>
              </div>
              <div className="bg-ink rounded-lg p-4 flex gap-3 items-start">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-teal-light">
                  <MapPin size={16} strokeWidth={2} />
                </span>
                <div>
                  <strong className="text-sm font-semibold text-white block">Karachi, Pakistan</strong>
                  <p className="text-xs text-gray-400 leading-relaxed">Serving clients nationwide</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal block mb-3">About Artcad</span>
            <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold leading-[1.15] text-ink mb-4">
              A Full-Service Design & Construction Company
            </h2>
            <p className="font-serif text-[19px] text-ink/70 leading-relaxed mb-4">
              Artcad is where creative vision meets structural precision - a multidisciplinary design and build company offering end-to-end solutions from concept to completion.
            </p>
            <p className="text-[15px] text-gray-500 leading-relaxed mb-4">
              Founded by <strong className="text-ink">Engineer Mumtaz Ahmed</strong> and <strong className="text-ink">Amna Mumtaz</strong>, we unite architecture, digital design, and construction contracting. Notable projects include the <em>Tribeca Office 3D Animation</em>, <em>Zamzama Mall Renovation</em>, <em>Karachi Port Trust Conference Room</em>, and residential elevations across Karachi.
            </p>
            <div className="flex gap-6 flex-wrap my-6">
              {['Design Excellence', 'Technical Precision', 'End-to-End Delivery'].map(p => (
                <div key={p} className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <div className="w-2 h-2 rounded-full bg-teal" />
                  {p}
                </div>
              ))}
            </div>
            <a href="#contact"
              className="inline-flex bg-teal hover:bg-teal-dark text-white px-8 py-3.5 rounded text-sm font-medium transition-all hover:-translate-y-0.5">
              Work With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
