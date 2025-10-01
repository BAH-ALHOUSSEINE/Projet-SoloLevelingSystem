# Utiliser une image Node.js
FROM node:18

# Créer le dossier de l'application dans le conteneur
WORKDIR /app

# Copier les fichiers de package et installer les dépendances
COPY package*.json ./
RUN npm install

# Copier tout le code dans le conteneur
COPY . .

# Exposer le port du frontend
EXPOSE 4200

# Lancer l'application Angular
CMD ["npm", "start"]
