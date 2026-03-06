import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import WhyUs from '@/components/sections/WhyUs'
import Portfolio from '@/components/sections/Portfolio'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import Tools from '@/components/sections/Tools'
import Process from '@/components/sections/Process'
import Team from '@/components/sections/Team'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <WhyUs />
        <Portfolio />
        <FeaturedProjects />
        <Tools />
        <Process />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
