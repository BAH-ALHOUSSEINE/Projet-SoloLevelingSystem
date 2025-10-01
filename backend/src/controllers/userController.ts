import { Request, Response } from 'express'
import User from '../models/userModel'
import Redis from 'ioredis'

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const redisClient = new Redis(
  {
    host: REDIS_HOST,
    port: 6379,
  }
); // Redis connection on localhost:6379

/**
 * Retrieves a user by their ID.
 * 
 * This function first checks if the user data is available in the Redis cache.
 * If the data is found in the cache, it returns the cached data.
 * If the data is not found in the cache, it queries the database for the user data,
 * caches the result in Redis, and then returns the user data.
 * 
 * @param req - The request object containing the user ID in the body.
 * @param res - The response object used to send the user data or an error message.
 * 
 * @returns A JSON response containing the user data or an error message.
 * 
 * @throws Will return a 404 status if the user is not found.
 * @throws Will return a 500 status if there is a server error.
 */
export const getUserById = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body
    const cacheKey = `user:${userId}`
    const cachedUser = await redisClient.get(cacheKey)
    if (cachedUser) {
      const userData = JSON.parse(cachedUser)
      res.status(200).json(userData)
      return
    }
    const user = await User.findById(userId).select('-password')
    if (!user) {
      res.status(404).json({ message: 'User not found' })
      return
    }
    await redisClient.set(cacheKey, JSON.stringify(user), 'EX', 3600)
    res.status(200).json(user)
  } catch (err) {
    console.error('Error fetching user:', err)
    res.status(500).json({ message: 'Server error' })
  }
}

/**
 * Updates a user by their ID.
 *
 * This function handles the HTTP request to update a user's information in the MongoDB database
 * and also updates the corresponding cache in Redis. It expects the user ID to be provided in the
 * route parameters and the updated data in the request body.
 *
 * @param req - The HTTP request object, containing the user ID in the route parameters and the updated data in the body.
 * @param res - The HTTP response object, used to send back the appropriate response to the client.
 *
 * @returns A JSON response with the updated user data if successful, or an error message if the user is not found or a server error occurs.
 *
 * @throws Will return a 404 status if the user is not found.
 * @throws Will return a 500 status if a server error occurs.
 */
export const updateUserById = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params; // Extract userId from route parameters
    const updatedData = req.body; // Partial data to update

    const cacheKey = `user:${userId}`;

    // Update user data in MongoDB
    const updatedUser = await User.findByIdAndUpdate(userId, updatedData, {
      new: true, // Return the updated document
      runValidators: true, // Ensure validations are run
    });

    if (!updatedUser) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // Update Redis cache
    await redisClient.set(cacheKey, JSON.stringify(updatedUser), 'EX', 3600);

    res.status(200).json(updatedUser);
  } catch (err) {
    console.error('Error updating user:', err);
    res.status(500).json({ message: 'Server error' });
  }
};