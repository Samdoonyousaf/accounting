import React from 'react';
import CommonSizeTable from '../components/CommonSizeTable';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';
import { PieChart, Layers } from 'lucide-react';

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
          <SourceReference report="OGDCL Annual Reports 2025 & 2026" page="156–157" note="Common-Size Synthesis" />
        </div>
      </div>

      {/* Structural Ratio Cards (Side-by-Side Visual Comparison) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Income Statement Proportions */}
        <TiltCard
          title="Income Statement Structure"
          subtitle="Revenue Conversion Dynamics"
          tag="Base = Revenue (100%)"
          tagColor="petrol"
          theme="white"
        >
          <p className="text-xs text-ink-secondary leading-relaxed mt-2 mb-4">
            Revenue conversion underwent a monumental structural shift in FY2026. While gross margin contracted slightly from 57.73% to 54.94% (−2.79%) due to lifting costs, net profit margin surged from 42.35% to 53.96% (+11.61%).
          </p>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Net Profit Margin (PAT % of Revenue)</span>
                <span className="font-mono text-petrol font-bold">53.96% (FY26) vs 42.35% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="bg-petrol h-full rounded-full" style={{ width: '53.96%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Taxation Burden (% of Revenue)</span>
                <span className="font-mono text-petrol font-bold">3.73% (FY26) vs 27.27% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="bg-petrol-light h-full rounded-full" style={{ width: '3.73%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Operating Expenses (% of Revenue)</span>
                <span className="font-mono text-amber-dark font-bold">32.88% (FY26) vs 29.96% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="bg-amber h-full rounded-full" style={{ width: '32.88%' }}></div>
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
            Asset composition reflects an unencumbered extractive giant. Shareholders' equity underpins 82.01% of all assets, with current assets comprising 66.48% (largely liquid sovereign debt and circular debt trade receivables).
          </p>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Total Shareholders' Equity</span>
                <span className="font-mono text-midnight font-bold">82.01% (FY26) vs 81.48% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="bg-midnight h-full rounded-full" style={{ width: '82.01%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Trade Debts Concentration</span>
                <span className="font-mono text-amber-dark font-bold">32.10% (FY26) vs 37.09% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="bg-amber h-full rounded-full" style={{ width: '32.10%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-midnight">Liquid Investments & Cash</span>
                <span className="font-mono text-petrol font-bold">17.92% (FY26) vs 12.42% (FY25)</span>
              </div>
              <div className="w-full bg-sage/30 rounded-full h-2.5 overflow-hidden flex border border-border-subtle/40">
                <div className="bg-petrol h-full rounded-full" style={{ width: '17.92%' }}></div>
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
