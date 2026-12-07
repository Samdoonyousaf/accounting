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
    <div className="bg-white border border-border-subtle rounded-xl overflow-hidden shadow-subtle">
      <div className="bg-sage-light px-4 py-3 border-b border-border-subtle flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-midnight">
          Formula: <strong>Change = FY2026 − FY2025</strong> |{' '}
          <strong>% Change = (Change ÷ FY2025) × 100</strong>
        </span>
        <div className="no-print flex items-center gap-1 bg-white border border-border-subtle rounded p-0.5 text-xs font-mono">
          <button
            onClick={() => setUnit('billion')}
            className={`px-2.5 py-1 rounded transition-colors ${
              unit === 'billion' ? 'bg-petrol text-white font-bold' : 'text-midnight hover:bg-sage-light'
            }`}
          >
            PKR Billion
          </button>
          <button
            onClick={() => setUnit('thousand')}
            className={`px-2.5 py-1 rounded transition-colors ${
              unit === 'thousand' ? 'bg-petrol text-white font-bold' : 'text-midnight hover:bg-sage-light'
            }`}
          >
            PKR &apos;000
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-midnight text-white font-mono text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-4 text-left">Line Item</th>
              <th className="py-2.5 px-4 text-right">FY2025</th>
              <th className="py-2.5 px-4 text-right">FY2026</th>
              <th className="py-2.5 px-4 text-right">Monetary Change</th>
              <th className="py-2.5 px-4 text-right">% Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {rows.map((row) => {
              const isUndefined = row.pctChange === null;
              const isPositive = row.absChange >= 0;
              return (
                <tr key={row.name} className="hover:bg-porcelain text-ink-primary">
                  <td className="py-1.5 px-4 font-medium text-midnight">{row.name}</td>
                  <td className="py-1.5 px-4 text-right font-mono">
                    {formatVal(row.fy2025, row.isPerShare)}
                  </td>
                  <td className="py-1.5 px-4 text-right font-mono">
                    {formatVal(row.fy2026, row.isPerShare)}
                  </td>
                  <td
                    className={`py-1.5 px-4 text-right font-mono ${
                      isPositive ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isPositive ? '+' : ''}
                    {formatVal(row.absChange, row.isPerShare)}
                  </td>
                  <td
                    className={`py-1.5 px-4 text-right font-mono font-bold ${
                      isUndefined
                        ? 'text-ink-secondary'
                        : row.isFavorable === true
                        ? 'text-emerald-700'
                        : row.isFavorable === false
                        ? 'text-rose-700'
                        : 'text-midnight'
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
