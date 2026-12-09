import React, { useEffect, useState } from 'react';
import { CompanyData } from '../types';
import { analyzeCompanyWithAI } from '../services/geminiService';
import { supabase } from '../services/supabase';
import { 
  ComposedChart, 
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

interface CompanyDetailProps {
  company: CompanyData;
  onBack: () => void;
}

// Helper to parse currency strings like "$93B", "$12B", "-$2B" into numbers
const parseCurrency = (value: string): number => {
  if (!value) return 0;
  const clean = value.replace(/[$,]/g, '');
  const multiplier = clean.includes('B') ? 1000 : clean.includes('M') ? 1 : 1;
  const num = parseFloat(clean.replace(/[BM]/g, ''));
  return isNaN(num) ? 0 : num * multiplier;
};

export const CompanyDetail: React.FC<CompanyDetailProps> = ({ company, onBack }) => {
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(true);
  const [bookmarkError, setBookmarkError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const checkBookmark = async () => {
      setBookmarkLoading(true);
      setBookmarkError(null);

      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        if (isMounted) {
          setIsBookmarked(false);
          setBookmarkLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from('saved_companies')
        .select('id')
        .eq('user_id', user.id)
        .eq('company_id', String(company.id))
        .maybeSingle();

      if (isMounted) {
        if (error) setBookmarkError(error.message);
        setIsBookmarked(!!data);
        setBookmarkLoading(false);
      }
    };

    checkBookmark();
    return () => { isMounted = false; };
  }, [company.id]);

  const handleBookmark = async () => {
    setBookmarkLoading(true);
    setBookmarkError(null);

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      setBookmarkError('Please log in to save companies.');
      setBookmarkLoading(false);
      return;
    }

    if (isBookmarked) {
      const { error } = await supabase
        .from('saved_companies')
        .delete()
        .eq('user_id', user.id)
        .eq('company_id', String(company.id));

      if (error) setBookmarkError(error.message);
      else setIsBookmarked(false);
    } else {
      const { error } = await supabase
        .from('saved_companies')
        .insert({
          user_id: user.id,
          company_id: String(company.id),
          company_name: company.name,
          company_data: company
        });

      if (error) setBookmarkError(error.message);
      else setIsBookmarked(true);
    }

    setBookmarkLoading(false);
  };

  const handleAiAnalysis = async () => {
    setLoading(true);
    const result = await analyzeCompanyWithAI(company);
    setAiAnalysis(result);
    setLoading(false);
  };

  // Prepare Data for Charts
  const financialData = company.financials?.map(f => ({
    year: f.year,
    revenue: parseCurrency(f.revenue),
    profit: parseCurrency(f.profit),
    users: parseFloat(f.users?.replace(/[M+]/g, '') || '0')
  })) || [];

  const valuationData = company.valuationHistory?.map(v => ({
    year: v.year,
    amount: parseCurrency(v.amount),
    round: v.round
  })) || [];

  // Prepare Pie Chart Data (Latest Year Profit vs Cost)
  const latestFinancial = financialData[financialData.length - 1];
  const pieData = latestFinancial ? [
    { name: 'Profit', value: Math.max(0, latestFinancial.profit) },
    { name: 'Expenses', value: Math.max(0, latestFinancial.revenue - latestFinancial.profit) }
  ] : [];

  const COLORS = ['#10B981', '#EF4444']; // Emerald for Profit, Red for Expenses

  return (
    <div className="animate-fade-in">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-taupe-800 hover:text-taupe-900 hover:-translate-y-0.5 transition-all duration-200 text-sm font-medium"
      >
        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to List
      </button>

      <div className="bg-earth-100 rounded-2xl shadow-sm border border-earth-300 overflow-hidden">
        {/* Header */}
        <div className="bg-earth-200 p-8 border-b border-earth-300">   
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 rounded-xl bg-earth-100 flex items-center justify-center text-4xl font-bold font-serif text-taupe-900 border border-earth-300 shadow-sm">
                {company.logoInitial}
              </div>
              <div>
                <h1 className="text-3xl font-bold font-serif text-taupe-900 tracking-tight">{company.name}</h1>
                <div className="flex items-center mt-2 space-x-3 text-taupe-800">
                    <span className="bg-earth-100 px-3 py-1 rounded-full text-xs font-semibold border border-earth-300">{company.industry}</span>
                    <span className="text-sm">•</span>
                    <span className="text-sm">Founded {company.founded}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-col items-start gap-1">
                <button
                  type="button"
                  onClick={handleBookmark}
                  disabled={bookmarkLoading}
                  className={`px-4 py-3 rounded-lg border text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 ${isBookmarked ? 'bg-taupe-900 text-white border-taupe-900' : 'bg-earth-100 text-taupe-900 border-earth-300 hover:bg-earth-50'}`}
                >
                  {bookmarkLoading ? 'Please wait...' : isBookmarked ? '✓ Saved' : '☆ Save Company'}
                </button>
                {bookmarkError && (
                  <p className="text-xs text-red-600 max-w-[220px]">{bookmarkError}</p>
                )}
              </div>
              <div className="px-5 py-2 bg-earth-100 rounded-lg border border-earth-300 shadow-sm">
                <p className="text-[10px] text-taupe-500 uppercase tracking-wider font-bold mb-1">Total Funding</p>
                <p className="font-bold text-taupe-900 text-lg">{company.funding}</p>
              </div>
              {company.employeeCount && (
                <div className="px-5 py-2 bg-earth-100 rounded-lg border border-earth-300 shadow-sm hidden md:block">
                  <p className="text-[10px] text-taupe-500 uppercase tracking-wider font-bold mb-1">Employees</p>
                  <p className="font-bold text-taupe-900 text-lg">{company.employeeCount}</p>
                </div>
              )}
              {company.headquarters && (
                <div className="px-5 py-2 bg-earth-100 rounded-lg border border-earth-300 shadow-sm hidden md:block">
                  <p className="text-[10px] text-taupe-500 uppercase tracking-wider font-bold mb-1">HQ</p>
                  <p className="font-bold text-taupe-900 text-lg">{company.headquarters}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-earth-300">
          {/* Left Column: Core Info */}
          <div className="lg:col-span-2 p-8 space-y-10">
            
            {company.modernFocus2026 && (
              <div className="bg-taupe-900 text-earth-100 p-6 rounded-xl shadow-md">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-2 text-earth-300">2026 Strategic Focus</h3>
                <p className="text-lg font-serif leading-relaxed">"{company.modernFocus2026}"</p>
              </div>
            )}

            {/* Financial Charts Section */}
            {financialData.length > 0 && (
              <section className="bg-white p-6 rounded-xl border border-earth-300 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-6 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 mr-2"></span>
                  Financial Performance (Revenue vs Profit)
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={financialData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="year" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}B`} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#FFF', borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                        formatter={(value) => [`$${((Number(value) || 0) / 1000).toFixed(1)}B`, '']}
                      />
                      <Legend />
                      <Bar dataKey="revenue" name="Revenue" fill="#D1D5DB" radius={[4, 4, 0, 0]} barSize={40} />
                      <Line type="monotone" dataKey="profit" name="Profit/Loss" stroke="#10B981" strokeWidth={3} dot={{r: 4}} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </section>
            )}

            {/* Valuation Growth Chart */}
            {valuationData.length > 0 && (
              <section className="bg-white p-6 rounded-xl border border-earth-300 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-6 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-blue-600 mr-2"></span>
                  Valuation Growth Trajectory
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={valuationData}>
                      <defs>
                        <linearGradient id="colorValuation" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="year" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}B`} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#FFF', borderRadius: '8px', border: '1px solid #E5E7EB' }}
                        formatter={(value) => [`$${((Number(value) || 0) / 1000).toFixed(1)}B`, 'Valuation']}
                      />
                      <Area type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorValuation)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>
            )}

            <section>
              <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4 flex items-center">
                <span className="w-2 h-2 rounded-full bg-taupe-900 mr-2"></span>
                The Market Gap
              </h3>
              <p className="text-taupe-900 leading-relaxed bg-earth-50 p-6 rounded-xl border border-earth-300">
                {company.marketGap}
              </p>
            </section>

            {/* SWOT Analysis */}
            {(company.strengths || company.weaknesses) && (
              <section className="grid md:grid-cols-2 gap-6">
                {company.strengths && (
                  <div>
                    <h3 className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-4 flex items-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                      Core Strengths
                    </h3>
                    <ul className="space-y-2">
                      {company.strengths.map((item, i) => (
                        <li key={i} className="flex items-start text-sm text-taupe-800">
                          <svg className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {company.weaknesses && (
                  <div>
                    <h3 className="text-sm font-bold text-red-800 uppercase tracking-wider mb-4 flex items-center">
                      <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                      Critical Weaknesses
                    </h3>
                    <ul className="space-y-2">
                      {company.weaknesses.map((item, i) => (
                        <li key={i} className="flex items-start text-sm text-taupe-800">
                          <svg className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            <section>
              <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4 flex items-center">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mr-2"></span>
                Growth Strategy
              </h3>
              <p className="text-taupe-900 leading-relaxed">
                {company.growthStrategy}
              </p>
            </section>

            {/* Pivot Decisions */}
            {company.pivotDecisions && (
              <section>
                <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-amber-500 mr-2"></span>
                  Key Pivot Decisions
                </h3>
                <div className="space-y-4">
                  {company.pivotDecisions.map((pivot, i) => (
                    <div key={i} className="bg-amber-50 border-l-4 border-amber-400 p-4 text-sm text-taupe-900">
                      {pivot}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4 flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-600 mr-2"></span>
                Marketing & Channels
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-earth-50 border border-earth-300 p-5 rounded-xl hover:border-taupe-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                  <h4 className="font-semibold text-taupe-900 mb-2 text-sm">Paid Acquisition</h4>
                  <p className="text-sm text-taupe-800 leading-relaxed">{company.marketing.paidAds}</p>
                </div>
                <div className="bg-earth-50 border border-earth-300 p-5 rounded-xl hover:border-taupe-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                  <h4 className="font-semibold text-taupe-900 mb-2 text-sm">Organic Growth</h4>
                  <p className="text-sm text-taupe-800 leading-relaxed">{company.marketing.organic}</p>
                </div>
              </div>
            </section>
            
            <section>
              <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4">Origin Story</h3>
              <p className="text-taupe-800 italic border-l-4 border-taupe-900 pl-6 py-2">
                "{company.history}"
              </p>
            </section>

          </div>

          {/* Right Column: Stats & AI */}
          <div className="p-8 bg-earth-200/50 space-y-8">
             <section>
               <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Major Competitors</h3>
               <div className="flex flex-wrap gap-2">
                 {company.competitors.map(c => (
                   <span key={c} className="px-3 py-1 bg-earth-100 border border-earth-300 rounded-lg text-sm text-taupe-800 shadow-sm">
                     {c}
                   </span>
                 ))}
               </div>
             </section>

             {/* Tech Stack */}
             {company.techStack && company.techStack.length > 0 && (
               <section>
                 <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Tech Stack</h3>
                 <div className="flex flex-wrap gap-2">
                   {company.techStack.map(tech => (
                     <span key={tech} className="px-2 py-1 bg-taupe-900 text-earth-100 rounded text-xs font-mono">
                       {tech}
                     </span>
                   ))}
                 </div>
               </section>
             )}

             {/* Profitability Pie Chart (Latest Year) */}
             {pieData.length > 0 && (
               <section>
                 <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Latest Profit Mix</h3>
                 <div className="h-40 w-full relative">
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={pieData}
                         cx="50%"
                         cy="50%"
                         innerRadius={40}
                         outerRadius={60}
                         fill="#8884d8"
                         paddingAngle={5}
                         dataKey="value"
                       >
                         {pieData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                         ))}
                       </Pie>
                       <Tooltip formatter={(value) => `$${((Number(value) || 0) / 1000).toFixed(1)}B`} />
                     </PieChart>
                   </ResponsiveContainer>
                   <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                      <div className="text-xs font-bold text-taupe-500">Margin</div>
                      <div className="text-sm font-bold text-taupe-900">
                        {latestFinancial && latestFinancial.revenue > 0 
                          ? `${Math.round((latestFinancial.profit / latestFinancial.revenue) * 100)}%` 
                          : 'N/A'}
                      </div>
                   </div>
                 </div>
                 <div className="flex justify-center gap-4 mt-2 text-xs">
                    <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-500 mr-1"></span> Profit</div>
                    <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-1"></span> Expenses</div>
                 </div>
               </section>
             )}

             {/* Lessons for Founders */}
             {company.lessonsForFounders && (
               <section>
                 <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Lessons for Founders</h3>
                 <ul className="space-y-3">
                   {company.lessonsForFounders.map((lesson, i) => (
                     <li key={i} className="text-sm text-taupe-800 flex items-start">
                       <span className="text-indigo-500 mr-2 font-bold">•</span>
                       {lesson}
                     </li>
                   ))}
                 </ul>
               </section>
             )}

             {/* Growth Timeline */}
             {company.growthTimeline && (
               <section>
                 <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Growth Timeline</h3>
                 <div className="space-y-3 border-l-2 border-earth-300 pl-4 ml-1">
                   {company.growthTimeline.map((event, i) => (
                     <div key={i} className="text-sm relative">
                       <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-earth-400 border-2 border-earth-100"></div>
                       <span className="text-taupe-800">{event}</span>
                     </div>
                   ))}
                 </div>
               </section>
             )}

             <section>
               <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Revenue Model</h3>
               <p className="text-sm text-taupe-900 leading-relaxed font-medium">{company.revenueModel}</p>
             </section>

             <div className="pt-8 border-t border-earth-300">
               <div className="flex items-center mb-3">
                 <div className="p-1.5 bg-taupe-900 rounded mr-2">
                    <svg className="w-4 h-4 text-earth-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                 </div>
                 <h3 className="font-bold text-taupe-900">AI Strategy Audit</h3>
               </div>
               
               <p className="text-sm text-taupe-800 mb-6">
                 Generate a modern critique of this business model.
               </p>
               
               {!aiAnalysis ? (
                 <button 
                   onClick={handleAiAnalysis}
                   disabled={loading}
                   className="w-full py-2.5 px-4 bg-taupe-900 text-white rounded-lg hover:bg-black hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 disabled:opacity-50 flex items-center justify-center font-medium text-sm shadow-sm"
                 >
                   {loading ? (
                     <>
                       <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                       Analyzing...
                     </>
                   ) : (
                     'Generate Analysis'
                   )}
                 </button>
               ) : (
                 <div className="bg-earth-50 border border-earth-300 p-4 rounded-lg shadow-sm text-sm text-taupe-900 whitespace-pre-line leading-relaxed">
                   {aiAnalysis}
                 </div>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};