'use client';

import { useEffect, useState, useCallback } from 'react';
import { jobs } from '@/utils/api';
import JobCard from './JobCard';
import JobSearch from './JobSearch';
import { Job, SearchParams, ApiError } from '@/types';

interface JobCategoryProps {
  category: 'government' | 'corporate' | 'internship' | 'apprenticeship' | 'non-technical';
  title: string;
}

export default function JobCategory({ category, title }: JobCategoryProps) {
  const [jobList, setJobList] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = useCallback(async (params: SearchParams = {}) => {
    try {
      setLoading(true);
      const response = await jobs.getAll({ ...params, type: category });
      setJobList(response.data);
      setError('');
    } catch (err) {
      const error = err as ApiError;
      setError(error.message || 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleSearch = (searchParams: SearchParams) => {
    fetchJobs(searchParams);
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
      <h1 className="text-3xl font-bold mb-8">{title}</h1>
      
      <JobSearch onSearch={handleSearch} />
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobList.map((job: Job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>

      {jobList.length === 0 && !error && (
        <div className="text-center text-gray-500 mt-8">
          No {category} jobs found. Try adjusting your search criteria.
        </div>
      )}
    </div>
  );
}