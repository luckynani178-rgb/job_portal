import type { Request, Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { Job } from '../models/Job.js';

// Update application status
export const updateApplicationStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { jobId, applicationId, status } = req.body;

    // Find the job
    const job = await Job.findOne({
      _id: jobId,
      postedBy: req.user!.userId
    });

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Find and update the application
    const application = job.applications.id(applicationId);
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    application.status = status;
    await job.save();

    res.json({ message: 'Application status updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get employer statistics
export const getEmployerStats = async (req: AuthRequest, res: Response) => {
  try {
    const stats = await Job.aggregate([
      { $match: { postedBy: req.user!.userId } },
      {
        $group: {
          _id: null,
          totalJobs: { $sum: 1 },
          activeJobs: {
            $sum: {
              $cond: [{ $eq: ['$status', 'active'] }, 1, 0]
            }
          },
          totalApplications: {
            $sum: { $size: '$applications' }
          }
        }
      }
    ]);

    res.json(stats[0] || { totalJobs: 0, activeJobs: 0, totalApplications: 0 });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};