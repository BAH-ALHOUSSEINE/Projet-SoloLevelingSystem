import { Request, Response } from 'express'
import axios from 'axios'
import Redis from 'ioredis'
import DailyQuest from '../models/DailyQuest'
const cron = require('node-cron');
import  User from  '../models/userModel';
import Status from  '../models/userStatsModel';



// The environment variable or a placeholder
const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const redisClient = new Redis(
  {
    host: REDIS_HOST,
    port: 6379,
  }
); // Redis connection on localhost:6379
const EXERCISE_API_URL = 'https://exercisedb.p.rapidapi.com/exercises'
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || '8afeb1f83emsh47b639be9536d6ap1f648cjsne4811adae195'

// If your auth middleware sets req.user = { userId: string }, define an interface
interface AuthRequest extends Request {
  user?: {
    userId: string
    email?: string
  }
}

function shuffleArray(array: any[]): any[] {
  return array
    .map(item => ({ item, sort: Math.random() })) // Associe un nombre aléatoire à chaque élément
    .sort((a, b) => a.sort - b.sort)             // Trie les éléments par ce nombre
    .map(({ item }) => item);                    // Récupère les éléments mélangés
}

cron.schedule('*/5 * * * *',  async() => {
  console.log('Tâche planifiée : Génération des exercices quotidiens à 00h00');
  try {
    const users = await User.find(); // Récupère tous les utilisateurs
    const response = await axios.get(EXERCISE_API_URL, {
      headers: {
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
      },
    });

    const allExercises = response.data;
    for (const user of users) {
      const userId = user._id;
      const cacheKey = `exercises:${userId}`;

      // Génération des exercices physiques
      
      
      
      // Générer 4 exercices aléatoires
      const physicalExercises = shuffleArray(allExercises)
        .slice(0, 4) // Sélectionner les 4 premiers exercices après mélange
        .map((ex: any) => ({
          name: ex.name,
          bodyPart: ex.bodyPart,
          equipment: ex.equipment,
          target: ex.target,
          etat: false,
        }));
      
      // Génération des exercices mentaux et spirituels
      const mentalExercises = [
        { name: 'Méditation de pleine conscience', description: 'Se concentrer sur sa respiration.', duration: 5 },
        { name: 'Exercice de mémoire', description: 'Se souvenir de 10 objets vus dans une pièce.', duration: 10 },
        { name: 'Visualisation créative', description: 'Imaginer en détail un objectif ou un rêve.', duration: 10 },
        { name: 'Jeu d’attention', description: 'Repérer des objets spécifiques autour de vous.', duration: 5 },
        { name: 'Exercice de logique', description: 'Résoudre un puzzle ou une énigme.', duration: 15 },
        { name: 'Réflexion positive', description: 'Lister 3 choses positives de la journée.', duration: 5 },
        { name: 'Écriture expressive', description: 'Écrire librement ce qui vous vient à l’esprit.', duration: 10 },
        { name: 'Apprentissage actif', description: 'Apprendre 10 mots dans une nouvelle langue.', duration: 20 },
        { name: 'Calcul mental rapide', description: 'Résoudre des équations mathématiques simples.', duration: 5 },
        { name: 'Lecture rapide', description: 'Lire un texte en essayant d’améliorer votre vitesse.', duration: 10 },
        { name: 'Test de vocabulaire', description: 'Lister des synonymes pour 10 mots.', duration: 10 },
      ];
      
      const spiritualExercises = [
        { name: 'Méditation sur la gratitude', description: 'Penser à 3 choses positives de la journée.', duration: 10 },
        { name: 'Balade méditative', description: 'Marcher lentement dans la nature.', duration: 15 },
        { name: 'Lecture inspirante', description: 'Lire des passages de textes spirituels ou philosophiques.', duration: 20 },
        { name: 'Prière ou introspection', description: 'Prendre un moment pour se connecter intérieurement.', duration: 10 },
        { name: 'Respiration consciente', description: 'Pratiquer des cycles de respiration profonde.', duration: 5 },
        { name: 'Écriture spirituelle', description: 'Écrire sur vos pensées et émotions profondes.', duration: 15 },
        { name: 'Pratique de l’amour bienveillant (Metta)', description: 'Envoyer des pensées positives à vous-même et aux autres.', duration: 10 },
        { name: 'Méditation de compassion', description: 'Visualiser et ressentir l’empathie envers les autres.', duration: 15 },
        { name: 'Exercice de lâcher-prise', description: 'Identifier et relâcher une préoccupation ou un souci.', duration: 10 },
        { name: 'Connexion avec la nature', description: 'Passer du temps à observer et apprécier la nature.', duration: 20 },
        { name: 'Silence conscient', description: 'Passer quelques minutes en silence total.', duration: 5 },
      ];
  
      const tableRandomMental = mentalExercises
      .sort(() => 0.5 - Math.random()) // Mélange aléatoire des exercices
      .slice(0, 4); // Prend les 5 premiers exercices après le mélange
      
      // Générer un tableau aléatoire pour les exercices spirituels
      const tableRandomSpiritual = spiritualExercises
      .sort(() => 0.5 - Math.random()) // Mélange aléatoire des exercices
      .slice(0, 4); // Prend les 5 premiers exercices après le mélange
      // Trouver ou créer une quête quotidienne pour l'utilisateur
    

        // Find or create quest
       let quest = await DailyQuest.findOne({ userId });
       
        let  newStatus =  await Status.findOne({ userId });
        if(!newStatus){
          let  newStatus = new Status({userId});
          await newStatus.save();
        }
        else{
          newStatus.fatigue=0;
          newStatus.stm=100;
          newStatus.mp = 100;
          newStatus.hp =100;

          await newStatus.save();
        }
       
      
       const cacheKey1 = `stats:${userId}`;
       await redisClient.set(cacheKey1, JSON.stringify(newStatus), 'EX', 3600)

    if (!quest) {
      quest = new DailyQuest({
        userId,
        physique: { exercice: physicalExercises },
        mental: { exercice: tableRandomMental },
        spiritual: { exercice: tableRandomSpiritual },
      })
      await quest.save()
    } else {
      if (!quest.physique || !quest.mental  ||  !quest.spiritual) {
        quest.physique = { exercice: [], etat: false }
        quest.mental = { exercice: [], etat: false }
        quest.spiritual = { exercice: [], etat: false }
        
      }
      quest.physique.exercice = physicalExercises;
      quest.mental.exercice= tableRandomMental;
      quest.spiritual.exercice= tableRandomSpiritual;

      quest.mental.etat = false;
      quest.physique.etat = false;
      quest.spiritual.etat = false;
      await quest.save();
    }

      // Mise en cache dans Redis
      await redisClient.set(cacheKey, JSON.stringify(quest), 'EX', 604800); // Cache pour 7 jours
    }

    console.log('Génération des exercices terminée avec succès');
  } catch (err) {
    console.error('Erreur lors de la génération des exercices quotidiens :', err);
  }
});


/**
 * Fetches exercises from an external API, caches them, and updates the user's daily quest.
 * 
 * @param {AuthRequest} req - The request object, containing user information.
 * @param {Response} res - The response object.
 * @returns {Promise<void>} - A promise that resolves when the operation is complete.
 * 
 * @throws {Error} - Throws an error if there is an issue with fetching exercises or updating the quest.
 * 
 * The function performs the following steps:
 * 1. Retrieves the userId from the request body.
 * 2. Checks if the userId is present; if not, responds with a 400 status and an error message.
 * 3. Attempts to retrieve cached exercises from Redis using the userId as the key.
 * 4. If cached exercises are found, responds with the cached data.
 * 5. If no cached exercises are found, fetches exercises from an external API.
 * 6. Defines arrays of mental and spiritual exercises.
 * 7. Limits and transforms the fetched physical exercises.
 * 8. Randomly selects a subset of mental and spiritual exercises.
 * 9. Finds or creates a daily quest for the user, updating it with the selected exercises.
 * 10. Caches the updated quest in Redis.
 * 11. Responds with the updated quest.
 */

export const fetchAndCacheExercises = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Grab userId from req.user, set by requireAuth
    const userId = req.body.userId; 
    console.log("userId from fetch exercices:",userId)
    if (!userId) {
      res.status(400).json({ message: 'Missing user ID' })
      return
    }

    const cacheKey = `exercises:${userId}`
    const cached = await redisClient.get(cacheKey)
    if (cached) {
      res.status(200).json(JSON.parse(cached))
      return
    }

    // Fetch from external API
    const response = await axios.get(EXERCISE_API_URL, {
      headers: {
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
      },
    })
    const allExercises = response.data;

    const mentalExercises = [
      { name: 'Méditation de pleine conscience', description: 'Se concentrer sur sa respiration.', duration: 5 },
      { name: 'Exercice de mémoire', description: 'Se souvenir de 10 objets vus dans une pièce.', duration: 10 },
      { name: 'Visualisation créative', description: 'Imaginer en détail un objectif ou un rêve.', duration: 10 },
      { name: 'Jeu d’attention', description: 'Repérer des objets spécifiques autour de vous.', duration: 5 },
      { name: 'Exercice de logique', description: 'Résoudre un puzzle ou une énigme.', duration: 15 },
      { name: 'Réflexion positive', description: 'Lister 3 choses positives de la journée.', duration: 5 },
      { name: 'Écriture expressive', description: 'Écrire librement ce qui vous vient à l’esprit.', duration: 10 },
      { name: 'Apprentissage actif', description: 'Apprendre 10 mots dans une nouvelle langue.', duration: 20 },
      { name: 'Calcul mental rapide', description: 'Résoudre des équations mathématiques simples.', duration: 5 },
      { name: 'Lecture rapide', description: 'Lire un texte en essayant d’améliorer votre vitesse.', duration: 10 },
      { name: 'Test de vocabulaire', description: 'Lister des synonymes pour 10 mots.', duration: 10 },
    ];
    
    const spiritualExercises = [
      { name: 'Méditation sur la gratitude', description: 'Penser à 3 choses positives de la journée.', duration: 10 },
      { name: 'Balade méditative', description: 'Marcher lentement dans la nature.', duration: 15 },
      { name: 'Lecture inspirante', description: 'Lire des passages de textes spirituels ou philosophiques.', duration: 20 },
      { name: 'Prière ou introspection', description: 'Prendre un moment pour se connecter intérieurement.', duration: 10 },
      { name: 'Respiration consciente', description: 'Pratiquer des cycles de respiration profonde.', duration: 5 },
      { name: 'Écriture spirituelle', description: 'Écrire sur vos pensées et émotions profondes.', duration: 15 },
      { name: 'Pratique de l’amour bienveillant (Metta)', description: 'Envoyer des pensées positives à vous-même et aux autres.', duration: 10 },
      { name: 'Méditation de compassion', description: 'Visualiser et ressentir l’empathie envers les autres.', duration: 15 },
      { name: 'Exercice de lâcher-prise', description: 'Identifier et relâcher une préoccupation ou un souci.', duration: 10 },
      { name: 'Connexion avec la nature', description: 'Passer du temps à observer et apprécier la nature.', duration: 20 },
      { name: 'Silence conscient', description: 'Passer quelques minutes en silence total.', duration: 5 },
    ];

    


    // Limit or transform your array
    const physicalExercises = allExercises.slice(0, 4).map((ex: any) => ({
      name: ex.name,
      bodyPart: ex.bodyPart,
      equipment: ex.equipment,
      target: ex.target,
      etat: false,
    }));

    // Générer un tableau aléatoire pour les exercices mentaux
const tableRandomMental = mentalExercises
.sort(() => 0.5 - Math.random()) // Mélange aléatoire des exercices
.slice(0, 4); // Prend les 5 premiers exercices après le mélange

// Générer un tableau aléatoire pour les exercices spirituels
const tableRandomSpiritual = spiritualExercises
.sort(() => 0.5 - Math.random()) // Mélange aléatoire des exercices
.slice(0, 4); // Prend les 5 premiers exercices après le mélange



    // Find or create quest
    let quest = await DailyQuest.findOne({ userId })
    if (!quest) {
      quest = new DailyQuest({
        userId,
        physique: { exercice: physicalExercises },
        mental: { exercice: tableRandomMental },
        spiritual: { exercice: tableRandomSpiritual },
      })
      await quest.save()
    } else {
      if (!quest.physique || !quest.mental  ||  !quest.spiritual) {
        quest.physique = { exercice: [], etat: false }
        quest.mental = { exercice: [], etat: false }
        quest.spiritual = { exercice: [], etat: false }
        
      }
      quest.physique.exercice = physicalExercises;
      quest.mental.exercice= tableRandomMental;
      quest.spiritual.exercice= tableRandomSpiritual;

      await quest.save()
    }

    // Cache in Redis
    await redisClient.set(cacheKey, JSON.stringify(quest), 'EX', 604800)
    res.status(200).json(quest)
  } catch (err) {
    console.error('Exercise error:', err)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

/**
 * Updates the exercises for a user's daily quest.
 *
 * @param {AuthRequest} req - The request object, containing the user ID and exercises array.
 * @param {Response} res - The response object.
 * @returns {Promise<void>} - A promise that resolves when the operation is complete.
 *
 * @throws {400} If the user ID or exercises array is missing.
 * @throws {404} If the daily quest for the user is not found.
 * @throws {500} If there is an internal server error.
 */
export const putexercice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Again, rely on req.user for userId
    const userId = req.body.userId; 
    console.log("userId from put exercices:",userId)
    if (!userId) {
      res.status(400).json({ message: 'Missing user ID' })
      return
    }

    const { exercises } = req.body
    if (!exercises) {
      res.status(400).json({ message: 'Missing exercises array' })
      return
    }

    const quest = await DailyQuest.findOne({ userId })
    if (!quest) {
      res.status(404).json({ error: 'Quest not found' })
      return
    }

    if (!quest.physique) {
      quest.physique = { exercice: [], etat: false }
    }
    quest.physique.exercice = exercises
    quest.physique.etat = true
    await quest.save()

    await redisClient.set(`exercises:${userId}`, JSON.stringify(quest), 'EX', 604800)
    res.status(200).json(quest)
  } catch (err) {
    console.error('Error updating exercises:', err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}

/**
 * Updates the spiritual exercises for a user's daily quest.
 *
 * @param {AuthRequest} req - The request object, containing the user ID and exercises array in the body.
 * @param {Response} res - The response object.
 * @returns {Promise<void>} - A promise that resolves to void.
 *
 * @throws {400} If the user ID or exercises array is missing from the request body.
 * @throws {404} If the daily quest for the user is not found.
 * @throws {500} If there is an internal server error.
 */
export const putexercicespirtitual = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Again, rely on req.user for userId
    const userId = req.body.userId; 
    console.log("userId from put exercices:",userId)
    if (!userId) {
      res.status(400).json({ message: 'Missing user ID' })
      return
    }

    const { exercises } = req.body
    if (!exercises) {
      res.status(400).json({ message: 'Missing exercises array' })
      return
    }

    const quest = await DailyQuest.findOne({ userId })
    if (!quest) {
      res.status(404).json({ error: 'Quest not found' })
      return
    }

    if (!quest.spiritual) {
      quest.spiritual = { exercice: [], etat: false }
    }
    quest.spiritual.exercice = exercises
    quest.spiritual.etat = true
    await quest.save()

    await redisClient.set(`exercises:${userId}`, JSON.stringify(quest), 'EX', 604800)
    res.status(200).json(quest)
  } catch (err) {
    console.error('Error updating exercises:', err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}

/**
 * Updates the mental exercises for a user's daily quest.
 *
 * @param {AuthRequest} req - The request object, containing the user ID and exercises array.
 * @param {Response} res - The response object.
 * @returns {Promise<void>} - A promise that resolves when the operation is complete.
 *
 * @throws {400} - If the user ID or exercises array is missing.
 * @throws {404} - If the daily quest for the user is not found.
 * @throws {500} - If there is an internal server error.
 */
export const putexercicemental = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Again, rely on req.user for userId
    const userId = req.body.userId; 
    console.log("userId from put exercices:",userId)
    if (!userId) {
      res.status(400).json({ message: 'Missing user ID' })
      return
    }

    const { exercises } = req.body
    if (!exercises) {
      res.status(400).json({ message: 'Missing exercises array' })
      return
    }

    const quest = await DailyQuest.findOne({ userId })
    if (!quest) {
      res.status(404).json({ error: 'Quest not found' })
      return
    }

    if (!quest.mental) {
      quest.mental = { exercice: [], etat: false }
    }
    quest.mental.exercice = exercises
    quest.mental.etat = true
    await quest.save()

    await redisClient.set(`exercises:${userId}`, JSON.stringify(quest), 'EX', 604800)
    res.status(200).json(quest)
  } catch (err) {
    console.error('Error updating exercises:', err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}