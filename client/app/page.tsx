import JobList from '@/components/jobs/JobList';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Find Your Next Career Opportunity</h1>
        <JobList />
      </div>
    </main>
  );
}
