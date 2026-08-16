import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import WhatIDo from './sections/WhatIDo'
import Methodology from './sections/Methodology'
import WhyWorkWithMe from './sections/WhyWorkWithMe'
import Services from './sections/Services'
import Pricing from './sections/Pricing'
import Founder from './sections/Founder'
import Process from './sections/Process'
import FAQ from './sections/FAQ'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatIDo />
        <Methodology />
        <WhyWorkWithMe />
        <Services />
        <Pricing />
        <Founder />
        <Process />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
