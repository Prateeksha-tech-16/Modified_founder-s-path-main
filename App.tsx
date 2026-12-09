
import React, { useState } from 'react';
import { Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';

import { Layout } from './components/Layout';
import { BreakEvenCalculator } from './components/BreakEvenCalculator';
import { CACLTCalculator } from './components/CACLTCalculator';
import { FinancialProjection } from './components/FinancialProjection';
import { FounderMatching } from './components/FounderMatching';
import { CompanyCard } from './components/CompanyCard';
import { CompanyDetail } from './components/CompanyDetail';
import { FoundersList } from './components/FoundersList';
import { FounderDetail } from './components/FounderDetail';
import { StartupGuide } from './components/StartupGuide';
import { AiAdvisor } from './components/AiAdvisor';
import { Analytics } from './components/Analytics';
import { Tools } from './components/Tools';
import { StartupBuilder } from './components/StartupBuilder';
import { Workspace } from './components/Workspace';
import { AiQueryResults } from './components/AiQueryResults';

import { STARTUP_GUIDE } from './constants';
import { CompanyData, FounderProfile, MarketingIdea } from './types';
import { FoundersCard } from './components/Founderscard';

import { useAppData } from './context/DataContext';
import Login from './components/Login';
import Signup from './components/Signup';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
  const {
    companies,
    founders,
    marketingStrategies
  } = useAppData();

  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const [foundfounders, setFoundfounders] = useState<FounderProfile[]>([]);
  const [foundcompanies, setFoundcompanies] = useState<CompanyData[]>([]);
  const [foundMarketingIdeas, setFoundMarketingIdeas] = useState<MarketingIdea[]>([]);

  const categories = [
    'All',
    'B2B',
    'B2C',
    'Marketplace',
    'SaaS',
    'Fintech',
    'AI',
    'Hardware',
    'Social',
    'E-commerce',
    'Other'
  ];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    performSearch(query, selectedCategory);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const category = e.target.value;
    setSelectedCategory(category);
    performSearch(searchQuery, category);
  };

  const performSearch = (query: string, category: string) => {
    if (query.length > 1 || category !== 'All') {

      const filteredcompanies = companies.filter(c => {
        const matchesQuery = query.length > 1 ? (
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.industry.toLowerCase().includes(query.toLowerCase()) ||
          c.marketGap.toLowerCase().includes(query.toLowerCase()) ||
          c.solution.toLowerCase().includes(query.toLowerCase())
        ) : true;

        const matchesCategory = category === 'All'
          ? true
          : c.category === category;

        return matchesQuery && matchesCategory;
      });

      setFoundcompanies(filteredcompanies);

      const filteredMarketing = marketingStrategies.filter(m => {
        const matchesQuery = query.length > 1 ? (
          m.title.toLowerCase().includes(query.toLowerCase()) ||
          m.description.toLowerCase().includes(query.toLowerCase())
        ) : true;

        const matchesCategory = category === 'All'
          ? true
          : m.businessCategories.includes(category);

        return matchesQuery && matchesCategory;
      });

      setFoundMarketingIdeas(filteredMarketing);

      const categoryMatchedCompanyIds = companies
        .filter(c => category === 'All' ? true : c.category === category)
        .map(c => c.id);

      const filteredfounders = founders.filter(f => {
        const matchesQuery = query.length > 1 ? (
          f.name.toLowerCase().includes(query.toLowerCase()) ||
          f.companyId.toLowerCase().includes(query.toLowerCase())
        ) : true;

        const matchesCategory = category === 'All'
          ? true
          : categoryMatchedCompanyIds.includes(f.companyId);

        return matchesQuery && matchesCategory;
      });

      setFoundfounders(filteredfounders);

    } else {
      setFoundcompanies([]);
      setFoundfounders([]);
      setFoundMarketingIdeas([]);
    }
  };

  const handleAiSearch = () => {
    if (searchQuery.trim()) {
      navigate('/analysis');
    }
  };

  const handleCompanyClick = (company: CompanyData) => {
    navigate(`/companies/${company.id}`);
  };

  const handleFounderClick = (founder: FounderProfile) => {
    navigate(`/founders/${founder.id}`);
  };

  return (
    <Layout>
      <Routes>

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Application Routes */}
        <Route element={<ProtectedRoute />}>

          {/* Dashboard */}
          <Route
            path="/"
            element={
              <div className="animate-fade-in space-y-5">

                <PageHeader
                  title="Dashboard"
                  description="Welcome back, Founder. Here's your startup overview."
                />

                {/* Hero Section */}
                <div className="text-center p">
                  <h2 className="text-6xl md:text-7xl font-serif text-taupe-900 mb-4 tracking-tight leading-tight">
                    Startup Founder<br />Research Platform
                  </h2>

                  <p className="text-xl text-taupe-800 font-light tracking-wide">
                    Analyze Niche Potential & Market Success
                  </p>
                </div>

                {/* Search Section */}
                <div className="bg-earth-500 p-8 rounded-3xl shadow-sm relative z-20">

                  <h3 className="text-2xl font-serif text-taupe-900 mb-4">
                    Research Market Ideas
                  </h3>

                  <div className="flex flex-col md:flex-row gap-4">

                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={handleSearch}
                        placeholder="Write your idea (e.g., AI for legal docs, marketplace for vintage cars)..."
                        className="w-full bg-earth-100 border-none rounded-xl py-4 px-6 text-taupe-900 placeholder-taupe-800/50 focus:ring-2 focus:ring-taupe-900 outline-none text-lg"
                      />
                    </div>

                    <div className="md:w-48">
                      <select
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                        className="w-full bg-earth-100 border-none rounded-xl py-4 px-4 text-taupe-900 focus:ring-2 focus:ring-taupe-900 outline-none text-lg appearance-none cursor-pointer"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      onClick={handleAiSearch}
                      className="bg-taupe-900 text-white px-8 py-4 rounded-xl hover:bg-black transition-colors font-bold flex items-center justify-center space-x-2"
                    >
                      <span>Analyze Idea</span>

                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </button>

                  </div>

                  {/* Search Results */}
                  {(searchQuery.length > 1 || selectedCategory !== 'All') && (
                    <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-2xl shadow-xl border border-earth-300 overflow-hidden z-50 p-2 max-h-[400px] overflow-y-auto">

                      {foundcompanies.length > 0 ||
                      foundfounders.length > 0 ||
                      foundMarketingIdeas.length > 0 ? (

                        <div className="grid gap-4">

                          {/* Related Companies */}
                          {foundcompanies.length > 0 && (
                            <div>
                              <h4 className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-taupe-500 border-b border-earth-100">
                                Related companies
                              </h4>

                              {foundcompanies.map(company => (
                                <div
                                  key={company.id}
                                  className="p-4 hover:bg-earth-50 rounded-xl transition-colors flex items-center space-x-4 cursor-pointer"
                                  onClick={() => handleCompanyClick(company)}
                                >
                                  <div className="w-10 h-10 bg-taupe-900 text-white rounded-lg flex items-center justify-center font-serif font-bold text-lg">
                                    {company.logoInitial}
                                  </div>

                                  <div>
                                    <h5 className="font-bold text-taupe-900">
                                      {company.name}
                                    </h5>

                                    <p className="text-xs text-taupe-600">
                                      {company.industry} • {company.category}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Marketing Strategies */}
                          {foundMarketingIdeas.length > 0 && (
                            <div>
                              <h4 className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-taupe-500 border-b border-earth-100">
                                Marketing Strategies
                              </h4>

                              {foundMarketingIdeas.map(idea => (
                                <div
                                  key={idea.id}
                                  className="p-4 hover:bg-earth-50 rounded-xl transition-colors flex items-center space-x-4 cursor-pointer"
                                  onClick={() => navigate('/tools')}
                                >
                                  <div className="w-10 h-10 bg-earth-200 text-taupe-900 rounded-lg flex items-center justify-center font-serif font-bold text-lg">
                                    M
                                  </div>

                                  <div>
                                    <h5 className="font-bold text-taupe-900">
                                      {idea.title}
                                    </h5>

                                    <p className="text-xs text-taupe-600">
                                      {idea.category} • {idea.impact} Impact
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Related Founders */}
                          {foundfounders.length > 0 && (
                            <div>
                              <h4 className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-taupe-500 border-b border-earth-100">
                                Related founders
                              </h4>

                              {foundfounders.map(founder => (
                                <div
                                  key={founder.id}
                                  className="p-4 hover:bg-earth-50 rounded-xl transition-colors flex items-start space-x-4 cursor-pointer"
                                  onClick={() => handleFounderClick(founder)}
                                >
                                  <div className="w-10 h-10 bg-taupe-900 text-white rounded-full flex items-center justify-center font-serif font-bold text-lg">
                                    {founder.name.charAt(0)}
                                  </div>

                                  <div>
                                    <h5 className="font-bold text-taupe-900">
                                      {founder.name}
                                    </h5>

                                    <p className="text-xs text-taupe-600">
                                      {founder.role} at {
                                        companies.find(c => c.id === founder.companyId)?.name ||
                                        founder.companyId
                                      }
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                        </div>

                      ) : (
                        <div className="p-8 text-center text-taupe-500">
                          No results found matching your criteria.
                        </div>
                      )}

                    </div>
                  )}

                </div>

                {/* Main Grid */}
                <div className="grid md:grid-cols-3 gap-6">

                  {/* Featured Companies */}
                  <div className="bg-earth-500 p-8 rounded-3xl col-span-2 shadow-sm hover:shadow-md transition-shadow">

                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-serif text-taupe-900">
                        Featured companies
                      </h3>

                      <Link
                        to="/companies"
                        className="text-sm font-bold text-taupe-800 hover:text-taupe-900 uppercase tracking-widest"
                      >
                        View All
                      </Link>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {companies.slice(0, 6).map(company => (
                        <div
                          key={company.id}
                          onClick={() => handleCompanyClick(company)}
                          className="bg-white/50 hover:bg-white p-1 rounded-2xl transition-all cursor-pointer border border-taupe-800/5 group"
                        >
                          <CompanyCard company={company} />
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Top Founders */}
                  <div className="bg-earth-400 p-8 rounded-3xl shadow-sm flex flex-col">

                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-serif text-taupe-900">
                        Top founders
                      </h3>

                      <Link
                        to="/founders"
                        className="text-sm font-bold text-taupe-800 hover:text-taupe-900 uppercase tracking-widest"
                      >
                        All
                      </Link>
                    </div>

                    <div className="space-y-4 flex-1">
                      {founders.slice(0, 3).map(founder => (
                        <div
                          key={founder.id}
                          onClick={() => handleFounderClick(founder)}
                          className="flex items-center space-x-4 p-3 hover:bg-earth-300/50 rounded-xl transition-colors cursor-pointer group"
                        >
                          <FoundersCard founder={founder} />
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

                {/* Marketing Strategies */}
                <div className="bg-earth-500 p-8 rounded-3xl shadow-sm">

                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-serif text-taupe-900">
                      Marketing Strategies
                    </h3>

                    <Link
                      to="/tools"
                      className="text-sm font-bold text-taupe-800 hover:text-taupe-900 uppercase tracking-widest"
                    >
                      Explore Tools
                    </Link>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    {marketingStrategies.slice(0, 3).map(strategy => (
                      <Link
                        to="/tools"
                        key={strategy.id}
                        className="bg-white/30 p-6 rounded-2xl border border-taupe-800/5 hover:bg-white/50 transition-all block group"
                      >
                        <div className="flex justify-between items-start mb-4">

                          <span className="text-[10px] font-bold px-2 py-1 bg-taupe-900 text-white rounded uppercase tracking-widest">
                            {strategy.category}
                          </span>

                          <span className="text-[10px] font-bold text-taupe-500 uppercase tracking-widest">
                            {strategy.impact} Impact
                          </span>

                        </div>

                        <h4 className="text-lg font-bold text-taupe-900 mb-2">
                          {strategy.title}
                        </h4>

                        <p className="text-sm text-taupe-700 line-clamp-2 mb-4">
                          {strategy.description}
                        </p>

                        <div className="flex items-center text-xs font-bold text-taupe-900 group-hover:translate-x-1 transition-transform">
                          Learn More <span className="ml-1">→</span>
                        </div>

                      </Link>
                    ))}
                  </div>

                </div>

                {/* Startup Guide */}
                <div className="bg-taupe-900 p-10 rounded-3xl text-white">

                  <div className="flex justify-between items-center mb-10">

                    <div>
                      <h3 className="text-3xl font-serif mb-2">
                        Startup Roadmap
                      </h3>

                      <p className="text-taupe-400">
                        Step-by-step guide from ideation to scaling.
                      </p>
                    </div>

                    <Link
                      to="/guide"
                      className="px-6 py-2 border border-taupe-700 rounded-xl hover:bg-taupe-800 transition-colors text-sm font-bold"
                    >
                      Full Guide
                    </Link>

                  </div>

                  <div className="grid md:grid-cols-4 gap-6">
                    {STARTUP_GUIDE.slice(0, 4).map((step, index) => (
                      <div key={step.id} className="relative group">

                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                          {step.icon}
                        </div>

                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-earth-500 text-taupe-900 rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>

                        <h4 className="text-lg font-bold mb-2">
                          {step.title}
                        </h4>

                        <p className="text-xs text-taupe-400 line-clamp-3 leading-relaxed">
                          {step.description}
                        </p>

                      </div>
                    ))}
                  </div>

                </div>

                {/* Footer Contact */}
                <div className="bg-earth-600 p-8 rounded-3xl text-earth-100 flex flex-col md:flex-row justify-between items-end">

                  <div>
                    <h3 className="text-2xl font-serif mb-2">
                      Contact Us
                    </h3>

                    <p className="opacity-80">
                      support@Founder&apos;s Path.com
                    </p>

                    <p className="opacity-80">
                      +1-800-555-0123
                    </p>
                  </div>

                  <div className="flex space-x-4 mt-4 md:mt-0">

                    <div className="w-10 h-10 bg-earth-500 rounded-lg flex items-center justify-center text-taupe-900 hover:bg-earth-100 transition-colors cursor-pointer">
                      <span className="font-bold">in</span>
                    </div>

                    <div className="w-10 h-10 bg-earth-500 rounded-lg flex items-center justify-center text-taupe-900 hover:bg-earth-100 transition-colors cursor-pointer">
                      <span className="font-bold">X</span>
                    </div>

                    <div className="w-10 h-10 bg-earth-500 rounded-lg flex items-center justify-center text-taupe-900 hover:bg-earth-100 transition-colors cursor-pointer">
                      <span className="font-bold">fb</span>
                    </div>

                  </div>
                </div>

              </div>
            }
          />

          {/* Startup Builder */}
          <Route
            path="/builder"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="Startup Builder"
                  description="From idea to launch strategy. Map your white space."
                />
                <StartupBuilder />
              </div>
            }
          />

          {/* Workspace */}
          <Route
            path="/workspace"
            element={<Workspace />}
          />

          {/* Analytics */}
          <Route
            path="/analytics"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="Data & Insights"
                  description="Visualizing success patterns across industries."
                />
                <Analytics />
              </div>
            }
          />

          {/* Tier 2: Financial Tools - Break-even Calculator */}
          <Route
            path="/break-even"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="Break-even Calculator"
                  description="Calculate the sales needed to cover your startup costs and estimate monthly profit or loss."
                />
                <BreakEvenCalculator />
              </div>
            }
          />
          <Route
  path="/cac-ltv"
  element={
    <div className="animate-fade-in">
      <PageHeader
        title="CAC & LTV Calculator"
        description="Calculate customer acquisition cost, lifetime value, and customer profitability."
      />
      <CACLTCalculator />
    </div>
  }
/>
<Route
  path="/financial-projection"
  element={
    <div className="animate-fade-in">
      <PageHeader
        title="3-Year Financial Projection"
        description="Forecast your startup revenue, operating expenses, and profitability over three years."
      />
      <FinancialProjection />
    </div>
  }
/>
<Route
  path="/founder-matching"
  element={
    <div className="animate-fade-in">
      <PageHeader
        title="Founder Matching Quiz"
        description="Discover founders based on your preferred expertise and professional roles."
      />
      <FounderMatching />
    </div>
  }
/>

          {/* Existing Startup Tools */}
          <Route
            path="/tools"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="Startup Tools"
                  description="Quantify your business model and marketing impact."
                />
                <Tools />
              </div>
            }
          />

          {/* Companies */}
          <Route
            path="/companies"
            element={
              <CompaniesPage handleCompanyClick={handleCompanyClick} />
            }
          />

          <Route
            path="/companies/:id"
            element={<CompanyDetailPage />}
          />

          {/* Founders */}
          <Route
            path="/founders"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="Founder Profiles"
                  description="Learn from the best. Success patterns of top entrepreneurs."
                />
                <FoundersPage handleFounderClick={handleFounderClick} />
              </div>
            }
          />

          <Route
            path="/founders/:id"
            element={<FounderDetailPage />}
          />

          {/* Startup Guide */}
          <Route
            path="/guide"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="Step-by-Step Guide"
                  description="Track your startup progress from ideation to scaling."
                />
                <StartupGuide />
              </div>
            }
          />

          {/* AI Advisor */}
          <Route
            path="/advisor"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="AI Strategic Advisor"
                  description="Get instant answers and strategic advice for your venture."
                />
                <AiAdvisor />
              </div>
            }
          />

          {/* AI Idea Analysis */}
          <Route
            path="/analysis"
            element={
              <div className="animate-fade-in">
                <PageHeader
                  title="Analysis Of Your Idea"
                  description={`Deep dive into your idea: "${searchQuery}" in ${selectedCategory}`}
                />

                <AiQueryResults
                  query={searchQuery}
                  category={selectedCategory}
                  onBack={() => navigate('/')}
                />
              </div>
            }
          />

        </Route>
      </Routes>
    </Layout>
  );
}


// Reusable Page Header
const PageHeader = ({
  title,
  description
}: {
  title: string;
  description: string;
}) => (
  <div className="mb-10 flex justify-between items-end border-b border-earth-300 pb-6">

    <div>
      <h1 className="text-4xl font-serif font-medium text-taupe-900 capitalize tracking-tight">
        {title}
      </h1>

      <p className="text-taupe-800 text-base mt-2 font-light">
        {description}
      </p>
    </div>

    <div className="hidden sm:block text-xs text-taupe-800 font-mono opacity-60">
      {new Date().toLocaleDateString()}
    </div>

  </div>
);


// Companies Page
const CompaniesPage = ({
  handleCompanyClick
}: {
  handleCompanyClick: (c: CompanyData) => void;
}) => {
  const { companies, loading, error } = useAppData();

  if (loading) {
    return <p className="p-6 text-center">Loading companies...</p>;
  }

  if (error) {
    return <p className="p-6 text-center text-red-500">Error: {error}</p>;
  }

  return (
    <div className="animate-fade-in">

      <PageHeader
        title="Market Intelligence"
        description="Deep dive into competitor data and market gaps."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map(company => (
          <CompanyCard
            key={company.id}
            company={company}
            onClick={() => handleCompanyClick(company)}
          />
        ))}
      </div>

    </div>
  );
};


// Company Detail Page
const CompanyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { companies, loading, error } = useAppData();

  if (loading) return <p>Loading companies...</p>;
  if (error) return <p>{error}</p>;

  const company = companies.find(c => c.id === id);

  if (!company) return <div>Company not found</div>;

  return (
    <CompanyDetail
      company={company}
      onBack={() => navigate('/companies')}
    />
  );
};


// Founders Page
const FoundersPage = ({
  handleFounderClick
}: {
  handleFounderClick: (f: FounderProfile) => void;
}) => (
  <FoundersList onFounderClick={handleFounderClick} />
);


// Founder Detail Page
const FounderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { founders, loading, error } = useAppData();

  if (loading) return <p>Loading founders...</p>;
  if (error) return <p>{error}</p>;

  const founder = founders.find(f => f.id === id);

  if (!founder) return <div>Founder not found</div>;

  return (
    <FounderDetail
      founder={founder}
      onBack={() => navigate('/founders')}
    />
  );
};


export default App;
