import '../styles/reference-methods.css'

const references = ['OWASP WSTG', 'NIST SP 800-115', 'ISO/IEC 27001', 'Notation CVSS']

export default function ReferenceMethods() {
  return (
    <aside className="reference-methods" aria-labelledby="reference-methods-title">
      <div className="container reference-methods-content">
        <h2 id="reference-methods-title">Méthodes de référence</h2>
        <ul>
          {references.map((reference) => <li key={reference}>{reference}</li>)}
        </ul>
      </div>
    </aside>
  )
}