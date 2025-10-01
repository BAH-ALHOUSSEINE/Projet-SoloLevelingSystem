import { Request, Response } from 'express';

/**
 * Handles the request to get a message.
 *
 * @param req - The request object.
 * @param res - The response object.
 * @returns A JSON response with a message.
 */
export const getMessage = (req: Request, res: Response) => {
  res.json({ message: 'Hello from server!' });
};
