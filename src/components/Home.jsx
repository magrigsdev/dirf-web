import Header from './Header.jsx'
import ReferenceMethods from './ReferenceMethods.jsx'
import Clients from './Clients.jsx'
import Hero from '../sections/Hero.jsx'
import Services from '../sections/Services.jsx'
import Methodology from '../sections/Methodology.jsx'
import About from '../sections/About.jsx'
import Resources from '../sections/Resources.jsx'
import Contact from '../sections/Contact.jsx'
import ContactBanner from '../sections/ContactBanner.jsx'
import Footer from './Footer.jsx'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <Services />
        <ReferenceMethods />
        <Clients />
        <Methodology />
        <About />
        <Resources />
        <ContactBanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}