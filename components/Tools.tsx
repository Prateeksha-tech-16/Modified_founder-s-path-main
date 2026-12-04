import React, { useState } from 'react';

export const Tools: React.FC = () => {
  const [calculator, setCalculator] = useState<'runway' | 'tam'>('runway');

  // Runway State
  const [cash, setCash] = useState(100000);
  const [monthlyBurn, setMonthlyBurn] = useState(8000);
  const runway = monthlyBurn > 0 ? (cash / monthlyBurn).toFixed(1) : '∞';

  // TAM State
  const [customers, setCustomers] = useState(10000);
  const [acv, setAcv] = useState(500); // Annual Contract Value
  const tam = (customers * acv).toLocaleString();

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="bg-earth-100 rounded-2xl border border-earth-300 shadow-sm overflow-hidden">
        <div className="flex border-b border-earth-300">
          <button 
            onClick={() => setCalculator('runway')}
            className={`flex-1 py-4 text-sm font-bold text-center transition-colors ${
              calculator === 'runway' ? 'bg-earth-200 text-taupe-900 border-b-2 border-taupe-900' : 'text-taupe-800 hover:bg-earth-200'
            }`}
          >
            🔥 Burn Rate & Runway
          </button>
          <button 
            onClick={() => setCalculator('tam')}
            className={`flex-1 py-4 text-sm font-bold text-center transition-colors ${
              calculator === 'tam' ? 'bg-earth-200 text-taupe-900 border-b-2 border-taupe-900' : 'text-taupe-800 hover:bg-earth-200'
            }`}
          >
            🌍 Market Sizing (TAM)
          </button>
        </div>

        <div className="p-8">
          {calculator === 'runway' ? (
            <div className="space-y-8">
              <div className="text-center">
                <p className="text-sm text-taupe-800 uppercase tracking-wider font-bold mb-2">Estimated Runway</p>
                <div className={`text-6xl font-serif font-extrabold ${Number(runway) < 6 ? 'text-red-700' : 'text-emerald-700'}`}>
                  {runway} <span className="text-2xl text-taupe-800 font-sans font-normal">Months</span>
                </div>
                {Number(runway) < 6 && (
                  <p className="text-red-800 bg-red-100 inline-block px-3 py-1 rounded-full text-xs font-bold mt-4">
                    Danger Zone: Raise funds immediately
                  </p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-taupe-900 mb-2">Cash in Bank ($)</label>
                  <input 
                    type="number" 
                    value={cash} 
                    onChange={(e) => setCash(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none text-taupe-900"
                  />
                  <input 
                    type="range" 
                    min="0" max="1000000" step="5000"
                    value={cash}
                    onChange={(e) => setCash(Number(e.target.value))}
                    className="w-full mt-2 accent-taupe-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-taupe-900 mb-2">Monthly Burn Rate ($)</label>
                  <input 
                    type="number" 
                    value={monthlyBurn} 
                    onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none text-taupe-900"
                  />
                  <input 
                    type="range" 
                    min="1000" max="50000" step="1000"
                    value={monthlyBurn}
                    onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                    className="w-full mt-2 accent-taupe-900"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="text-center">
                <p className="text-sm text-taupe-800 uppercase tracking-wider font-bold mb-2">Total Addressable Market</p>
                <div className="text-5xl font-serif font-extrabold text-taupe-900">
                  ${tam}
                </div>
                <p className="text-taupe-800 text-sm mt-2">Annual Revenue Potential</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-taupe-900 mb-2">Total Potential Customers (#)</label>
                  <p className="text-xs text-taupe-800 mb-2">How many people/companies exist in your market?</p>
                  <input 
                    type="number" 
                    value={customers} 
                    onChange={(e) => setCustomers(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none text-taupe-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-taupe-900 mb-2">Annual Contract Value (ACV) ($)</label>
                  <p className="text-xs text-taupe-800 mb-2">How much will one customer pay per year?</p>
                  <input 
                    type="number" 
                    value={acv} 
                    onChange={(e) => setAcv(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-earth-400 bg-earth-50 focus:ring-2 focus:ring-taupe-900 outline-none text-taupe-900"
                  />
                </div>
              </div>

              <div className="bg-earth-200 p-6 rounded-xl text-sm text-taupe-900 border border-earth-300">
                <strong>Tip:</strong> Investors usually look for a TAM &gt; $1 Billion for venture-scale returns.
                <br/>
                <div className="mt-2 font-mono text-xs opacity-70">
                  Current calculation: {customers.toLocaleString()} customers × ${acv} = <strong>${tam}</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
