'use client'

import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Stagger title lines
    const lines = titleRef.current?.querySelectorAll('.hero-line')
    lines?.forEach((line, i) => {
      setTimeout(() => {
        ;(line as HTMLElement).style.opacity = '1'
        ;(line as HTMLElement).style.transform = 'translateY(0)'
      }, 400 + i * 150)
    })
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-ink pt-[72px]">

      {/* ═══════════════════════════════════════════════
          VIDEO BACKGROUND
          To add your video:
          1. Place your .mp4 in /public/videos/hero.mp4
          2. Uncomment the <source> line below
      ═══════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/exterior-night.jpg"
        >
          { <source src="/videos/hero.mp4" type="video/mp4" /> }
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Grid bg */}
      <div className="absolute inset-0 z-[1] grid-bg pointer-events-none" />

      {/* Animated vertical lines */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {[20, 50, 80].map((left, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${left}%`,
              background: 'linear-gradient(to bottom, transparent, rgba(42,157,143,0.25), transparent)',
              animation: `scrollPulse ${6 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20 w-full">

        <div className="inline-flex items-center gap-2 bg-teal/15 border border-teal/30 text-teal-light text-xs font-medium tracking-[2px] uppercase px-5 py-2 rounded-full mb-8 opacity-0 animate-[fadeUp_0.8s_ease_0.2s_forwards]">
          Est. 2020 · Karachi, Pakistan
        </div>

        <div ref={titleRef} className="flex flex-col mb-6 font-display tracking-[2px]">
          {['WE DESIGN.', 'WE BUILD.'].map((line, i) => (
            <span
              key={i}
              className="hero-line text-white leading-[0.95] text-[clamp(56px,9.5vw,116px)]"
              style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.8s ease' }}
            >
              {line}
            </span>
          ))}
          <span
            className="hero-line text-white leading-[0.95] text-[clamp(56px,9.5vw,116px)]"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.8s ease' }}
          >
            WE <em className="not-italic text-teal-light">DELIVER.</em>
          </span>
        </div>

        <p className="text-[17px] text-gray-300 max-w-[520px] leading-relaxed mb-10 opacity-0 animate-[fadeUp_0.8s_ease_0.85s_forwards]">
          Architecture, Interior & Exterior Design, 3D Visualization, and Construction — all under one roof.
        </p>

        <div className="flex gap-4 flex-wrap mb-16 opacity-0 animate-[fadeUp_0.8s_ease_1s_forwards]">
          <a href="#portfolio"
            className="bg-teal hover:bg-teal-dark text-white px-8 py-3.5 rounded text-sm font-medium transition-all hover:-translate-y-0.5">
            View Our Work
          </a>
          <a href="#contact"
            className="border-2 border-white/40 hover:border-white text-white px-8 py-3.5 rounded text-sm font-medium transition-all hover:bg-white/10">
            Start a Project
          </a>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-8 flex-wrap opacity-0 animate-[fadeUp_0.8s_ease_1.1s_forwards]">
          {[
            { num: '150+', label: 'Projects Completed' },
            { num: '5+',   label: 'Years Experience' },
            { num: '100%', label: 'Client Satisfaction' },
          ].map((s, i) => (
            <div key={s.label} className="flex items-center gap-8">
              {i > 0 && <div className="hidden sm:block w-px h-12 bg-white/15" />}
              <div className="flex flex-col">
                <span className="font-serif text-4xl font-semibold text-white leading-none">{s.num}</span>
                <span className="text-[11px] text-gray-500 tracking-[1px] uppercase mt-1">{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about"
        className="absolute bottom-8 right-10 z-10 flex flex-col items-center gap-3 text-gray-500 text-[10px] tracking-[2px] uppercase cursor-pointer hover:text-teal transition-colors">
        <span>Scroll</span>
        <div className="w-px h-14 bg-gradient-to-b from-teal to-transparent animate-[scrollPulse_2s_ease-in-out_infinite]" />
        <ChevronDown size={14} className="animate-bounce" />
      </a>
    </section>
  )
}
