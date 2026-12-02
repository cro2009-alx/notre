# Notre Dame de la Patience

Site complet : accueil, formations, galerie, vie scolaire, présentation de l’école et contacts.

## Ouvrir dans VS Code

Décompresser le ZIP puis ouvrir son dossier dans VS Code. Installer Node.js 22 LTS et Bun (https://bun.sh).

```sh
bun install --frozen-lockfile
bun run dev
```

Ouvrir l’adresse affichée dans le terminal. Les neuf contacts et le formulaire WhatsApp sont inclus. Aucun compte ni clé privée n’est requis. Le formulaire ouvre WhatsApp ; il ne stocke pas les inscriptions.

## Vercel

Importer le dossier dans un dépôt GitHub puis importer ce dépôt dans Vercel. Choisir le dossier du projet comme racine et Node.js 22.x. Le fichier `vercel.json` définit l’installation et la compilation ; le préréglage Nitro `vercel` produit automatiquement les fonctions et les fichiers statiques nécessaires. Ne pas sélectionner une sortie `dist` ni ajouter de redirection globale : les pages utilisent le rendu TanStack Start.

La configuration est fournie, mais la mise en ligne sur votre compte Vercel reste à effectuer. Dans le ZIP, toutes les photos sont incluses dans `public/media` et leurs références sont locales, afin de conserver l’apparence sur Vercel. Les polices Google nécessitent une connexion Internet.

## Tests

```sh
bun run test -- --maxWorkers=2
```

React 19 · TanStack Start · TypeScript · Tailwind CSS 4.
