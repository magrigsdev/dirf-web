import { Accessibility, ClipboardCheck, Gauge, Laptop, ShieldCheck } from 'lucide-react'
import { services } from '../data/services.js'
import '../styles/expertise.css'

const icons = {
  qualite: Laptop,
  securite: ShieldCheck,
  accessibilite: Accessibility,
  performance: Gauge,
  conformite: ClipboardCheck,
}

export default function ExpertiseCards() {
  return (
    <ul className="expertise" aria-label="Domaines d’expertise">
      {services.map(({ id, title, reference }) => {
        const Icon = icons[id]
        return (
          <li key={id}>
            <Icon aria-hidden="true" size={27} strokeWidth={1.8} />
            <strong>{title}</strong>
            <small>{reference}</small>
          </li>
        )
      })}
    </ul>
  )
}
