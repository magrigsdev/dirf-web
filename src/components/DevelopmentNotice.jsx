import { useRef } from 'react'
import { Construction, X } from 'lucide-react'
import BrandLogo from './BrandLogo.jsx'
import '../styles/development-notice.css'

export default function DevelopmentNotice() {
  const dialogRef = useRef(null)

  function closeOnBackdrop(event) {
    if (event.target !== event.currentTarget) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const outside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom
    if (outside) dialogRef.current.close()
  }

  return (
    <>
      <button type="button" className="btn btn-primary" onClick={() => dialogRef.current.showModal()}>
        Télécharger ma demande
      </button>
      <dialog
        ref={dialogRef}
        className="development-notice"
        aria-labelledby="development-notice-title"
        aria-describedby="development-notice-description"
        onClick={closeOnBackdrop}
      >
        <div className="development-notice-top">
          <BrandLogo />
          <button type="button" className="development-notice-close" aria-label="Fermer la fenêtre" onClick={() => dialogRef.current.close()} autoFocus>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="development-notice-icon"><Construction size={28} aria-hidden="true" /></div>
        <h2 id="development-notice-title">Une fonctionnalité en préparation</h2>
        <p id="development-notice-description">
          Le téléchargement de votre demande d’audit est en cours de développement.
          Vous pouvez contacter notre équipe pour préparer votre audit.
        </p>
        <div className="development-notice-actions">
          <a className="btn btn-primary" href="mailto:contact@dirf.fr">Contacter DIRF</a>
          <button type="button" className="btn btn-secondary" onClick={() => dialogRef.current.close()}>J’ai compris</button>
        </div>
      </dialog>
    </>
  )
}