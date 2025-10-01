#!/bin/bash

# Couleurs pour les messages
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # Pas de couleur

# Arrêter et supprimer les conteneurs existants s'ils tournent déjà
echo "Stopping and removing existing containers..."
docker-compose down

# Fonction pour vérifier si une commande a échoué
check_command() {
    if [ $? -ne 0 ]; then
        echo -e "${RED}Erreur lors de l'installation des dépendances dans $1.${NC}"
        exit 1
    fi
}

# Installation des dépendances backend
echo -e "${GREEN}Installation des dépendances backend...${NC}"
cd backend || { echo -e "${RED}Le dossier 'backend' est introuvable.${NC}"; exit 1; }
npm install
check_command "backend"
cd ..

# Installation des dépendances frontend
echo -e "${GREEN}Installation des dépendances frontend...${NC}"
cd frontend || { echo -e "${RED}Le dossier 'frontend' est introuvable.${NC}"; exit 1; }
npm install
check_command "frontend"
cd ..

# Message de fin
echo -e "${GREEN}Installation des dépendances terminée avec succès !${NC}"


# Construire les images et lancer les conteneurs en mode développement
echo "Building and starting containers in development mode..."
docker-compose -f docker-compose.dev.yml up --build -d

# Afficher les logs des conteneurs
echo "Tailing logs (press Ctrl+C to stop)..."
docker-compose logs -f
