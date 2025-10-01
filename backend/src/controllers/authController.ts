import { Request, Response, NextFunction } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/userModel'
import Redis from 'ioredis'
import  DailyQuest  from '../models/DailyQuest'
import UserStats from '../models/userStatsModel'

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const redisClient = new Redis({
  host: REDIS_HOST,
  port: 6379,
});

/**
 * Handles user sign-up process.
 *
 * @param req - Express request object containing user sign-up data in the body.
 * @param res - Express response object used to send back the response.
 * @param next - Express next middleware function.
 *
 * @throws Will throw an error if there is an issue with user creation or server error.
 *
 * The function performs the following steps:
 * 1. Extracts user data from the request body.
 * 2. Checks if a user with the provided email already exists.
 * 3. Hashes the user's password.
 * 4. Creates a new user with the provided data and default values for rank and level.
 * 5. Saves the new user to the database.
 * 6. Creates and saves a new daily quest and user stats for the new user.
 * 7. Caches the new user's data in Redis with a 1-hour expiration.
 * 8. Sends a response with the user ID if successful, or an error message if not.
 */
export const signUp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, email, password, race, title, nationality, location } = req.body
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      res.status(400).json({ message: 'Email already in use' })
      return
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      race,
      title,
      nationality,
      location,
      rank: 'E-Rank',
      level: 1,
    })
    await newUser.save()

    const dailyQuest = new DailyQuest({ userId: newUser._id });
    
    const newUserStats = new UserStats({ userId: newUser._id });
    await newUserStats.save();
    await dailyQuest.save()

    // Cache user data in Redis
    await redisClient.set(`user:${newUser._id}`, JSON.stringify(newUser), 'EX', 3600)

    res.status(201).json({ message: 'User created', userId: newUser._id })
  } catch (err) {
    console.error('Error creating user:', err)
    res.status(500).json({ message: 'Server error' })
    next(err)
  }
}

/**
 * Handles user sign-in.
 *
 * @param req - The request object containing the user's email and password.
 * @param res - The response object used to send back the appropriate response.
 * @param next - The next middleware function in the stack.
 *
 * @throws Will throw an error if there is an issue during the sign-in process.
 *
 * @remarks
 * This function performs the following steps:
 * 1. Extracts email and password from the request body.
 * 2. Finds the user by email in the database.
 * 3. Compares the provided password with the stored hashed password.
 * 4. Generates a JWT token if the email and password are valid.
 * 5. Stores the session in Redis with an expiration time of 1 hour.
 * 6. Sets an httpOnly cookie with the JWT token.
 * 7. Sends a JSON response indicating a successful sign-in.
 *
 * @example
 * ```typescript
 * // Example request body
 * {
 *   "email": "user@example.com",
 *   "password": "password123"
 * }
 *
 * // Example response
 * {
 *   "message": "Sign in successful",
 *   "userId": "60d0fe4f5311236168a109ca"
 * }
 * ```
 */
export const signIn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) {
      res.status(400).json({ message: 'Invalid email or password' })
      return
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      res.status(400).json({ message: 'Invalid email or password' })
      return
    }

    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
      res.status(500).json({ message: 'JWT secret not set' })
      return
    }
    const token = jwt.sign({ userId: user._id }, jwtSecret, { expiresIn: '1h' })

    // Store session in Redis
    await redisClient.set(`session:${user._id}`, JSON.stringify({ token, userId: user._id }), 'EX', 3600)

    // Set httpOnly cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // set to true if using HTTPS
      sameSite: 'strict',
      maxAge: 3600 * 1000,
    })

    res.json({ message: 'Sign in successful', userId: user._id.toString() })
  } catch (err) {
    console.error('Sign in error:', err)
    next(err)
  }
}

/**
 * Retrieves the session data for a given user ID from Redis.
 *
 * @param req - The request object, containing the user ID in the parameters.
 * @param res - The response object, used to send the session data or an error message.
 * @param next - The next middleware function in the stack.
 *
 * @returns A JSON response with the session data if found, or a 404 status with an error message if not found.
 *
 * @throws Will pass any caught errors to the next middleware function.
 */
export const getSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params
    const sessionData = await redisClient.get(`session:${userId}`)
    if (!sessionData) {
      res.status(404).json({ message: 'No session found' })
      return
    }
    const parsed = JSON.parse(sessionData)
    res.json({ session: parsed })
  } catch (err) {
    console.error('Session error:', err)
    next(err)
  }
}


/**
 * Logs out the user by removing their session from Redis and clearing the token cookie.
 *
 * @param req - The request object, containing the userId in the body.
 * @param res - The response object used to send the response back to the client.
 *
 * @returns A JSON response indicating the success or failure of the logout operation.
 *
 * @throws Will return a 500 status code if there is a server error during the logout process.
 */
export const logout = async (req: Request, res: Response) => {
  try {
    // get userId from the decoded token or from req.body
    const userId = req.body.userId; // or however you're storing it

    // Remove the session from Redis
    await redisClient.del(`session:${userId}`);

    // Clear the token cookie
    res.clearCookie('token', { httpOnly: true, sameSite: 'strict' });

    res.status(200).json({ message: 'Logout successful' });
  } catch (err) {
    console.error('Logout error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
