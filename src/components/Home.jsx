import Header from './Header.jsx'
import Hero from '../sections/Hero.jsx'
import Services from '../sections/Services.jsx'
import Methodology from '../sections/Methodology.jsx'
import About from '../sections/About.jsx'
import Contact from '../sections/Contact.jsx'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Methodology />
        <About />
        <Contact />
      </main>
    </>
  )
}
