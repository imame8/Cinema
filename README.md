# Cinéma — démo publique sans secrets

Adaptation du projet local **Cinéma** d'Imam, retrouvée le 9 décembre 2026. L'original utilise Vite et OMDb ; cette édition conserve ses pages et son CSS et remplace l'accès OMDb par un catalogue fictif de 24 films. Les corrections et les données de démonstration ont été réalisées avec assistance IA.

## Fonctionnalités

- Sélection de films, recherche insensible aux accents, pagination, fiches détaillées et page 404.
- Catalogue et affiche générique originaux pour la démo ; aucun poster ni synopsis tiers.
- Pages statiques, navigation relative compatible avec un sous-dossier GitHub Pages.
- Aucune clé API, aucun achat, aucune connexion à un service externe et aucune réservation.

## Lancer et vérifier

Node.js récent suffit, sans installation de dépendances :

```sh
npm start
npm test
npm run build
```

Ouvrir http://127.0.0.1:4174. La commande de construction copie les fichiers publiables dans `dist/`. Le dossier du projet peut aussi être servi directement.

## Confidentialité

Cette édition ne contient ni `.env.local`, ni `.git`, ni dépendance, ni ancien `dist/`. Elle ne charge aucune variable d'environnement et n'inclut aucun appel OMDb. Dans l'original Vite, toute variable préfixée par `VITE_` intégrée au navigateur est visible dans les fichiers livrés : un fichier `.env` ignoré par Git ne suffit pas à garder une clé secrète en production. Une future intégration OMDb nécessiterait un serveur intermédiaire protégé ; aucune n'est activée ici.

## Origine et autorisations

Le dépôt d'origine reste `imam-08/Cinema` et n'a pas été modifié. Les journaux Git locaux consultés attribuent les modifications à `imame`. Aucun fichier de licence ou accord scolaire n'a été retrouvé dans la copie source. Cette édition ne crée aucune licence sur le travail préexistant : son détenteur doit respecter les éventuelles règles de publication de son établissement et les droits des contributeurs. Le catalogue et l'affiche de démo ont été créés pour cette adaptation, et non récupérés d'OMDb.

Cette démo présente l'interface et ses interactions ; elle ne prétend pas effectuer de recherche réelle dans une base de films.
