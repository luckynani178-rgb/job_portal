'use client';

import { useState, useEffect } from 'react';
import { jobs } from '@/utils/api';
import { JobApplication, JobWithApplications } from '@/types';
import { AxiosError } from 'axios';

type ApplicationStatus = 'pending' | 'accepted' | 'rejected';

interface ApplicationProps {
  jobId: string;
  application: JobApplication;
  onStatusUpdate: (status: ApplicationStatus) => void;
}

function ApplicationCard({ application, onStatusUpdate }: ApplicationProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold">{application.applicant.username}</h3>
          <p className="text-gray-600">{application.applicant.email}</p>
          <p className="text-sm text-gray-500">
            Applied: {new Date(application.appliedAt).toLocaleDateString()}
          </p>
        </div>
        <span
          className={`px-2 py-1 rounded text-sm ${
            application.status === 'accepted'
              ? 'bg-green-100 text-green-800'
              : application.status === 'rejected'
              ? 'bg-red-100 text-red-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}
        >
          {application.status}
        </span>
      </div>
      {application.status === 'pending' && (
        <div className="flex gap-2">
          <button
            onClick={() => onStatusUpdate('accepted')}
            className="flex-1 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          >
            Accept
          </button>
          <button
            onClick={() => onStatusUpdate('rejected')}
            className="flex-1 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
}

interface Stats {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
}

export default function EmployerDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
  });
    const [postedJobs, setPostedJobs] = useState<JobWithApplications[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployerData();
  }, []);

  const fetchEmployerData = async () => {
    try {
      setLoading(true);
      const [statsRes, jobsRes] = await Promise.all([
        jobs.getEmployerStats(),
        jobs.getPostedJobs(),
      ]);
      setStats(statsRes.data);
      setPostedJobs(jobsRes.data as JobWithApplications[]);
    } catch (err) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.error || 'Failed to fetch employer data');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (jobId: string, applicationId: string, status: ApplicationStatus) => {
    try {
      await jobs.updateApplicationStatus(jobId, applicationId, { status });
      fetchEmployerData(); // Refresh data
    } catch (err) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.error || 'Failed to update application status');
      } else {
        setError('An unexpected error occurred');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Employer Dashboard</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Total Jobs Posted</h3>
          <p className="text-3xl font-bold text-indigo-600">{stats.totalJobs}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Active Jobs</h3>
          <p className="text-3xl font-bold text-green-600">{stats.activeJobs}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Total Applications</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalApplications}</p>
        </div>
      </div>

      <div className="space-y-6">
        {postedJobs.map((job) => (
          <div key={job._id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{job.title}</h2>
              <span
                className={`px-2 py-1 rounded text-sm ${
                  job.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}
              >
                {job.status}
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              Location: {job.location} | Posted: {new Date(job.createdAt).toLocaleDateString()}
            </p>
            <div className="space-y-4">
              <h3 className="font-semibold">Applications ({job.applications.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {job.applications.map((application) => (
                  <ApplicationCard
                    key={application._id}
                    jobId={job._id}
                    application={application}
                    onStatusUpdate={(status) =>
                      handleStatusUpdate(job._id, application._id, status)
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}