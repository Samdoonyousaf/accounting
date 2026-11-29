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
import { ShieldCheck, Award, ArrowRight, DollarSign, PieChart, Landmark } from 'lucide-react';

export default function Section06ChangesInEquity() {
  const eq = RAW_FINANCIAL_DATA.equityMovement;

  const equityBridgeData = [
    { name: "Opening Equity (1 July 2025)", amount: 1348.24, running: 1348.24, isPositive: true },
    { name: "Profit for Year (PAT)", amount: 242.37, running: 1590.61, isPositive: true },
    { name: "Other Comprehensive Loss", amount: -2.25, running: 1588.36, isPositive: false },
    { name: "Dividends Distributed", amount: -68.81, running: 1519.55, isPositive: false },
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
            Extracting the Audited Consolidated Statement of Changes in Equity. Tracking book value progression, retained earnings capitalization, and sovereign dividend payouts.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="158" note="Consolidated Statement of Changes in Equity" />
        </div>
      </div>

      {/* Monumental Interactive KPI Figures */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <AnimatedMetric
          label="Closing Equity (FY26)"
          value="1.52"
          prefix="PKR "
          suffix=" T"
          unit="Trillion"
          change={12.71}
          changeLabel="Net Capital Accretion"
          theme="white"
          source="Page 158"
        />

        <AnimatedMetric
          label="Unappropriated Reserves"
          value="1.44"
          prefix="PKR "
          suffix=" T"
          unit="Trillion"
          change={13.9}
          changeLabel="94.8% of Total Equity"
          theme="white"
          source="Page 158"
        />

        <AnimatedMetric
          label="Dividends Distributed"
          value="68.81"
          prefix="PKR "
          suffix=" B"
          unit="Billion"
          change={13.88}
          changeLabel="Rs 16.00 / Share"
          theme="white"
          source="Page 158"
        />

        <AnimatedMetric
          label="Book Value Per Share"
          value="353.31"
          prefix="PKR "
          suffix=""
          unit="Rupees"
          change={12.71}
          changeLabel="vs 313.48 in FY25"
          theme="white"
          source="Page 158"
        />
      </div>

      {/* Visual Equity Bridge */}
      <div className="bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Capital Evolution</span>
            <h3 className="text-lg md:text-xl font-bold text-midnight font-cinzel">FY2026 Equity Progression Bridge (PKR Billion)</h3>
          </div>
          <span className="text-xs font-mono text-ink-secondary bg-sage/30 px-2.5 py-1 rounded border border-border-subtle">
            Audited Figures in PKR Billion
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={equityBridgeData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
              <XAxis dataKey="name" tick={{ fill: '#68747C', fontSize: 10 }} />
              <YAxis tick={{ fill: '#68747C', fontSize: 11 }} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="p-3 bg-midnight text-porcelain rounded-lg text-xs shadow-xl border border-midnight-light/40">
                        <strong className="block text-sm mb-1 text-white">{d.name}</strong>
                        <div>Net Movement: <span className={`font-mono font-bold ${d.isPositive ? 'text-petrol-light' : 'text-amber-light'}`}>
                          {d.amount > 0 ? `+PKR ${d.amount} B` : `-PKR ${Math.abs(d.amount)} B`}
                        </span></div>
                        <div className="text-sage mt-1 font-mono">Resulting Balance: PKR {d.running} B</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="running" radius={[3, 3, 0, 0]}>
                {equityBridgeData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={index === 0 ? "#233449" : index === equityBridgeData.length - 1 ? "#397875" : entry.isPositive ? "#4a9c98" : "#C58B4A"} 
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
            <h4 className="font-bold text-midnight text-base font-cinzel">FY2026 Quarterly Dividend Stream</h4>
            <span className="font-mono text-xs font-bold text-petrol bg-petrol-subtle px-2.5 py-0.5 rounded border border-petrol/20">
              Rs 16.00 / Share Total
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
                  PKR {toBillion(div.amount)} B
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-midnight text-porcelain rounded-lg flex justify-between items-center text-xs font-bold border border-midnight-light/30 shadow-sm">
            <span>Aggregate FY2026 Distribution</span>
            <span className="font-mono text-sm text-petrol-light">PKR 68.81 Billion</span>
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
              <strong className="text-midnight block font-semibold">Conservative 28.39% Dividend Payout Ratio:</strong>
              <p className="text-ink-secondary">
                While total dividend disbursements increased by 13.88% (PKR 68.81B vs PKR 60.43B), the dividend payout ratio contracted from 35.57% in FY25 to 28.39% in FY26 due to the Super Tax reversal windfall.
              </p>
            </div>

            <div className="p-3.5 bg-sage/20 rounded-lg border border-border-subtle space-y-1">
              <strong className="text-midnight block font-semibold">Internal Capex Self-Funding:</strong>
              <p className="text-ink-secondary">
                By retaining <strong>71.61% of net profits (PKR 173.56 Billion)</strong> in unappropriated reserves, OGDCL completely funds its drilling, exploration, and compression plant investments without incurring bank debt.
              </p>
            </div>

            <div className="p-3.5 bg-amber-subtle/50 rounded-lg border border-amber/20 space-y-1">
              <strong className="text-midnight block font-semibold">Fiscal Contribution to Federal Treasury:</strong>
              <p className="text-ink-secondary">
                With a 74.97% Government of Pakistan shareholding, approximately <strong>PKR 51.59 Billion</strong> of the cash dividend flowed directly to the federal exchequer as non-tax sovereign revenue.
              </p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
