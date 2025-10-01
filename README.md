# SoloLevelingSystem

Un système de gestion de projet basé sur un jeu de rôle, permettant aux utilisateurs de s'inscrire, se connecter et gérer leur progression à travers un système de niveaux. Ce projet est construit avec un backend Node.js, une base de données MongoDB, un frontend Angular et un serveur Nginx pour la gestion des requêtes HTTP.

## Table des matières
- [Aperçu du projet](#aperçu-du-projet)
- [Technologies utilisées](#technologies-utilisées)
- [Installation et démarrage](#installation-et-démarrage)
  - [Environnement de développement](#environnement-de-développement)
  - [Environnement de production](#environnement-de-production)
- [Structure du projet](#structure-du-projet)
- [Commandes](#commandes)
- [Contributions](#contributions)

## Aperçu du projet

Le projet SoloLevelingSystem permet aux utilisateurs de suivre et améliorer leurs compétences dans un environnement inspiré des jeux de rôle. Les utilisateurs peuvent s'inscrire, se connecter et gérer leur progression via un système de niveaux. Ce projet utilise une architecture avec un backend RESTful basé sur Express.js et une interface utilisateur construite avec Angular.

## Technologies utilisées

- **Backend** : Node.js, Express.js, JWT (pour l'authentification), MongoDB
- **Frontend** : Angular 18.2.0 ou supérieure, TypeScript, RxJS
- **Base de données** : MongoDB
- **Cache** : Redis
- **Serveur** : Nginx pour servir le frontend
- **Docker** : Pour la conteneurisation du projet

## Installation et démarrage

### Environnement de développement

1. Clonez ce projet sur votre machine locale :
   ```
   git clone https://github.com/oussamaradouche/soloLevelingSystem
   cd soloLevelingSystem
   ```


2. (Obsolète : Ne sert que si on veut seulement installer les dépendances, inclus à présent dans les scripts de lancement build.sh) 
    Installez les dépendances pour le backend et le frontend:
    - Manuellement:
    ``` 
        cd backend
        npm install
        cd ../frontend
        npm install
    ```
    
    - Automatiquement:
    ```
        chmod +x install-dependencies.sh
        ./install-dependencies.sh
    ```


3. Construire les fichiers distants 
Lancer le script de build:
Si c'est la première fois que vous utilisez le script, veillez à lui donner les droits d'éxécution :
``` 
    chmod +x build.sh \ 
```

Pour lancer le script
```
    ./build.sh    
``` 

Ajouter les dépendances de développement: 
``` npm install --save-dev @types/body-parser @types/bonjour @types/cookie @types/eslint @types/eslint-scope @types/estree @types/express @types/express-serve-static-core @types/http-errors @types/http-proxy @types/jasmine @types/json-schema @types/mime @types/node @types/node-forge @types/qs @types/send @types/serve-index @types/serve-static @types/sockjs @types/ws ```

Manuellement, cela revient à faire:
```
cd backend
npm run build 
cd ../frontend
npm run build
```

4. Lancer les services en mode développement avec Docker Compose :
     ``` docker-compose -f docker-compose.dev.yml up --build```
    

5. Accédez à l'application via :
    - Frontend : http://localhost:4200
    - Backend : http://localhost:3000

### Environnement de production

1. Construisez l'application pour la production :
Lancer le script de build:
Si c'est la première fois que vous utilisez le script, veillez à lui donner les droits d'éxécution :
``` 
    chmod +x build.sh \ 
```

Pour lancer le script
```
    ./build.sh    
``` 

Manuellement, cela revient à faire:
``` 
cd backend
npm run build 
cd frontend
npm run build --prod 
```

2. Lancer les services en mode production avec Docker Compose :
``` docker-compose -f docker-compose.yml up --build ```
ou 
``` docker-compose up --build ```


3. Accédez à l'application via :
    - Frontend : http://localhost:4200
    - Backend : http://localhost:3000
    - Swagger API : http://localhost:3000/api-docs/ (Disponible seulement en environnement de développement) 


### Scripts de lancement 

- Build -- Installe les dépendances et build : 
    ``` 
    chmod +x build.sh \
    ./build.sh    
    ```

- Lancer en développement -- Arrête les containers existants, réinstalle les dépendances et relance les containers en mode développement : 
    ```
    chmod +x run-dev.sh \
    ./run-dev.sh    
    ```

- Lancer en production -- Arrête les containers existants, réinstalle les dépendances et relance les containers en mode production :
    ``` 
    chmod +x run-prod.sh \
    ./run-prod.sh  
    ```

## Commandes
Commandes permettant de lancer le backend/le frontend. Celles-ci sont exécutées lors du déploiement Docker.

### Backend
- Démarrer le backend en mode développement :
``` npm run dev ```

- Démarrer le backend en mode production :
``` npm start ```

### Frontend
- Démarrer le frontend en mode développement :
``` npm start ```

- Construire le frontend pour la production :
``` npm run build --prod ```


