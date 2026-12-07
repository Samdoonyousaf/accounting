import React from 'react';
import HorizontalAnalysisTable from '../components/HorizontalAnalysisTable';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';
import { HelpCircle } from 'lucide-react';

export default function Section07HorizontalAnalysis() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 07 / 10 • Horizontal Dynamics
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            What Changed Between the Two Years?
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Programmatic comparative analysis measuring line-by-line consolidated financial statement movements across FY2025 and FY2026.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Reports 2025 & 2026" page="AR26: 308–311 • AR25: 264–266" note="Consolidated Horizontal Engine" />
        </div>
      </div>

      {/* Top 3 Velocity Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TiltCard
          title="Other Financial Assets"
          subtitle="Liquid Deployment Leader (Note 26)"
          tag="+76.76% YoY"
          tagColor="petrol"
          theme="white"
        >
          <div className="mt-2 space-y-2">
            <span className="text-2xl font-mono font-bold text-midnight block">PKR 269.92 B</span>
            <p className="text-xs text-ink-secondary leading-relaxed">
              Expanded by +PKR 117.21 Billion from PKR 152.71B after PHL TFC settlement (Note 16.2), deploying proceeds into bank Term Deposit Receipts (Rs 228.98B) and NIT/mutual funds (Rs 40.94B).
            </p>
          </div>
        </TiltCard>

        <TiltCard
          title="Net Profit (PAT)"
          subtitle="Consolidated Net Earnings Surge"
          tag="+42.65% YoY"
          tagColor="petrol"
          theme="white"
        >
          <div className="mt-2 space-y-2">
            <span className="text-2xl font-mono font-bold text-petrol block">PKR 242.37 B</span>
            <p className="text-xs text-ink-secondary leading-relaxed">
              Accelerated by +PKR 72.47 Billion from PKR 169.90B (raising EPS from PKR 39.50 to PKR 56.35), propelled by the PKR 50.76B prior-year Super Tax reversal.
            </p>
          </div>
        </TiltCard>

        <TiltCard
          title="Exploration Expenditure"
          subtitle="Drilling & Prospecting Surge (Note 31)"
          tag="+53.36% YoY"
          tagColor="amber"
          theme="white"
        >
          <div className="mt-2 space-y-2">
            <span className="text-2xl font-mono font-bold text-midnight block">PKR 28.78 B</span>
            <p className="text-xs text-ink-secondary leading-relaxed">
              Expanded by +PKR 10.01 Billion from PKR 18.77B, reflecting PKR 6.16B in dry/abandoned wells and PKR 22.62B in geological & prospecting outlays (58,333m drilled).
            </p>
          </div>
        </TiltCard>
      </div>

      {/* Main Interactive Horizontal Analysis Table */}
      <HorizontalAnalysisTable />

      {/* Methodology & Accounting Limitations Callout */}
      <div className="p-5 rounded-xl bg-sage/30 border border-border-subtle flex items-start gap-3 text-xs text-ink-secondary leading-relaxed">
        <HelpCircle className="w-5 h-5 text-petrol shrink-0 mt-0.5" />
        <div>
          <strong className="text-midnight font-semibold block mb-0.5">Methodology, Expense Polarity & Zero-Base Disclosure:</strong>
          Horizontal percentage change uses <code className="font-mono bg-white px-2 py-0.5 rounded border border-border-subtle mx-1 text-midnight">Δ% = ((FY2026 − FY2025) ÷ |FY2025|) × 100</code> with expenses evaluated as positive cost magnitudes so cost increases show as positive % changes and tax reductions show as negative % changes (matching AR2026 p. 81). For items transitioning from zero (Final Taxes - Levies under IFRIC 21: PKR 21.63M in FY26 vs PKR 0 in FY25, Note 34), percentage change is mathematically undefined and displayed as <code className="font-mono">N/A (Base = 0)</code>.
        </div>
      </div>

    </section>
  );
}
