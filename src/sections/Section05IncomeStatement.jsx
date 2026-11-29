import React from 'react';
import { RAW_FINANCIAL_DATA, formatBillion, formatPercent, toBillion } from '../data/financialData';
import SourceReference from '../components/SourceReference';
import AnimatedMetric from '../components/AnimatedMetric';
import TiltCard from '../components/TiltCard';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { Scale, TrendingUp, TrendingDown, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Section05IncomeStatement() {
  const is = RAW_FINANCIAL_DATA.incomeStatement;

  const waterfallData = [
    { name: "Gross Revenue", amount: 449.19, isPositive: true, running: 449.19 },
    { name: "Royalty Paid", amount: -52.62, isPositive: false, running: 396.57 },
    { name: "Operating Expenses", amount: -147.69, isPositive: false, running: 248.88 },
    { name: "Transport Charges", amount: -2.11, isPositive: false, running: 246.76 },
    { name: "Finance & Other Inc.", amount: 54.39, isPositive: true, running: 301.15 },
    { name: "Exploration & Dry Wells", amount: -28.78, isPositive: false, running: 272.37 },
    { name: "G&A, WPPF & FinCost", amount: -29.80, isPositive: false, running: 242.57 },
    { name: "Associate Profit (MEL)", amount: 16.59, isPositive: true, running: 259.13 },
    { name: "Tax (inc. Super Tax Reversal)", amount: -16.76, isPositive: false, running: 242.37 },
  ];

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
            Audited Consolidated Statement of Profit or Loss. Analyzing operational cost pressures, exploration drilling write-offs, and the transformative <strong className="font-semibold text-amber">PKR 50.76 Billion Super Tax Reversal</strong>.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="157 & 187" note="Consolidated P&L & Note 35 (Taxation)" />
        </div>
      </div>

      {/* Monumental Interactive KPI Figures */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <AnimatedMetric
          label="Gross Revenue (FY26)"
          value="449.19"
          prefix="PKR "
          suffix=" B"
          unit="Billion"
          change={11.97}
          changeLabel="Top-Line Growth"
          theme="white"
          source="Page 157"
        />

        <AnimatedMetric
          label="Operating Profit (PBT)"
          value="259.13"
          prefix="PKR "
          suffix=" B"
          unit="Billion"
          change={-7.22}
          invertSentiment={false}
          changeLabel="Cost Pressure"
          theme="white"
          source="Page 157"
        />

        <AnimatedMetric
          label="Net Profit After Tax (PAT)"
          value="242.37"
          prefix="PKR "
          suffix=" B"
          unit="Billion"
          change={42.65}
          changeLabel="Super Tax Reversal Surge"
          theme="white"
          source="Page 157"
        />

        <AnimatedMetric
          label="Basic & Diluted EPS"
          value="56.35"
          prefix="PKR "
          suffix=""
          unit="Rupees"
          change={42.66}
          changeLabel="vs 39.50 in FY25"
          theme="white"
          source="Page 157"
        />
      </div>

      {/* Forensic Tax Dichotomy Spread (High Contrast Midnight Navy Panel) */}
      <div 
        style={{ backgroundColor: '#233449', color: '#F5F6F2' }}
        className="p-8 md:p-10 rounded-2xl border border-midnight-light/40 shadow-midnight-glow space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-midnight-light/40 pb-4">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-amber" />
            <h3 className="text-xl sm:text-2xl font-bold font-cinzel text-white">
              The Tax Reversal Dichotomy: PBT (−7.22%) vs. PAT (+42.65%)
            </h3>
          </div>
          <span 
            style={{ backgroundColor: '#172332' }}
            className="text-xs font-mono font-bold text-amber-light px-3 py-1 rounded border border-amber/30 flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber" />
            Note 35.1 FCC Landmark Ruling
          </span>
        </div>

        <p className="text-xs sm:text-sm text-sage-light leading-relaxed font-light max-w-4xl">
          Superficial reading would suggest that OGDCL experienced extraordinary operational earnings growth in FY2026. In reality, <strong className="text-white">operating profit before tax contracted by PKR 20.18 Billion (−7.22%)</strong> due to higher field lifting costs (+22.88%) and accelerated exploration write-offs (+53.36%). The entire net profit surge was catalyzed by a constitutional court ruling invalidating prior-year Super Tax assessments on upstream E&P companies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div 
            style={{ backgroundColor: '#172332' }}
            className="p-5 rounded-xl border border-midnight-light/30 space-y-2"
          >
            <span className="text-[10px] font-mono uppercase text-amber-light block font-bold">Operational Pressures</span>
            <h5 className="font-bold text-sm text-white">Why Operating PBT Declined (−7.22%):</h5>
            <ul className="text-xs text-sage space-y-2 list-disc list-inside leading-relaxed">
              <li>Field operating expenses expanded to PKR 147.69B (+22.88% YoY) due to inflationary equipment costs, workovers, and amortization.</li>
              <li>Exploration drilling costs jumped to PKR 28.78B (+53.36%), with PKR 6.16B in dry well abandonments.</li>
              <li>Finance income decreased by 33.53% to PKR 54.39B due to lower delayed payment surcharges collected from gas distribution customers.</li>
            </ul>
          </div>

          <div 
            style={{ backgroundColor: '#172332' }}
            className="p-5 rounded-xl border border-midnight-light/30 space-y-2"
          >
            <span className="text-[10px] font-mono uppercase text-petrol-light block font-bold">Judicial Catalyst</span>
            <h5 className="font-bold text-sm text-white">Why Net Profit (PAT) Surged (+42.65%):</h5>
            <p className="text-xs text-sage leading-relaxed">
              On 27 January 2026 (detailed order 29 April 2026), the <strong>Federal Constitutional Court (FCC)</strong> ruled that Super Tax under Sections 4B & 4C cannot override the tax rate caps established under Petroleum Concession Agreements (PCAs) and the Fifth Schedule.
            </p>
            <div className="pt-2 border-t border-midnight-light/30 font-mono text-xs text-amber font-bold">
              Outcome: Reversal of PKR 50.76 Billion in prior-year Super Tax provisions!
            </div>
          </div>
        </div>
      </div>

      {/* Revenue to Net Profit Waterfall Bridge */}
      <div className="bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Conversion Bridge</span>
            <h3 className="text-lg md:text-xl font-bold text-midnight font-cinzel">FY2026 Revenue to Net Profit Waterfall (PKR Billion)</h3>
          </div>
          <span className="text-xs font-mono text-ink-secondary bg-sage/30 px-2.5 py-1 rounded border border-border-subtle">
            Audited Figures in PKR Billion
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={waterfallData} margin={{ top: 10, right: 10, left: -20, bottom: 35 }}>
              <XAxis dataKey="name" tick={{ fill: '#68747C', fontSize: 10 }} angle={-20} textAnchor="end" />
              <YAxis tick={{ fill: '#68747C', fontSize: 11 }} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="p-3 bg-midnight text-porcelain rounded-lg text-xs shadow-xl border border-midnight-light/40">
                        <strong className="block text-sm mb-1 text-white">{d.name}</strong>
                        <div>Impact: <span className={`font-mono font-bold ${d.isPositive ? 'text-petrol-light' : 'text-amber-light'}`}>
                          {d.amount > 0 ? `+PKR ${d.amount} B` : `-PKR ${Math.abs(d.amount)} B`}
                        </span></div>
                        <div className="text-sage mt-1 font-mono">Cumulative Level: PKR {d.running} B</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="running" radius={[3, 3, 0, 0]}>
                {waterfallData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={index === 0 ? "#233449" : index === waterfallData.length - 1 ? "#397875" : entry.isPositive ? "#4a9c98" : "#C58B4A"} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Step-by-Step Numeric Conversion Strip */}
        <div className="grid grid-cols-3 sm:grid-cols-9 gap-2 pt-3 border-t border-border-subtle text-center font-mono text-[10px]">
          {waterfallData.map((w, idx) => {
            const shortLabels = ["Revenue", "Royalty", "OPEX", "Transport", "Finance Inc", "Drilling", "G&A / Cost", "Associate", "Net Tax"];
            return (
              <div key={idx} className="p-2 rounded-lg bg-sage/20 border border-border-subtle">
                <span className={`block font-bold ${idx === 0 || idx === waterfallData.length - 1 ? 'text-midnight font-bold' : w.isPositive ? 'text-petrol' : 'text-amber-dark'}`}>
                  {w.amount > 0 ? `+${w.amount}` : w.amount}
                </span>
                <span className="text-ink-secondary text-[9px] block font-sans tracking-tight mt-0.5">{shortLabels[idx]}</span>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
