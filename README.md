# DIRF Web

Site vitrine en français dédié aux prestations d’audit web de DIRF.

## Démarrage

Utiliser Node.js 22.12 ou supérieur dans la série 22, ou une version LTS plus récente.

```sh
npm ci
npm run dev
```

Ouvrir l’URL locale affichée par Vite.

## Vérification

```sh
npm run lint
node --test tests/home.test.js
npm run build
npm run preview
```

Les tests couvrent les ancres, le menu, les prestations et les champs obligatoires. Dans le navigateur, vérifier aussi la fermeture du menu avec Échap et le téléchargement d’un brief depuis le formulaire. Le build statique est disponible dans `dist/`.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `src/components/` | Page d’accueil et composants réutilisables |
| `src/sections/` | Accueil, prestations, méthodologie, à propos et contact |
| `src/data/` | Navigation, textes, expertises et étapes d’audit |
| `src/styles/` | Variables et styles globaux ou spécifiques aux composants |
| `tests/` | Tests de rendu et de navigation |
| `output/pdf/` | Guide de préparation à l’entretien |

Le formulaire génère le brief dans le navigateur. Le visiteur transmet le fichier téléchargé à son interlocuteur.
