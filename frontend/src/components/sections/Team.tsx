const team = [
   {
    initials: 'MA',
    name: 'Engineer Mumtaz Ahmed',
    role: 'Founder · Engineering Director',
    bio: 'The structural and construction backbone of Artcad. Engineer Mumtaz brings deep expertise in civil engineering, CAD operations, and construction contracting. He bridges design intent and physical construction, ensuring every project is built to the highest standards — on time and within budget.',
    skills: ['AutoCAD','Revit','Construction Management','Structural Engineering','CAD Drafting','Project Management'],
    contacts: [
      { label:'LinkedIn', href:'https://www.linkedin.com/in/artcad91/', text:'linkedin.com/in/artcad91' },
      { label:'Phone', href:'tel:+923152954940', text:'+92 315 295 4940' },
    ],
    gradient: 'from-ink-mid to-teal-dark',
  },
  {
    initials: 'AM',
    name: 'Amna Mumtaz',
    role: 'Co-Founder · Creative Director',
    bio: 'Architecture student at Sir Syed University of Engineering & Technology, Karachi. Amna leads all creative operations — from 3D visualization and interior design to graphic design and construction drawing. Notable projects include Tribeca Office 3D Animation, Zamzama Mall Renovation, and KHI Port Trust Conference Room.',
    skills: ['Interior Design','Exterior Design','3D Visualization','Graphic Design','SketchUp','AutoCAD','Lumion','Space Planning'],
    contacts: [
      { label:'Email', href:'mailto:amnamumtaz402@gmail.com', text:'amnamumtaz402@gmail.com' },
      { label:'Phone', href:'tel:+923182707284', text:'+92 318 270 7284' },
      { label:'LinkedIn', href:'https://www.linkedin.com/in/ARamnamumtaz289/', text:'linkedin.com/in/ARamnamumtaz289' },
    ],
    gradient: 'from-teal to-sky',
  }
]

export default function Team() {
  return (
    <section id="team" className="py-28 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal block mb-3">Our Founders</span>
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-ink mb-4">Meet the Team</h2>
          <p className="text-[16px] text-gray-500 max-w-lg mx-auto">The creative and engineering minds behind Artcad.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {team.map(m => (
            <div key={m.name}
              className="bg-white rounded-xl p-10 flex gap-7 items-start border border-black/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative flex-shrink-0">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${m.gradient} flex items-center justify-center font-display text-2xl text-white tracking-wider z-10 relative`}>
                  {m.initials}
                </div>
                <div className="absolute inset-[-5px] rounded-full border border-teal/30" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-2xl font-semibold text-ink mb-1">{m.name}</h3>
                <span className="text-[11px] font-semibold tracking-[2px] uppercase text-teal block mb-4">{m.role}</span>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{m.bio}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {m.skills.map(s => (
                    <span key={s} className="text-[11px] font-semibold bg-gray-50 border border-gray-200 text-gray-500 px-3 py-1 rounded-full">{s}</span>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  {m.contacts.map(c => (
                    <a key={c.href} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener"
                      className="text-sm text-teal hover:text-teal-dark font-medium transition-colors">
                      {c.text}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
