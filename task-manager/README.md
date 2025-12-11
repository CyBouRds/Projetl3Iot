# Application de Gestion de Tâches (CRUD)

Application web de gestion de tâches développée avec React.js et json-server.

## Fonctionnalités

- ✅ **Créer** une nouvelle tâche avec titre, description et statut
  - Génération automatique de l'ID par json-server
  - Validation automatique des champs (titre obligatoire)
  - Rafraîchissement automatique de la liste après création
- ✅ **Lire** la liste de toutes les tâches
  - Chargement automatique au démarrage
  - Bouton de rafraîchissement manuel
  - Rafraîchissement automatique lors du retour sur la page
- ✅ **Modifier** une tâche existante
  - Chargement automatique des données de la tâche
  - Mise à jour automatique dans la base de données
- ✅ **Supprimer** une tâche
  - Confirmation avant suppression
  - Mise à jour automatique de la liste

## Technologies utilisées

- **Front-end**: React.js avec Vite
- **Routing**: React Router DOM
- **Back-end**: json-server
- **Styling**: CSS personnalisé

## Installation

1. Installer les dépendances :
```bash
npm install
```

## Démarrage

### Option 1 : Démarrer les deux serveurs en même temps (Recommandé)

Dans un seul terminal, exécutez :
```bash
npm run dev:all
```

Cette commande démarre automatiquement :
- Le serveur json-server sur `http://localhost:3001`
- L'application React sur `http://localhost:5173`

### Option 2 : Démarrer les serveurs séparément

#### 1. Démarrer le serveur json-server

Dans un terminal, exécutez :
```bash
npm run server
```

Le serveur API sera disponible sur `http://localhost:3001`

#### 2. Démarrer l'application React

Dans un autre terminal, exécutez :
```bash
npm run dev
```

L'application sera disponible sur `http://localhost:5173` (ou un autre port si 5173 est occupé)

## Structure de l'application

- **Page d'accueil (`/`)**: Liste de toutes les tâches
- **Page d'ajout (`/ajouter`)**: Formulaire pour créer une nouvelle tâche
- **Page de modification (`/modifier/:id`)**: Formulaire pour modifier une tâche existante

## API Endpoints

- `GET /tasks` - Récupère toutes les tâches
- `POST /task` - Crée une nouvelle tâche
- `PUT /task/:id` - Met à jour une tâche
- `DELETE /task/:id` - Supprime une tâche

## Structure des données

Chaque tâche contient :
- `id`: Identifiant unique
- `Titre`: Titre de la tâche (obligatoire)
- `Description`: Description de la tâche (optionnel)
- `Statut`: Statut de la tâche ("À faire", "En cours", "Terminé")

## Scripts disponibles

- `npm run dev:all` - **Démarre les deux serveurs en parallèle** (json-server + React)
- `npm run dev` - Démarre le serveur de développement Vite
- `npm start` - Alias pour `npm run dev`
- `npm run build` - Construit l'application pour la production
- `npm run preview` - Prévisualise la version de production
- `npm run server` - Démarre uniquement le serveur json-server
- `npm run lint` - Exécute ESLint
