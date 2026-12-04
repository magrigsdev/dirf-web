import { methodology } from '../data/methodology.js'

export default function Methodology() {
  return (
    <section id="methodologie" className="section-tint" aria-labelledby="methodology-title">
      <div className="container">
        <h2 id="methodology-title">Notre méthodologie</h2>
        <ol className="section-grid method-steps">
          {methodology.map(({ title, description }) => (
            <li className="section-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
