import React from 'react';
import CommonSizeTable from '../components/CommonSizeTable';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';

export default function Section08VerticalAnalysis() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 08 / 10 • Structural Composition
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            Understanding the Financial Structure
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Common-size vertical analysis evaluating proportional asset allocation and revenue conversion efficiency across FY2025 and FY2026.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Reports 2025 & 2026" page="AR26: 80–81, 308–310" note="Common-Size Synthesis" />
        </div>
      </div>

      {/* Structural Ratio Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Income Statement Proportions */}
        <TiltCard
          title="Income Statement Structure"
          subtitle="Net Revenue Conversion Dynamics"
          tag="Base = Net Revenue (100%)"
          tagColor="petrol"
          theme="white"
        >
          <p className="text-xs text-ink-secondary leading-relaxed mt-2 mb-4">
            Gross margin compressed from 57.73% to 54.94% (−2.79 pp) and PBT margin fell from 69.62% to 57.69% (−11.93 pp), yet Net Profit Margin surged from 42.35% to 53.96% (+11.61 pp) following the Super Tax reversal.
          </p>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Net Profit Margin (PAT % of Net Revenue)</span>
                <span className="font-mono text-petrol font-bold">53.96% (FY26) vs 42.35% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="h-full rounded-full" style={{ width: '53.96%', backgroundColor: '#397875' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Taxation Expense (% of Net Revenue)</span>
                <span className="font-mono text-petrol font-bold">3.73% (FY26) vs 27.27% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="h-full rounded-full" style={{ width: '3.73%', backgroundColor: '#4C9B97' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Operating Expenses (% of Net Revenue)</span>
                <span className="font-mono text-amber-dark font-bold">32.88% (FY26) vs 29.96% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="h-full rounded-full" style={{ width: '32.88%', backgroundColor: '#C58B4A' }}></div>
              </div>
            </div>
          </div>
        </TiltCard>

        {/* Balance Sheet Proportions */}
        <TiltCard
          title="Balance Sheet Proportions"
          subtitle="Capital & Asset Allocation"
          tag="Base = Total Assets (100%)"
          tagColor="amber"
          theme="white"
        >
          <p className="text-xs text-ink-secondary leading-relaxed mt-2 mb-4">
            Shareholders' equity underpins 82.01% of all assets (Non-Current Liabilities 9.70%; Current Liabilities 8.29%). Current assets comprise 66.48% of assets—led by trade debts (32.10%), TDRs/mutual funds/cash (17.92%), and advance income tax (12.01%).
          </p>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Total Shareholders' Equity</span>
                <span className="font-mono text-midnight font-bold">82.01% (FY26) vs 81.48% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="h-full rounded-full" style={{ width: '82.01%', backgroundColor: '#233449' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Trade Debts Concentration</span>
                <span className="font-mono text-amber-dark font-bold">32.10% (FY26) vs 37.09% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="h-full rounded-full" style={{ width: '32.10%', backgroundColor: '#C58B4A' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Other Financial Assets & Cash</span>
                <span className="font-mono text-petrol font-bold">17.92% (FY26) vs 12.42% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="h-full rounded-full" style={{ width: '17.92%', backgroundColor: '#397875' }}></div>
              </div>
            </div>
          </div>
        </TiltCard>

      </div>

      {/* Main Interactive Common-Size Table */}
      <CommonSizeTable />

    </section>
  );
}
