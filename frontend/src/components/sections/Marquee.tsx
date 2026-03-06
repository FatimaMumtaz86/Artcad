'use client'
// ── Marquee ──────────────────────────────────────
export default function Marquee() {
  const items = ['Interior Design','Exterior Design','3D Visualization','Floor Planning','CAD Drafting','Real-Time Rendering','Graphic Design','Animation','Construction']
  const doubled = [...items, ...items]
  return (
    <div className="bg-teal overflow-hidden py-3.5">
      <div className="flex gap-6 w-max animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className={`text-[13px] font-medium text-white tracking-[1.5px] uppercase ${item === items[0] && i > items.length - 1 ? '' : ''}`}>
            {item}
            {i < doubled.length - 1 && <span className="opacity-50 mx-3">·</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
