import express from 'express';
import {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
  getMyMovies,
} from '../controllers/movieController.js';
import { authMiddleware } from '../Middlewares/authMiddleware.js';
import { validateRequest } from '../Middlewares/validateRequest.js';
import { createMovieSchema, updateMovieSchema } from '../../validator/movieValidators.js';

const router = express.Router();

// Public routes - anyone can view movies
router.get('/', getAllMovies);
router.get('/:id', getMovieById);

// Protected routes - require authentication
router.use(authMiddleware); // Apply auth middleware to all routes below

// Get movies created by current user
router.get('/user/my-movies', getMyMovies);

// Create a new movie
router.post('/', validateRequest(createMovieSchema), createMovie);

// Update a movie (only creator can update)
router.put('/:id', validateRequest(updateMovieSchema), updateMovie);

// Delete a movie (only creator can delete)
router.delete('/:id', deleteMovie);

export default router;