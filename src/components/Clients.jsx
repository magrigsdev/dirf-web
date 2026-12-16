import image from '../assets/clients/format-ia.jpg'
import '../styles/clients.css'

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="container">
        <h2 id="clients-title">Nos clients</h2>
        <a
          className="client-link"
          href="https://formation.rimiscky.fr/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Découvrir Format.ia, ouvrir dans un nouvel onglet"
        >
          <img src={image} alt="Présentation de la plateforme Format.ia" loading="lazy" width="1280" height="720" />
          <div className="client-caption">
            <h3>Format.ia</h3>
            <span>Découvrir le site</span>
          </div>
        </a>
      </div>
    </section>
  )
}