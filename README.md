# Application de Gestion de Tâches (CRUD)

Projet de fin de module - Développement Front-end avec React.js

## 📋 Description

Application web de gestion de tâches développée avec React.js et json-server. Cette application permet de créer, lire, modifier et supprimer des tâches (CRUD complet).

## 🚀 Technologies utilisées

- **Front-end**: React.js avec Vite
- **Routing**: React Router DOM
- **Back-end**: json-server
- **Styling**: CSS personnalisé

## 📁 Structure du projet

```
ProjetL3IoT/
├── task-manager/          # Application principale
│   ├── src/               # Code source React
│   ├── public/            # Fichiers publics
│   ├── db.json            # Base de données json-server
│   ├── server.cjs         # Configuration serveur
│   └── README.md          # Documentation détaillée
└── README.md              # Ce fichier
```

## 🛠️ Installation

1. Cloner le dépôt :
```bash
git clone <url-du-depot>
cd ProjetL3IoT/task-manager
```

2. Installer les dépendances :
```bash
npm install
```

## 🎯 Démarrage

### Option 1 : Démarrer les deux serveurs en même temps (Recommandé)

```bash
npm run dev:all
```

### Option 2 : Démarrer les serveurs séparément

**Terminal 1** - Serveur json-server :
```bash
npm run server
```

**Terminal 2** - Application React :
```bash
npm start
```

L'application sera disponible sur `http://localhost:5173`

## ✨ Fonctionnalités

- ✅ **Créer** une nouvelle tâche avec titre, description et statut
- ✅ **Lire** la liste de toutes les tâches
- ✅ **Modifier** une tâche existante
- ✅ **Supprimer** une tâche
- ✅ Génération automatique des IDs par json-server
- ✅ Rafraîchissement automatique de la liste
- ✅ Validation des formulaires

## 📡 API Endpoints

- `GET /tasks` - Récupère toutes les tâches
- `POST /task` - Crée une nouvelle tâche
- `PUT /task/:id` - Met à jour une tâche
- `DELETE /task/:id` - Supprime une tâche

## 📝 Structure des données

Chaque tâche contient :
- `id`: Identifiant unique (généré automatiquement)
- `Titre`: Titre de la tâche (obligatoire)
- `Description`: Description de la tâche (optionnel)
- `Statut`: Statut de la tâche ("À faire", "En cours", "Terminé")

## 📚 Documentation

Pour plus de détails, consultez le [README.md](./task-manager/README.md) dans le dossier `task-manager`.

## 👤 Auteur

[Votre Nom et Prénom]

## 📄 Licence

Ce projet est réalisé dans le cadre d'un projet académique.

