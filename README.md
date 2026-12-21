# Maison & Matière

Vitrine React pour une agence immobilière et d’architecture intérieure. Le site
présente des biens, des projets d’aménagement et un formulaire de contact.

## Prérequis

- Node.js 20.19+ ou 22.12+
- npm

## Démarrer en local

```bash
npm install
npm run dev
```

Vite affiche l’adresse locale dans le terminal (généralement
`http://localhost:5173`).

## Vérifier et construire

```bash
npm run lint
npm run build
npm run preview
```

La version prête à publier est générée dans `dist/`.

## Organisation du code

```text
src/
  components/
    home/       Sections et cartes de la page d’accueil
    layout/     En-tête et pied de page
    ui/         Éléments partagés, comme les icônes
  data/         Exemples de biens et de projets
  hooks/        Logique réutilisable des filtres de recherche
  App.jsx       Composition des sections de la page
  App.css       Styles des composants
  index.css     Styles globaux et variables du thème
  main.jsx      Point d’entrée React
```

Les annonces et les projets affichés sont des données de démonstration définies
dans `src/data/`. Le formulaire de contact affiche actuellement une confirmation
dans le navigateur ; il doit être relié à un service d’envoi avant d’être utilisé
pour recevoir de vraies demandes.
