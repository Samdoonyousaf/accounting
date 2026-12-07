import React from 'react';
import { RAW_FINANCIAL_DATA, formatBillion } from '../data/financialData';
import SourceReference from '../components/SourceReference';

export default function Section06ChangesInEquity() {
  const { equityMovement, cashFlowSummary, balanceSheet } = RAW_FINANCIAL_DATA;
  const unapp = balanceSheet.equity.find((i) => i.id === 'unapp_prof');

  const retainedEarningsWalk = [
    { label: 'Opening Unappropriated Profit (1 Jul 2025)', value: unapp.fy2025, sign: '' },
    { label: 'Add: Profit After Tax for FY2026', value: equityMovement.fy2026.profitForYear, sign: '+' },
    { label: 'Less: Other Comprehensive Loss (Unappropriated)', value: -980579, sign: '' },
    { label: 'Less: Transfer to Capital Reserve', value: -1450000, sign: '' },
    { label: 'Less: Transfer to Self-Insurance Reserve', value: -1200000, sign: '' },
    { label: 'Less: Cash Dividends Recognized in SOCIE (Rs 16.00/sh)', value: equityMovement.fy2026.dividendsDistributed, sign: '' },
    { label: 'Closing Unappropriated Profit (30 Jun 2026)', value: unapp.fy2026, isTotal: true },
  ];

  const cashFlowItems = [
    { label: 'Operating Cash Flow (OCF)', fy25: cashFlowSummary.fy2025.operatingCashFlow, fy26: cashFlowSummary.fy2026.operatingCashFlow },
    { label: 'Investing Cash Flow', fy25: cashFlowSummary.fy2025.investingCashFlow, fy26: cashFlowSummary.fy2026.investingCashFlow },
    { label: 'Net Cash from Financing Activities', fy25: cashFlowSummary.fy2025.financingCashFlow, fy26: cashFlowSummary.fy2026.financingCashFlow },
    { label: 'Closing Cash & Cash Equivalents', fy25: cashFlowSummary.fy2025.closingCashEquivalents, fy26: cashFlowSummary.fy2026.closingCashEquivalents, isTotal: true },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 2 • Slide 06
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Retained Earnings &amp; Cash Flow Summary
          </h2>
        </div>
        <p className="text-xs font-mono text-ink-secondary">
          Statement of Changes in Equity &amp; Cash Flows (FY2026)
        </p>
      </div>

      {/* Two-Column Clean Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Retained Earnings Reconciliation */}
        <div className="lg:col-span-7 bg-white border border-border-subtle rounded-xl overflow-hidden shadow-subtle flex flex-col justify-between">
          <div>
            <div className="bg-midnight text-white px-5 py-3 flex items-center justify-between">
              <h3 className="font-cinzel font-bold text-base">
                Unappropriated Profit (Retained Earnings) Walk
              </h3>
              <span className="font-mono text-xs text-amber-light">FY2026</span>
            </div>
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border-subtle bg-sage-light font-mono text-[11px] text-ink-secondary">
                  <th className="py-2.5 px-4 text-left">Equity Component</th>
                  <th className="py-2.5 px-4 text-right">PKR &apos;000</th>
                  <th className="py-2.5 px-4 text-right">PKR Billion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {retainedEarningsWalk.map((row) => (
                  <tr
                    key={row.label}
                    className={row.isTotal ? 'bg-sage-light font-bold text-midnight' : 'text-ink-primary'}
                  >
                    <td className="py-2.5 px-4">{row.label}</td>
                    <td
                      className={`py-2.5 px-4 text-right font-mono ${
                        !row.isTotal && row.value < 0
                          ? 'text-rose-700'
                          : !row.isTotal && row.sign === '+'
                          ? 'text-emerald-700'
                          : ''
                      }`}
                    >
                      {row.value.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono">
                      {formatBillion(row.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-porcelain border-t border-border-subtle text-xs text-ink-primary">
            <strong>Key Insight:</strong> Retained earnings grew <strong>+13.37%</strong> (PKR{' '}
            {formatBillion(unapp.fy2025)} → PKR {formatBillion(unapp.fy2026)}), representing{' '}
            <strong>94.85%</strong> of Total Shareholders&apos; Equity (PKR 1,348.24B → PKR 1,519.55B, +12.71%).
          </div>
        </div>

        {/* Cash Flow Summary */}
        <div className="lg:col-span-5 bg-white border border-border-subtle rounded-xl overflow-hidden shadow-subtle flex flex-col justify-between">
          <div>
            <div className="bg-midnight text-white px-5 py-3 flex items-center justify-between">
              <h3 className="font-cinzel font-bold text-base">Consolidated Cash Flow Summary</h3>
              <span className="font-mono text-xs text-amber-light">PKR Billion</span>
            </div>
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border-subtle bg-sage-light font-mono text-[11px] text-ink-secondary">
                  <th className="py-2.5 px-4 text-left">Cash Flow Category</th>
                  <th className="py-2.5 px-4 text-right">FY2025</th>
                  <th className="py-2.5 px-4 text-right">FY2026</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {cashFlowItems.map((item) => (
                  <tr
                    key={item.label}
                    className={item.isTotal ? 'bg-sage-light font-bold text-midnight' : 'text-ink-primary'}
                  >
                    <td className="py-2.5 px-4">{item.label}</td>
                    <td className="py-2.5 px-4 text-right font-mono">{formatBillion(item.fy25)}</td>
                    <td className="py-2.5 px-4 text-right font-mono">{formatBillion(item.fy26)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 space-y-2 bg-porcelain border-t border-border-subtle text-xs text-ink-primary">
            <p>
              <strong>Operating Cash Surge:</strong> OCF nearly quadrupled from{' '}
              <strong className="text-petrol">PKR 40.83B</strong> to{' '}
              <strong className="text-petrol">PKR 160.55B</strong> due to improved gas/oil collections.
            </p>
            <p>
              <strong>Dividends &amp; Financing Outflow:</strong> SOCIE recognizes{' '}
              <strong>PKR 68.81B</strong> (Rs 16.00/sh) in declared dividends, while Net Cash from Financing Activities (<strong>PKR -70.02B</strong>) reflects actual cash dividends paid plus lease repayments.
            </p>
          </div>
        </div>
      </div>

      <SourceReference citation="AR2026 Statement of Changes in Equity (p. 312) & Statement of Cash Flows (p. 313)" />
    </section>
  );
}
