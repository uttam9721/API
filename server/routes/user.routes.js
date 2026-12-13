import express from 'express'

const router = express.Router();

import { registerUser, loginUser, updatebyID, deletebyId, } from '../controllers/user.controller.js';
import { authLimiter } from '../middleware/rateLimiter.js'



router.post('/register', registerUser);
router.post('/login', authLimiter, loginUser);
router.put('/update/:id', updatebyID);
router.delete('/delete/:id', deletebyId);

export default router;