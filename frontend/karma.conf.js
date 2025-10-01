module.exports = function (config) {
    config.set({
      // Le framework de test à utiliser
      frameworks: ['jasmine'],
  
      // Fichiers à charger dans le navigateur
      files: [
        'src/test.ts', // Le fichier principal qui charge tous les tests
        { pattern: 'src/**/*.spec.ts', watched: false }, // Tous les fichiers .spec.ts
      ],
  
      // Préprocesseurs à utiliser (par exemple, transpiler le code TypeScript)
      preprocessors: {
        'src/test.ts': ['webpack'], // Utilise webpack pour transpiler TypeScript
      },
  
      // Utiliser le webpack pour la compilation
      webpack: require('./webpack.config.js'),
  
      // Les navigateurs à utiliser pour exécuter les tests
      browsers: ['Chrome', 'ChromeHeadless'], // Ajouter Chrome et ChromeHeadless
  
      // Ajouter un reporter pour afficher les résultats de manière lisible
      reporters: ['progress', 'kjhtml'],
  
      // Autres configurations
      singleRun: false, // Si true, Karma exécutera les tests une seule fois
      autoWatch: true,  // Surveille les fichiers pour réexécuter les tests lors des changements
      concurrency: Infinity, // Nombre de tests à exécuter en parallèle
    });
  };
  