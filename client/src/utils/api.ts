import axios from 'axios';
import { Job, JobWithApplications, SearchParams, User } from '@/types';

const baseURL = 'http://localhost:5000/api';

interface RegisterData {
  username: string;
  email: string;
  password: string;
  role?: 'employer' | 'user';
  company?: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface ApplicationStatus {
  status: 'pending' | 'accepted' | 'rejected';
}

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  register: (data: RegisterData) => api.post<{ token: string; user: User }>('/auth/register', data),
  login: (data: LoginData) => api.post<{ token: string; user: User }>('/auth/login', data),
};

export const jobs = {
  getAll: (params?: SearchParams) => api.get<Job[]>('/jobs', { params }),
  getById: (id: string) => api.get<Job>(`/jobs/${id}`),
  create: (data: Omit<Job, '_id' | 'postedBy' | 'applications' | 'createdAt'>) => 
    api.post<Job>('/jobs', data),
  apply: (id: string) => api.post<Job>(`/jobs/${id}/apply`),
  getPostedJobs: () => api.get<JobWithApplications[]>('/jobs/employer/posted'),
  getEmployerStats: () => api.get<{ totalJobs: number; activeJobs: number; totalApplications: number }>(
    '/employer/stats'
  ),
  updateApplicationStatus: (jobId: string, applicationId: string, status: ApplicationStatus) =>
    api.put<Job>(`/employer/applications/${jobId}/${applicationId}`, status),
  getApplications: () => api.get<{ _id: string; status: 'pending' | 'accepted' | 'rejected'; appliedAt: string; job: Pick<Job, 'title' | 'company'> }[]>('/jobs/applications'),
};

export default api;