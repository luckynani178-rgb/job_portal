'use client';

import Link from 'next/link';
import BookmarkButton from './BookmarkButton';
import { Job } from '@/types';

interface JobCardProps {
  job: Pick<Job, '_id' | 'title' | 'company' | 'location' | 'type' | 'salary' | 'createdAt'>;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <Link href={`/jobs/${job._id}`}>
          <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
        </Link>
        <BookmarkButton jobId={job._id} />
      </div>
      <div className="flex items-center text-gray-600 mb-2">
        <svg
          className="h-5 w-5 mr-2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
        </svg>
        <span>{job.company}</span>
      </div>
      <div className="flex items-center text-gray-600 mb-2">
        <svg
          className="h-5 w-5 mr-2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
          <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
        </svg>
        <span>{job.location}</span>
      </div>
      <div className="flex justify-between items-center mt-4">
        <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">
          {job.type}
        </span>
        <span className="text-gray-600 text-sm">
          {job.salary.min && job.salary.max
            ? `$${job.salary.min.toLocaleString()} - $${job.salary.max.toLocaleString()}`
            : 'Salary not specified'}
        </span>
      </div>
      <div className="mt-4 text-sm text-gray-500">
        Posted {new Date(job.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}