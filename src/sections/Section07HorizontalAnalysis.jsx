import React, { useState } from 'react';
import HorizontalAnalysisTable from '../components/HorizontalAnalysisTable';
import SourceReference from '../components/SourceReference';

export default function Section07HorizontalAnalysis({ printAllTabs = false }) {
  const [activeTab, setActiveTab] = useState('incomeStatement');

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 3 • Slide 07
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Horizontal Analysis (FY2025 → FY2026)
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
              Income Statement
            </button>
            <button
              onClick={() => setActiveTab('balanceSheet')}
              className={`px-3 py-1.5 rounded font-bold transition-colors ${
                activeTab === 'balanceSheet'
                  ? 'bg-midnight text-white'
                  : 'text-midnight hover:bg-sage-light'
              }`}
            >
              Balance Sheet
            </button>
          </div>
        )}
      </div>

      {/* Table(s) */}
      {printAllTabs ? (
        <div className="space-y-6">
          <div>
            <h3 className="font-cinzel text-base font-bold text-midnight mb-2">
              Income Statement Horizontal Comparison
            </h3>
            <HorizontalAnalysisTable statementType="incomeStatement" />
          </div>
          <div>
            <h3 className="font-cinzel text-base font-bold text-midnight mb-2">
              Balance Sheet Horizontal Comparison
            </h3>
            <HorizontalAnalysisTable statementType="balanceSheet" />
          </div>
        </div>
      ) : (
        <HorizontalAnalysisTable statementType={activeTab} />
      )}

      {/* Concise Key Variances */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white border border-border-subtle rounded-lg p-3.5 shadow-subtle">
          <p className="font-mono font-bold text-petrol uppercase">Taxation (-84.68%)</p>
          <p className="text-ink-primary mt-1">
            Fell by PKR 92.65B due to the PKR 50.76B Super Tax reversal (Note 35.1), driving +42.65% PAT growth.
          </p>
        </div>
        <div className="bg-white border border-border-subtle rounded-lg p-3.5 shadow-subtle">
          <p className="font-mono font-bold text-amber-dark uppercase">Exploration (+53.36%)</p>
          <p className="text-ink-primary mt-1">
            Increased by PKR 10.01B as OGDCL expanded drilling and prospecting activity in FY2026.
          </p>
        </div>
        <div className="bg-white border border-border-subtle rounded-lg p-3.5 shadow-subtle">
          <p className="font-mono font-bold text-petrol uppercase">Total Assets (+11.98%)</p>
          <p className="text-ink-primary mt-1">
            Expanded by PKR 198.22B, backed by +42.06% cash growth and +16.90% non-current asset additions.
          </p>
        </div>
      </div>

      <SourceReference citation="Calculated from Consolidated Financial Statements — AR2026 pp. 308–310" />
    </section>
  );
}
