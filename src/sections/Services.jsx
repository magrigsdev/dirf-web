import { services } from '../data/services.js'
import '../styles/sections.css'

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title">Nos prestations</h2>
        <p className="section-lead">Choisissez les domaines à examiner selon vos parcours et vos priorités.</p>
        <div className="section-grid">
          {services.map(({ id, title, description }) => (
            <article key={id} className="section-card">
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
