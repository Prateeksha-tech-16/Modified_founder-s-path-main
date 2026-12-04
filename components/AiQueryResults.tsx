import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from "@google/genai";
import Markdown from 'react-markdown';
import { Lightbulb, Target, TrendingUp, AlertTriangle, Rocket, ArrowLeft, ExternalLink, BarChart3, PieChart, ShieldAlert, Users, DollarSign, Zap, Megaphone } from 'lucide-react';
import { COMPANIES, MARKETING_STRATEGIES } from '../constants';
import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

interface AnalysisData {
  realityCheck: string;
  marketTrends: string[];
  competitors: { name: string; threatLevel: string; reason: string }[];
  challenges: string[];
  financials: { cac: string; ltv: string; margin: string };
  monetization: string[];
  successPath: string;
}

interface AiQueryResultsProps {
  query: string;
  category: string;
  onBack: () => void;
}

export const AiQueryResults: React.FC<AiQueryResultsProps> = ({ query, category, onBack }) => {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const relevantCompanies = COMPANIES.filter(c => c.category === category);
  const relevantMarketing = MARKETING_STRATEGIES.filter(m => m.businessCategories.includes(category));

  // Mock data for market dynamics based on category
  const getMarketDynamics = (cat: string) => {
    const baseData = [
      { subject: 'Market Maturity', A: 60, fullMark: 100 },
      { subject: 'Ease of Entry', A: 40, fullMark: 100 },
      { subject: 'Regulatory Risk', A: 30, fullMark: 100 },
      { subject: 'Capital Intensity', A: 70, fullMark: 100 },
      { subject: 'Profit Potential', A: 85, fullMark: 100 },
    ];

    // Adjust based on category
    if (cat === 'AI') {
      baseData[0].A = 40; // Maturity
      baseData[1].A = 20; // Entry
      baseData[3].A = 90; // Capital
    } else if (cat === 'SaaS') {
      baseData[0].A = 80;
      baseData[1].A = 70;
      baseData[3].A = 30;
    } else if (cat === 'E-commerce') {
      baseData[0].A = 90;
      baseData[1].A = 85;
      baseData[3].A = 40;
      baseData[4].A = 50; // Profit potential is lower due to competition
    }
    return baseData;
  };

  const marketData = getMarketDynamics(category);
  const analyzeIdea = async () => {
    setLoading(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: 'AIzaSyAgmG0iCYVKOJDrBijM3F6VDEU2_Thv1nA' });
      console.log(ai);
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Analyze this startup idea: "${query}" in the category "${category}". 
          
          CRITICAL INSTRUCTION: Be brutally honest and realistic. Do not just provide positive encouragement. Most startups fail, and you must highlight why this specific idea might fail in the current market.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              realityCheck: { type: Type.STRING, description: "A blunt assessment of the difficulty and likelihood of success." },
              marketTrends: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of current market trends for 2024-2026."
              },
              competitors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    threatLevel: { type: Type.STRING, description: "High, Medium, or Low" },
                    reason: { type: Type.STRING }
                  },
                  required: ["name", "threatLevel", "reason"]
                }
              },
              challenges: { type: Type.ARRAY, items: { type: Type.STRING } },
              financials: {
                type: Type.OBJECT,
                properties: {
                  cac: { type: Type.STRING, description: "Estimated Customer Acquisition Cost" },
                  ltv: { type: Type.STRING, description: "Estimated Lifetime Value" },
                  margin: { type: Type.STRING, description: "Expected Profit Margin" }
                },
                required: ["cac", "ltv", "margin"]
              },
              monetization: { type: Type.ARRAY, items: { type: Type.STRING } },
              successPath: { type: Type.STRING, description: "The narrow path to victory." }
            },
            required: ["realityCheck", "marketTrends", "competitors", "challenges", "financials", "monetization", "successPath"]
          }
        }
      });

      if (response.text) {
        setAnalysis(JSON.parse(response.text));
      } else {
        setError('No analysis generated.');
      }
    } catch (err) {
      console.error('AI Analysis Error:', err);
      setError('Failed to generate AI analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    if (query) {
      analyzeIdea();
    }
  }, [query, category]);

  if (loading) {
    return (
      <div className="bg-earth-500 p-12 rounded-3xl shadow-sm flex flex-col items-center justify-center space-y-6 min-h-[400px]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-taupe-200 border-t-taupe-900 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Rocket className="w-6 h-6 text-taupe-900" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-xl font-serif text-taupe-900 mb-2">Analyzing Your Idea...</h3>
          <p className="text-taupe-600 animate-pulse">Consulting global market data and success patterns</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-12 rounded-3xl border border-red-100 flex flex-col items-center justify-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-red-500" />
        <p className="text-red-700 font-medium">{error}</p>
        <button
          onClick={() => analyzeIdea()}
          className="bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition-colors"
        >
          Retry Analysis
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center text-taupe-600 hover:text-taupe-900 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-200 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Target className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-taupe-500 uppercase tracking-widest">Focus</p>
            <p className="font-bold text-taupe-900">{category}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-200 flex items-center space-x-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-taupe-500 uppercase tracking-widest">Risk Level</p>
            <p className="font-bold text-taupe-900">High Risk</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-200 flex items-center space-x-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <TrendingUp className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-taupe-500 uppercase tracking-widest">Saturation</p>
            <p className="font-bold text-taupe-900">High</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-200 flex items-center space-x-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Rocket className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-taupe-500 uppercase tracking-widest">Stage</p>
            <p className="font-bold text-taupe-900">Ideation</p>
          </div>
        </div>
      </div>

      {analysis && (
        <div className="space-y-8">
          {/* Reality Check */}
          <div className="bg-red-50 p-10 rounded-3xl border border-red-100">
            <div className="flex items-start space-x-4">
              <ShieldAlert className="w-8 h-8 text-red-600 mt-1 shrink-0" />
              <div>
                <h3 className="text-2xl font-serif text-red-900 mb-3">Reality Check</h3>
                <p className="text-red-800 text-lg leading-relaxed">{analysis.realityCheck}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Market Trends */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-200">
              <h3 className="text-xl font-serif text-taupe-900 mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-taupe-900" />
                Market Trends (2024-2026)
              </h3>
              <ul className="space-y-4">
                {analysis.marketTrends.map((trend, i) => (
                  <li key={i} className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-taupe-900 rounded-full mt-2 mr-3 shrink-0"></div>
                    <span className="text-taupe-700">{trend}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Competition */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-200">
              <h3 className="text-xl font-serif text-taupe-900 mb-6 flex items-center">
                <Users className="w-5 h-5 mr-2 text-taupe-900" />
                Competitive Landscape
              </h3>
              <div className="space-y-4">
                {analysis.competitors.map((comp, i) => (
                  <div key={i} className="p-4 bg-earth-50 rounded-xl border border-earth-100">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-taupe-900">{comp.name}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest ${comp.threatLevel === 'High' ? 'bg-red-100 text-red-700' :
                          comp.threatLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                        }`}>
                        {comp.threatLevel} Threat
                      </span>
                    </div>
                    <p className="text-xs text-taupe-600">{comp.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Financials & Monetization */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-200 md:col-span-2">
              <h3 className="text-xl font-serif text-taupe-900 mb-6 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-taupe-900" />
                Financial Reality
              </h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="p-4 bg-earth-50 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-taupe-500 uppercase tracking-widest mb-1">Est. CAC</p>
                  <p className="text-xl font-bold text-taupe-900">{analysis.financials.cac}</p>
                </div>
                <div className="p-4 bg-earth-50 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-taupe-500 uppercase tracking-widest mb-1">Est. LTV</p>
                  <p className="text-xl font-bold text-taupe-900">{analysis.financials.ltv}</p>
                </div>
                <div className="p-4 bg-earth-50 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-taupe-500 uppercase tracking-widest mb-1">Margin</p>
                  <p className="text-xl font-bold text-taupe-900">{analysis.financials.margin}</p>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="text-sm font-bold text-taupe-900 mb-3">Monetization Strategies:</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.monetization.map((m, i) => (
                    <span key={i} className="px-3 py-1 bg-earth-100 text-taupe-800 rounded-lg text-xs font-medium border border-earth-200">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-taupe-900 p-8 rounded-3xl text-white">
              <h3 className="text-xl font-serif mb-6 flex items-center">
                <Zap className="w-5 h-5 mr-2 text-earth-400" />
                The Path to Victory
              </h3>
              <p className="text-taupe-200 leading-relaxed italic">
                "{analysis.successPath}"
              </p>
              <div className="mt-8 pt-8 border-t border-taupe-800">
                <p className="text-xs text-taupe-400 uppercase tracking-widest font-bold mb-4">Critical Challenges</p>
                <ul className="space-y-3">
                  {analysis.challenges.slice(0, 3).map((c, i) => (
                    <li key={i} className="flex items-start text-xs text-taupe-200">
                      <AlertTriangle className="w-3 h-3 mr-2 text-yellow-500 shrink-0 mt-0.5" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Market Dynamics Chart */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-200">
          <h3 className="text-xl font-serif text-taupe-900 mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-taupe-900" />
            Market Dynamics Analysis
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={marketData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Market"
                  dataKey="A"
                  stroke="#1c1917"
                  fill="#1c1917"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-taupe-500 mt-4 text-center italic">
            Visual representation of market forces for {category} startups.
          </p>
        </div>

        {/* Competitive Density */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-200">
          <h3 className="text-xl font-serif text-taupe-900 mb-6 flex items-center">
            <PieChart className="w-5 h-5 mr-2 text-taupe-900" />
            Category Saturation Index
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-taupe-900">Incumbent Dominance</span>
                <span className="text-taupe-600">{category === 'AI' ? 'Low' : 'High'}</span>
              </div>
              <div className="w-full bg-earth-200 rounded-full h-3">
                <div
                  className="bg-taupe-900 h-3 rounded-full"
                  style={{ width: category === 'AI' ? '30%' : '85%' }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-taupe-900">Niche Availability</span>
                <span className="text-taupe-600">{category === 'AI' ? 'Very High' : 'Moderate'}</span>
              </div>
              <div className="w-full bg-earth-200 rounded-full h-3">
                <div
                  className="bg-taupe-900 h-3 rounded-full"
                  style={{ width: category === 'AI' ? '90%' : '45%' }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-taupe-900">Capital Efficiency</span>
                <span className="text-taupe-600">{category === 'SaaS' ? 'High' : 'Low'}</span>
              </div>
              <div className="w-full bg-earth-200 rounded-full h-3">
                <div
                  className="bg-taupe-900 h-3 rounded-full"
                  style={{ width: category === 'SaaS' ? '80%' : '35%' }}
                ></div>
              </div>
            </div>
          </div>
          <div className="mt-8 p-4 bg-earth-50 rounded-xl border border-earth-200">
            <p className="text-xs text-taupe-700 leading-relaxed">
              <span className="font-bold">Strategic Note:</span> {category === 'E-commerce' ?
                "E-commerce is highly saturated. Success depends on hyper-local focus or unique supply chains rather than general platforms." :
                category === 'AI' ?
                  "AI is in a 'Gold Rush' phase. Capital intensity is high, but niche application moats are still being built." :
                  "Market dynamics suggest a focus on high-LTV customer segments to offset rising acquisition costs."}
            </p>
          </div>
        </div>
      </div>

      {relevantCompanies.length > 0 && (
        <div className="bg-earth-100 p-10 rounded-3xl border border-earth-300">
          <h3 className="text-2xl font-serif text-taupe-900 mb-6 flex items-center">
            <Target className="w-6 h-6 mr-3 text-taupe-900" />
            Market Benchmarks: {category} Leaders
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relevantCompanies.map(company => (
              <div key={company.id} className="bg-white p-6 rounded-2xl shadow-sm border border-earth-200 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-taupe-900 text-white rounded-xl flex items-center justify-center font-serif font-bold text-xl">
                    {company.logoInitial}
                  </div>
                  <div>
                    <h4 className="font-bold text-taupe-900">{company.name}</h4>
                    <p className="text-xs text-taupe-500 uppercase tracking-widest">{company.industry}</p>
                  </div>
                </div>
                <p className="text-sm text-taupe-700 line-clamp-3 mb-4">{company.solution}</p>
                <div className="flex items-center justify-between pt-4 border-t border-earth-100">
                  <span className="text-xs font-bold text-taupe-500">Founded {company.founded}</span>
                  <span className="text-xs px-2 py-1 bg-earth-200 text-taupe-800 rounded-md font-medium">{company.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {relevantMarketing.length > 0 && (
        <div className="bg-taupe-50 p-10 rounded-3xl border border-taupe-200">
          <h3 className="text-2xl font-serif text-taupe-900 mb-6 flex items-center">
            <Megaphone className="w-6 h-6 mr-3 text-taupe-900" />
            Proven Marketing Strategies for {category}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {relevantMarketing.map(idea => (
              <div key={idea.id} className="bg-white p-8 rounded-2xl shadow-sm border border-taupe-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-taupe-900">{idea.title}</h4>
                    <p className="text-xs font-bold text-taupe-500 uppercase tracking-widest mt-1">{idea.category} • {idea.channelType}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter ${idea.impact === 'High' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                    {idea.impact} Impact
                  </span>
                </div>
                <p className="text-sm text-taupe-700 mb-6 leading-relaxed">
                  {idea.description}
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-taupe-400 uppercase tracking-widest mb-2">Implementation Steps</p>
                    <ul className="space-y-2">
                      {idea.implementationSteps?.slice(0, 3).map((step, i) => (
                        <li key={i} className="flex items-start text-xs text-taupe-600">
                          <div className="w-1 h-1 bg-taupe-400 rounded-full mt-1.5 mr-2 shrink-0"></div>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-earth-100 flex justify-between items-center">
                    <span className="text-xs text-taupe-500 italic">Est. Time: {idea.estimatedTimeToResults}</span>
                    <button className="text-taupe-900 text-xs font-bold flex items-center hover:underline">
                      View Full Strategy <ExternalLink className="w-3 h-3 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-taupe-900 p-8 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <h3 className="text-xl font-serif mb-1">Ready to build this?</h3>
          <p className="text-taupe-300">Use our Startup Builder to create your roadmap.</p>
        </div>
        <button
          onClick={() => navigate('/builder')}
          className="bg-white text-taupe-900 px-8 py-3 rounded-xl font-bold hover:bg-earth-100 transition-colors"
        >
          Open Startup Builder
        </button>
      </div>
    </div>
  );
};
