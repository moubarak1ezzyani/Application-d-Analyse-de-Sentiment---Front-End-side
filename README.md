# 💻 Sentiment-SaaS-Dashboard

![Next.js](https://img.shields.io/badge/Framework-Next.js-black)
![React](https://img.shields.io/badge/Library-React-blue)
![Docker](https://img.shields.io/badge/DevOps-Docker-2496ED)

## 🔗 Lien vers le Backend
Ce dashboard consomme l'API d'intelligence artificielle disponible ici :  
👉 **[Sentiment-AI-API](https://github.com/moubarak1ezzyani/Application-d-Analyse-de-Sentiment---Back-End.git)** 

## 📄 Présentation
Interface utilisateur moderne pour le service d'analyse de sentiment. Elle permet aux utilisateurs de s'authentifier et d'interagir avec le modèle d'IA de manière ergonomique.

L'application gère le cycle de vie du token JWT (stockage, expiration) et l'affichage des résultats de l'analyse en temps réel.

## ✨ Fonctionnalités Clés

### 1. Authentification (Login & Signup)
* Formulaires sécurisés pour l'inscription et la connexion.
* Gestion des erreurs (mauvais mot de passe, utilisateur inconnu).
* Stockage sécurisé du JWT dans le `localStorage` ou les `cookies`.

### 2. Dashboard d'Analyse
* **Zone de saisie** : Champ texte large pour coller des avis clients ou des commentaires.
* **Visualisation** : Affichage dynamique du résultat (Score de 1 à 5 étoiles) et de l'émotion détectée.
* **Feedback visuel** : Indicateurs de chargement (Loading spinners) pendant l'appel à l'API.

## 📂 Structure (Vue d'ensemble)
```bash
├── components/       # Composants réutilisables (Navbar, Forms...)
├── pages/
│   ├── index.js      # Page d'accueil / Login
│   ├── signup.js     # Page d'inscription
│   └── dashboard.js  # Page principale (Zone de texte protégée)
├── styles/           # Fichiers CSS / Tailwind
├── Dockerfile        # Configuration pour la conteneurisation
└── package.json      # Dépendances Node.js

```

## 🚀 Installation et Démarrage

### 1. Installation

```bash
npm install
# ou
yarn install

```

### 2. Configuration

Assurez-vous que le Backend tourne sur le port `8000`.
Si nécessaire, configurez l'URL de l'API dans un fichier `.env.local` :

```env
NEXT_PUBLIC_API_URL=[http://127.0.0.1:8000](http://127.0.0.1:8000)

```

### 3. Lancer en local

```bash
npm run dev

```

Ouvrez `http://localhost:3000` dans votre navigateur.

## 🐳 Docker (Déploiement)

Pour construire l'image de production :

```bash
docker build -t sentiment-frontend .
docker run -p 3000:3000 sentiment-frontend

```

```

```