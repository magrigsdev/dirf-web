// src/components/Header.jsx
// En-tête du site DIRF : logo, bouton burger (mobile) et navigation principale.

import { useState } from 'react'
// lucide-react : bibliothèque d'icônes maintenue (remplace react-feather, non publiée depuis 2022)
import { Menu, X } from 'lucide-react'
import logo from '../assets/logos/dirf_logo.png'
import navigation from '../data/navigation.json'
import '../styles/Header.css'

const Header = () => {
  // État d'ouverture du menu mobile (false = fermé)
  const [isOpen, setIsOpen] = useState(false)

  // Bascule ouvert/fermé : on part toujours de la valeur précédente
  const toggleMenu = () => {
    setIsOpen((previous) => !previous)
  }

  // Ferme le menu (utilisé après un clic sur le logo ou sur un lien)
  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <header className="header">
      <div className="container header-content">
        {/* Logo : lien vers l'ancre d'accueil ; le texte alternatif décrit la destination du lien */}
        <a href="#accueil" onClick={closeMenu}>
          <img src={logo} alt="DIRF - Accueil" className="header-logo" />
        </a>

        {/* Bouton burger : type="button" évite tout envoi de formulaire involontaire.
            aria-label, aria-expanded et aria-controls décrivent son rôle et son état
            aux lecteurs d'écran (WCAG 4.1.2 Nom, rôle, valeur) */}
        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
        >
          {/* Icône purement décorative : le libellé est déjà porté par aria-label */}
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        {/* Navigation principale ; la classe "open" est pilotée par l'état isOpen */}
        <nav
          id="main-navigation"
          aria-label="Navigation principale"
          className={`header-nav ${isOpen ? 'open' : ''}`}
        >
          {/* Les liens viennent de src/data/navigation.json (source unique de vérité) */}
          {navigation.menu.map((item) => (
            <a key={item.id} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header