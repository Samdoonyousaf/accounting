import React from 'react';
import {
  RAW_FINANCIAL_DATA,
  formatBillion,
  formatPercent,
  calculateHorizontalAnalysis,
} from '../data/financialData';
import SourceReference from '../components/SourceReference';

export default function Section05IncomeStatement() {
  const getPnl = (id) => RAW_FINANCIAL_DATA.incomeStatement.find((i) => i.id === id);
  const rev26 = getPnl('rev')?.fy2026;
  const gp26 = getPnl('gp')?.fy2026;
  const pbt26 = getPnl('pbt')?.fy2026;
  const pat26 = getPnl('pat')?.fy2026;
  const eps26 = getPnl('eps')?.fy2026;

  const horizontalPnl = calculateHorizontalAnalysis().filter(
    (row) => row.category === 'Income Statement' && !row.isPerShare
  );

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 1 • Slide 03
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Consolidated Income Statement (FY2025 vs FY2026)
          </h2>
        </div>
        <p className="text-xs font-mono text-ink-secondary">
          Statement of Profit or Loss • Year Ended 30 June
        </p>
      </div>

      {/* Key Top/Bottom Line Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-ink-secondary uppercase">Net Revenue (FY26)</p>
          <p className="font-cinzel text-2xl font-bold text-midnight mt-1">
            PKR {formatBillion(rev26)}
          </p>
          <p className="font-mono text-xs text-emerald-700 mt-0.5">+11.97% vs FY25</p>
        </div>
        <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-ink-secondary uppercase">Gross Profit (FY26)</p>
          <p className="font-cinzel text-2xl font-bold text-midnight mt-1">
            PKR {formatBillion(gp26)}
          </p>
          <p className="font-mono text-xs text-emerald-700 mt-0.5">+6.54% vs FY25</p>
        </div>
        <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-ink-secondary uppercase">Profit Before Tax (FY26)</p>
          <p className="font-cinzel text-2xl font-bold text-midnight mt-1">
            PKR {formatBillion(pbt26)}
          </p>
          <p className="font-mono text-xs text-rose-700 mt-0.5">-7.23% vs FY25</p>
        </div>
        <div className="bg-midnight text-white border border-midnight-light rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-amber-light uppercase">Profit After Tax (FY26)</p>
          <p className="font-cinzel text-2xl font-bold text-white mt-1">
            PKR {formatBillion(pat26)}
          </p>
          <p className="font-mono text-xs text-sage mt-0.5">
            +42.65% • EPS: PKR {eps26?.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Clean Consolidated P&L Table */}
      <div className="bg-white border border-border-subtle rounded-xl overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-midnight text-white font-mono text-[11px] uppercase tracking-wider">
                <th className="py-2.5 px-4 text-left">Line Item</th>
                <th className="py-2.5 px-4 text-right">FY2025 (PKR &apos;000)</th>
                <th className="py-2.5 px-4 text-right">FY2026 (PKR &apos;000)</th>
                <th className="py-2.5 px-4 text-right">FY2026 (PKR B)</th>
                <th className="py-2.5 px-4 text-right">YoY %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {horizontalPnl.map((row) => {
                const isHighlight = [
                  'Revenue from Contracts (Net Sales)',
                  'Gross Profit',
                  'Profit Before Income Tax & Final Taxes',
                  'Profit Before Income Tax (PBT)',
                  'Profit for the Year (PAT)',
                ].includes(row.name);

                return (
                  <tr
                    key={row.name}
                    className={
                      isHighlight
                        ? 'bg-sage-light font-semibold text-midnight'
                        : 'hover:bg-porcelain text-ink-primary'
                    }
                  >
                    <td className="py-1.5 px-4">{row.name}</td>
                    <td className="py-1.5 px-4 text-right font-mono">
                      {row.fy2025.toLocaleString()}
                    </td>
                    <td className="py-1.5 px-4 text-right font-mono">
                      {row.fy2026.toLocaleString()}
                    </td>
                    <td className="py-1.5 px-4 text-right font-mono">
                      {formatBillion(row.fy2026)}
                    </td>
                    <td
                      className={`py-1.5 px-4 text-right font-mono font-semibold ${
                        row.pctChange === null
                          ? 'text-ink-secondary'
                          : row.isFavorable === true
                          ? 'text-emerald-700'
                          : row.isFavorable === false
                          ? 'text-rose-700'
                          : 'text-midnight'
                      }`}
                    >
                      {row.pctChange === null ? 'Undefined' : formatPercent(row.pctChange)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <SourceReference citation="OGDCL Consolidated Statement of Profit or Loss — AR2026 p. 310 & AR2025 p. 266" />
    </section>
  );
}
