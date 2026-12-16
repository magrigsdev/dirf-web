import DevelopmentNotice from '../components/DevelopmentNotice.jsx'
import { services } from '../data/services.js'
import '../styles/contact.css'

export default function Contact() {

  return (
    <section id="contact" className="section-tint" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">Préparer une demande d’audit</h2>
        <p id="contact-help" className="section-lead">Décrivez votre besoin. Le téléchargement de la demande est en cours de développement.</p>
        <form className="contact-form section-card" onSubmit={(event) => event.preventDefault()} aria-describedby="contact-help">
          <label htmlFor="application">Nom de l’application</label>
          <input id="application" name="application" maxLength={150} required />
          <label htmlFor="domain">Domaine prioritaire</label>
          <select id="domain" name="domain">
            <option>Plusieurs domaines</option>
            {services.map(({ id, title }) => <option key={id}>{title}</option>)}
          </select>
          <label htmlFor="objectives">Objectifs et parcours à examiner</label>
          <textarea id="objectives" name="objectives" rows={4} maxLength={3000} required />
          <DevelopmentNotice />
        </form>
      </div>
    </section>
  )
}
