import { methodology } from '../data/methodology.js'
import '../styles/methodology.css'

export default function Methodology() {
  return (
    <section id="methodologie" className="methodology" aria-labelledby="methodology-title">
      <div className="container">
        <h2 id="methodology-title">De l’évaluation à la correction</h2>
        <ol className="methodology-steps">
          {methodology.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}