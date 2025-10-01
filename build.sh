#!/bin/bash

# Couleurs pour les messages
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # Pas de couleur

# Fonction pour vérifier si une commande a échoué
check_command() {
    if [ $? -ne 0 ]; then
        echo -e "${RED}Erreur lors de l'exécution dans $1. Arrêt du script.${NC}"
        exit 1
    fi
}

# Fonction pour nettoyer un dossier
clean_node_modules() {
    if [ -d "node_modules" ]; then
        echo -e "${YELLOW}Suppression de 'node_modules' dans $1...${NC}"
        rm -rf node_modules
        check_command "$1 - Suppression de node_modules"
    fi
}

# === Build Backend ===
echo -e "${BLUE}==== BUILD BACKEND ====${NC}"
cd backend || { echo -e "${RED}Le dossier 'backend' est introuvable.${NC}"; exit 1; }

clean_node_modules "backend"

echo -e "${GREEN}Installation des dépendances backend...${NC}"
npm install
check_command "backend - npm install"

if [ -f "package.json" ] && grep -q '"build"' package.json; then
    echo -e "${GREEN}Lancement du build backend...${NC}"
    npm run build
    check_command "backend - npm run build"
else
    echo -e "${YELLOW}Aucun script de build défini pour le backend.${NC}"
fi

cd ..

# === Build Frontend ===
echo -e "${BLUE}==== BUILD FRONTEND ====${NC}"
cd frontend || { echo -e "${RED}Le dossier 'frontend' est introuvable.${NC}"; exit 1; }

clean_node_modules "frontend"

echo -e "${GREEN}Installation des dépendances frontend...${NC}"
npm install
check_command "frontend - npm install"

if [ -f "package.json" ] && grep -q '"@angular/cli"' package.json; then
    echo -e "${GREEN}Lancement du build frontend avec Angular CLI...${NC}"
    npx ng build --configuration production
    check_command "frontend - Angular build"
else
    echo -e "${RED}Angular CLI n'est pas installé ou mal configuré dans le frontend.${NC}"
    exit 1
fi

cd ..

# === Fin du script ===
echo -e "${GREEN}==== BUILD TERMINÉ AVEC SUCCÈS ====${NC}"
