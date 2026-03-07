'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { getPortfolio } from '@/lib/api'

const categories = ['exterior', 'interior', 'outdoor', 'Design & build'] as const
type PortfolioCategory = (typeof categories)[number]

type PortfolioItem = {
  src: string
  alt: string
  title: string
  tag: string
  cat: PortfolioCategory
}

type ApiPortfolioItem = {
  id: number
  title: string
  tag: string
  category: string
  image: string
  description?: string | null
}

const isPortfolioCategory = (value: string): value is PortfolioCategory =>
  categories.includes(value as PortfolioCategory)

const fallbackItems: PortfolioItem[] = [
  {
    src: '/images/exterior-night.jpg',
    alt: 'Luxury villa night render',
    title: 'Luxury Villa - Night Render',
    tag: 'Exterior Design - 3D Visualization',
    cat: 'exterior',
  },
  {
    src: '/images/interior-bedroom.jpg',
    alt: 'Luxury master bedroom render',
    title: 'Luxury Master Bedroom',
    tag: 'Interior Design - 3D Render',
    cat: 'interior',
  },
  {
    src: '/images/exterior-day.jpg',
    alt: 'Residential exterior daytime render',
    title: 'Residential Elevation',
    tag: 'Exterior Design - 3D Visualization',
    cat: 'exterior',
  },
  {
    src: '/images/outdoor-lounge.jpg',
    alt: 'Outdoor lounge night render',
    title: 'Outdoor Lounge and Fire Pit',
    tag: 'Exterior - Lighting Design',
    cat: 'outdoor',
  },
  {
    src: '/images/exterior-sunset.png',
    alt: 'Modern residential sunset render',
    title: 'Modern Residential - Sunset',
    tag: 'Exterior Design - 3D Visualization',
    cat: 'exterior',
  },
  {
    src: '/images/tid.jpg',
    alt: 'Tribeca apartment lounge render',
    title: 'Tribeca Apartment Lounge',
    tag: 'Interior Design - 3D Render',
    cat: 'interior',
  },
  {
    src: '/images/tid2.jpg',
    alt: 'Tribeca apartment bedroom render',
    title: 'Tribeca Apartment Bedroom',
    tag: 'Interior Design - 3D Render',
    cat: 'interior',
  },
  {
    src: '/images/tidl.jpg',
    alt: 'Tribeca apartment lounge detail render',
    title: 'Tribeca Apartment Lounge Detail',
    tag: 'Interior Design - 3D Render',
    cat: 'interior',
  },
  {
    src: '/images/tidl1.jpg',
    alt: 'Tribeca apartment interior render',
    title: 'Tribeca Apartment Interior',
    tag: 'Interior Design - 3D Render',
    cat: 'interior',
  },
  {
    src: '/images/r4.jpg',
    alt: 'Ground Plus 4 Commercial Building - Zamzama DHA render',
    title: 'Ground Plus 4 Commercial Building - Zamzama DHA',
    tag: 'Exterior Design - Construction - 3D Visualization',
    cat: 'Design & build',
  },
]

const filters = ['all', ...categories] as const

export default function Portfolio() {
  const [items, setItems] = useState<PortfolioItem[]>(fallbackItems)
  const [active, setActive] = useState<(typeof filters)[number]>('all')
  const [selected, setSelected] = useState<PortfolioItem | null>(null)

  const filtered = active === 'all' ? items : items.filter(item => item.cat === active)

  useEffect(() => {
    let isMounted = true

    const loadPortfolio = async () => {
      try {
        const data = (await getPortfolio()) as ApiPortfolioItem[]
        if (!Array.isArray(data)) return

        const mappedItems = data
          .filter(
            (item): item is ApiPortfolioItem =>
              !!item &&
              typeof item.title === 'string' &&
              typeof item.tag === 'string' &&
              typeof item.category === 'string' &&
              typeof item.image === 'string',
          )
          .map(item => {
            if (!isPortfolioCategory(item.category)) return null

            return {
              src: item.image,
              alt: item.title,
              title: item.title,
              tag: item.tag,
              cat: item.category,
            } as PortfolioItem
          })
          .filter((item): item is PortfolioItem => item !== null)

        if (isMounted && mappedItems.length > 0) {
          setItems(mappedItems)
        }
      } catch (error) {
        console.error('Failed to load portfolio API data, using fallback items.', error)
      }
    }

    loadPortfolio()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (!selected) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="portfolio" className="py-28 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal block mb-3">Our Work</span>
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-ink mb-4">Portfolio</h2>
          <p className="text-[16px] text-gray-500 max-w-lg mx-auto leading-relaxed">A curated selection of our design and visualization projects.</p>
        </div>

        <div className="flex gap-2 justify-center flex-wrap mb-11">
          {filters.map(filter => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`text-[13px] font-medium px-5 py-2.5 rounded-full border transition-all capitalize ${
                active === filter
                  ? 'bg-teal border-teal text-white'
                  : 'border-gray-200 text-gray-500 hover:border-teal hover:text-teal'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
          {filtered.map(item => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelected(item)}
              className="group text-left"
              aria-label={`Open full image: ${item.title}`}
            >
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#f3f6f7] ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-0.5">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-contain p-2 md:p-3"
                />
              </div>
              <div className="mt-3 px-1">
                <h4 className="font-serif text-[18px] font-semibold text-ink leading-tight">{item.title}</h4>
                <span className="text-[11px] text-teal tracking-[1.4px] uppercase">{item.tag}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-4 justify-center flex-wrap mt-12">
          <a
            href="https://www.behance.net/gallery/208208761/GRAPHIC-DESIGNING-PORTFOLIO"
            target="_blank"
            rel="noopener"
            className="border-[1.5px] border-teal text-teal hover:bg-teal hover:text-white px-7 py-3 rounded text-sm font-medium transition-all"
          >
            View Full Portfolio on Behance {'->'}
          </a>
          <a
            href="https://www.instagram.com/artcad14/"
            target="_blank"
            rel="noopener"
            className="border-[1.5px] border-teal text-teal hover:bg-teal hover:text-white px-7 py-3 rounded text-sm font-medium transition-all"
          >
            See More on Instagram {'->'}
          </a>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[80] bg-black/90 p-4 md:p-8 flex items-center justify-center"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Full image preview"
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-11 h-11 rounded-full bg-white/15 text-white text-2xl leading-none hover:bg-white/25 transition-colors"
            aria-label="Close full image view"
          >
            x
          </button>

          <div
            className="relative w-full max-w-6xl h-[82vh] rounded-xl overflow-hidden bg-black/40"
            onClick={event => event.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 bg-gradient-to-t from-black/80 via-black/35 to-transparent">
              <h4 className="font-serif text-[20px] text-white font-semibold">{selected.title}</h4>
              <span className="text-[11px] text-teal-light tracking-[1.5px] uppercase">{selected.tag}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
