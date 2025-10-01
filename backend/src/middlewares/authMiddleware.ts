import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import Redis from 'ioredis'

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const redisClient = new Redis(
  {
    host: REDIS_HOST,
    port: 6379,
  }
); // Redis connection on localhost:6379

/**
 * Middleware to require authentication for accessing certain routes.
 * 
 * This middleware checks for the presence of a JWT token in the request cookies.
 * If the token is not present or invalid, it responds with an appropriate error message.
 * If the token is valid, it verifies the token and checks for a valid session in Redis.
 * If the session is valid, it attaches the userId to the request body and calls the next middleware.
 * 
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next middleware function.
 * 
 * @returns A response with an error message if authentication fails, or calls the next middleware if authentication succeeds.
 */
export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.token
    if (!token) {
      res.status(401).json({ message: 'No token provided' })
      return
    }
    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
      res.status(500).json({ message: 'Server error' })
      return
    }
    const decoded = jwt.verify(token, jwtSecret) as { userId: string }
    const sessionData = await redisClient.get(`session:${decoded.userId}`)
    if (!sessionData) {
      res.status(401).json({ message: 'Invalid session' })
      return
    }
    req.body.userId = decoded.userId
    next()
  } catch (err) {
    res.status(403).json({ message: 'Token invalid or expired' })
  }
}
