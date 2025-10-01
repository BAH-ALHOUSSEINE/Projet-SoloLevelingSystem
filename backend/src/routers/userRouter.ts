import { Router } from 'express'
import { signUp, signIn, getSession,logout } from '../controllers/authController'
import { getUserById, updateUserById } from '../controllers/userController'
import { getUserStats, updateUserStats } from '../controllers/statsController'
import { requireAuth } from '../middlewares/authMiddleware'

const router = Router()
/**
 * @swagger
 * /api/signUp:
 *   post:
 *     summary: Sign up a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               race:
 *                 type: string
 *               title:
 *                 type: string
 *               nationality:
 *                 type: string
 *               location:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Email already in use
 */
router.post('/signUp', signUp)
/**
 * @swagger
 * /api/signIn:
 *   post:
 *     summary: Sign in an existing user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Sign in successful
 *       400:
 *         description: Invalid email or password
 *       500:
 *         description: Server error
 */
router.post('/signIn', signIn)
router.get('/session/:userId', getSession)
/**
 * @swagger
 * /api/users/{userId}:
 *   get:
 *     summary: Get user by ID
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user to retrieve
 *     responses:
 *       200:
 *         description: User data retrieved
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.get('/users/:id', requireAuth, getUserById);
/**
 * @swagger
 * /api/stats/{userId}:
 *   get:
 *     summary: Get user stats
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user whose stats are retrieved
 *     responses:
 *       200:
 *         description: User stats retrieved
 *       404:
 *         description: Stats not found
 *       500:
 *         description: Server error
 */

router.get('/stats/:userId', requireAuth, getUserStats)
/**
 * @swagger
 * /api/stats/{userId}:
 *   patch:
 *     summary: Update user stats
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user whose stats are updated
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Partial stats object for update
 *     responses:
 *       200:
 *         description: Stats updated successfully
 *       404:
 *         description: Stats not found
 *       500:
 *         description: Server error
 */
router.patch('/stats/:userId',requireAuth, updateUserStats); 
/**
 * @swagger
 * /api/user/{userId}:
 *   patch:
 *     summary: Update user by ID
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Partial user object for update
 *     responses:
 *       200:
 *         description: User updated successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.patch('/user/:userId', requireAuth,updateUserById); 
/**
 * @swagger
 * /api/logout:
 *   post:
 *     summary: Log out the user
 *     responses:
 *       200:
 *         description: Logout successful
 *       500:
 *         description: Server error
 */
router.post('/logout', requireAuth, logout);

export default router
