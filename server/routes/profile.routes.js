import express from 'express'
import { getProfile,createProfile,deleteProfile } from '../controllers/profile.controller.js';

const router = express.Router();

router.post('/create/:id', createProfile);
// router.get('/fetch/:id', getProfile);
router.get('/fetched/:id', getProfile);

router.delete('/deleted/:id', deleteProfile);



export default router;