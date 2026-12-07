import React, { useState } from 'react';
import { calculateFinancialRatios } from '../data/financialData';
import ExpandableInsight from '../components/ExpandableInsight';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';
import { AlertTriangle } from 'lucide-react';

export default function Section09FinancialFindings() {
  const [activeCategory, setActiveCategory] = useState("all");
  const ratios = calculateFinancialRatios();

  const categories = ["all", "Profitability Ratios", "Liquidity Ratios", "Leverage & Capital Structure", "Operating & Collection Ratios"];

  const filteredRatios = activeCategory === "all" 
    ? ratios 
    : ratios.filter(r => r.group === activeCategory);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 09 / 10 • Empirical Insights
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            What the Numbers Reveal
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Synthesis of audited consolidated figures into programmatic financial ratios, sovereign circular debt exposure analysis, and underlying operational realities.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="315, 359, 364 & 370" note="Notes 2.1.2, 21.1, 26–27 & 35" />
        </div>
      </div>

      {/* 3 Pillar Strategic Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Insight 1: Super Tax Reversal Catalyst */}
        <ExpandableInsight
          type="positive"
          title="Constitutional Tax Windfall"
          subtitle="Landmark FCC Super Tax Decision"
          stat="+42.65%"
          statLabel="Net Profit Growth"
          source="Note 35.1 (AR2026 p. 370)"
          defaultOpen={true}
          summary="Net profit surged +42.65% to PKR 242.37B overwhelmingly due to the PKR 50.76 Billion prior-year Super Tax reversal following the Federal Constitutional Court decision."
          detailedContent={
            <div className="space-y-2 text-xs leading-relaxed text-ink-secondary">
              <p>
                Consolidated profit before income tax (PBT) actually declined by <strong>−7.23%</strong> (PKR 259.13B vs PKR 279.31B) due to higher field operating expenses (+22.88%), higher exploration expenditure (+53.36%), and lower finance & other income (−33.53%).
              </p>
              <p>
                Excluding the Rs 50.76B prior-year Super Tax reversal, taxation would have been Rs 67.52B (~26.06% of PBT) and Net Profit approximately PKR 191.61B (+12.78% YoY).
              </p>
            </div>
          }
        />

        {/* Insight 2: The Circular Debt Reality */}
        <ExpandableInsight
          type="critical"
          title="Circular Debt Overhang"
          subtitle="PKR 508.17 Billion Overdue"
          stat="85.43%"
          statLabel="Overdue Share of Trade Debts"
          source="Note 21.1 & 2.1.2 (pp. 315, 359)"
          defaultOpen={true}
          summary="PKR 508.17 Billion out of PKR 594.85 Billion in trade debts is overdue on account of circular debt—principally from SNGPL (251.44B), SSGCL (241.47B), and refineries/power (15.27B)."
          detailedContent={
            <div className="space-y-2 text-xs leading-relaxed text-ink-secondary">
              <p>
                Days Sales Outstanding (DSO) stands at <strong>483.4 days</strong> (~16.1 months), down from 558.3 days in FY25, yet far above standard international E&P benchmarks (&lt;60 days).
              </p>
              <p>
                SECP SRO 25(I)/2026 (06 Jan 2026) deferred IFRS 9 ECL until 31 Dec 2026 on Rs 591.87B of trade debts and Rs 101.01B of lease receivables due directly/ultimately from GoP.
              </p>
            </div>
          }
        />

        {/* Insight 3: Liquid Sovereign Fortress */}
        <ExpandableInsight
          type="insight"
          title="Liquid Short-Term Buffer"
          subtitle="PKR 332.07 Billion Liquid Cushion"
          stat="2.16x"
          statLabel="Cash & Short-Term Inv. Ratio"
          source="Notes 26 & 27 (AR2026 p. 364)"
          defaultOpen={true}
          summary="OGDCL holds PKR 269.92 Billion in Other Financial Assets (bank Term Deposit Receipts Rs 228.98B & NIT/mutual funds Rs 40.94B) alongside PKR 62.14 Billion in cash & bank balances."
          detailedContent={
            <div className="space-y-2 text-xs leading-relaxed text-ink-secondary">
              <p>
                This PKR 332.07 Billion liquidity pool (+61.57% YoY) covers current liabilities 2.16x over, enabling self-funded capex (PKR 108.20B) and regular dividends despite gas utility arrears.
              </p>
              <p>
                Boosted by Power Holding Limited settling Rs 92.72B of accrued TFC mark-up in cash during FY26 (Note 16.2, p. 356).
              </p>
            </div>
          }
        />

      </div>

      {/* Comprehensive Programmatic Financial Ratio Suite */}
      <div className="bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-subtle">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Standardized Diagnostics</span>
            <h3 className="text-xl font-bold text-midnight font-cinzel">Comprehensive Financial Ratio Suite</h3>
            <p className="text-xs text-ink-secondary mt-0.5 font-mono">Programmatically derived from verified Consolidated FY2024–FY2026 statements (AR25 p. 265 & AR26 pp. 308–310)</p>
          </div>

          {/* Ratio Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-sage/20 p-1 rounded-lg border border-border-subtle">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={activeCategory === cat ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? "shadow-sm"
                    : "text-ink-secondary hover:text-midnight hover:bg-white"
                }`}
              >
                {cat === "all" ? "All Ratios (12)" : cat.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Ratio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRatios.map((r, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-sage/10 hover:bg-sage/25 transition-all border border-border-subtle space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase text-petrol font-semibold block">{r.group}</span>
                  <h5 className="font-bold text-midnight text-sm">{r.name}</h5>
                </div>
                <span className="text-[10px] font-mono bg-white text-ink-secondary px-2 py-0.5 rounded border border-border-subtle shrink-0">
                  Norm: {r.benchmark}
                </span>
              </div>

              <div className="font-mono text-[10px] text-ink-secondary bg-white p-2 rounded border border-border-subtle">
                {r.formula}
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <div>
                  <span className="text-[10px] text-ink-secondary block font-mono">FY2025</span>
                  <span className="font-mono font-semibold text-ink-primary text-sm">{r.fy2025} {r.unit}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-ink-secondary block font-mono">FY2026</span>
                  <span className="font-mono font-bold text-midnight text-lg">{r.fy2026} {r.unit}</span>
                </div>
              </div>

              <p className="text-[11px] text-ink-secondary leading-relaxed pt-2 border-t border-border-subtle">
                {r.interpretation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Circular Debt Deep-Dive Module */}
      <div className="p-6 md:p-8 rounded-xl bg-white border border-border-subtle shadow-subtle space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-dark bg-amber-subtle px-3 py-1 rounded-md border border-amber/30 uppercase tracking-wider mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-dark" />
              Special Research Topic • Energy Sector Circular Debt
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-midnight font-cinzel">
              Receivable Exposure & Sovereign Settlement Dynamics
            </h3>
          </div>
          <SourceReference report="OGDCL Annual Report 2026" page="315, 358–359" note="Notes 2.1.2, 19.2 & 21.1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TiltCard
            title="Total Trade Receivables"
            subtitle="32.10% of Total Assets"
            tag="Note 21"
            theme="white"
          >
            <span className="text-2xl font-mono font-bold text-midnight block mt-1">PKR 594.85 B</span>
            <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
              Declined −3.07% from PKR 613.66B in FY25. Plus PKR 101.01B net lease receivables from Uch/Uch-II (PKR 7.21B billed overdue, Note 19.2).
            </p>
          </TiltCard>

          <TiltCard
            title="Overdue Circular Debt"
            subtitle="−7.60% YoY vs 549.98B"
            tag="85.43% of Trade Debts"
            tagColor="amber"
            theme="white"
          >
            <span className="text-2xl font-mono font-bold text-amber-dark block mt-1">PKR 508.17 B</span>
            <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
              SNGPL overdue: <strong>PKR 251.44B</strong>; SSGCL overdue: <strong>PKR 241.47B</strong>; Refineries & power producers: <strong>PKR 15.27B</strong> (Note 21.1, p. 359).
            </p>
          </TiltCard>

          <TiltCard
            title="Days Sales Outstanding"
            subtitle="Cash Collection Cycle"
            tag="−74.9 Days YoY"
            tagColor="midnight"
            theme="white"
          >
            <span className="text-2xl font-mono font-bold text-midnight block mt-1">483.4 Days</span>
            <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
              Average collection period stands at ~16.1 months (improved from 558.3 days in FY25), far above standard &lt;60 day norms.
            </p>
          </TiltCard>
        </div>

        <div className="p-4 rounded-xl bg-sage/20 border border-border-subtle text-xs text-ink-secondary leading-relaxed space-y-2">
          <strong className="text-midnight block font-semibold">Regulatory Framework & Sovereign Recovery Mechanism (Note 2.1.2, p. 315):</strong>
          <p>
            Via <strong>S.R.O. 25(I)/2026 dated 06 January 2026</strong>, the SECP extended the exemption from applying the IFRS 9 Expected Credit Loss (ECL) model on financial assets due directly or ultimately from the Government of Pakistan until financial years ending on or before <strong>31 December 2026</strong> (covering Rs 591,866M of trade debts and Rs 101,013M of lease receivables). OGDCL requested further extension on 17 August 2026 and considers these balances fully recoverable based on GoP settlement commitments.
          </p>
        </div>
      </div>

    </section>
  );
}
