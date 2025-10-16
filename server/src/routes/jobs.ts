import express from 'express';
import { getJobs, createJob, getJobById, applyForJob } from '../controllers/jobController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getJobs);
router.get('/:id', getJobById);

// Protected routes
router.post('/', auth, createJob);
router.post('/:id/apply', auth, applyForJob);

export default router;