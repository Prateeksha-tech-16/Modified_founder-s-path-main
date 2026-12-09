
import React, { useState } from 'react';

export const BreakEvenCalculator: React.FC = () => {
  const [startupCost, setStartupCost] = useState('50000');
  const [fixedCosts, setFixedCosts] = useState('20000');
  const [sellingPrice, setSellingPrice] = useState('500');
  const [variableCost, setVariableCost] = useState('200');
  const [monthlySales, setMonthlySales] = useState('100');

  const startup = Number(startupCost) || 0;
  const fixed = Number(fixedCosts) || 0;
  const price = Number(sellingPrice) || 0;
  const variable = Number(variableCost) || 0;
  const sales = Number(monthlySales) || 0;

  const contribution = price - variable;
  const breakEvenUnits =
    contribution > 0 ? Math.ceil((fixed + startup) / contribution) : 0;
  const breakEvenRevenue = breakEvenUnits * price;
  const monthlyProfit = (contribution * sales) - fixed;
  const valid = price > variable && price > 0;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);

  const fields = [
    { label: 'Initial startup cost (₹)', value: startupCost, setter: setStartupCost },
    { label: 'Monthly fixed costs (₹)', value: fixedCosts, setter: setFixedCosts },
    { label: 'Selling price per unit (₹)', value: sellingPrice, setter: setSellingPrice },
    { label: 'Variable cost per unit (₹)', value: variableCost, setter: setVariableCost },
    { label: 'Expected monthly sales (units)', value: monthlySales, setter: setMonthlySales },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Break-even Calculator</h2>
        <p className="text-gray-500 mt-1">
          Find how many units your startup must sell to cover its costs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold text-gray-800">Your business numbers</h3>
          {fields.map((field) => (
            <label key={field.label} className="block space-y-1">
              <span className="text-sm font-medium text-gray-600">{field.label}</span>
              <input
                type="number"
                min="0"
                value={field.value}
                onChange={(e) => field.setter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>
          ))}
        </div>

        <div className="bg-stone-50 border border-gray-200 rounded-2xl p-6 space-y-5">
          <h3 className="font-semibold text-gray-800">Your results</h3>

          {!valid ? (
            <p className="text-red-600 text-sm">
              Selling price must be greater than variable cost per unit.
            </p>
          ) : (
            <>
              <div>
                <p className="text-sm text-gray-500">Break-even units</p>
                <p className="text-3xl font-bold text-emerald-700">
                  {breakEvenUnits.toLocaleString('en-IN')} units
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Break-even revenue</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(breakEvenRevenue)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contribution per unit</p>
                <p className="text-xl font-semibold text-gray-900">
                  {formatCurrency(contribution)}
                </p>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-500">Estimated monthly result</p>
                <p className={`text-2xl font-bold ${monthlyProfit >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                  {formatCurrency(monthlyProfit)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {monthlyProfit >= 0 ? 'Estimated monthly profit' : 'Estimated monthly loss'}
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 text-sm text-gray-600">
                {sales >= breakEvenUnits
                  ? 'Your expected sales cover the monthly costs and the initial startup cost under this simplified calculation.'
                  : `You need approximately ${(breakEvenUnits - sales).toLocaleString('en-IN')} more units to reach break-even.`}
              </div>
            </>
          )}
          <p className="text-xs text-gray-400">
            This estimate includes the initial startup cost in the break-even target. Monthly profit excludes that one-time cost.
          </p>
        </div>
      </div>
    </div>
  );
};
