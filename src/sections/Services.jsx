import { ClipboardCheck, ScanSearch, Crosshair } from 'lucide-react'
import { securityExpertises } from '../data/services.js'
import '../styles/sections.css'
import '../styles/services.css'

const icons = { audit: ScanSearch, pentest: Crosshair, suivi: ClipboardCheck }

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title">Trois expertises, un même objectif</h2>
        <p className="services-lead">
          Réduire votre exposition aux risques, avec des résultats que vos équipes peuvent appliquer.
        </p>
        <div className="services-grid">
          {securityExpertises.map(({ id, title, description }) => {
            const Icon = icons[id]
            return (
              <article key={id} className="service-card">
                <Icon size={38} strokeWidth={1.7} aria-hidden="true" />
                <div className="service-card-accent" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}