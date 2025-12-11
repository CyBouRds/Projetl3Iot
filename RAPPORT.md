# RAPPORT DE PROJET
## Application de Gestion de Tâches (CRUD)

---

### PAGE DE GARDE

**Titre du projet :** Application de Gestion de Tâches (CRUD)

**Nom et Prénom :** [À compléter avec votre nom complet]

**Lien du projet sur GitHub :** https://github.com/CyBouRds/Projetl3Iot

**Date :** Décembre 2025

**Module :** Développement Front-end - Projet de Fin de Module S1 2025/2026

---

## TABLE DES MATIÈRES

1. [Introduction](#introduction)
2. [Architecture du Projet](#architecture-du-projet)
3. [Fonctionnalités Principales](#fonctionnalités-principales)
   - [Page d'accueil - Liste des tâches](#1-page-daccueil---liste-des-tâches)
   - [Création d'une nouvelle tâche](#2-création-dune-nouvelle-tâche)
   - [Modification d'une tâche](#3-modification-dune-tâche)
   - [Suppression d'une tâche](#4-suppression-dune-tâche)
4. [Technologies Utilisées](#technologies-utilisées)
5. [Structure de l'API](#structure-de-lapi)
6. [Conclusion](#conclusion)

---

## INTRODUCTION

Ce projet consiste en le développement d'une application web de gestion de tâches permettant d'effectuer des opérations CRUD (Create, Read, Update, Delete) complètes. L'application a été développée en utilisant React.js pour le front-end et json-server pour simuler une API RESTful.

L'objectif principal était de mettre en pratique les concepts de développement front-end avec React, notamment la gestion d'état, le routage, et les appels API.

---

## ARCHITECTURE DU PROJET

### Front-end
- **Framework :** React.js avec Vite
- **Routing :** React Router DOM
- **Styling :** CSS personnalisé
- **Gestion d'état :** React Hooks (useState, useEffect)

### Back-end
- **Serveur :** json-server
- **Base de données :** db.json (fichier JSON)
- **Port :** 3001

### Structure des fichiers
```
task-manager/
├── src/
│   ├── App.jsx          # Composant principal avec routes
│   ├── App.css          # Styles de l'application
│   ├── main.jsx         # Point d'entrée React
│   └── index.css        # Styles globaux
├── public/              # Fichiers statiques
├── db.json              # Base de données JSON
├── server.cjs           # Configuration json-server
└── package.json         # Dépendances du projet
```

---

## FONCTIONNALITÉS PRINCIPALES

### 1. Page d'accueil - Liste des tâches

**Route :** `/`

**Description :** 
La page d'accueil affiche toutes les tâches existantes dans une liste organisée. Chaque carte de tâche présente :
- Le titre de la tâche
- Le statut (À faire, En cours, Terminé) avec un code couleur
- La description (si disponible)
- Deux boutons d'action : "Modifier" et "Supprimer"

**Fonctionnalités :**
- Chargement automatique des tâches au démarrage
- Bouton de rafraîchissement manuel
- Affichage d'un message si aucune tâche n'existe
- Gestion des erreurs de connexion au serveur

**Capture d'écran :**
*[Insérer ici la capture d'écran de la page d'accueil avec la liste des tâches]*

**Description de la capture :**
Cette capture montre la page d'accueil avec plusieurs tâches affichées. On peut voir les différentes tâches avec leurs statuts colorés (rouge pour "À faire", jaune pour "En cours", vert pour "Terminé"). Chaque carte contient les boutons "Modifier" et "Supprimer" pour les actions CRUD.

---

### 2. Création d'une nouvelle tâche

**Route :** `/ajouter`

**Description :**
Cette page permet de créer une nouvelle tâche via un formulaire. Le formulaire contient trois champs :
- **Titre** (obligatoire) : Champ texte pour le titre de la tâche
- **Description** (optionnelle) : Zone de texte pour les détails
- **Statut** : Liste déroulante avec trois options (À faire, En cours, Terminé)

**Fonctionnalités :**
- Validation du champ titre (obligatoire)
- Génération automatique de l'ID par json-server
- Redirection automatique vers la liste après création
- Messages d'erreur en cas de problème

**Capture d'écran :**
*[Insérer ici la capture d'écran du formulaire de création]*

**Description de la capture :**
Cette capture montre le formulaire de création de tâche. Le formulaire est bien structuré avec les trois champs (Titre, Description, Statut). Le bouton "Créer" est visible en bas du formulaire. Le design est moderne avec des bordures arrondies et des couleurs cohérentes.

**Capture d'écran après création :**
*[Insérer ici la capture d'écran montrant la nouvelle tâche dans la liste]*

**Description de la capture :**
Cette capture montre la liste des tâches après avoir créé une nouvelle tâche. La nouvelle tâche apparaît dans la liste avec toutes ses informations. On peut voir que l'ID a été généré automatiquement par le serveur.

---

### 3. Modification d'une tâche

**Route :** `/modifier/:id`

**Description :**
Cette page permet de modifier une tâche existante. Le formulaire est pré-rempli avec les données actuelles de la tâche. L'utilisateur peut modifier n'importe quel champ et sauvegarder les changements.

**Fonctionnalités :**
- Chargement automatique des données de la tâche
- Formulaire pré-rempli avec les valeurs actuelles
- Mise à jour via l'API PUT
- Gestion de la navigation entre différentes tâches
- Redirection vers la liste après modification

**Capture d'écran - Formulaire de modification :**
*[Insérer ici la capture d'écran du formulaire pré-rempli]*

**Description de la capture :**
Cette capture montre le formulaire de modification avec les champs pré-remplis avec les données de la tâche sélectionnée. Le titre, la description et le statut sont déjà remplis. Le bouton "Mettre à jour" remplace le bouton "Créer".

**Capture d'écran - Après modification :**
*[Insérer ici la capture d'écran montrant la tâche modifiée dans la liste]*

**Description de la capture :**
Cette capture montre la liste des tâches après modification. La tâche modifiée apparaît avec ses nouvelles valeurs. Par exemple, si le statut a été changé de "À faire" à "En cours", on peut voir le changement de couleur du badge de statut.

---

### 4. Suppression d'une tâche

**Route :** `/` (action sur la page d'accueil)

**Description :**
La suppression d'une tâche se fait directement depuis la page d'accueil. Un clic sur le bouton "Supprimer" déclenche une confirmation avant de supprimer définitivement la tâche.

**Fonctionnalités :**
- Confirmation avant suppression (dialogue de confirmation)
- Suppression via l'API DELETE
- Mise à jour automatique de la liste après suppression
- Gestion des erreurs

**Capture d'écran - Dialogue de confirmation :**
*[Insérer ici la capture d'écran du dialogue de confirmation]*

**Description de la capture :**
Cette capture montre le dialogue de confirmation qui apparaît lorsqu'un utilisateur clique sur le bouton "Supprimer". Le message demande confirmation avant de procéder à la suppression définitive.

**Capture d'écran - Après suppression :**
*[Insérer ici la capture d'écran de la liste après suppression]*

**Description de la capture :**
Cette capture montre la liste des tâches après la suppression. La tâche supprimée n'apparaît plus dans la liste. La liste se met à jour automatiquement sans nécessiter de rafraîchissement manuel de la page.

---

## TECHNOLOGIES UTILISÉES

### Front-end
- **React.js 19.2.0** : Bibliothèque JavaScript pour construire l'interface utilisateur
- **React Router DOM 7.9.6** : Gestion du routage côté client
- **Vite 7.2.4** : Outil de build et serveur de développement
- **CSS3** : Styles personnalisés pour l'interface

### Back-end
- **json-server 0.17.4** : Serveur REST API simulé
- **Node.js** : Environnement d'exécution

### Outils de développement
- **ESLint** : Linter pour la qualité du code
- **Concurrently** : Exécution parallèle des serveurs

---

## STRUCTURE DE L'API

### Endpoints disponibles

#### GET /tasks
Récupère toutes les tâches de la base de données.

**Réponse :**
```json
[
  {
    "id": "1",
    "Titre": "Préparer le rapport",
    "Description": "Écrire le rapport PDF",
    "Statut": "En cours"
  }
]
```

#### POST /task
Crée une nouvelle tâche. L'ID est généré automatiquement par json-server.

**Corps de la requête :**
```json
{
  "Titre": "Nouvelle tâche",
  "Description": "Description optionnelle",
  "Statut": "À faire"
}
```

#### PUT /task/:id
Met à jour une tâche existante.

**Corps de la requête :**
```json
{
  "Titre": "Titre modifié",
  "Description": "Description modifiée",
  "Statut": "Terminé"
}
```

#### DELETE /task/:id
Supprime une tâche de la base de données.

---

## STRUCTURE DES DONNÉES

Chaque tâche dans la base de données contient les propriétés suivantes :

- **id** : Identifiant unique (généré automatiquement par json-server)
- **Titre** : Titre de la tâche (obligatoire, string)
- **Description** : Description détaillée de la tâche (optionnel, string)
- **Statut** : Statut de la tâche (string, valeurs possibles : "À faire", "En cours", "Terminé")

**Exemple de tâche :**
```json
{
  "id": "1",
  "Titre": "Réviser le module React",
  "Description": "Relire les notions de composants et hooks",
  "Statut": "À faire"
}
```

---

## FONCTIONNALITÉS TECHNIQUES AVANCÉES

### Gestion automatique des IDs
- Les IDs sont générés automatiquement par json-server lors de la création
- Pas besoin de spécifier l'ID lors de la création d'une nouvelle tâche

### Rafraîchissement automatique
- La liste des tâches se rafraîchit automatiquement après chaque opération CRUD
- Bouton de rafraîchissement manuel disponible
- Rafraîchissement automatique lors du retour sur la page

### Gestion des erreurs
- Messages d'erreur clairs et informatifs
- Détection automatique des problèmes de connexion au serveur
- Gestion gracieuse des erreurs HTTP

### Navigation intelligente
- Chargement automatique des données lors de la navigation directe vers une URL
- Utilisation optimisée de `location.state` pour éviter les requêtes inutiles
- Gestion correcte de la navigation entre différentes pages d'édition

---

## INSTALLATION ET DÉMARRAGE

### Prérequis
- Node.js (version 14 ou supérieure)
- npm (gestionnaire de paquets)

### Installation
```bash
cd task-manager
npm install
```

### Démarrage
```bash
# Démarrer les deux serveurs en parallèle
npm run dev:all

# Ou séparément :
npm run server  # Terminal 1 - Serveur json-server
npm start       # Terminal 2 - Application React
```

L'application sera accessible sur `http://localhost:5173`

---

## CONCLUSION

Ce projet a permis de mettre en pratique les concepts fondamentaux du développement front-end avec React.js. L'application implémente avec succès toutes les fonctionnalités CRUD demandées :

✅ **Create** : Création de nouvelles tâches avec validation
✅ **Read** : Affichage de la liste complète des tâches
✅ **Update** : Modification des tâches existantes
✅ **Delete** : Suppression des tâches avec confirmation

L'application est fonctionnelle, bien structurée, et respecte les spécifications techniques demandées. Le code est organisé, commenté, et suit les bonnes pratiques de développement React.

**Lien du projet :** https://github.com/CyBouRds/Projetl3Iot

---

*Rapport généré le : [Date]*
*Version : 1.0*

