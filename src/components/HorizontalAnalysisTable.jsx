import React, { useState } from 'react';
import {
  calculateHorizontalAnalysis,
  formatBillion,
  formatPercent,
} from '../data/financialData';

export default function HorizontalAnalysisTable({ statementType = 'incomeStatement' }) {
  const [unit, setUnit] = useState('billion'); // 'billion' | 'thousand'
  const categoryFilter = statementType === 'incomeStatement' ? 'Income Statement' : 'Balance Sheet';
  const rows = calculateHorizontalAnalysis().filter((r) => r.category === categoryFilter);

  const formatVal = (val, isPerShare) => {
    if (isPerShare) return val.toFixed(2);
    if (unit === 'billion') return formatBillion(val);
    return val.toLocaleString();
  };

  return (
    <div className="bg-cream border border-beige-300 rounded-xl overflow-hidden">
      <div className="bg-beige/40 px-4 py-3 border-b border-beige-300 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-olive">
          Formula: <strong>Change = FY2026 − FY2025</strong> |{' '}
          <strong>% Change = (Change ÷ FY2025) × 100</strong>
        </span>
        <div className="no-print flex items-center gap-1 bg-cream border border-beige-300 rounded p-0.5 text-xs font-mono">
          <button
            onClick={() => setUnit('billion')}
            className={`px-2.5 py-1 rounded transition-colors ${
              unit === 'billion' ? 'bg-olive text-cream font-bold' : 'text-olive hover:bg-beige/50'
            }`}
          >
            PKR Billion
          </button>
          <button
            onClick={() => setUnit('thousand')}
            className={`px-2.5 py-1 rounded transition-colors ${
              unit === 'thousand' ? 'bg-olive text-cream font-bold' : 'text-olive hover:bg-beige/50'
            }`}
          >
            PKR &apos;000
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-olive text-cream font-mono text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-4 text-left">Line Item</th>
              <th className="py-2.5 px-4 text-right">FY2025</th>
              <th className="py-2.5 px-4 text-right">FY2026</th>
              <th className="py-2.5 px-4 text-right">Monetary Change</th>
              <th className="py-2.5 px-4 text-right">% Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige-300">
            {rows.map((row) => {
              const isUndefined = row.pctChange === null;
              const isPositive = row.absChange >= 0;
              return (
                <tr key={row.name} className="hover:bg-beige/25 text-olive">
                  <td className="py-1.5 px-4 font-medium">{row.name}</td>
                  <td className="py-1.5 px-4 text-right font-mono">
                    {formatVal(row.fy2025, row.isPerShare)}
                  </td>
                  <td className="py-1.5 px-4 text-right font-mono">
                    {formatVal(row.fy2026, row.isPerShare)}
                  </td>
                  <td
                    className={`py-1.5 px-4 text-right font-mono ${
                      isPositive ? 'text-finance-positive' : 'text-finance-negative'
                    }`}
                  >
                    {isPositive ? '+' : ''}
                    {formatVal(row.absChange, row.isPerShare)}
                  </td>
                  <td
                    className={`py-1.5 px-4 text-right font-mono font-bold ${
                      isUndefined
                        ? 'text-olive-muted'
                        : row.isFavorable === true
                        ? 'text-finance-positive'
                        : row.isFavorable === false
                        ? 'text-finance-negative'
                        : 'text-olive'
                    }`}
                  >
                    {isUndefined ? 'Undefined (Base = 0)' : formatPercent(row.pctChange)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
