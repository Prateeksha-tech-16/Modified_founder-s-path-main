
import React from 'react';
import { COMPANIES } from '../constants';

export const Analytics: React.FC = () => {
  // Convert funding strings into approximate millions for comparison.
  const parseFunding = (funding: string): number => {
    const value = String(funding || '').replace(/,/g, '');
    const number = parseFloat(value.replace(/[^0-9.]/g, ''));

    if (!Number.isFinite(number)) return 0;

    if (/B|b|billion/i.test(value)) return number * 1000;
    if (/M|m|million/i.test(value)) return number;
    if (/K|k|thousand/i.test(value)) return number / 1000;

    return number;
  };

  // Industry distribution
  const industryCounts: Record<string, number> = {};

  COMPANIES.forEach((company) => {
    const industry = company.industry.split(' / ')[0].trim();
    industryCounts[industry] = (industryCounts[industry] || 0) + 1;
  });

  const industryData = Object.entries(industryCounts)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / Math.max(COMPANIES.length, 1)) * 100)
    }))
    .sort((a, b) => b.count - a.count);

  // Funding distribution
  const fundingData = COMPANIES
    .map((company) => ({
      name: company.name,
      amount: parseFunding(company.funding),
      display: company.funding
    }))
    .filter((company) => company.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const topFunding = fundingData.slice(0, 8);
  const maxFunding = Math.max(...topFunding.map((item) => item.amount), 1);

  const totalIndustries = Object.keys(industryCounts).length;
  const companiesWithFunding = fundingData.length;

  const topIndustry = industryData[0];

  return (
    <div className="space-y-6 animate-fade-in pb-10">

      {/* Dashboard Heading */}
      <div>
        <h2 className="text-2xl font-serif font-bold text-taupe-900">
          Startup Analytics
        </h2>
        <p className="text-sm text-taupe-700 mt-1">
          Explore industry patterns and funding trends across your company database.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        <div className="bg-earth-500 p-6 rounded-2xl shadow-sm">
          <p className="text-sm text-taupe-800 uppercase tracking-wider">
            Companies Tracked
          </p>
          <p className="text-4xl font-serif text-taupe-900 mt-3">
            {COMPANIES.length}
          </p>
          <p className="text-xs text-taupe-700 mt-2">
            Companies in your database
          </p>
        </div>

        <div className="bg-earth-500 p-6 rounded-2xl shadow-sm">
          <p className="text-sm text-taupe-800 uppercase tracking-wider">
            Industries Covered
          </p>
          <p className="text-4xl font-serif text-taupe-900 mt-3">
            {totalIndustries}
          </p>
          <p className="text-xs text-taupe-700 mt-2">
            Distinct industry categories
          </p>
        </div>

        <div className="bg-earth-500 p-6 rounded-2xl shadow-sm">
          <p className="text-sm text-taupe-800 uppercase tracking-wider">
            Funding Records
          </p>
          <p className="text-4xl font-serif text-taupe-900 mt-3">
            {companiesWithFunding}
          </p>
          <p className="text-xs text-taupe-700 mt-2">
            Companies with readable funding figures
          </p>
        </div>

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Industry Chart */}
        <div className="bg-earth-100 p-6 rounded-2xl border border-earth-300 shadow-sm">
          <h3 className="text-xl font-serif text-taupe-900">
            Industry Distribution
          </h3>
          <p className="text-xs text-taupe-600 mt-1 mb-6">
            Number of companies in each industry
          </p>

          <div className="space-y-5">
            {industryData.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="font-medium text-taupe-900">
                    {item.name}
                  </span>
                  <span className="text-taupe-700">
                    {item.count} ({item.percentage}%)
                  </span>
                </div>

                <div className="w-full h-3 bg-earth-300 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-taupe-900 rounded-full transition-all duration-700"
                    style={{ width: `${item.percentage}%` }}
                    title={`${item.count} companies`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Funding Chart */}
        <div className="bg-earth-100 p-6 rounded-2xl border border-earth-300 shadow-sm">
          <h3 className="text-xl font-serif text-taupe-900">
            Top Funded Companies
          </h3>
          <p className="text-xs text-taupe-600 mt-1 mb-6">
            Highest reported funding figures in your database
          </p>

          {topFunding.length > 0 ? (
            <div className="space-y-5">
              {topFunding.map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between gap-3 text-sm mb-2">
                    <span className="font-medium text-taupe-900 truncate">
                      {item.name}
                    </span>
                    <span className="text-taupe-700 shrink-0">
                      {item.display}
                    </span>
                  </div>

                  <div className="w-full h-4 bg-earth-300 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-taupe-900 rounded-full transition-all duration-700"
                      style={{
                        width: `${(item.amount / maxFunding) * 100}%`
                      }}
                      title={item.display}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-taupe-600">
              No readable funding records are available.
            </p>
          )}
        </div>

      </div>

      {/* Industry Leader */}
      {topIndustry && (
        <div className="bg-taupe-900 text-earth-100 p-7 rounded-2xl shadow-lg">
          <p className="text-xs uppercase tracking-widest text-earth-300">
            Database Insight
          </p>

          <h3 className="text-2xl font-serif mt-3">
            {topIndustry.name} leads your dataset
          </h3>

          <p className="text-sm text-earth-200 mt-3 leading-relaxed">
            {topIndustry.name} has {topIndustry.count} companies,
            representing {topIndustry.percentage}% of the companies
            currently tracked in Founder&apos;s Path.
          </p>
        </div>
      )}

      {/* Data Note */}
      <div className="bg-earth-100 border border-earth-300 rounded-xl p-4">
        <p className="text-xs text-taupe-700 leading-relaxed">
          <strong>Data note:</strong> These charts are calculated from the
          companies currently available in your database. Funding figures
          are approximate and use the units supplied in the original records.
          They should not be treated as audited financial data.
        </p>
      </div>

    </div>
  );
};
