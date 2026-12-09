
import React, { useMemo, useState } from 'react';

export const FinancialProjection: React.FC = () => {
  const [monthlyRevenue, setMonthlyRevenue] = useState('200000');
  const [monthlyExpenses, setMonthlyExpenses] = useState('150000');
  const [revenueGrowth, setRevenueGrowth] = useState('30');
  const [expenseGrowth, setExpenseGrowth] = useState('15');

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);

  const projections = useMemo(() => {
    const revenue = Math.max(0, Number(monthlyRevenue) || 0) * 12;
    const expenses = Math.max(0, Number(monthlyExpenses) || 0) * 12;
    const rGrowth = Math.max(-100, Number(revenueGrowth) || 0) / 100;
    const eGrowth = Math.max(-100, Number(expenseGrowth) || 0) / 100;

    return [1, 2, 3].map((year) => {
      const annualRevenue = revenue * Math.pow(1 + rGrowth, year - 1);
      const annualExpenses = expenses * Math.pow(1 + eGrowth, year - 1);

      return {
        year,
        revenue: annualRevenue,
        expenses: annualExpenses,
        profit: annualRevenue - annualExpenses
      };
    });
  }, [monthlyRevenue, monthlyExpenses, revenueGrowth, expenseGrowth]);

  const maxValue = Math.max(
    ...projections.map((p) => Math.max(p.revenue, p.expenses)),
    1
  );

  const inputClass =
    'w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-600';

  const fields = [
    {
      label: 'Current monthly revenue (₹)',
      value: monthlyRevenue,
      setter: setMonthlyRevenue
    },
    {
      label: 'Current monthly operating expenses (₹)',
      value: monthlyExpenses,
      setter: setMonthlyExpenses
    },
    {
      label: 'Expected annual revenue growth (%)',
      value: revenueGrowth,
      setter: setRevenueGrowth
    },
    {
      label: 'Expected annual expense growth (%)',
      value: expenseGrowth,
      setter: setExpenseGrowth
    }
  ];

  const totalProfit = projections.reduce((sum, p) => sum + p.profit, 0);
  const yearThree = projections[2];

  return (
    <div className="space-y-6 pb-10">

      <div className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-stone-800">
          3-Year Financial Projection
        </h2>
        <p className="text-sm text-stone-500 mt-2">
          Estimate your startup's financial performance using your current
          revenue, expenses and expected annual growth.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          {fields.map((field) => (
            <div key={field.label}>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                {field.label}
              </label>
              <input
                type="number"
                min="-100"
                step="any"
                value={field.value}
                onChange={(e) => field.setter(e.target.value)}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <p className="text-sm text-stone-500">Year 1 Profit / Loss</p>
          <p className={`text-2xl font-bold mt-2 ${projections[0].profit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {formatCurrency(projections[0].profit)}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <p className="text-sm text-stone-500">Year 3 Revenue</p>
          <p className="text-2xl font-bold text-stone-800 mt-2">
            {formatCurrency(yearThree.revenue)}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <p className="text-sm text-stone-500">3-Year Cumulative Profit / Loss</p>
          <p className={`text-2xl font-bold mt-2 ${totalProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {formatCurrency(totalProfit)}
          </p>
        </div>
      </div>

      {/* Projection Table */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 overflow-x-auto">
        <h3 className="text-lg font-bold text-stone-800 mb-5">
          Annual Financial Forecast
        </h3>

        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-stone-200 text-stone-500">
              <th className="py-3 pr-4">Financial Metric</th>
              <th className="py-3 px-4">Year 1</th>
              <th className="py-3 px-4">Year 2</th>
              <th className="py-3 px-4">Year 3</th>
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Revenue', key: 'revenue' as const },
              { label: 'Operating Expenses', key: 'expenses' as const },
              { label: 'Estimated Profit / Loss', key: 'profit' as const }
            ].map((metric) => (
              <tr key={metric.key} className="border-b border-stone-100">
                <td className="py-4 pr-4 font-medium text-stone-700">
                  {metric.label}
                </td>
                {projections.map((p) => (
                  <td key={p.year} className="py-4 px-4 text-stone-800 whitespace-nowrap">
                    {formatCurrency(p[metric.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Visual Chart */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-stone-800">
          Revenue vs Expenses
        </h3>
        <p className="text-xs text-stone-500 mt-1 mb-6">
          Annual comparison based on your assumptions.
        </p>

        <div className="space-y-7">
          {projections.map((p) => (
            <div key={p.year}>
              <p className="font-semibold text-sm text-stone-700 mb-3">
                Year {p.year}
              </p>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Revenue</span>
                    <span>{formatCurrency(p.revenue)}</span>
                  </div>
                  <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full"
                      style={{ width: `${(p.revenue / maxValue) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Expenses</span>
                    <span>{formatCurrency(p.expenses)}</span>
                  </div>
                  <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(p.expenses / maxValue) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-5 mt-6 text-xs text-stone-600">
          <span>🟢 Revenue</span>
          <span>🟠 Expenses</span>
        </div>
      </div>

      <div className="bg-stone-50 border border-stone-200 rounded-xl p-4">
        <p className="text-xs text-stone-600 leading-relaxed">
          <strong>Important:</strong> This is a simplified forecast, not an
          audited financial statement. It assumes constant annual growth
          rates and excludes taxes, financing costs, depreciation and
          working-capital changes.
        </p>
      </div>

    </div>
  );
};
