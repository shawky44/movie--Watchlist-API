import express from 'express';
import {register,login, logout} from '../controllers/authController.js'
import { authMiddleware } from '../Middlewares/authMiddleware.js';
const router = express.Router();
    
// Define your movie routes here

router.post('/register',register)
router.post('/login',login)
router.post('/logout',authMiddleware,logout)
export default router