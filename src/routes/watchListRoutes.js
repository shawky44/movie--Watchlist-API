import express from 'express';
import { addToWatchList, removeFromWatchlist, updateWatchlistItem } from '../controllers/watchListController.js'
import { authMiddleware } from '../Middlewares/authMiddleware.js';
import { validateRequest } from '../Middlewares/validateRequest.js';
import { addToWatchListSchema } from '../../validator/watchlistvalidators.js';
const router = express.Router();
    
// Define your movie routes here
router.use(authMiddleware) // Apply auth middleware to all routes in this router

router.post('/' ,validateRequest(addToWatchListSchema),addToWatchList )
router.delete('/:id' ,removeFromWatchlist )
router.put('/:id' ,updateWatchlistItem)
export default router