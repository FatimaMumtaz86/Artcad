const cats = [
  { title:'3D Modeling',              tools:['SketchUp','Rhino','Revit'] },
  { title:'CAD & Drafting',           tools:['AutoCAD'] },
  { title:'Rendering & Visualization',tools:['Lumion','Enscape','D5 Render','V-Ray'] },
  { title:'Graphic Design',           tools:['Adobe Illustrator','Adobe Photoshop'] },
]

export default function Tools() {
  return (
    <section id="tools" className="py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal block mb-3">Our Arsenal</span>
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-ink mb-4">Tools & Software</h2>
          <p className="text-[16px] text-gray-500 max-w-lg mx-auto">Industry-leading professional software at every stage of design and build.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {cats.map(c => (
            <div key={c.title}>
              <h5 className="text-[11px] font-semibold tracking-[2.5px] uppercase text-teal mb-5 pb-3 border-b border-gray-100">{c.title}</h5>
              <div className="flex flex-wrap gap-2.5">
                {c.tools.map(t => (
                  <div key={t}
                    className="bg-gray-50 border border-gray-100 text-gray-600 hover:bg-teal/10 hover:border-teal hover:text-teal px-4 py-2.5 rounded text-sm font-medium transition-all cursor-default">
                    {t}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
