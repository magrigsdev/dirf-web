import '../styles/contact-banner.css'

export default function ContactBanner() {
  return (
    <section className="contact-banner-section" aria-labelledby="contact-banner-title">
      <div className="container">
        <div className="contact-banner">
          <div>
            <h2 id="contact-banner-title">Votre sécurité commence par un échange.</h2>
            <p>Premier contact sans engagement, sur un périmètre défini ensemble.</p>
          </div>
          <a className="btn btn-primary" href="mailto:contact@dirf.fr">Nous contacter</a>
        </div>
      </div>
    </section>
  )
}