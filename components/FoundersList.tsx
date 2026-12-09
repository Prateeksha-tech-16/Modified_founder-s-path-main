
import React, { useState } from 'react';
import { FounderProfile } from '../types';
import { FoundersCard } from './Founderscard';
import { useAppData } from '../context/DataContext';

interface FoundersListProps {
  onFounderClick: (founder: FounderProfile) => void;
}

export const FoundersList: React.FC<FoundersListProps> = ({
  onFounderClick
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const { founders, loading, error } = useAppData();

  if (loading) {
    return <p className="p-6 text-center">Loading founders...</p>;
  }

  if (error) {
    return (
      <p className="p-6 text-center text-red-500">
        Error loading founders: {error}
      </p>
    );
  }

  const filteredFounders = founders.filter((founder) =>
    founder.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    founder.companyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    founder.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-serif text-taupe-900 mb-2">
            Visionary Founders
          </h2>
          <p className="text-taupe-600">
            Explore the minds behind the world's most impactful companies.
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Search founders, companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-earth-300 rounded-xl py-3 px-5 text-taupe-900 placeholder-taupe-400 focus:ring-2 focus:ring-taupe-900 outline-none shadow-sm"
          />

          <svg
            className="absolute right-4 top-3.5 w-5 h-5 text-taupe-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFounders.map((founder) => (
          <div
            key={founder.id}
            onClick={() => onFounderClick(founder)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onFounderClick(founder);
              }
            }}
            role="button"
            tabIndex={0}
            className="bg-white rounded-2xl p-6 border border-earth-200 shadow-sm hover:shadow-md hover:border-taupe-300 transition-all cursor-pointer group flex flex-col h-full"
          >
            <FoundersCard founder={founder} />
          </div>
        ))}
      </div>

      {filteredFounders.length === 0 && (
        <div className="text-center py-20 bg-earth-50 rounded-2xl border border-earth-200 border-dashed">
          <p className="text-taupe-500 text-lg">
            No founders found matching "{searchQuery}"
          </p>

          <button
            onClick={() => setSearchQuery('')}
            className="mt-4 text-emerald-600 font-medium hover:underline"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};
