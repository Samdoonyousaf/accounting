import React, { useState } from 'react';
import { calculateFinancialRatios, RAW_FINANCIAL_DATA, formatBillion, formatPercent } from '../data/financialData';
import ExpandableInsight from '../components/ExpandableInsight';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';
import { 
  Calculator, 
  Scale, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Coins, 
  Clock, 
  PieChart, 
  Layers 
} from 'lucide-react';

export default function Section09FinancialFindings() {
  const [activeCategory, setActiveCategory] = useState("all");
  const ratios = calculateFinancialRatios();
  const circularDebt = RAW_FINANCIAL_DATA.circularDebt;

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
            Synthesis of audited figures into programmatic financial ratios, sovereign circular debt exposure analysis, and underlying operational realities.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="181 & 187" note="Ratio Synthesis & Notes 21 & 35" />
        </div>
      </div>

      {/* 3 Pillar Strategic Insight Cards using ExpandableInsight */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Insight 1: Super Tax Reversal Catalyst */}
        <ExpandableInsight
          type="positive"
          title="Constitutional Tax Windfall"
          subtitle="Landmark FCC Super Tax Decision"
          stat="+42.65%"
          statLabel="Net Profit Growth"
          source="Note 35.1 (Federal Constitutional Court Order)"
          defaultOpen={true}
          summary="The headline profit surge to PKR 242.37 Billion was overwhelmingly catalyzed by the reversal of PKR 50.76 Billion in prior-year Super Tax provisions following the Federal Constitutional Court ruling."
          detailedContent={
            <div className="space-y-2 text-xs leading-relaxed text-ink-secondary">
              <p>
                Operating profit before tax (PBT) actually declined by −7.22% (PKR 259.13B vs PKR 279.31B) due to rising field lifting expenses (+22.88%) and accelerated exploratory dry-well write-offs (+53.36%).
              </p>
              <p>
                Without this extraordinary judicial reversal, effective tax rate would have remained ~26.0% and Net Profit would have stood at approximately PKR 191.6 Billion.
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
          statLabel="Overdue Share of Debts"
          source="Note 21.1 (Trade Debts & Sovereign Exposures)"
          defaultOpen={true}
          summary="Despite reported profitability, PKR 508.17 Billion out of PKR 594.85 Billion in trade receivables is overdue from state gas transmission entities (SNGPL & SSGCL)."
          detailedContent={
            <div className="space-y-2 text-xs leading-relaxed text-ink-secondary">
              <p>
                Days Sales Outstanding (DSO) sits at an unprecedented <strong>483.4 days</strong> (16.1 months collection cycle), compared to an international E&P benchmark of &lt;60 days.
              </p>
              <p>
                SECP’s deferral of IFRS 9 Expected Credit Loss (ECL) until 31 December 2026 shields OGDCL from recognizing severe non-cash impairment provisions on these sovereign-backed balances.
              </p>
            </div>
          }
        />

        {/* Insight 3: Liquid Sovereign Fortress */}
        <ExpandableInsight
          type="insight"
          title="Liquid Treasury Deployment"
          subtitle="PKR 332.07 Billion Liquid Buffer"
          stat="2.16x"
          statLabel="Cash Ratio"
          source="Balance Sheet Notes 24 & 25"
          defaultOpen={true}
          summary="OGDCL has strategically accumulated PKR 269.92 Billion in short-term government Treasury bills and term deposits, alongside PKR 62.14 Billion in cash balances."
          detailedContent={
            <div className="space-y-2 text-xs leading-relaxed text-ink-secondary">
              <p>
                This PKR 332.07 Billion liquid sovereign cushion ensures self-funded capex and regular quarterly dividends even during prolonged energy sector payment delays.
              </p>
              <p>
                Liquid investments expanded 76.76% YoY, generating substantial non-operating finance income to cushion field operating expenditures.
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
            <p className="text-xs text-ink-secondary mt-0.5 font-mono">Programmatically derived from verified opening and closing financial statement items</p>
          </div>

          {/* Ratio Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-sage/20 p-1 rounded-lg border border-border-subtle">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-midnight text-porcelain shadow-sm"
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
          {filteredRatios.map((r, idx) => {
            const diff = r.fy2026 - r.fy2025;
            const isDiffPositive = diff > 0;
            return (
              <div key={idx} className="p-4 rounded-xl bg-sage/10 hover:bg-sage/25 transition-all border border-border-subtle space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-petrol font-semibold block">{r.group}</span>
                    <h5 className="font-bold text-midnight text-sm">{r.name}</h5>
                  </div>
                  <span className="text-[10px] font-mono bg-white text-ink-secondary px-2 py-0.5 rounded border border-border-subtle">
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
            );
          })}
        </div>
      </div>

      {/* Circular Debt Deep-Dive Module */}
      <div className="p-6 md:p-8 rounded-xl bg-white border border-border-subtle shadow-subtle space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-dark bg-amber-subtle px-3 py-1 rounded-md border border-amber/30 uppercase tracking-wider mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-dark" />
              Special Research Topic • Pakistan Energy Sector Circular Debt
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-midnight font-cinzel">
              Receivable Exposure & Sovereign Settlement Dynamics
            </h3>
          </div>
          <SourceReference report="OGDCL Annual Report 2026" page="181" note="Note 21.1: Circular Debt Disclosure" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TiltCard
            title="Total Trade Receivables"
            subtitle="Current Balance Sheet Asset"
            tag="Note 21"
            theme="white"
          >
            <span className="text-2xl font-mono font-bold text-midnight block mt-1">PKR 594.85 B</span>
            <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
              Represents 32.1% of total corporate assets. Slight reduction of 3.07% from PKR 613.66B in FY25.
            </p>
          </TiltCard>

          <TiltCard
            title="Overdue Circular Debt"
            subtitle="Delayed Settlement Balance"
            tag="85.43% of Debtors"
            tagColor="amber"
            theme="white"
          >
            <span className="text-2xl font-mono font-bold text-amber-dark block mt-1">PKR 508.17 B</span>
            <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
              85.43% of total trade debts is overdue beyond credit terms directly due to energy sector tariff shortfalls.
            </p>
          </TiltCard>

          <TiltCard
            title="Days Sales Outstanding"
            subtitle="Cash Collection Cycle"
            tag="DSO Metric"
            tagColor="midnight"
            theme="white"
          >
            <span className="text-2xl font-mono font-bold text-midnight block mt-1">483.4 Days</span>
            <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
              Average collection period is 16.1 months, heavily distorted compared to international E&P benchmarks (&lt;60 days).
            </p>
          </TiltCard>
        </div>

        <div className="p-4 rounded-xl bg-sage/20 border border-border-subtle text-xs text-ink-secondary leading-relaxed space-y-2">
          <strong className="text-midnight block font-semibold">Regulatory Framework & Sovereign Recovery Mechanism:</strong>
          <p>
            The Securities and Exchange Commission of Pakistan (SECP) has formally deferred the application of the Expected Credit Loss (ECL) model under IFRS 9 for sovereign circular debt receivables until <strong>31 December 2026</strong>. OGDCL classifies these balances as 100% recoverable because the Government of Pakistan (holding 74.97% equity in OGDCL and owning the off-takers SNGPL and SSGCL) has repeatedly committed to resolving inter-corporate circular debt through tariff reforms, IMF-mandated structural adjustments, and sovereign budget settlements.
          </p>
        </div>
      </div>

    </section>
  );
}
