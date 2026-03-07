'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '#home',      label: 'Home' },
  { href: '#about',     label: 'About' },
  { href: '#services',  label: 'Services' },
  { href: '#why-us',    label: 'Why Us' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#tools',     label: 'Tools' },
  { href: '#team',      label: 'Team' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active,   setActive]     = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      // highlight active section
      const sections = document.querySelectorAll('section[id]')
      sections.forEach(s => {
        if (window.scrollY >= (s as HTMLElement).offsetTop - 100) {
          setActive(s.id)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        'bg-white/95 backdrop-blur-md border-b border-black/5',
        scrolled && 'shadow-[0_4px_24px_rgba(0,0,0,0.1)]'
      )}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-3 -ml-2 sm:-ml-1">
          <Image
            src="/logo.jpg"
            alt="ARTCAD logo"
            width={64}
            height={64}
            className="w-16 h-16 object-contain flex-shrink-0"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-2xl tracking-[3px] text-ink">ARTCAD</span>
            <span className="text-[11px] text-gray-400 tracking-[1.5px] uppercase">Design & Build</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  'text-sm font-medium px-4 py-2 rounded transition-colors',
                  active === l.href.slice(1) ? 'text-teal' : 'text-gray-500 hover:text-teal'
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="ml-2 bg-teal hover:bg-teal-dark text-white text-sm font-medium px-5 py-2.5 rounded transition-colors"
            >
              Get a Quote
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 text-ink"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-medium text-gray-600 border-b border-gray-50"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 bg-teal text-white text-sm font-medium px-5 py-3 rounded text-center"
          >
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  )
}
