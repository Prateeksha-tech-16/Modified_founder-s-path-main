import React from 'react';
import { FounderProfile } from '../types';

interface FounderDetailProps {
  founder: FounderProfile;
  onBack: () => void;
}

export const FounderDetail: React.FC<FounderDetailProps> = ({ founder, onBack }) => {
  return (
    <div className="animate-fade-in">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-taupe-800 hover:text-taupe-900 transition-colors text-sm font-medium"
      >
        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Founders List
      </button>

      <div className="bg-earth-100 rounded-2xl shadow-sm border border-earth-300 overflow-hidden">
        {/* Header */}
        <div className="bg-earth-200 p-8 border-b border-earth-300">   
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 rounded-full bg-taupe-900 flex items-center justify-center text-4xl font-bold font-serif text-earth-100 border-4 border-earth-300 shadow-sm overflow-hidden">
                {founder.logoInitial || founder.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl font-bold font-serif text-taupe-900 tracking-tight">{founder.name}</h1>
                <div className="flex flex-col mt-1 space-y-1 text-taupe-800">
                    <span className="text-lg font-medium">{founder.role} at <span className="font-bold">{founder.companyId.charAt(0).toUpperCase() + founder.companyId.slice(1)}</span></span>
                    {founder.nationality && <span className="text-sm opacity-80">{founder.nationality} • Born {founder.born}</span>}
                </div>
              </div>
            </div>
            {founder.netWorthEstimate && (
              <div className="px-5 py-3 bg-earth-100 rounded-xl border border-earth-300 shadow-sm text-center">
                <p className="text-[10px] text-taupe-500 uppercase tracking-wider font-bold mb-1">Est. Net Worth (2026)</p>
                <p className="font-bold text-emerald-700 text-xl">{founder.netWorthEstimate}</p>
              </div>
            )}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-earth-300">
          {/* Left Column: Core Info */}
          <div className="lg:col-span-2 p-8 space-y-10">
            
            {founder.modernFocus2026 && (
              <div className="bg-taupe-900 text-earth-100 p-6 rounded-xl shadow-md">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-2 text-earth-300">2026 Focus & Vision</h3>
                <p className="text-lg font-serif leading-relaxed">"{founder.modernFocus2026}"</p>
              </div>
            )}

            <section>
              <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4 flex items-center">
                <span className="w-2 h-2 rounded-full bg-taupe-900 mr-2"></span>
                Biography
              </h3>
              <p className="text-taupe-900 leading-relaxed bg-earth-50 p-6 rounded-xl border border-earth-300">
                {founder.bio}
              </p>
            </section>

            {/* Key Transformation */}
            {founder.keyTransformation && (
              <section>
                <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-amber-500 mr-2"></span>
                  The Key Transformation
                </h3>
                <div className="bg-amber-50 border-l-4 border-amber-400 p-5 rounded-r-xl text-taupe-900 leading-relaxed">
                  {founder.keyTransformation}
                </div>
              </section>
            )}

            {/* SWOT Analysis for Founder */}
            {(founder.strengths || founder.weaknessesChallenges) && (
              <section className="grid md:grid-cols-2 gap-6">
                {founder.strengths && (
                  <div>
                    <h3 className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-4 flex items-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                      Leadership Strengths
                    </h3>
                    <ul className="space-y-2">
                      {founder.strengths.map((item, i) => (
                        <li key={i} className="flex items-start text-sm text-taupe-800">
                          <svg className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {founder.weaknessesChallenges && (
                  <div>
                    <h3 className="text-sm font-bold text-red-800 uppercase tracking-wider mb-4 flex items-center">
                      <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                      Challenges & Risks
                    </h3>
                    <ul className="space-y-2">
                      {founder.weaknessesChallenges.map((item, i) => (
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

            {/* Career Timeline */}
            {founder.careerTimeline && (
              <section>
                <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-blue-600 mr-2"></span>
                  Career Timeline
                </h3>
                <div className="space-y-4 border-l-2 border-earth-300 pl-6 ml-2 relative">
                  {founder.careerTimeline.map((event, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-earth-100"></div>
                      <p className="text-taupe-900 text-sm">{event}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Notable Quotes */}
            {founder.notableQuotes && (
              <section>
                <h3 className="text-sm font-bold text-taupe-900 uppercase tracking-wider mb-4">Notable Quotes</h3>
                <div className="grid gap-4">
                  {founder.notableQuotes.map((quote, i) => (
                    <blockquote key={i} className="bg-earth-50 p-4 rounded-xl border-l-4 border-taupe-400 italic text-taupe-800 text-sm">
                      "{quote}"
                    </blockquote>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Stats & Lessons */}
          <div className="p-8 bg-earth-200/50 space-y-8">
             
             {/* Key Success Factor */}
             {founder.keySuccessFactor && (
               <section>
                 <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">The "Secret Sauce"</h3>
                 <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-sm text-taupe-900 leading-relaxed">
                   {founder.keySuccessFactor}
                 </div>
               </section>
             )}

             {/* Lessons for Founders */}
             {founder.lessonsForFounders && (
               <section>
                 <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Lessons for Founders</h3>
                 <ul className="space-y-3">
                   {founder.lessonsForFounders.map((lesson, i) => (
                     <li key={i} className="text-sm text-taupe-800 flex items-start">
                       <span className="text-indigo-500 mr-2 font-bold">•</span>
                       {lesson}
                     </li>
                   ))}
                 </ul>
               </section>
             )}

             {/* Growth Metrics */}
             {founder.growthMetrics && (
               <section>
                 <h3 className="font-bold text-taupe-900 mb-4 text-xs uppercase tracking-wider">Impact Metrics</h3>
                 <div className="space-y-3">
                   {Object.entries(founder.growthMetrics).map(([key, value]) => (
                     <div key={key} className="bg-white p-3 rounded-lg border border-earth-300 shadow-sm">
                       <p className="text-[10px] text-taupe-500 uppercase font-bold mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                       <p className="text-sm font-medium text-taupe-900">{value}</p>
                     </div>
                   ))}
                 </div>
               </section>
             )}

             {/* Education & Early Career */}
             {(founder.education || founder.earlyCareer) && (
               <section className="space-y-6 pt-6 border-t border-earth-300">
                 {founder.education && (
                   <div>
                     <h3 className="font-bold text-taupe-900 mb-2 text-xs uppercase tracking-wider">Education</h3>
                     <ul className="text-xs text-taupe-700 space-y-1">
                       {founder.education.map((edu, i) => <li key={i}>• {edu}</li>)}
                     </ul>
                   </div>
                 )}
                 {founder.earlyCareer && (
                   <div>
                     <h3 className="font-bold text-taupe-900 mb-2 text-xs uppercase tracking-wider">Early Career</h3>
                     <ul className="text-xs text-taupe-700 space-y-1">
                       {founder.earlyCareer.map((job, i) => <li key={i}>• {job}</li>)}
                     </ul>
                   </div>
                 )}
               </section>
             )}

             {/* Social Links */}
             {founder.social && (
               <div className="pt-6 border-t border-earth-300 flex gap-3">
                 {founder.social.linkedin && (
                   <a href={founder.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-earth-300 rounded-lg hover:bg-earth-50 text-taupe-900 transition-colors">
                     <span className="font-bold text-xs">LinkedIn</span>
                   </a>
                 )}
                 {founder.social.twitter && (
                   <a href={founder.social.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-earth-300 rounded-lg hover:bg-earth-50 text-taupe-900 transition-colors">
                     <span className="font-bold text-xs">Twitter/X</span>
                   </a>
                 )}
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};
