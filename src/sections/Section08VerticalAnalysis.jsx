import React, { useState } from 'react';
import CommonSizeTable from '../components/CommonSizeTable';
import SourceReference from '../components/SourceReference';

export default function Section08VerticalAnalysis({ printAllTabs = false }) {
  const [activeTab, setActiveTab] = useState('incomeStatement');

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 3 • Slide 08
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Vertical / Common-Size Analysis
          </h2>
        </div>
        {!printAllTabs && (
          <div className="no-print flex items-center gap-1.5 bg-white p-1 rounded-lg border border-border-subtle text-xs font-mono">
            <button
              onClick={() => setActiveTab('incomeStatement')}
              className={`px-3 py-1.5 rounded font-bold transition-colors ${
                activeTab === 'incomeStatement'
                  ? 'bg-midnight text-white'
                  : 'text-midnight hover:bg-sage-light'
              }`}
            >
              Income Statement (% Revenue)
            </button>
            <button
              onClick={() => setActiveTab('balanceSheet')}
              className={`px-3 py-1.5 rounded font-bold transition-colors ${
                activeTab === 'balanceSheet'
                  ? 'bg-midnight text-white'
                  : 'text-midnight hover:bg-sage-light'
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
            <h3 className="font-cinzel text-base font-bold text-midnight mb-2">
              Common-Size Income Statement (Base = Net Revenue)
            </h3>
            <CommonSizeTable statementType="incomeStatement" />
          </div>
          <div>
            <h3 className="font-cinzel text-base font-bold text-midnight mb-2">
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
        <div className="bg-white border border-border-subtle rounded-lg p-3.5 shadow-subtle">
          <p className="font-mono font-bold text-petrol uppercase">Net Profit Margin</p>
          <p className="text-ink-primary mt-1">
            Improved from <strong>42.35%</strong> of revenue (FY25) to <strong>53.96%</strong> (FY26) as tax share fell from 27.27% to 3.73%.
          </p>
        </div>
        <div className="bg-white border border-border-subtle rounded-lg p-3.5 shadow-subtle">
          <p className="font-mono font-bold text-petrol uppercase">Equity Solvency</p>
          <p className="text-ink-primary mt-1">
            Total Equity funds <strong>82.01%</strong> of Total Assets in FY26 (up from 81.48% in FY25), leaving only 17.99% liabilities.
          </p>
        </div>
        <div className="bg-white border border-border-subtle rounded-lg p-3.5 shadow-subtle">
          <p className="font-mono font-bold text-amber-dark uppercase">Asset Liquidity</p>
          <p className="text-ink-primary mt-1">
            Current Assets represent <strong>66.48%</strong> of Total Assets, led by Trade Debts (32.10%) and Cash &amp; TDRs (17.92%).
          </p>
        </div>
      </div>

      <SourceReference citation="Common-Size Proportions derived from AR2026 Consolidated Statements (pp. 308–310)" />
    </section>
  );
}
