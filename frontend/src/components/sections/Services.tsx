import {
  Home,
  Building2,
  Ruler,
  Paintbrush2,
  Clapperboard,
  PencilRuler,
  HardHat,
  SwatchBook,
  type LucideIcon,
} from 'lucide-react'

type ServiceCard = {
  num: string
  icon: LucideIcon
  title: string
  desc: string
  tags: string[]
  featured?: boolean
}

const services: ServiceCard[] = [
  { num: '01', icon: HardHat, title: 'Construction Contracting', desc: "We don't just design - we build. Our team executes residential and commercial projects from foundation to finish.", tags: ['Residential', 'Commercial', 'Renovation'], featured: true },
  { num: '02', icon: Building2, title: 'Exterior Design', desc: 'Striking facades, compound walls, and outdoor spaces blending modern aesthetics with functional architecture.', tags: ['Facades', 'Elevations', 'Landscaping'] },
  { num: '03', icon: Ruler, title: 'Floor Plan & Space Planning', desc: 'Optimized layouts designed for flow, function, and flexibility in 2D and 3D.', tags: ['CAD', '2D/3D Plans'] },
  { num: '04', icon: Paintbrush2, title: '3D Visualization & Rendering', desc: 'Photorealistic renders and real-time visualization using Lumion, Enscape, D5 Render, and V-Ray.', tags: ['V-Ray', 'Lumion', 'D5', 'Enscape'] },
  { num: '05', icon: Clapperboard, title: 'Animation & Walkthroughs', desc: 'Cinematic 3D architectural animations for presentations, marketing, and client approvals.', tags: ['Walkthrough', 'Animation', 'Video'] },
  { num: '06', icon: PencilRuler, title: 'CAD Drafting', desc: 'Professional construction drawings, sections, details, and blueprints to full industry standards.', tags: ['AutoCAD', 'Revit', 'Docs'] },
  { num: '07', icon: Home, title: 'Interior Design', desc: 'Full interior solutions - space planning, mood boards, material selection, lighting, and photorealistic 3D renders.', tags: ['Residential', 'Commercial', '3D Renders']},
  { num: '08', icon: SwatchBook, title: 'Graphic Design', desc: 'Brand identities, logos, marketing materials, and digital content with a sharp creative eye.', tags: ['Branding', 'Print', 'Digital'] },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal block mb-3">What We Do</span>
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-ink mb-4">Our Services</h2>
          <p className="text-[16px] text-gray-500 max-w-lg mx-auto leading-relaxed">
            Comprehensive design and construction - from first sketch to final build.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(s => {
            const Icon = s.icon
            return (
              <div
                key={s.num}
                className={`rounded-xl p-7 border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-default group
                  ${s.featured
                    ? 'bg-ink border-transparent text-white lg:col-span-2'
                    : 'bg-white border-black/5 hover:border-teal'
                  }`}
              >
                <span className={`text-xs font-semibold tracking-[2px] block mb-4 ${s.featured ? 'text-teal-light' : 'text-teal'}`}>{s.num}</span>
                <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg border ${s.featured ? 'border-white/15 bg-white/10 text-white' : 'border-teal/20 bg-teal/5 text-teal'}`}>
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className={`font-serif text-xl font-semibold mb-2.5 ${s.featured ? 'text-white' : 'text-ink'}`}>{s.title}</h3>
                <p className={`text-sm leading-relaxed mb-4 ${s.featured ? 'text-gray-300' : 'text-gray-500'}`}>{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map(t => (
                    <span key={t} className={`text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full
                      ${s.featured ? 'bg-white/10 text-gray-300' : 'bg-gray-50 text-teal border border-teal/20'}`}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
