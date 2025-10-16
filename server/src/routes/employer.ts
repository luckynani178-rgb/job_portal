import express from 'express';
import { updateApplicationStatus, getEmployerStats } from '../controllers/employerController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.put('/applications/:jobId/:applicationId', auth, updateApplicationStatus);
router.get('/stats', auth, getEmployerStats);

export default router;