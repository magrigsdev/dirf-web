import { Mail } from 'lucide-react'
import DevelopmentNotice from '../components/DevelopmentNotice.jsx'
import { securityExpertises } from '../data/services.js'
import '../styles/contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <h2 id="contact-title">Parlons de votre projet</h2>
          <p className="section-lead">Présentez votre application, vos objectifs et les points que vous souhaitez examiner.</p>
          <a className="contact-email" href="mailto:contact@dirf.fr"><Mail size={20} aria-hidden="true" />contact@dirf.fr</a>
          <p id="contact-help" className="contact-help">Le téléchargement de la demande est en cours de développement. Pour échanger avec DIRF, contactez-nous par e-mail.</p>
        </div>
        <form className="contact-form section-card" onSubmit={(event) => event.preventDefault()} aria-describedby="contact-help">
          <label htmlFor="application">Nom de l’application</label>
          <input id="application" name="application" maxLength={150} placeholder="Votre site ou application" />
          <label htmlFor="domain">Prestation souhaitée</label>
          <select id="domain" name="domain">
            <option>À définir ensemble</option>
            {securityExpertises.map(({ id, title }) => <option key={id}>{title}</option>)}
          </select>
          <label htmlFor="objectives">Votre besoin</label>
          <textarea id="objectives" name="objectives" rows={4} maxLength={3000} placeholder="Contexte, périmètre et objectifs de votre audit" />
          <DevelopmentNotice />
          <p className="contact-form-note">Ces informations restent dans cette page jusqu’à sa fermeture.</p>
        </form>
      </div>
    </section>
  )
}