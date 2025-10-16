export interface User {
  id: string;
  username: string;
  email: string;
  company?: string;
  role?: string;
}

export interface JobApplication {
  _id: string;
  applicant: {
    _id: string;
    username: string;
    email: string;
  };
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: string;
}

export interface Application {
  id: string;
  applicant: User;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: string;
}

export interface JobWithApplications extends Omit<Job, 'applications'> {
  applications: JobApplication[];
}

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  type: 'government' | 'corporate' | 'internship' | 'apprenticeship' | 'non-technical';
  salary: {
    min: number;
    max: number;
  };
  postedBy: User;
  status: 'active' | 'closed' | 'draft';
  createdAt: string;
  applications: Application[];
}

export type SearchParams = {
  query?: string;
  type?: string;
  location?: string;
  minSalary?: number;
  maxSalary?: number;
  sort?: 'recent' | 'salary_high' | 'salary_low' | 'relevance';
};

export interface ApiError {
  error: string;
  message?: string;
  status?: number;
}