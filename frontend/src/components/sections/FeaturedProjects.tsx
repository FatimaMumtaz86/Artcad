// ── FeaturedProjects ──
const projects = [
  { num:'01', title:'Ground Plus 4 Commercial Building', desc:'Complete design‑and‑build delivery of a modern commercial building — from architectural concept and interior/exterior design to full construction execution. The project combines contemporary aesthetics with robust engineering, ensuring functional layouts and a premium presence in one of Karachi’s most vibrant business districts.', tag:'Exterior Design · Interior Design · Construction · Commercial ' },
  { num:'02', title:'Zamzama Mall Renovation', desc:'Complete exterior and interior redesign concept for a key Karachi commercial landmark — elevation and facade planning.', tag:'Exterior Design · Interior Design · Commercial' },
  { num:'03', title:'Residential Elevation', desc:'Client-based residential exterior design with modern facade treatment, premium materials, and architectural lighting.', tag:'Exterior Design · Residential' },
  { num:'04', title:'Karachi Port Trust Conference Room', desc:'Interior design and space planning for a professional conference room — combining functionality with refined aesthetics.', tag:'Interior Design · Commercial' },
  { num:'05', title:'Tribeca Office Interior Design', desc:'Full 3D rendered animation walkthrough for a corporate office — showcasing Artcad\'s visualization at its highest level.', tag:'Interior Design · 3D Animation' },
  ]
export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-28 bg-ink">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal-light block mb-3">Notable Projects</span>
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-white">Featured Work</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map(p => (
            <div key={p.num}
              className="bg-white/[0.04] border border-white/8 rounded-xl p-8 hover:bg-teal/10 hover:border-teal/30 hover:-translate-y-1 transition-all duration-300 cursor-default">
              <div className="font-display text-5xl text-teal/20 leading-none mb-3">{p.num}</div>
              <h4 className="font-serif text-[19px] font-semibold text-white mb-3 leading-snug">{p.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">{p.desc}</p>
              <span className="text-[10px] font-semibold tracking-[1px] uppercase text-teal-light">{p.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
