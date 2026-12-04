import { services } from '../data/services.js'
import '../styles/contact.css'

export default function Contact() {
  function downloadBrief(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const brief = [
      'Demande d’audit DIRF',
      '',
      `Application : ${fields.get('application')}`,
      `Domaine : ${fields.get('domain')}`,
      '',
      'Objectifs et parcours à examiner',
      fields.get('objectives'),
    ].join('\n')
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'demande-audit-dirf.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <section id="contact" className="section-tint" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">Préparer une demande d’audit</h2>
        <p id="contact-help" className="section-lead">Téléchargez votre demande sous forme de fichier texte pour la transmettre à votre interlocuteur.</p>
        <form className="contact-form section-card" onSubmit={downloadBrief} aria-describedby="contact-help">
          <label htmlFor="application">Nom de l’application</label>
          <input id="application" name="application" maxLength={150} required />
          <label htmlFor="domain">Domaine prioritaire</label>
          <select id="domain" name="domain">
            <option>Plusieurs domaines</option>
            {services.map(({ id, title }) => <option key={id}>{title}</option>)}
          </select>
          <label htmlFor="objectives">Objectifs et parcours à examiner</label>
          <textarea id="objectives" name="objectives" rows={4} maxLength={3000} required />
          <button type="submit" className="btn btn-primary">Télécharger ma demande</button>
        </form>
      </div>
    </section>
  )
}
