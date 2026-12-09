
import React, { useState } from 'react';

export const CACLTCalculator: React.FC = () => {
  const [marketingSpend, setMarketingSpend] = useState('50000');
  const [salesSpend, setSalesSpend] = useState('25000');
  const [newCustomers, setNewCustomers] = useState('100');
  const [monthlyRevenue, setMonthlyRevenue] = useState('1000');
  const [grossMargin, setGrossMargin] = useState('70');
  const [monthlyChurn, setMonthlyChurn] = useState('5');

  const marketing = Number(marketingSpend) || 0;
  const sales = Number(salesSpend) || 0;
  const customers = Number(newCustomers) || 0;
  const revenue = Number(monthlyRevenue) || 0;
  const margin = Number(grossMargin) || 0;
  const churn = Number(monthlyChurn) || 0;

  const cac = customers > 0 ? (marketing + sales) / customers : 0;
  const monthlyGrossProfit = revenue * (margin / 100);
  const ltv = churn > 0 && churn <= 100
    ? monthlyGrossProfit / (churn / 100)
    : 0;
  const ratio = cac > 0 ? ltv / cac : 0;
  const payback = monthlyGrossProfit > 0
    ? cac / monthlyGrossProfit
    : 0;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);

  const resultColor =
    ratio >= 3 ? 'text-emerald-600' :
    ratio >= 1 ? 'text-amber-600' :
    'text-red-600';

  const inputClass =
    'w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-600';

  const fields = [
    {
      label: 'Monthly marketing spend (₹)',
      value: marketingSpend,
      setter: setMarketingSpend
    },
    {
      label: 'Monthly sales spend (₹)',
      value: salesSpend,
      setter: setSalesSpend
    },
    {
      label: 'New customers acquired per month',
      value: newCustomers,
      setter: setNewCustomers
    },
    {
      label: 'Average monthly revenue per customer (₹)',
      value: monthlyRevenue,
      setter: setMonthlyRevenue
    },
    {
      label: 'Gross profit margin (%)',
      value: grossMargin,
      setter: setGrossMargin
    },
    {
      label: 'Monthly customer churn rate (%)',
      value: monthlyChurn,
      setter: setMonthlyChurn
    }
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-bold text-stone-800">
          Customer Acquisition & Lifetime Value
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Understand how much you spend to acquire customers and how much value they generate.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label}>
              <label className="mb-2 block text-sm font-medium text-stone-700">
                {field.label}
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={field.value}
                onChange={(e) => field.setter(e.target.value)}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-sm text-stone-500">Customer Acquisition Cost</p>
          <p className="mt-2 text-2xl font-bold text-stone-800">
            {formatCurrency(cac)}
          </p>
          <p className="mt-1 text-xs text-stone-400">
            Total monthly sales and marketing spend ÷ new customers
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-sm text-stone-500">Customer Lifetime Value</p>
          <p className="mt-2 text-2xl font-bold text-stone-800">
            {formatCurrency(ltv)}
          </p>
          <p className="mt-1 text-xs text-stone-400">
            Monthly gross profit ÷ monthly churn rate
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-sm text-stone-500">LTV : CAC Ratio</p>
          <p className={`mt-2 text-2xl font-bold ${resultColor}`}>
            {ratio > 0 ? `${ratio.toFixed(2)} : 1` : 'Not available'}
          </p>
          <p className="mt-1 text-xs text-stone-400">
            Lifetime value compared with acquisition cost
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-sm text-stone-500">CAC Payback Period</p>
          <p className="mt-2 text-2xl font-bold text-stone-800">
            {monthlyGrossProfit > 0 ? `${payback.toFixed(1)} months` : 'Not available'}
          </p>
          <p className="mt-1 text-xs text-stone-400">
            Time required to recover customer acquisition cost
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
        <h3 className="font-bold text-stone-800">How to interpret your ratio</h3>
        <div className="mt-4 space-y-3 text-sm text-stone-600">
          <p><span className="font-semibold text-emerald-600">3:1 or higher:</span> Generally a healthy target for many businesses.</p>
          <p><span className="font-semibold text-amber-600">1:1 to 3:1:</span> Review pricing, retention, and acquisition costs.</p>
          <p><span className="font-semibold text-red-600">Below 1:1:</span> Customer acquisition costs exceed estimated lifetime gross profit.</p>
        </div>
        <p className="mt-4 text-xs text-stone-400">
          Estimates assume a stable monthly churn rate and consistent revenue and gross margin. Actual results may vary.
        </p>
      </div>
    </div>
  );
};
