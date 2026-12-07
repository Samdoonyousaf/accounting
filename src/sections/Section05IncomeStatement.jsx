import React from 'react';
import SourceReference from '../components/SourceReference';
import AnimatedMetric from '../components/AnimatedMetric';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { Scale, Sparkles } from 'lucide-react';

export default function Section05IncomeStatement() {
  // Exact Consolidated P&L Waterfall (AR2026 p. 310, in PKR Billion)
  // Using [base, top] floating bar ranges for an authentic waterfall chart
  const steps = [
    { name: "Net Sales", delta: 449.19, base: 0, top: 449.19, running: 449.19, type: "total" },
    { name: "Royalty", delta: -52.62, base: 396.57, top: 449.19, running: 396.57, type: "neg" },
    { name: "Operating Exp.", delta: -147.69, base: 248.88, top: 396.57, running: 248.88, type: "neg" },
    { name: "Transport", delta: -2.11, base: 246.76, top: 248.88, running: 246.76, type: "neg" },
    { name: "Fin. & Other Inc.", delta: 54.39, base: 246.76, top: 301.15, running: 301.15, type: "pos" },
    { name: "Exploration", delta: -28.78, base: 272.37, top: 301.15, running: 272.37, type: "neg" },
    { name: "G&A, WPPF & FinCost", delta: -29.81, base: 242.56, top: 272.37, running: 242.56, type: "neg" },
    { name: "Associates (Net)", delta: 16.59, base: 242.56, top: 259.15, running: 259.15, type: "pos" },
    { name: "Final Tax & Income Tax", delta: -16.78, base: 242.37, top: 259.15, running: 242.37, type: "neg" },
    { name: "Net Profit (PAT)", delta: 242.37, base: 0, top: 242.37, running: 242.37, type: "end" },
  ];

  const waterfallChartData = steps.map(s => ({
    ...s,
    range: [Number(s.base.toFixed(2)), Number(s.top.toFixed(2))],
  }));

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 05 / 10 • Operational Performance
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            The Performance Engine
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Audited Consolidated Statement of Profit or Loss. Contrasting operational cost pressures against the landmark <strong className="font-semibold text-amber">PKR 50.76 Billion Super Tax Reversal</strong>.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="310 & 370" note="Consolidated P&L & Note 35 (AR2025 p. 266)" />
        </div>
      </div>

      {/* Monumental Interactive KPI Figures */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <AnimatedMetric
          label="Net Sales (Contracts)"
          value="449.19"
          prefix="PKR "
          suffix=" B"
          unit="Gross: 500.10 B"
          change={11.97}
          changeLabel="vs 401.18B FY25"
          theme="white"
          source="Note 28 (p. 364)"
          formula="Gross Revenue (500.10B) − Govt Levies (50.90B)"
        />

        <AnimatedMetric
          label="Profit Before Tax (PBT)"
          value="259.13"
          prefix="PKR "
          suffix=" B"
          unit="Consolidated"
          change={-7.23}
          invertSentiment={false}
          changeLabel="vs 279.31B FY25"
          theme="white"
          source="AR2026 p. 310"
          formula="PBT before levies (259.15B) − Final taxes (0.02B)"
        />

        <AnimatedMetric
          label="Profit for the Year (PAT)"
          value="242.37"
          prefix="PKR "
          suffix=" B"
          unit="Consolidated"
          change={42.65}
          changeLabel="vs 169.90B FY25"
          theme="white"
          source="AR2026 p. 310 & Note 35.1"
          formula="PBT (259.13B) − Net Taxation (16.76B)"
        />

        <AnimatedMetric
          label="Basic & Diluted EPS"
          value="56.35"
          prefix="PKR "
          suffix=""
          unit="4,300.93M Shares"
          change={42.66}
          changeLabel="vs 39.50 in FY25"
          theme="white"
          source="Note 36 (p. 372)"
          formula="PKR 242,371,881k ÷ 4,300,928k shares"
        />
      </div>

      {/* Forensic Tax Dichotomy Spread */}
      <div 
        style={{ backgroundColor: '#233449', color: '#F5F6F2' }}
        className="p-8 md:p-10 rounded-2xl border border-midnight-light/40 shadow-midnight-glow space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-midnight-light/40 pb-4">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-amber" />
            <h3 className="text-xl sm:text-2xl font-bold font-cinzel text-white">
              The Tax Reversal Dichotomy: PBT (−7.23%) vs. PAT (+42.65%)
            </h3>
          </div>
          <span 
            style={{ backgroundColor: '#172332' }}
            className="text-xs font-mono font-bold text-amber-light px-3 py-1 rounded border border-amber/30 flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber" />
            Note 35.1 FCC Ruling (p. 370)
          </span>
        </div>

        <p className="text-xs sm:text-sm text-sage-light leading-relaxed font-light max-w-4xl">
          While net sales grew +11.97%, <strong className="text-white">consolidated profit before income tax actually contracted by PKR 20.18 Billion (−7.23%)</strong> from PKR 279.31B to PKR 259.13B. The +42.65% surge in Net Profit (PAT) was overwhelmingly driven by an <strong>84.68% drop in tax expense</strong> (PKR 16.76B vs PKR 109.41B) following a landmark Federal Constitutional Court judgement.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div 
            style={{ backgroundColor: '#172332' }}
            className="p-5 rounded-xl border border-midnight-light/30 space-y-2"
          >
            <span className="text-[10px] font-mono uppercase text-amber-light block font-bold">Operational & Financial Headwinds</span>
            <h5 className="font-bold text-sm text-white">Why Operating PBT Declined (−7.23%):</h5>
            <ul className="text-xs text-sage space-y-2 list-disc list-inside leading-relaxed">
              <li><strong>Operating expenses (+22.88%):</strong> Expanded to PKR 147.69B (vs 120.20B), led by salaries & pension charges (Note 29: 56.05B vs 40.53B) and D&P amortization (26.33B vs 23.06B).</li>
              <li><strong>Exploration & prospecting (+53.36%):</strong> Surged to PKR 28.78B (vs 18.77B, Note 31), incl. PKR 6.16B dry well write-offs and PKR 22.62B prospecting expenditure.</li>
              <li><strong>Finance & other income (−33.53%):</strong> Fell from PKR 81.82B to PKR 54.39B (Note 30, p. 368) due to lower investment/bank interest (−12.93B), nil delayed payment surcharge (−8.50B), FX loss swing (−7.97B), and lower PHL TFC unwinding (−5.88B).</li>
            </ul>
          </div>

          <div 
            style={{ backgroundColor: '#172332' }}
            className="p-5 rounded-xl border border-midnight-light/30 space-y-2"
          >
            <span className="text-[10px] font-mono uppercase text-petrol-light block font-bold">Judicial Catalyst (Note 35.1)</span>
            <h5 className="font-bold text-sm text-white">Why Net Profit (PAT) Surged (+42.65%):</h5>
            <p className="text-xs text-sage leading-relaxed">
              Via short order on <strong>27 January 2026</strong> (detailed order <strong>29 April 2026</strong>), the <strong>Federal Constitutional Court (FCC)</strong> held that Super Tax under Sections 4B & 4C (via Rules 4AA & 4B of the Fifth Schedule) does not apply to E&P petroleum income if it causes aggregate taxes to exceed Fifth Schedule and PCA caps.
            </p>
            <div className="pt-2 border-t border-midnight-light/30 font-mono text-xs text-amber font-bold space-y-1">
              <div>Outcome: Reversal of PKR 50.76 Billion (Rs 50,761,609k) prior-year Super Tax!</div>
              <div className="text-[11px] text-sage-light font-normal">Current-year tax charge: PKR 70.59B (27.24% of PBT) − Reversal: 50.76B − Deferred credit: 3.07B = Net Tax PKR 16.76B (6.47% ETR).</div>
            </div>
          </div>
        </div>
      </div>

      {/* True Floating Waterfall Bridge */}
      <div className="bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-subtle">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Earnings Conversion Bridge (AR2026 p. 310)</span>
            <h3 className="text-lg md:text-xl font-bold text-midnight font-cinzel">FY2026 Net Sales to Net Profit Waterfall (PKR Billion)</h3>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono text-ink-secondary">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: '#233449' }}></span>Totals</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: '#397875' }}></span>Additions</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: '#C58B4A' }}></span>Deductions</span>
          </div>
        </div>

        <div className="h-72 sm:h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={waterfallChartData} margin={{ top: 10, right: 10, left: -15, bottom: 40 }}>
              <XAxis dataKey="name" tick={{ fill: '#68747C', fontSize: 10 }} angle={-20} textAnchor="end" interval={0} />
              <YAxis tick={{ fill: '#68747C', fontSize: 11 }} domain={[0, 480]} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="p-3 bg-midnight text-porcelain rounded-lg text-xs shadow-xl border border-midnight-light/40">
                        <strong className="block text-sm mb-1 text-white">{d.name}</strong>
                        <div>
                          {d.type === 'total' || d.type === 'end' ? 'Balance: ' : 'P&L Impact: '}
                          <span className={`font-mono font-bold ${d.delta >= 0 ? 'text-petrol-light' : 'text-amber-light'}`}>
                            {d.delta >= 0 ? `PKR ${d.delta.toFixed(2)} B` : `−PKR ${Math.abs(d.delta).toFixed(2)} B`}
                          </span>
                        </div>
                        <div className="text-sage mt-1 font-mono">Cumulative Level: PKR {d.running.toFixed(2)} B</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="range" radius={[3, 3, 3, 3]}>
                {waterfallChartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={
                      entry.type === "total" ? "#233449" :
                      entry.type === "end" ? "#2A5A58" :
                      entry.type === "pos" ? "#4C9B97" :
                      "#C58B4A"
                    } 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Step-by-Step Numeric Conversion Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 pt-3 border-t border-border-subtle text-center font-mono text-[10px]">
          {steps.map((w, idx) => (
            <div key={idx} className="p-2 rounded-lg bg-sage/20 border border-border-subtle">
              <span className={`block font-bold ${w.type === 'total' || w.type === 'end' ? 'text-midnight' : w.delta > 0 ? 'text-petrol' : 'text-amber-dark'}`}>
                {w.type === 'total' || w.type === 'end' ? `${w.delta.toFixed(2)}` : w.delta > 0 ? `+${w.delta.toFixed(2)}` : w.delta.toFixed(2)}
              </span>
              <span className="text-ink-secondary text-[9px] block font-sans tracking-tight mt-0.5">{w.name}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
