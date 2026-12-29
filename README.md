# Carte Le Sebaou

Appli d'une seule page pour modifier et imprimer les cartes du restaurant Le Sebaou.

- `index.html` : toute l'appli (styles, police, décors et programme compris). Elle marche aussi sans Internet, ouverte directement sur un PC.
- `_headers` : réglages pour Cloudflare Pages (toujours la dernière version, pas de référencement).

## Principes

- Trois cartes, imprimées séparément : boissons et desserts, vins, repas.
- Carte figée par défaut : « Modifier », puis « Terminer ».
- Peu de boutons : l'appli doit rester simple.
- Pas de base de données : les prix et l'historique restent dans le navigateur du PC. La copie de secours est dans « Historique », puis « Réglages ».

## Cloudflare Pages

Aucune compilation : commande de build vide, dossier de sortie `/`.
