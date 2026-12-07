import React from 'react';
import { calculateVerticalAnalysis, formatBillion } from '../data/financialData';

export default function CommonSizeTable({ statementType = 'incomeStatement' }) {
  const analysis = calculateVerticalAnalysis();
  const rows =
    statementType === 'incomeStatement'
      ? analysis.incomeStatementCommonSize
      : analysis.balanceSheetCommonSize;
  const baseLabel = statementType === 'incomeStatement' ? 'Net Revenue' : 'Total Assets';

  return (
    <div className="bg-white border border-border-subtle rounded-xl overflow-hidden shadow-subtle">
      <div className="bg-sage-light px-4 py-2.5 border-b border-border-subtle flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-midnight">
        <span>
          Base (100.00%): <strong>{baseLabel}</strong>
        </span>
        <span>Common-Size % = (Line Item ÷ {baseLabel}) × 100</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-midnight text-white font-mono text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-4 text-left">Line Item</th>
              <th className="py-2.5 px-4 text-right">FY2025 (PKR B)</th>
              <th className="py-2.5 px-4 text-right">FY2025 %</th>
              <th className="py-2.5 px-4 text-right">FY2026 (PKR B)</th>
              <th className="py-2.5 px-4 text-right">FY2026 %</th>
              <th className="py-2.5 px-4 text-right">Shift (bps)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {rows.map((row) => {
              const bpsDiff = Math.round(row.csChange * 100);
              return (
                <tr
                  key={row.name}
                  className={
                    row.isBase || row.isSubtotal
                      ? 'bg-sage-light font-semibold text-midnight'
                      : 'hover:bg-porcelain text-ink-primary'
                  }
                >
                  <td className="py-1.5 px-4">{row.name}</td>
                  <td className="py-1.5 px-4 text-right font-mono">{formatBillion(row.fy2025)}</td>
                  <td className="py-1.5 px-4 text-right font-mono">{row.csFY2025.toFixed(2)}%</td>
                  <td className="py-1.5 px-4 text-right font-mono">{formatBillion(row.fy2026)}</td>
                  <td className="py-1.5 px-4 text-right font-mono font-bold">
                    {row.csFY2026.toFixed(2)}%
                  </td>
                  <td
                    className={`py-1.5 px-4 text-right font-mono ${
                      bpsDiff >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {bpsDiff >= 0 ? '+' : ''}
                    {bpsDiff} bps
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
