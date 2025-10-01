import { Router } from 'express'
import { fetchAndCacheExercises, putexercice, putexercicespirtitual , putexercicemental } from '../controllers/exerciseController'
import { requireAuth } from '../middlewares/authMiddleware'

const router = Router()
/**
 * @swagger
 * /api/exercises:
 *   get:
 *     summary: Fetch and cache exercises
 *     responses:
 *       200:
 *         description: Exercises retrieved successfully
 *       500:
 *         description: Internal server error
 */
router.get('/exercises', requireAuth, fetchAndCacheExercises)
/**
 * @swagger
 * /api/exercises:
 *   put:
 *     summary: Update physical exercises
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               exercises:
 *                 type: array
 *                 items:
 *                   type: object
 *     responses:
 *       200:
 *         description: Exercises updated successfully
 *       404:
 *         description: Quest not found
 *       500:
 *         description: Server error
 */
router.put('/exercises', requireAuth, putexercice)
/**
 * @swagger
 * /api/exercisesmental:
 *   put:
 *     summary: Update mental exercises
 *     responses:
 *       200:
 *         description: Exercises updated successfully
 *       404:
 *         description: Quest not found
 *       500:
 *         description: Server error
 */

router.put('/exercisesmental', requireAuth, putexercicemental)
/**
 * @swagger
 * /api/exercisesspiritual:
 *   put:
 *     summary: Update spiritual exercises
 *     responses:
 *       200:
 *         description: Exercises updated successfully
 *       404:
 *         description: Quest not found
 *       500:
 *         description: Server error
 */
router.put('/exercisesspiritual', requireAuth,putexercicespirtitual )
export default router
