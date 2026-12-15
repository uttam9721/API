import express from 'express'
import { getProfile,createProfile } from '../controllers/profile.controller.js';

const router = express.Router();

router.post('/create/:id', createProfile);
router.get('/fetch/:id', getProfile);
router.get('/fetched/:id', getProfile);

export default router;