# Olympic Games — Refactoring Angular

[![CI](https://github.com/Thierno-224/Refactoring-and-developement-angular/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Thierno-224/Refactoring-and-developement-angular/actions/workflows/ci.yml)

Projet OpenClassrooms : refactoring et développement d'une application Angular 18, avec séparation des responsabilités, visualisation de données et automatisation de la validation. Le workflow utilise Node.js 22.

L'application permet de consulter les médailles obtenues par différents pays aux Jeux Olympiques et d'accéder au détail de leurs participations.

## Installation

Installer les dépendances :

```bash
npm ci
```

## Serveur de développement

Lancer :

```bash
npm start
```

Puis accéder à l'application sur `http://localhost:4200/`.

L'application se recharge automatiquement lorsque les fichiers sources sont modifiés.

## Build

Lancer :

```bash
npm run build
```

Les fichiers générés sont disponibles dans le dossier `dist/`.

## Architecture

Le projet est organisé de manière à séparer les différentes responsabilités :

- `components/` : contient les composants réutilisables.
- `pages/` : contient les pages utilisées par le système de routing.
- `services/` : contient la logique d'accès aux données.
- `models/` : contient les interfaces TypeScript représentant les données.

Une description plus détaillée est disponible dans `ARCHITECTURE.md`.

## Choix techniques

L'accès aux données est centralisé dans `DataService`.

Les données sont typées avec des interfaces TypeScript afin d'éviter l'utilisation de `any`.

Les graphiques sont gérés avec Chart.js et séparés dans des composants réutilisables.

Les pays sont triés par ordre alphabétique afin de conserver un affichage cohérent entre les différentes pages.

## Tests et validation continue

Avec Node.js 22 et Chrome ou Chromium :

```bash
npm run lint
./run-tests.sh
npm run build
```

Le [workflow GitHub Actions](.github/workflows/ci.yml) automatise ces étapes sur les push et pull requests vers main. Le script génère un rapport de couverture local.

## Démarrage avec Docker

```bash
docker compose up -d --build
```

L'application est disponible à l'adresse http://127.0.0.1:4200. Arrêt : `docker compose down`.

Le [Dockerfile](Dockerfile) sépare le build Node.js et le service NGINX. Pour les choix architecturaux, consulter [ARCHITECTURE.md](ARCHITECTURE.md).
