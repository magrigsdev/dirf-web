import navigation from '../data/navigation.json'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <strong>DIRF · Diagnostic, audit et qualité web</strong>
        <nav aria-label="Navigation de pied de page">
          {navigation.menu.map(({ id, label, href }) => <a href={href} key={id}>{label}</a>)}
        </nav>
      </div>
    </footer>
  )
}
