import type { Metadata } from 'next'
import { Bebas_Neue, Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ARTCAD | Design & Build',
  description:
    'Artcad — Full-service design and construction company in Karachi. Interior design, exterior design, 3D visualization, CAD drafting, animation, and construction contracting.',
  keywords: 'interior design, exterior design, 3D visualization, CAD, construction, Karachi, architecture',
  openGraph: {
    title: 'ARTCAD | Design & Build',
    description: 'We Design. We Build. We Deliver. Based in Karachi, Pakistan.',
    url: 'https://www.artcad.com',
    siteName: 'Artcad',
    images: [{ url: '/images/exterior-night.jpg', width: 1200, height: 630, alt: 'Artcad' }],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${bebas.variable} ${cormorant.variable} ${dmSans.variable} font-sans bg-white text-ink antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  )
}
