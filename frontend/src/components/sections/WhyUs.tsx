'use client'
import { useEffect, useRef } from 'react'

// ── WhyUs ──────────────────────────────────────────
const whyPoints = [
  { title:'Integrated Process', desc:'Design and construction teams collaborate from Day 1, eliminating costly miscommunications.' },
  { title:'Cutting-Edge Software Stack', desc:'SketchUp, AutoCAD, Rhino, Revit, Lumion, Enscape, D5, V-Ray, Illustrator & Photoshop.' },
  { title:'Proven Track Record', desc:'Tribeca Office Animation, Zamzama Mall, Karachi Port Trust — our portfolio speaks for itself.' },
  { title:'Client-First Approach', desc:'Your vision drives every decision. We listen before we design, and communicate throughout.' },
]
const stats = [
  { num: 150, suffix:'+', label:'Projects Completed', dark: false },
  { num: 5,   suffix:'+', label:'Years in Business',  dark: true  },
  { num: 8,   suffix:'+', label:'Services Offered',   dark: true  },
  { num: 3,   suffix:'',  label:'Major Award Projects',dark: false },
]

export function WhyUs() {
  const numsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      numsRef.current?.querySelectorAll('[data-target]').forEach(el => {
        const target = parseInt((el as HTMLElement).dataset.target || '0')
        const suffix = (el as HTMLElement).dataset.suffix || ''
        let cur = 0
        const step = target / 80
        const timer = setInterval(() => {
          cur = Math.min(cur + step, target)
          el.textContent = Math.floor(cur) + suffix
          if (cur >= target) clearInterval(timer)
        }, 20)
      })
      observer.disconnect()
    }, { threshold: 0.3 })
    if (numsRef.current) observer.observe(numsRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-us" className="py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal block mb-3">Why Artcad</span>
            <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-ink mb-4">Design & Build Under One Roof</h2>
            <p className="text-base text-gray-500 leading-relaxed mb-8">Most companies either design or build. We do both — seamlessly. Faster timelines, lower costs, one team accountable from concept to keys.</p>
            <div className="flex flex-col gap-6">
              {whyPoints.map(p => (
                <div key={p.title} className="flex gap-4">
                  <div className="text-teal text-lg mt-0.5 flex-shrink-0">⬡</div>
                  <div>
                    <strong className="block text-sm font-semibold text-ink mb-1">{p.title}</strong>
                    <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div ref={numsRef} className="grid grid-cols-2 gap-4">
            {stats.map(s => (
              <div key={s.label}
                className={`rounded-xl p-8 flex flex-col gap-2 border border-transparent hover:border-teal transition-all hover:scale-[1.02] cursor-default
                  ${s.dark ? 'bg-ink' : 'bg-gray-50'}`}>
                <span
                  className={`font-serif text-5xl font-semibold leading-none ${s.dark ? 'text-teal-light' : 'text-ink'}`}
                  data-target={s.num}
                  data-suffix={s.suffix}
                >
                  {s.num}{s.suffix}
                </span>
                <span className={`text-xs uppercase tracking-wider ${s.dark ? 'text-gray-400' : 'text-gray-500'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default WhyUs
