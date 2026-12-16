export const services = [
  { id: 'qualite', title: 'Qualité', reference: 'QA', description: 'Vérifier les parcours clés, les cas limites et les régressions.' },
  { id: 'securite', title: 'Sécurité', reference: 'OWASP', description: 'Examiner les contrôles de protection et hiérarchiser les risques constatés.' },
  { id: 'accessibilite', title: 'Accessibilité', reference: 'WCAG / RGAA', description: 'Examiner la navigation au clavier, les libellés, les contrastes et les parcours avec les technologies d’assistance.' },
  { id: 'performance', title: 'Performance', reference: 'ISO/IEC 25010', description: 'Mesurer la vitesse d’affichage, la stabilité visuelle et la réactivité des parcours.' },
  { id: 'conformite', title: 'Conformité', reference: 'EAA / RGPD', description: 'Recenser les exigences pertinentes et signaler les points à faire valider.' },
]

export const securityExpertises = [
  {
    id: 'audit',
    title: 'Audit de sécurité',
    description: 'Évaluez votre niveau de sécurité, identifiez vos vulnérabilités et vos axes d’amélioration.',
  },
  {
    id: 'pentest',
    title: 'Tests d’intrusion',
    description: 'Simulez des attaques contrôlées pour détecter les failles exploitables, dans un cadre autorisé.',
  },
  {
    id: 'suivi',
    title: 'Suivi des corrections',
    description: 'Priorisez les actions, suivez leur mise en œuvre et mesurez la réduction des risques.',
  },
]