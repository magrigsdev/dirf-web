import BrandLogo from './BrandLogo.jsx'
import navigation from '../data/navigation.json'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="#accueil" aria-label="DIRF · Accueil"><BrandLogo /></a>
        <nav aria-label="Navigation de pied de page">
          {navigation.menu.map(({ id, label, href }) => <a href={href} key={id}>{label}</a>)}
        </nav>
      </div>
    </footer>
  )
}
