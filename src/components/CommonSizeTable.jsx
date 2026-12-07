import React, { useState } from 'react';
import { calculateVerticalAnalysis, formatBillion } from '../data/financialData';
import { PieChart, Layers } from 'lucide-react';

export default function CommonSizeTable() {
  const [statementView, setStatementView] = useState("income"); // 'income' or 'balance'
  const { incomeStatementCommonSize, balanceSheetCommonSize } = calculateVerticalAnalysis();

  const activeData = statementView === "income" ? incomeStatementCommonSize : balanceSheetCommonSize;
  const baseLabel = statementView === "income" ? "Net Revenue from Contracts (100.00%)" : "Total Consolidated Assets (100.00%)";

  return (
    <div className="bg-white rounded-xl border border-border-subtle shadow-subtle overflow-hidden">
      {/* Header with Switcher */}
      <div className="p-4 md:p-6 border-b border-border-subtle bg-sage/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Structural Proportions</span>
          <h3 className="text-lg md:text-xl font-bold text-midnight tracking-tight font-cinzel">Vertical / Common-Size Analysis</h3>
          <p className="text-xs text-ink-secondary mt-0.5 font-mono">
            Normalized against <span className="font-semibold text-midnight">{baseLabel}</span>
          </p>
        </div>

        <div className="inline-flex rounded-lg p-1 bg-white border border-border-subtle">
          <button
            onClick={() => setStatementView("income")}
            style={statementView === "income" ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-md transition-all ${
              statementView === "income"
                ? "shadow-sm"
                : "text-ink-secondary hover:text-midnight"
            }`}
          >
            <PieChart className="w-3.5 h-3.5 text-petrol" />
            <span>Income Statement (Base = Net Revenue)</span>
          </button>
          <button
            onClick={() => setStatementView("balance")}
            style={statementView === "balance" ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-md transition-all ${
              statementView === "balance"
                ? "shadow-sm"
                : "text-ink-secondary hover:text-midnight"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-petrol" />
            <span>Balance Sheet (Base = Total Assets)</span>
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto max-h-[540px]">
        <table className="w-full text-left text-xs md:text-sm">
          <thead className="bg-sage/40 border-b border-border-subtle text-ink-secondary font-semibold uppercase tracking-wider text-[11px] sticky top-0 z-10 backdrop-blur-sm">
            <tr>
              <th className="py-3 px-4 md:px-6">Statement Component</th>
              <th className="py-3 px-4 text-right">FY2025 (PKR B)</th>
              <th className="py-3 px-4 text-right">FY2025 Common %</th>
              <th className="py-3 px-4 text-right">FY2026 (PKR B)</th>
              <th className="py-3 px-4 text-right font-bold text-midnight">FY2026 Common %</th>
              <th className="py-3 px-4 md:px-6 text-right">Structural Shift (pp)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle/50 font-mono">
            {activeData.map((row, idx) => {
              const isBase = row.isBase || row.id === "rev";
              const isSubtotal = row.isSubtotal;
              const shift = row.csChange;

              return (
                <tr 
                  key={idx}
                  style={isBase ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
                  className={`transition-colors ${
                    isBase
                      ? "font-bold"
                      : isSubtotal
                      ? "bg-sage/20 font-semibold text-midnight"
                      : "hover:bg-porcelain text-ink-primary"
                  }`}
                >
                  <td className={`py-3 px-4 md:px-6 font-sans ${isBase ? "text-white" : ""}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{row.name}</span>
                      {row.note && <span className={`text-[10px] italic ${isBase ? "text-sage-light" : "text-ink-secondary font-mono"}`}>{row.note}</span>}
                    </div>
                  </td>
                  <td className={`py-3 px-4 text-right ${isBase ? "text-white" : "text-ink-secondary"}`}>
                    {formatBillion(row.fy2025)}
                  </td>
                  <td className={`py-3 px-4 text-right font-medium ${isBase ? "text-white font-bold" : "text-ink-primary"}`}>
                    {row.csFY2025.toFixed(2)}%
                  </td>
                  <td className={`py-3 px-4 text-right ${isBase ? "text-white" : "text-ink-secondary"}`}>
                    {formatBillion(row.fy2026)}
                  </td>
                  <td className={`py-3 px-4 text-right font-bold ${isBase ? "text-white" : "text-midnight"}`}>
                    {row.csFY2026.toFixed(2)}%
                  </td>
                  <td className="py-3 px-4 md:px-6 text-right">
                    {isBase ? (
                      <span className="text-sage-light font-normal text-xs">Base 100%</span>
                    ) : (
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${
                        shift > 0 
                          ? "bg-petrol-subtle text-petrol-dark border border-petrol/20" 
                          : shift < 0 
                          ? "bg-amber-subtle text-amber-dark border border-amber/30" 
                          : "text-ink-secondary"
                      }`}>
                        {shift > 0 ? `+${shift.toFixed(2)} pp` : `${shift.toFixed(2)} pp`}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Structural Interpretation Guide */}
      <div className="p-4 md:p-6 bg-sage/20 border-t border-border-subtle">
        <h4 className="text-xs font-bold uppercase tracking-wider text-midnight mb-2 font-mono">Key Common-Size Structural Observations (Consistent with AR2026 pp. 80–81):</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-ink-secondary leading-relaxed">
          <div className="p-3.5 bg-white rounded-lg border border-border-subtle">
            <strong className="text-midnight block mb-1 font-semibold">Income Statement (Base = Net Revenue):</strong>
            Operating expenses absorbed 32.88% of net revenue in FY26 (vs 29.96% in FY25), and pre-tax profit margin fell from 69.62% to 57.69% (−11.93 pp). Yet net profit margin jumped from 42.35% to 53.96% (+11.61 pp) as taxation dropped from 27.27% of revenue to 3.73%.
          </div>
          <div className="p-3.5 bg-white rounded-lg border border-border-subtle">
            <strong className="text-midnight block mb-1 font-semibold">Balance Sheet (Base = Total Assets):</strong>
            Trade debts declined as a share of total assets from 37.09% to 32.10% (−4.99 pp), while cash & short-term financial assets rose from 12.42% to 17.92% (+5.50 pp). Equity strengthened to 82.01% of total assets (up from 81.48%).
          </div>
        </div>
      </div>
    </div>
  );
}
