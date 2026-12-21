import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Projects from '../components/sections/Projects'
import Services from '../components/sections/Services'
import Timeline from '../components/sections/Timeline'
import Bynora from '../components/sections/Bynora'
import Contact from '../components/sections/Contact'

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Timeline />
      <Bynora />
      <Contact />
    </div>
  )
}
