import express from 'express'
import {
  createProfile,
  getProfile,
  getAllProfiles,
  updateProfile,
  deleteProfile,
} from '../controllers/profile.controller.js';

const router = express.Router();

router.post('/create/:id', createProfile);
router.get('/all', getAllProfiles);
router.get('/fetched/:id', getProfile);
router.put('/update/:id', updateProfile);
router.patch('/update/:id', updateProfile);
router.delete('/deleted/:id', deleteProfile);



export default router;