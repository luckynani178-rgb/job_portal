'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { jobs } from '@/utils/api';
import { User } from '@/types';

interface JobApplication {
  _id: string;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: string;
  job: {
    title: string;
    company: string;
  };
}

interface JobWithApplications {
  _id: string;
  title: string;
  company: string;
  status: 'active' | 'closed' | 'draft';
  applications: {
    applicant: {
      username: string;
    };
    status: 'pending' | 'accepted' | 'rejected';
    appliedAt: string;
  }[];
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [postedJobs, setPostedJobs] = useState<JobWithApplications[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  useEffect(() => {
    if (user?.role === 'employer') {
      fetchPostedJobs();
    } else {
      fetchApplications();
    }
  }, [user]);

  const fetchApplications = async () => {
    try {
      const response = await jobs.getApplications();
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const fetchPostedJobs = async () => {
    try {
      const response = await jobs.getPostedJobs();
      setPostedJobs(response.data);
    } catch (error) {
      console.error('Error fetching posted jobs:', error);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      {user.role === 'employer' ? (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Posted Jobs</h2>
          <div className="space-y-4">
            {postedJobs.map((job) => (
              <div key={job._id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                <p className="text-gray-600 mb-4">Company: {job.company}</p>
                <div>
                  <h4 className="font-medium mb-2">Applications:</h4>
                  <div className="space-y-2">
                    {job.applications.map((application: JobWithApplications['applications'][0], index: number) => (
                      <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded">
                        <span>{application.applicant.username}</span>
                        <span className="text-sm text-gray-500">
                          Applied: {new Date(application.appliedAt).toLocaleDateString()}
                        </span>
                        <span className={`px-2 py-1 rounded text-sm ${
                          application.status === 'accepted' ? 'bg-green-100 text-green-800' :
                          application.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {application.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Your Applications</h2>
          <div className="space-y-4">
            {applications.map((application) => (
              <div key={application._id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">{application.job.title}</h3>
                <p className="text-gray-600 mb-2">Company: {application.job.company}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm text-gray-500">
                    Applied: {new Date(application.appliedAt).toLocaleDateString()}
                  </span>
                  <span className={`px-2 py-1 rounded text-sm ${
                    application.status === 'accepted' ? 'bg-green-100 text-green-800' :
                    application.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {application.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}