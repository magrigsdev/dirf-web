import logo from '../assets/logos/dirf_logo.PNG'
import '../styles/brand-logo.css'

export default function BrandLogo() {
  return (
    <span className="brand-logo">
      <img src={logo} alt="DIRF" width="1774" height="887" />
    </span>
  )
}