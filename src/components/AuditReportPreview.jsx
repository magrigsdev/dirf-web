import { illustrativeFindings } from '../data/hero.js'
import '../styles/audit-report-preview.css'

export default function AuditReportPreview() {
  return (
    <article className="audit-preview" aria-labelledby="audit-preview-title">
      <div className="audit-preview-heading">
        <h2 id="audit-preview-title">Rapport d’audit · Application web</h2>
        <span className="audit-preview-example">Exemple illustratif</span>
      </div>
      <ul className="audit-preview-findings">
        {illustrativeFindings.map(({ severity, level, title, correction }) => (
          <li key={level} className="audit-preview-finding">
            <span className={`audit-severity audit-severity-${level}`}>{severity}</span>
            <div>
              <h3>{title}</h3>
              <p>Correctif · {correction}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="audit-preview-footer">
        <div className="audit-preview-progress-label">
          <span id="audit-progress-label">Corrections suivies</span>
          <span>3 sur 4</span>
        </div>
        <progress aria-labelledby="audit-progress-label" max="4" value="3">3 sur 4</progress>
      </div>
    </article>
  )
}