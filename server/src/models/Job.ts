import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirements: [{
    type: String,
    required: true,
  }],
  type: {
    type: String,
    enum: ['government', 'corporate', 'internship', 'apprenticeship', 'non-technical'],
    required: true,
  },
  salary: {
    min: {
      type: Number,
      required: true,
    },
    max: {
      type: Number,
      required: true,
    },
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'draft'],
    default: 'active',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  applications: [{
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
  }],
});

// Create text index for relevance search
jobSchema.index(
  {
    title: 'text',
    description: 'text',
    company: 'text',
    location: 'text',
    requirements: 'text',
  },
  {
    weights: {
      title: 10,
      company: 5,
      description: 3,
      location: 2,
      requirements: 1,
    },
    name: 'JobTextIndex',
  }
);

// Create index for salary range queries
jobSchema.index({ 'salary.min': 1, 'salary.max': 1 });

export const Job = mongoose.model('Job', jobSchema);