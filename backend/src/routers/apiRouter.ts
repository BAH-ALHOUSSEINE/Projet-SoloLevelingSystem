import { Router } from 'express';
import { getMessage } from '../controllers/apiController';

/**
 * Initializes a new instance of the Router.
 * This router will handle API routes for the application.
 */
const router = Router();

router.get('/api', getMessage);

export default router;
