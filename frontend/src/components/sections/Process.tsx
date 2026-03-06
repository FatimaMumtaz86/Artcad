const steps = [
  { n:'01', title:'Consultation',     desc:'We begin by understanding your vision, requirements, budget and timeline before a single line is drawn.' },
  { n:'02', title:'Concept Design',   desc:'Initial concepts, mood boards, space plans and sketches developed and presented for your feedback.' },
  { n:'03', title:'3D Development',   desc:'Approved concepts become detailed 3D models with photorealistic renders, walkthroughs, and animations.' },
  { n:'04', title:'Build & Deliver',  desc:'Our construction team executes with precision — on time, on budget, and to the exact design intent.' },
]

export default function Process() {
  return (
    <section className="py-28 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal block mb-3">How We Work</span>
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-ink">Our Process</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line on desktop */}
          <div className="absolute top-7 left-[12%] right-[12%] h-px bg-gradient-to-r from-teal via-sky to-teal opacity-30 hidden lg:block" />
          {steps.map((s, i) => (
            <div key={s.n} className="flex flex-col items-center text-center relative">
              <div className="w-14 h-14 rounded-full bg-teal text-white font-display text-sm tracking-wider flex items-center justify-center mb-6 relative z-10 shadow-[0_0_0_4px_#f4f7fa,0_0_0_5px_#2a9d8f]">
                {s.n}
              </div>
              <h4 className="font-serif text-[19px] font-semibold text-ink mb-2.5">{s.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
