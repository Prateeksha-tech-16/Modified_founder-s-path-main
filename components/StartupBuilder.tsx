
import React, { useRef, useState } from 'react';
import { COMPANIES } from '../constants';
import { generateLaunchPlan } from '../services/geminiService';
import { CompanyData } from '../types';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';

export const StartupBuilder: React.FC = () => {
  const [step, setStep] = useState<'input' | 'analysis'>('input');

  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    description: '',
    price: 'Medium',
    frequency: 'Weekly'
  });

  const [matchedCompetitors, setMatchedCompetitors] = useState<CompanyData[]>([]);
  const [launchPlan, setLaunchPlan] = useState('');
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();

  const [savingIdea, setSavingIdea] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [hasSaved, setHasSaved] = useState(false);
  const [analysisError, setAnalysisError] = useState('');

  // Prevent multiple simultaneous save requests.
  const savingLock = useRef(false);

  // Derived Economic State
  const isDeadZone =
    formData.price === 'Low' &&
    (formData.frequency === 'Once' || formData.frequency === 'Monthly');

  const isUnicornZone =
    formData.price === 'High' &&
    (formData.frequency === 'Daily' || formData.frequency === 'Weekly');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const findCompetitors = () => {
    const searchTerms = [
      ...formData.industry.toLowerCase().split(' '),
      ...formData.description.toLowerCase().split(' ')
    ].filter(word => word.length > 3);

    return COMPANIES.map(company => {
      let score = 0;

      const companyText =
        `${company.industry} ${company.marketGap} ${company.solution}`.toLowerCase();

      if (
        formData.industry &&
        company.industry.toLowerCase().includes(formData.industry.toLowerCase())
      ) {
        score += 10;
      }

      searchTerms.forEach(term => {
        if (companyText.includes(term)) score += 1;
      });

      return { company, score };
    })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(item => item.company);
  };

  // Generate AI Launch Plan
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    const name = formData.name.trim();
    const industry = formData.industry.trim();
    const description = formData.description.trim();

    if (!name || !industry || !description) {
      setAnalysisError('Please complete all required fields.');
      return;
    }

    setLoading(true);
    setAnalysisError('');
    setSaveMessage('');
    setHasSaved(false);

    try {
      // 1. Identify competitors
      const competitors = findCompetitors();
      setMatchedCompetitors(competitors);

      // 2. Generate AI launch plan
      const competitorNames = competitors.map(company => company.name);

      const plan = await generateLaunchPlan(
        name,
        industry,
        description,
        competitorNames,
        {
          price: formData.price,
          frequency: formData.frequency
        }
      );

      if (typeof plan !== 'string' || !plan.trim()) {
        throw new Error('The AI service returned an empty launch plan.');
      }

      setLaunchPlan(plan);
      setStep('analysis');

    } catch (error) {
      console.error('Launch plan generation failed:', error);
      setAnalysisError(
        'Could not generate your launch plan. Please check your connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Save Startup Idea to Supabase
  const handleSaveIdea = async () => {
    // Prevent duplicate or simultaneous requests.
    if (savingLock.current || hasSaved) return;

    if (!user) {
      setSaveMessage('Please log in to save your startup idea.');
      return;
    }

    if (!formData.name.trim() || !launchPlan.trim()) {
      setSaveMessage('Please generate a launch plan before saving.');
      return;
    }

    savingLock.current = true;
    setSavingIdea(true);
    setSaveMessage('');

    try {
      const { error } = await supabase
        .from('ideas')
        .insert({
          user_id: user.id,
          title: formData.name.trim(),
          content: {
            industry: formData.industry,
            description: formData.description.trim(),
            price: formData.price,
            frequency: formData.frequency,
            launchPlan,
            competitors: matchedCompetitors.map(company => company.name)
          }
        });

      if (error) {
        throw error;
      }

      setHasSaved(true);
      setSaveMessage('Your startup idea has been saved successfully!');

    } catch (error) {
      console.error('Supabase save error:', error);

      setSaveMessage(
        'Could not save your idea. Please try again. If the problem continues, check your database permissions.'
      );

    } finally {
      savingLock.current = false;
      setSavingIdea(false);
    }
  };

  const renderMatrixPosition = () => {
    const isHighPrice =
      formData.price === 'High' || formData.price === 'Medium';

    const isHighFreq =
      formData.frequency === 'Daily' || formData.frequency === 'Weekly';

    let gridArea = '';

    if (isHighPrice && isHighFreq) gridArea = 'top-right';
    if (isHighPrice && !isHighFreq) gridArea = 'top-left';
    if (!isHighPrice && isHighFreq) gridArea = 'bottom-right';
    if (!isHighPrice && !isHighFreq) gridArea = 'bottom-left';

    return (
      <div className="relative w-full aspect-square bg-slate-100 rounded-lg border border-slate-300 p-4 grid grid-cols-2 grid-rows-2 gap-1">
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-bold text-slate-400 tracking-widest">
          PRICE
        </div>

        <div className="absolute bottom-[-24px] left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400 tracking-widest">
          FREQUENCY
        </div>

        <div className={`rounded flex items-center justify-center text-center p-2 text-xs font-bold transition-colors ${gridArea === 'top-left' ? 'bg-indigo-600 text-white shadow-lg scale-105 z-10' : 'bg-white text-slate-400'}`}>
          Enterprise / Luxury
        </div>

        <div className={`rounded flex items-center justify-center text-center p-2 text-xs font-bold transition-colors ${gridArea === 'top-right' ? 'bg-indigo-600 text-white shadow-lg scale-105 z-10' : 'bg-white text-slate-400'}`}>
          UNICORN ZONE
        </div>

        <div className={`rounded flex items-center justify-center text-center p-2 text-xs font-bold transition-colors ${gridArea === 'bottom-left' ? 'bg-red-500 text-white shadow-lg scale-105 z-10' : 'bg-white text-slate-400'}`}>
          DEAD ZONE
        </div>

        <div className={`rounded flex items-center justify-center text-center p-2 text-xs font-bold transition-colors ${gridArea === 'bottom-right' ? 'bg-indigo-600 text-white shadow-lg scale-105 z-10' : 'bg-white text-slate-400'}`}>
          Consumer Scale
        </div>
      </div>
    );
  };

  // INPUT SCREEN
  if (step === 'input') {
    return (
      <div className="max-w-2xl mx-auto animate-fade-in pb-12">
        <div className="bg-earth-100 rounded-2xl shadow-sm border border-earth-300 overflow-hidden">

          <div className="bg-taupe-900 p-8 text-earth-100">
            <h2 className="text-2xl font-bold font-serif mb-2">
              Build Your 2026 Startup
            </h2>

            <p className="text-earth-300">
              Validate your idea against the "Market Gap" framework.
              We check for economic viability (White Space) and AI-readiness (GEO).
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">

            <div>
              <label className="block text-sm font-bold text-taupe-900 mb-2">
                Startup Name
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none transition-all text-taupe-900 placeholder-taupe-400"
                placeholder="e.g. NextGen Pay"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-bold text-taupe-900 mb-2">
                  Industry
                </label>

                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none text-taupe-900"
                  required
                >
                  <option value="">Select...</option>
                  <option value="FinTech">FinTech</option>
                  <option value="SaaS">SaaS / B2B</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Entertainment">Media</option>
                  <option value="E-commerce">Retail</option>
                  <option value="Health">HealthTech</option>
                  <option value="Agency">Agency / Services</option>
                </select>
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-6 p-4 bg-earth-200 rounded-xl border border-earth-300">

                <div className="col-span-2 text-xs font-bold text-taupe-800 uppercase tracking-wider mb-[-10px]">
                  White Space Mapping
                </div>

                <div>
                  <label className="block text-sm font-bold text-taupe-900 mb-2">
                    Price Point
                  </label>

                  <select
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none text-taupe-900"
                  >
                    <option value="Low">Low (&lt;$10)</option>
                    <option value="Medium">Medium ($10-$100)</option>
                    <option value="High">High (&gt;$100)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-taupe-900 mb-2">
                    Frequency
                  </label>

                  <select
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none text-taupe-900"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Once">Once / Yearly</option>
                  </select>
                </div>

                {isDeadZone && (
                  <div className="col-span-2 flex items-center p-3 bg-red-100 text-red-800 rounded-lg text-sm border border-red-200">
                    <span className="text-xl mr-2">⚠️</span>
                    <span>
                      <strong>Warning:</strong> Low Price + Low Frequency often leads to the "Dead Zone". Hard to cover acquisition costs (CAC).
                    </span>
                  </div>
                )}

              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-taupe-900 mb-2">
                The Problem (Painkiller Test)
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none transition-all h-32 text-taupe-900 placeholder-taupe-400"
                placeholder="Describe the problem accurately. Is it a $10,000 headache or a minor annoyance?"
                required
              />
            </div>

            {analysisError && (
              <div className="p-3 rounded-lg bg-red-100 border border-red-200 text-red-800 text-sm">
                {analysisError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-taupe-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center disabled:opacity-70"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Running Framework Analysis...
                </>
              ) : (
                'Analyze Economic Viability'
              )}
            </button>

          </form>
        </div>
      </div>
    );
  }

  // ANALYSIS SCREEN
  return (
    <div className="animate-fade-in space-y-8 pb-12">

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold font-serif text-taupe-900">
            Framework Results: {formData.name}
          </h2>

          <p className="text-taupe-800 text-sm">
            2026 Strategic Audit
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={handleSaveIdea}
            disabled={savingIdea || hasSaved}
            className="px-5 py-2 bg-emerald-700 text-white rounded-xl font-medium hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {savingIdea
              ? 'Saving...'
              : hasSaved
                ? 'Saved ✓'
                : 'Save Idea'}
          </button>

          <button
            type="button"
            onClick={() => {
              setStep('input');
              setSaveMessage('');
              setAnalysisError('');
              setHasSaved(false);
              setLaunchPlan('');
              setMatchedCompetitors([]);
            }}
            className="text-taupe-900 font-medium hover:underline"
          >
            New Analysis
          </button>

        </div>
      </div>

      {saveMessage && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm font-medium ${
            hasSaved ? 'text-emerald-700' : 'text-red-700'
          }`}
        >
          {saveMessage}
        </p>
      )}

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Left Column: Visual Frameworks */}
        <div className="lg:col-span-1 space-y-6">

          {/* White Space Matrix Card */}
          <div className="bg-earth-100 p-6 rounded-xl border border-earth-300 shadow-sm">
            <div className="mb-4">
              <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-1">
                White Space Mapping
              </h3>

              <p className="text-xs text-taupe-800">
                Economic Position based on Price vs. Freq
              </p>
            </div>

            <div className="px-4 py-2">
              {renderMatrixPosition()}
            </div>

            <div className="mt-4 text-xs text-taupe-800 text-center italic">
              {isUnicornZone
                ? "🔥 High frequency usage is key to viral loops."
                : isDeadZone
                  ? "💀 Requires massive volume to survive."
                  : "ℹ️ Sustainable zone if CAC is managed."}
            </div>
          </div>

          {/* GEO Strategy Card */}
          <div className="bg-earth-500 p-6 rounded-xl border border-earth-400">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 rounded-full bg-taupe-900 text-earth-100 flex items-center justify-center mr-3 font-bold">
                AI
              </div>

              <h3 className="font-bold text-taupe-900 text-sm uppercase">
                GEO Strategy
              </h3>
            </div>

            <p className="text-sm text-taupe-900 leading-relaxed mb-3">
              Search is dying. Your goal is to be the <strong>Citation</strong> in ChatGPT answers.
            </p>

            <div className="text-xs bg-earth-100 p-3 rounded border border-earth-300 text-taupe-900">
              <strong>Gap Opportunity:</strong> Specialized Data. AI models hallucinate on niche data. If you own proprietary data in {formData.industry}, you win.
            </div>
          </div>

          {/* Competitors */}
          <div className="bg-earth-100 p-6 rounded-xl border border-earth-300 shadow-sm">
            <h3 className="text-sm font-bold text-taupe-800 uppercase tracking-wider mb-4 flex items-center">
              <span className="w-2 h-2 rounded-full bg-taupe-400 mr-2"></span>
              Incumbents
            </h3>

            {matchedCompetitors.length > 0 ? (
              <div className="space-y-3">
                {matchedCompetitors.map(comp => (
                  <div
                    key={comp.id}
                    className="text-sm text-taupe-900 border-b border-earth-300 last:border-0 pb-2 last:pb-0"
                  >
                    <span className="font-bold">{comp.name}</span>
                    <span className="block text-xs text-taupe-600 truncate">
                      {comp.marketGap}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-taupe-500 italic">
                No direct billion-dollar competitors found in database.
              </p>
            )}
          </div>

        </div>

        {/* Right Column: AI Plan */}
        <div className="lg:col-span-2">
          <div className="bg-earth-100 rounded-xl border border-earth-300 shadow-sm overflow-hidden h-full flex flex-col">

            <div className="bg-taupe-900 p-6 text-earth-100 border-b border-taupe-800">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg font-serif">
                    Strategic Launch Blueprint
                  </h3>

                  <p className="text-xs text-earth-400">
                    Powered by Gemini • {new Date().getFullYear()} Edition
                  </p>
                </div>

                <div className="flex space-x-2">
                  <span className="px-2 py-1 bg-emerald-900/50 text-emerald-200 text-xs rounded border border-emerald-800">
                    Painkiller Test
                  </span>

                  <span className="px-2 py-1 bg-blue-900/50 text-blue-200 text-xs rounded border border-blue-800">
                    GEO Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="p-8 flex-grow">
              <div className="prose prose-stone max-w-none text-sm text-taupe-900">
                <div className="whitespace-pre-wrap leading-relaxed">
                  {launchPlan}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
