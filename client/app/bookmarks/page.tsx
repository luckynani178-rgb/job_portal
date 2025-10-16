'use client';

import { useEffect, useState } from 'react';
import { jobs } from '@/utils/api';
import JobCard from '@/components/jobs/JobCard';
import { Job } from '@/types';

export default function BookmarkedJobs() {
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarkedJobs = async () => {
      const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
      if (bookmarks.length === 0) {
        setLoading(false);
        return;
      }

      try {
        const jobPromises = bookmarks.map((id: string) => jobs.getById(id));
        const responses = await Promise.all(jobPromises);
        const jobsData = responses.map(response => {
          const job = response.data;
          if (typeof job.type === 'string' && !['government', 'corporate', 'internship', 'apprenticeship', 'non-technical'].includes(job.type)) {
            job.type = 'corporate'; // Default to corporate if type is invalid
          }
          return job;
        });
        setBookmarkedJobs(jobsData);
      } catch (error) {
        console.error('Error fetching bookmarked jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookmarkedJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Bookmarked Jobs</h1>
      
      {bookmarkedJobs.length === 0 ? (
        <div className="text-center text-gray-500">
          <p>No bookmarked jobs found.</p>
          <p className="mt-2">
            Start browsing jobs and bookmark the ones you&apos;re interested in!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}