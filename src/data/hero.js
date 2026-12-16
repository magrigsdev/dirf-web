export const hero = {
  description: 'Évaluez la sécurité de vos applications selon les référentiels OWASP et obtenez un plan de correction priorisé, dans un cadre autorisé et documenté.',
  actions: [
    { label: 'Demander un audit', href: '#contact', variant: 'primary' },
    { label: 'Voir la méthode', href: '#methodologie', variant: 'secondary' },
  ],
}

export const illustrativeFindings = [
  {
    severity: 'Critique',
    level: 'critical',
    title: 'Injection SQL dans la recherche',
    correction: 'Requêtes paramétrées',
  },
  {
    severity: 'Élevée',
    level: 'high',
    title: 'Contrôle d’accès défaillant sur /admin',
    correction: 'Vérification des rôles côté serveur',
  },
  {
    severity: 'Moyenne',
    level: 'medium',
    title: 'En-têtes de sécurité manquants',
    correction: 'CSP, HSTS, X-Content-Type-Options',
  },
  {
    severity: 'Faible',
    level: 'low',
    title: 'Politique de mot de passe trop permissive',
    correction: 'Longueur minimale et contrôle des fuites',
  },
]