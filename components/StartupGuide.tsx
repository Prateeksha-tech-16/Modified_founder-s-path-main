import React, { useState } from 'react';
import { STARTUP_GUIDE } from '../constants';
import { GuideStep } from '../types';

export const StartupGuide: React.FC = () => {
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  const toggleStep = (id: string) => {
    setExpandedStep(expandedStep === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="space-y-4">
        {STARTUP_GUIDE.map((step: GuideStep, index) => (
          <div 
            key={step.id} 
            className={`bg-earth-100 rounded-xl border transition-all duration-300 overflow-hidden ${
              expandedStep === step.id ? 'border-taupe-900 shadow-md ring-1 ring-taupe-900' : 'border-earth-300 hover:border-earth-400'
            }`}
          >
            <button 
              onClick={() => toggleStep(step.id)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            >
              <div className="flex items-center space-x-5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-colors ${
                  expandedStep === step.id ? 'bg-taupe-900 text-earth-100' : 'bg-earth-200 text-taupe-800'
                }`}>
                  {step.icon}
                </div>
                <div>
                  <h3 className={`text-base font-bold font-serif ${expandedStep === step.id ? 'text-taupe-900' : 'text-taupe-900'}`}>
                    <span className="text-taupe-400 font-sans font-normal mr-2">0{index + 1}</span>
                    {step.title}
                  </h3>
                  <p className="text-xs text-taupe-800 font-medium mt-0.5 uppercase tracking-wide opacity-70">{step.category}</p>
                </div>
              </div>
              <div className={`transform transition-transform duration-300 w-8 h-8 rounded-full flex items-center justify-center ${expandedStep === step.id ? 'rotate-180 bg-earth-200 text-taupe-900' : 'text-taupe-400'}`}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            
            {expandedStep === step.id && (
              <div className="px-6 pb-8 pt-0 animate-fade-in pl-[5.25rem]">
                <p className="text-taupe-800 mb-6 leading-relaxed">
                  {step.description}
                </p>
                
                <div className="bg-earth-50 rounded-xl p-5 border border-earth-300">
                  <h4 className="text-xs font-bold text-taupe-900 uppercase tracking-widest mb-3">Action Checklist</h4>
                  <ul className="space-y-3">
                    {step.checklist.map((item, i) => (
                      <li key={i} className="flex items-start text-sm text-taupe-900">
                         <div className="relative flex items-center justify-center w-5 h-5 mr-3 mt-0.5">
                            <input type="checkbox" className="peer appearance-none w-5 h-5 border border-earth-400 rounded bg-white checked:bg-taupe-900 checked:border-taupe-900 transition-colors cursor-pointer" />
                            <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <span className="peer-checked:line-through peer-checked:text-taupe-400 transition-colors">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};