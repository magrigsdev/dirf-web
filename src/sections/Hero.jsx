import { hero } from '../data/hero.js'
import ExpertiseCards from '../components/ExpertiseCards.jsx'
import Button from '../components/Button.jsx'
import heroImage from '../assets/audit-web.webp'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section id="accueil" className="hero" aria-labelledby="hero-title">
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-badge">{hero.badge}</p>
          <h1 id="hero-title">{hero.title} <span>{hero.highlight}</span></h1>
          <p className="hero-description">{hero.description}</p>
          <ExpertiseCards />
          <div className="hero-actions">
            {hero.actions.map((action) => <Button key={action.href} {...action} />)}
          </div>
        </div>
        <img className="hero-image" src={heroImage} alt="" fetchPriority="high" />
      </div>
    </section>
  )
}
