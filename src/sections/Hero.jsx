import AuditReportPreview from '../components/AuditReportPreview.jsx'
import Button from '../components/Button.jsx'
import { hero } from '../data/hero.js'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section id="accueil" className="hero" aria-labelledby="hero-title">
      <div className="container hero-content">
        <div className="hero-text">
          <h1 id="hero-title">
            Trouvez vos failles <span>avant</span> qu’un attaquant ne le fasse.
          </h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            {hero.actions.map((action) => <Button key={action.href} {...action} />)}
          </div>
        </div>
        <AuditReportPreview />
      </div>
    </section>
  )
}