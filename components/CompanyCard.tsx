import React from 'react';
import { CompanyData } from '../types';
import { Link } from 'react-router';

interface CompanyCardProps {
  company: CompanyData;
  onClick?: () => void;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company, onClick }) => {
  const content = (
    <div
      onClick={onClick}
      className="bg-earth-500 rounded-xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group border border-transparent hover:border-taupe-800/20 h-full"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full bg-earth-100 flex items-center justify-center text-2xl font-serif font-bold text-taupe-900 border border-earth-300 group-hover:bg-taupe-900 group-hover:text-earth-100 transition-colors duration-300">
            {company.logoInitial}
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-taupe-900 leading-tight">{company.name}</h3>
            <p className="text-xs text-taupe-800 font-medium uppercase tracking-wider mt-1 opacity-70">
              {company.industry}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-taupe-800/60 font-bold mb-1">Market Gap</p>
          <p className="text-sm text-taupe-900 line-clamp-2 leading-relaxed font-medium">{company.marketGap}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-taupe-800/60 font-bold mb-1">Key Success</p>
          <p className="text-sm text-taupe-900 line-clamp-2 leading-relaxed opacity-90">{company.keySuccessFactor}</p>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-taupe-800/10 flex justify-between items-center">
        <span className="text-xs text-taupe-800 font-mono opacity-60">EST. {company.founded}</span>
        <span className="text-xs font-bold text-taupe-900 uppercase tracking-wider flex items-center group-hover:underline decoration-1 underline-offset-4">
          View Profile
          <svg className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </div>
  );

  if (onClick) return content;

  return (
    <Link to={`/companies/${company.id}`} className="block h-full">
      {content}
    </Link>
  );
};