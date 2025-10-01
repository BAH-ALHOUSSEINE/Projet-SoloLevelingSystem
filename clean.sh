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
        echo -e "${RED}Erreur lors du nettoyage dans $1. Arrêt du script.${NC}"
        exit 1
    fi
}

# Fonction pour nettoyer un dossier spécifique
clean_directory() {
    local dir_path=$1
    if [ -d "$dir_path" ]; then
        echo -e "${YELLOW}Suppression de '$dir_path'...${NC}"
        rm -rf "$dir_path"
        check_command "Suppression de $dir_path"
    else
        echo -e "${BLUE}$dir_path n'existe pas, rien à nettoyer.${NC}"
    fi
}

# Nettoyage du backend
echo -e "${BLUE}==== CLEAN BACKEND ====${NC}"
cd backend || { echo -e "${RED}Le dossier 'backend' est introuvable.${NC}"; exit 1; }

clean_directory "node_modules"
clean_directory "dist"
clean_directory ".cache"

cd ..

# Nettoyage du frontend
echo -e "${BLUE}==== CLEAN FRONTEND ====${NC}"
cd frontend || { echo -e "${RED}Le dossier 'frontend' est introuvable.${NC}"; exit 1; }

clean_directory "node_modules"
clean_directory "dist"
clean_directory ".angular"

cd ..

# Nettoyage global terminé
echo -e "${GREEN}==== CLEAN TERMINÉ ====${NC}"
