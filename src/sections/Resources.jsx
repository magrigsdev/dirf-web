import { BookOpen, ShieldCheck, Building2 } from 'lucide-react'
import '../styles/resources.css'

const resources = [
  { title: 'OWASP ASVS', description: 'Les exigences de sécurité pour concevoir et vérifier vos applications web.', href: 'https://asvs.owasp.org/', Icon: ShieldCheck },
  { title: 'OWASP WSTG', description: 'Un guide pour structurer les tests de sécurité des applications web.', href: 'https://owasp.org/www-project-web-security-testing-guide/', Icon: BookOpen },
  { title: 'ISO/IEC 27001', description: 'Le cadre de management de la sécurité de l’information à l’échelle de l’organisation.', href: 'https://www.iso.org/standard/27001', Icon: Building2 },
]

export default function Resources() {
  return (
    <section id="ressources" className="resources" aria-labelledby="resources-title">
      <div className="container">
        <h2 id="resources-title">Des références pour avancer</h2>
        <p className="section-lead">Comprendre les référentiels et définir les contrôles adaptés à votre périmètre.</p>
        <div className="resources-grid">
          {resources.map(({ title, description, href, Icon }) => (
            <a key={title} className="resource-link" href={href} target="_blank" rel="noopener noreferrer">
              <Icon size={28} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <span>Consulter la référence (nouvel onglet)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}