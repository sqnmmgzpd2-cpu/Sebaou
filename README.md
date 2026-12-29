# Carte Le Sebaou

Appli d'une seule page pour modifier et imprimer les cartes du restaurant Le Sebaou.

- `public/index.html` : toute l'appli (styles, police, décors et programme compris). Elle marche aussi sans Internet, ouverte directement sur un PC.
- `public/_headers` : réglages pour Cloudflare (toujours la dernière version, pas de référencement).

- `public/manifest.webmanifest`, `public/sw.js`, `public/icone-*.png` : installation sur le PC et ouverture sans Internet.

## Principes

- Trois cartes, imprimées séparément : boissons et desserts, vins, repas.
- Carte figée par défaut : « Modifier », puis « Terminer ».
- Peu de boutons : l'appli doit rester simple.
- Pas de base de données : les prix et l'historique restent dans le navigateur du PC. La copie de secours est dans « Historique », puis « Réglages ».

## Mise en ligne

Le projet Cloudflare « sebaou » est relié à ce dépôt : chaque envoi sur `main` met le site à jour (`npx wrangler deploy`, réglé par `wrangler.jsonc`). Seul le dossier `public` est mis en ligne.
