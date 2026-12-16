import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logos/dirf_logo.PNG'
const navigation = [{ id: 'expertises', label: 'Expertises', href: '#services' }, { id: 'methode', label: 'Méthode', href: '#methodologie' }, { id: 'contact', label: 'Contact', href: '#contact' }]
import '../styles/Header.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef(null)

  function handleEscape(event) {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="header" onKeyDown={handleEscape}>
      <div className="container header-content">
        <a className="header-brand" href="#accueil" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="DIRF - Accueil" className="header-logo" />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="main-navigation" aria-label="Navigation principale" className={isOpen ? 'header-nav open' : 'header-nav'}>
          {navigation.map(({ id, label, href }) => (
            <a key={id} href={href} onClick={() => setIsOpen(false)}>{label}</a>
          ))}
          <a className="header-audit" href="#contact" onClick={() => setIsOpen(false)}>
            Demander un audit
          </a>
        </nav>
      </div>
    </header>
  )
}
