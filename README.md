# Site Eveyens

Site vitrine Eveyens : coaching, facilitation et intelligence collective. Il présente trois offres : CODIR multisite, femmes et leadership, intelligence artificielle et Evyia.

## Démarrer

Prérequis : Node.js et npm.

```bash
npm install
npm run dev
```

Le serveur de développement affiche son adresse locale dans le terminal.

## Vérifier le projet

```bash
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm run build
npm run preview
```

Le site est une application React et TypeScript construite avec Vite. Le dossier `dist/` contient le résultat de la compilation. Le fichier `public/_redirects` configure le retour vers l’application pour les routes côté navigateur sur les hébergements compatibles.

## Organisation

- `src/pages/` : accueil, pages d’offres, références, présentation, contact et confidentialité.
- `src/components/` : navigation, pied de page, panneaux d’offres, animation d’accueil et parcours interactifs.
- `src/index.css` : styles communs et propres aux pages.
- `src/legacy/` : anciennes pages et leurs composants, conservés hors des routes actives.
- `public/image/` et `public/video/` : médias utilisés par le site.
- `DESIGN.md` et `PRODUCT.md` : repères visuels et contexte du site.

Les anciennes adresses du diagnostic des temps collectifs redirigent vers l’accueil. Les anciennes pages Services et Approche sont conservées dans `src/legacy/`, mais ne sont pas accessibles comme pages indépendantes.

## Contact et parcours interactifs

Le formulaire de contact prépare un message dans la messagerie du visiteur ; il ne l’envoie pas automatiquement. Le bouton de demande d’audit IA préremplit le sujet et le message.

Les trois parcours interactifs des offres sont des **prototypes côté interface** : ils affichent un aperçu personnalisé mais ne collectent pas les coordonnées et n’envoient aucun e-mail. Leur mise en service nécessite un circuit d’envoi et de traitement à définir.

Les variables locales et la documentation interne du dossier `n8n/` sont exclues de Git. Le contenu de ce dossier est conservé localement et n’est pas requis pour compiler le site.
