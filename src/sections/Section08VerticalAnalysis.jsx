import React, { useState } from 'react';
import CommonSizeTable from '../components/CommonSizeTable';
import SourceReference from '../components/SourceReference';

export default function Section08VerticalAnalysis({ printAllTabs = false }) {
  const [activeTab, setActiveTab] = useState('incomeStatement');

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-beige-300 pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-beige text-olive px-2.5 py-0.5 rounded font-bold">
            Presenter 3 • Slide 08
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-olive mt-1">
            Vertical / Common-Size Analysis
          </h2>
        </div>
        {!printAllTabs && (
          <div className="no-print flex items-center gap-1.5 bg-beige/50 p-1 rounded-lg border border-beige-300 text-xs font-mono">
            <button
              onClick={() => setActiveTab('incomeStatement')}
              className={`px-3 py-1.5 rounded font-bold transition-colors ${
                activeTab === 'incomeStatement'
                  ? 'bg-olive text-cream'
                  : 'text-olive hover:bg-beige'
              }`}
            >
              Income Statement (% Revenue)
            </button>
            <button
              onClick={() => setActiveTab('balanceSheet')}
              className={`px-3 py-1.5 rounded font-bold transition-colors ${
                activeTab === 'balanceSheet'
                  ? 'bg-olive text-cream'
                  : 'text-olive hover:bg-beige'
              }`}
            >
              Balance Sheet (% Assets)
            </button>
          </div>
        )}
      </div>

      {/* Table(s) */}
      {printAllTabs ? (
        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-base font-bold text-olive mb-2">
              Common-Size Income Statement (Base = Net Revenue)
            </h3>
            <CommonSizeTable statementType="incomeStatement" />
          </div>
          <div>
            <h3 className="font-serif text-base font-bold text-olive mb-2">
              Common-Size Balance Sheet (Base = Total Assets)
            </h3>
            <CommonSizeTable statementType="balanceSheet" />
          </div>
        </div>
      ) : (
        <CommonSizeTable statementType={activeTab} />
      )}

      {/* Structural Proportions Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-beige/40 border border-beige-300 rounded-lg p-3.5">
          <p className="font-mono font-bold text-olive-muted uppercase">Net Profit Margin</p>
          <p className="text-olive mt-1">
            Improved from <strong>42.35%</strong> of revenue (FY25) to <strong>53.96%</strong> (FY26) as tax share fell from 27.27% to 3.73%.
          </p>
        </div>
        <div className="bg-beige/40 border border-beige-300 rounded-lg p-3.5">
          <p className="font-mono font-bold text-olive-muted uppercase">Equity Solvency</p>
          <p className="text-olive mt-1">
            Total Equity funds <strong>82.01%</strong> of Total Assets in FY26 (up from 81.48% in FY25), leaving only 17.99% liabilities.
          </p>
        </div>
        <div className="bg-beige/40 border border-beige-300 rounded-lg p-3.5">
          <p className="font-mono font-bold text-olive-muted uppercase">Asset Liquidity</p>
          <p className="text-olive mt-1">
            Current Assets represent <strong>66.48%</strong> of Total Assets, led by Trade Debts (34.48%) and Cash &amp; Equivalents (15.71%).
          </p>
        </div>
      </div>

      <SourceReference citation="Common-Size Proportions derived from AR2026 Consolidated Statements (pp. 308–310)" />
    </section>
  );
}
