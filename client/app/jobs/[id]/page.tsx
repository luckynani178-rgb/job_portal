'use client';

import JobDetails from '@/components/jobs/JobDetails';

export default function JobDetailsPage({ params }: { params: { id: string } }) {
  return <JobDetails jobId={params.id} />;
}