import React from 'react';
import { RAW_FINANCIAL_DATA, toBillion } from '../data/financialData';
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
import { Landmark, Info } from 'lucide-react';

export default function Section06ChangesInEquity() {
  const eq = RAW_FINANCIAL_DATA.equityMovement;

  const equityBridgeData = [
    { name: "Opening Equity (1 Jul 2025)", delta: 1348.24, range: [0, 1348.24], running: 1348.24, type: "start" },
    { name: "Profit for Year (PAT)", delta: 242.37, range: [1348.24, 1590.61], running: 1590.61, type: "pos" },
    { name: "Other Comprehensive Loss", delta: -2.25, range: [1588.36, 1590.61], running: 1588.36, type: "neg" },
    { name: "Dividends Recognized", delta: -68.81, range: [1519.55, 1588.36], running: 1519.55, type: "neg" },
    { name: "Closing Equity (30 Jun 2026)", delta: 1519.55, range: [0, 1519.55], running: 1519.55, type: "end" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 06 / 10 • Capital Accumulation
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            The Evolution of Shareholders' Equity
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Audited Consolidated Statement of Changes in Equity (AR2026 p. 312). Tracking book value progression, retained earnings accumulation, and cash dividends.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="312 & 398" note="Consolidated SOCIE & Note 49.1 (AR2025 p. 268)" />
        </div>
      </div>

      {/* Monumental Interactive KPI Figures */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <AnimatedMetric
          label="Closing Equity (30 Jun 2026)"
          value="1.52"
          prefix="PKR "
          suffix=" T"
          unit="PKR 1,519.55 B"
          change={12.71}
          changeLabel="vs 1,348.24B FY25"
          theme="white"
          source="AR2026 p. 312"
          formula="Opening (1,348.24B) + TCI (240.13B) − Dividends (68.81B)"
        />

        <AnimatedMetric
          label="Unappropriated Profit"
          value="1.44"
          prefix="PKR "
          suffix=" T"
          unit="PKR 1,441.24 B"
          change={13.37}
          changeLabel="94.85% of Total Equity"
          theme="white"
          source="AR2026 pp. 308 & 312"
          formula="(1,441.24B − 1,271.32B) ÷ 1,271.32B = +13.37%"
        />

        <AnimatedMetric
          label="Dividends Recognized in SOCIE"
          value="68.81"
          prefix="PKR "
          suffix=" B"
          unit="Rs 16.00 / Share"
          change={13.88}
          changeLabel="vs 60.43B (Rs 14.05/sh)"
          theme="white"
          source="AR2026 p. 312"
          formula="Final 2025 (5.00) + 1st (3.50) + 2nd (4.25) + 3rd (3.25)"
        />

        <AnimatedMetric
          label="Book Value Per Share"
          value="353.31"
          prefix="PKR "
          suffix=""
          unit="4,300.93M Shares"
          change={12.71}
          changeLabel="vs 313.48 in FY25"
          theme="white"
          source="AR2026 p. 308 & Note 4"
          formula="PKR 1,519,547,299k ÷ 4,300,928.4k shares"
        />
      </div>

      {/* Visual Floating Equity Bridge */}
      <div className="bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-subtle">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Capital Evolution (p. 312)</span>
            <h3 className="text-lg md:text-xl font-bold text-midnight font-cinzel">FY2026 Consolidated Equity Progression Bridge (PKR Billion)</h3>
          </div>
          <span className="text-xs font-mono text-ink-secondary bg-sage/30 px-2.5 py-1 rounded border border-border-subtle">
            Audited Consolidated Figures (PKR Billion)
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={equityBridgeData} margin={{ top: 10, right: 10, left: -15, bottom: 25 }}>
              <XAxis dataKey="name" tick={{ fill: '#68747C', fontSize: 10 }} />
              <YAxis tick={{ fill: '#68747C', fontSize: 11 }} domain={[0, 1700]} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="p-3 bg-midnight text-porcelain rounded-lg text-xs shadow-xl border border-midnight-light/40">
                        <strong className="block text-sm mb-1 text-white">{d.name}</strong>
                        <div>
                          {d.type === 'start' || d.type === 'end' ? 'Equity Balance: ' : 'Movement: '}
                          <span className={`font-mono font-bold ${d.delta >= 0 ? 'text-petrol-light' : 'text-amber-light'}`}>
                            {d.delta >= 0 ? `PKR ${d.delta.toFixed(2)} B` : `−PKR ${Math.abs(d.delta).toFixed(2)} B`}
                          </span>
                        </div>
                        <div className="text-sage mt-1 font-mono">Closing / Running Equity: PKR {d.running.toFixed(2)} B</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="range" radius={[3, 3, 3, 3]}>
                {equityBridgeData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={
                      entry.type === "start" ? "#233449" :
                      entry.type === "end" ? "#2A5A58" :
                      entry.type === "pos" ? "#4C9B97" : "#C58B4A"
                    } 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dividend Stream & Retained Earnings Allocation Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: FY26 Dividend Tranches */}
        <div className="lg:col-span-6 bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
            <h4 className="font-bold text-midnight text-base font-cinzel">Distributions Recognized in FY2026 SOCIE</h4>
            <span className="font-mono text-xs font-bold text-petrol bg-petrol-subtle px-2.5 py-0.5 rounded border border-petrol/20">
              Rs 16.00 / Share Recognized
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            {eq.fy2026.dividendDetails.map((div, i) => (
              <div key={i} className="flex justify-between items-center p-3.5 rounded-lg bg-sage/20 border border-border-subtle hover:border-petrol/30 transition-colors">
                <div>
                  <strong className="text-midnight block font-semibold">{div.name}</strong>
                  <span className="text-[11px] text-ink-secondary font-mono">{div.rate}</span>
                </div>
                <span className="font-mono font-bold text-midnight text-sm">
                  PKR {toBillion(div.amount).toFixed(2)} B
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-midnight text-porcelain rounded-lg flex justify-between items-center text-xs font-bold border border-midnight-light/30 shadow-sm">
            <span>Total Recognized in FY2026 SOCIE (p. 312)</span>
            <span className="font-mono text-sm text-petrol-light">PKR 68.81 B (Rs 16.00/sh)</span>
          </div>

          <div className="p-3 rounded-lg bg-amber-subtle/40 border border-amber/20 flex items-start gap-2.5 text-[11px] text-ink-secondary">
            <Info className="w-4 h-4 text-amber-dark shrink-0 mt-0.5" />
            <span>
              <strong>Post-Year-End Final Dividend (Note 49.1, p. 398):</strong> On 4 Sep 2026, the Board recommended a Final Dividend of <strong>Rs 6.00/share (PKR 25.81B)</strong> for FY2026, bringing total dividends <em>declared for</em> FY2026 to <strong>Rs 17.00/share</strong> (3.50 + 4.25 + 3.25 + 6.00), vs Rs 15.05/share declared for FY2025 (AR2026 p. 21).
            </span>
          </div>
        </div>

        {/* Right: Retained Earnings Policy */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 md:p-8 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-4 text-xs leading-relaxed">
            <h4 className="font-bold text-midnight text-base font-cinzel flex items-center gap-2">
              <Landmark className="w-4 h-4 text-petrol" />
              <span>Capital Retention & Self-Funded Expansion</span>
            </h4>

            <div className="p-3.5 bg-sage/20 rounded-lg border border-border-subtle space-y-1">
              <strong className="text-midnight block font-semibold">Dividend Payout Ratio (28.39% SOCIE / 30.17% Declared):</strong>
              <p className="text-ink-secondary">
                Recognized dividends rose +13.88% (PKR 68.81B vs 60.43B), yet the recognized payout ratio fell from 35.57% in FY25 to <strong>28.39%</strong> in FY26 due to the Super Tax reversal. On an annual-declaration basis (Rs 17.00 ÷ Rs 56.35 EPS), the FY26 payout ratio is <strong>30.17%</strong> (vs 38.10% in FY25).
              </p>
            </div>

            <div className="p-3.5 bg-sage/20 rounded-lg border border-border-subtle space-y-1">
              <strong className="text-midnight block font-semibold">Internal Capex Self-Funding:</strong>
              <p className="text-ink-secondary">
                By retaining <strong>71.61% of net profit (PKR 173.56B</strong> before OCI & reserve transfers), OGDCL self-funded <strong>PKR 108.20B</strong> in capital expenditure and <strong>PKR 32.83B</strong> in associate investments (PIOL & PMPL) in FY26 without taking on bank debt (Cash Flows p. 313).
              </p>
            </div>

            <div className="p-3.5 bg-amber-subtle/50 rounded-lg border border-amber/20 space-y-1">
              <strong className="text-midnight block font-semibold">Cash Dividends Paid to Government (Note 43, p. 387):</strong>
              <p className="text-ink-secondary">
                Out of PKR 68.76B cash dividends paid during FY26 (p. 313), <strong>PKR 58.51 Billion</strong> accrued directly to the Government of Pakistan (PKR 53.35B) and Privatisation Commission (PKR 5.16B) — reflecting combined 85.02% sovereign entitlement including OEET holdings (Note 43 & Value Addition p. 84).
              </p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
