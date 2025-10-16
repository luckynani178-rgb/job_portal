import type { Request, Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { Job } from '../models/Job.js';

// Get all jobs with filters
export const getJobs = async (req: Request, res: Response) => {
  try {
    const { type, location, query, minSalary, maxSalary, sort } = req.query;
    const filter: any = {};

    // Basic filters
    if (type) filter.type = type;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (query) {
      filter.$or = [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ];
    }

    // Salary range filter
    if (minSalary || maxSalary) {
      filter['salary.min'] = {};
      if (minSalary) filter['salary.min'].$gte = parseInt(minSalary as string);
      if (maxSalary) filter['salary.min'].$lte = parseInt(maxSalary as string);
    }

    // Create sort options
    let sortQuery: any = { createdAt: -1 }; // Default sort by most recent
    if (sort) {
      switch (sort) {
        case 'salary_high':
          sortQuery = { 'salary.min': -1, createdAt: -1 };
          break;
        case 'salary_low':
          sortQuery = { 'salary.min': 1, createdAt: -1 };
          break;
        case 'relevance':
          if (query) {
            Object.assign(filter, { $text: { $search: query as string } });
          }
          break;
        default:
          // 'recent' is the default sort
          sortQuery = { createdAt: -1 };
      }
    }

    let jobQuery = Job.find(filter).populate('postedBy', 'username company');

    // If using text search and relevance sort, add score sorting
    if (sort === 'relevance' && query) {
      jobQuery = jobQuery
        .select({ score: { $meta: 'textScore' } })
        .sort({ score: { $meta: 'textScore' } });
    } else {
      jobQuery = jobQuery.sort(sortQuery);
    }

    const jobs = await jobQuery;
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Create a new job
export const createJob = async (req: AuthRequest, res: Response) => {
  try {
    const job = new Job({
      ...req.body,
      postedBy: req.user!.userId,
    });

    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get job by ID
export const getJobById = async (req: Request, res: Response) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'username company')
      .populate('applications.applicant', 'username');

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Apply for a job
export const applyForJob = async (req: AuthRequest, res: Response) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Check if already applied
    const alreadyApplied = job.applications.some(
      (app) => app.applicant?.toString() === req.user!.userId
    );

    if (alreadyApplied) {
      return res.status(400).json({ error: 'Already applied for this job' });
    }

    job.applications.push({
      applicant: req.user!.userId,
      status: 'pending',
    });

    await job.save();
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};