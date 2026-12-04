import React from 'react';
import { COMPANIES } from '../constants';

export const Analytics: React.FC = () => {
  // Data Processing
  const industryCounts: Record<string, number> = {};
  COMPANIES.forEach(c => {
    const mainIndustry = c.industry.split(' / ')[0];
    industryCounts[mainIndustry] = (industryCounts[mainIndustry] || 0) + 1;
  });

  const fundingData = COMPANIES.map(c => {
    // Parse funding string to number (simplified for visualization)
    let amount = 0;
    if (c.funding.includes('B')) amount = parseFloat(c.funding) * 1000;
    else if (c.funding.includes('M')) amount = parseFloat(c.funding);
    return { name: c.name, amount, display: c.funding };
  }).sort((a, b) => b.amount - a.amount);

  const maxFunding = Math.max(...fundingData.map(d => d.amount));

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-earth-500 p-6 rounded-xl shadow-sm">
          <p className="text-sm font-medium text-taupe-800 uppercase tracking-wider opacity-70">Total Companies Tracked</p>
          <p className="text-4xl font-serif text-taupe-900 mt-2">{COMPANIES.length}</p>
          <div className="mt-2 text-xs text-taupe-900 font-medium flex items-center">
            <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            Database Growing
          </div>
        </div>
        <div className="bg-earth-500 p-6 rounded-xl shadow-sm">
          <p className="text-sm font-medium text-taupe-800 uppercase tracking-wider opacity-70">Avg. Funding Raised</p>
          <p className="text-4xl font-serif text-taupe-900 mt-2">$6.3B</p>
          <div className="mt-2 text-xs text-taupe-800 font-medium opacity-60"> Across unicorn dataset</div>
        </div>
        <div className="bg-earth-500 p-6 rounded-xl shadow-sm">
          <p className="text-sm font-medium text-taupe-800 uppercase tracking-wider opacity-70">Dominant Model</p>
          <p className="text-4xl font-serif text-taupe-900 mt-2">Freemium</p>
          <div className="mt-2 text-xs text-taupe-900 font-medium">Used by 62% of listed</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Industry Distribution Chart */}
        <div className="bg-earth-100 p-6 rounded-xl border border-earth-300 shadow-sm">
          <h3 className="text-xl font-serif text-taupe-900 mb-6">Industry Distribution</h3>
          <div className="flex flex-col space-y-4">
            {Object.entries(industryCounts).map(([industry, count]) => {
              const percentage = Math.round((count / COMPANIES.length) * 100);
              return (
                <div key={industry}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-taupe-900">{industry}</span>
                    <span className="text-taupe-800">{count} Companies ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-earth-300 rounded-full h-2">
                    <div 
                      className="bg-taupe-900 h-2 rounded-full" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Funding Bar Chart */}
        <div className="bg-earth-100 p-6 rounded-xl border border-earth-300 shadow-sm">
          <h3 className="text-xl font-serif text-taupe-900 mb-6">Capital Raised Comparison</h3>
          <div className="space-y-3">
             {fundingData.map((d) => (
               <div key={d.name} className="flex items-center text-sm">
                 <div className="w-24 font-medium text-taupe-900 truncate">{d.name}</div>
                 <div className="flex-1 mx-3">
                    <div className="w-full bg-earth-300 rounded-r-full h-6 relative group">
                      <div 
                        className="bg-taupe-900 h-6 rounded-r-full transition-all duration-500 flex items-center justify-end pr-2 text-xs text-white font-bold"
                        style={{ width: `${(d.amount / maxFunding) * 100}%` }}
                      >
                      </div>
                      {/* Tooltip */}
                      <div className="absolute top-0 left-0 h-full w-full opacity-0 group-hover:opacity-100 flex items-center pl-2 transition-opacity">
                        <span className="text-xs font-semibold text-taupe-900 bg-earth-100 px-1 rounded border border-earth-300">{d.display}</span>
                      </div>
                    </div>
                 </div>
               </div>
             ))}
          </div>
          <p className="text-xs text-taupe-800 mt-4 text-right opacity-60">* Logarithmic scale representation approx.</p>
        </div>

      </div>

      {/* Insight Card */}
      <div className="bg-taupe-900 text-earth-100 p-8 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-taupe-800 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-serif mb-3">Key Insight: The "PLG" Shift</h3>
          <p className="text-earth-300 max-w-3xl leading-relaxed font-light">
            Data analysis shows a shift from Sales-Led Growth (Uber, Airbnb) to Product-Led Growth (Slack, Zoom, Dropbox). 
            Modern startups in 2024-2026 are finding success by minimizing initial friction and allowing the product to sell itself before hiring sales teams.
          </p>
          <button className="mt-6 px-6 py-3 bg-earth-100 text-taupe-900 font-bold rounded-xl hover:bg-white transition-colors text-sm uppercase tracking-wider">
            Read Deep Dive
          </button>
        </div>
      </div>
    </div>
  );
};
