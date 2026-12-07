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
    <div className="bg-cream border border-beige-300 rounded-xl overflow-hidden">
      <div className="bg-beige/40 px-4 py-2.5 border-b border-beige-300 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-olive">
        <span>
          Base (100.00%): <strong>{baseLabel}</strong>
        </span>
        <span>Common-Size % = (Line Item ÷ {baseLabel}) × 100</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-olive text-cream font-mono text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-4 text-left">Line Item</th>
              <th className="py-2.5 px-4 text-right">FY2025 (PKR B)</th>
              <th className="py-2.5 px-4 text-right">FY2025 %</th>
              <th className="py-2.5 px-4 text-right">FY2026 (PKR B)</th>
              <th className="py-2.5 px-4 text-right">FY2026 %</th>
              <th className="py-2.5 px-4 text-right">Shift (bps)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige-300">
            {rows.map((row) => {
              const bpsDiff = Math.round(row.csChange * 100);
              return (
                <tr
                  key={row.name}
                  className={
                    row.isBase || row.isSubtotal
                      ? 'bg-beige/50 font-semibold text-olive'
                      : 'hover:bg-beige/25 text-olive'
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
                      bpsDiff >= 0 ? 'text-finance-positive' : 'text-finance-negative'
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
