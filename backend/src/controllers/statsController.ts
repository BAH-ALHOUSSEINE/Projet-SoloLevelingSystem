import { Request, Response } from 'express'
import UserStats from '../models/userStatsModel'
import Redis from 'ioredis'

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const redisClient = new Redis(
  {
    host: REDIS_HOST,
    port: 6379,
  }
); // Redis connection on localhost:6379

/**
 * Retrieves user statistics from the database and caches the result in Redis.
 * If the statistics are already cached, it returns the cached data.
 * 
 * @param req - The request object, containing the userId in the route parameters.
 * @param res - The response object used to send the result back to the client.
 * @returns A promise that resolves to void.
 * 
 * @throws Will return a 404 status if the user stats are not found.
 * @throws Will return a 500 status if there is a server error.
 */
export const getUserStats = async (req: Request, res: Response): Promise<void> => {
  try {
    // Grab userId from route param: /stats/:userId
    const { userId } = req.params
    const cacheKey = `stats:${userId}`

    // Check Redis
    const cachedStats = await redisClient.get(cacheKey)
    if (cachedStats) {
      res.status(200).json(JSON.parse(cachedStats))
      return
    }

    // Query MongoDB
    const stats = await UserStats.findOne({ userId })
    if (!stats) {
      res.status(404).json({ message: 'User stats not found' })
      return
    }

    // Cache in Redis
    await redisClient.set(cacheKey, JSON.stringify(stats), 'EX', 3600)

    // Send response
    res.status(200).json(stats)
  } catch (err) {
    console.error('Error fetching stats:', err)
    res.status(500).json({ message: 'Server error' })
  }
}

/**
 * Updates the user stats in the database and cache.
 *
 * @param req - The request object containing the userId in the route parameters and the updated stats in the body.
 * @param res - The response object used to send the status and data back to the client.
 * @returns A promise that resolves to void.
 *
 * @throws Will throw an error if there is an issue updating the stats in the database or cache.
 *
 * @remarks
 * - The `userId` is extracted from the route parameters.
 * - The `updatedStats` are expected to be in the request body.
 * - The function updates the stats in MongoDB and then updates the Redis cache.
 * - If the user stats are not found, a 404 status is returned.
 * - If there is a server error, a 500 status is returned.
 */
export const updateUserStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params; // Grab userId from route param: /stats/:userId
    const updatedStats = req.body; // Expect partial updated stats in the request body

    const cacheKey = `stats:${userId}`;

    // Find and update stats in MongoDB
    const stats = await UserStats.findOneAndUpdate(
      { userId },
      { $set: updatedStats }, // Apply only the provided fields
      { new: true, runValidators: true } // Return updated document
    );

    if (!stats) {
      res.status(404).json({ message: 'User stats not found' });
      return;
    }

    // Update Redis cache
    await redisClient.set(cacheKey, JSON.stringify(stats), 'EX', 3600);

    res.status(200).json(stats);
  } catch (err) {
    console.error('Error updating stats:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
