'use client';

import { useState } from 'react';

import { SearchParams } from '@/types';

interface JobSearchProps {
  onSearch: (params: SearchParams) => void;
}

export default function JobSearch({ onSearch }: JobSearchProps) {
  const [isAdvancedSearch, setIsAdvancedSearch] = useState(false);
  const [searchParams, setSearchParams] = useState<SearchParams>({
    query: '',
    type: '',
    location: '',
    minSalary: undefined,
    maxSalary: undefined,
    sort: 'recent',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchParams);
  };

  const salaryRanges = [
    { min: 0, max: 30000, label: 'Up to $30,000' },
    { min: 30000, max: 50000, label: '$30,000 - $50,000' },
    { min: 50000, max: 75000, label: '$50,000 - $75,000' },
    { min: 75000, max: 100000, label: '$75,000 - $100,000' },
    { min: 100000, max: 150000, label: '$100,000 - $150,000' },
    { min: 150000, max: undefined, label: '$150,000+' },
  ];

  const handleSalaryRangeChange = (min?: number, max?: number) => {
    setSearchParams((prev) => ({
      ...prev,
      minSalary: min,
      maxSalary: max,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div>
          <input
            type="text"
            name="query"
            placeholder="Search jobs..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchParams.query}
            onChange={handleChange}
          />
        </div>
        <div>
          <select
            name="type"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchParams.type}
            onChange={handleChange}
          >
            <option value="">All Types</option>
            <option value="government">Government</option>
            <option value="corporate">Corporate</option>
            <option value="internship">Internship</option>
            <option value="apprenticeship">Apprenticeship</option>
            <option value="non-technical">Non-Technical</option>
          </select>
        </div>
        <div>
          <input
            type="text"
            name="location"
            placeholder="Location..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchParams.location}
            onChange={handleChange}
          />
        </div>
        <div>
          <select
            name="sort"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchParams.sort}
            onChange={handleChange}
          >
            <option value="recent">Most Recent</option>
            <option value="salary_high">Highest Salary</option>
            <option value="salary_low">Lowest Salary</option>
            <option value="relevance">Most Relevant</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <button
          type="button"
          onClick={() => setIsAdvancedSearch(!isAdvancedSearch)}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
        >
          {isAdvancedSearch ? 'Hide Advanced Search' : 'Show Advanced Search'}
        </button>
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Search
        </button>
      </div>

      {isAdvancedSearch && (
        <div className="mt-4 border-t pt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Salary Range</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {salaryRanges.map(({ min, max, label }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSalaryRangeChange(min, max)}
                className={`px-3 py-2 text-sm rounded-md border ${
                  searchParams.minSalary === min && searchParams.maxSalary === max
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                    : 'border-gray-300 hover:border-indigo-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}