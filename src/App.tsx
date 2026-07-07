import { SmoothScroll } from './lib/SmoothScroll'
import { CustomCursor } from './components/ui/CustomCursor'
import { Hud } from './components/ui/Hud'
import { WorldMount } from './components/three/WorldMount'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'

import { Hero } from './components/sections/Hero'
import { Trust } from './components/sections/Trust'
import { About } from './components/sections/About'
import { Services } from './components/sections/Services'
import { Industries } from './components/sections/Industries'
import { Portfolio } from './components/sections/Portfolio'
import { WhyChooseUs } from './components/sections/WhyChooseUs'
import { Process } from './components/sections/Process'
import { Testimonials } from './components/sections/Testimonials'
import { Contact } from './components/sections/Contact'

export function App() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <WorldMount />
      <div className="grain" />
      <Hud />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Trust />
        <About />
        <Services />
        <Industries />
        <Portfolio />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </SmoothScroll>
  )
}
