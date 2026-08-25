# PGS — Power & Gas Storage SA

Refonte du site vitrine de PGS, opérateur multiénergie basé à Lomé (Togo) :
importation, stockage et distribution de propane/butane, et développement de
projets solaires et hydroélectriques.

## Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) — navigation multi-pages
- [Tailwind CSS v4](https://tailwindcss.com) — design system utilitaire
- [Framer Motion](https://motion.dev) — animations et transitions
- [Lucide](https://lucide.dev) — icônes SVG

## Pages

- `/` — Accueil (hero, services, chiffres clés, valeurs)
- `/a-propos` — Mission, vision, historique, gouvernance
- `/nos-energies` — Détail Propane & Butane, Solaire, Hydroélectrique
- `/bon-plan` — Appels d'offres et actualités
- `/carriere` — Culture, avantages, processus de recrutement
- `/contact` — Formulaire de contact et coordonnées

## Démarrer

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Contenu à finaliser avant mise en production

- `src/data/site.ts` : téléphone, adresse postale complète, noms de la
  direction (actuellement des intitulés de poste génériques).
- `src/pages/Contact.tsx` : le formulaire simule l'envoi côté client — à
  brancher sur un vrai service (API interne, Formspree, EmailJS, etc.).
- `src/data/images.ts` : photos éditoriales Unsplash utilisées à titre
  d'illustration — à remplacer par des photos réelles des installations PGS.
