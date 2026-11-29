import React, { useState } from 'react';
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
import { ShieldCheck, AlertCircle, TrendingUp, Layers, CheckCircle2, DollarSign } from 'lucide-react';

export default function Section04BalanceSheet() {
  const [statementFilter, setStatementFilter] = useState("all"); // 'all', 'assets', 'liab_equity'
  const bs = RAW_FINANCIAL_DATA.balanceSheet;

  const capitalStructureData = [
    { name: "Shareholders' Equity", fy2025: toBillion(bs.equity[3].fy2025), fy2026: toBillion(bs.equity[3].fy2026), share: "82.01%" },
    { name: "Non-Current Liabilities", fy2025: toBillion(bs.nonCurrentLiabilities[4].fy2025), fy2026: toBillion(bs.nonCurrentLiabilities[4].fy2026), share: "9.70%" },
    { name: "Current Liabilities", fy2025: toBillion(bs.currentLiabilities[4].fy2025), fy2026: toBillion(bs.currentLiabilities[4].fy2026), share: "8.29%" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 04 / 10 • Financial Position
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            The Financial Position
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Audited Consolidated Statement of Financial Position comparing FY2025 and FY2026. Evaluating liquidity, sovereign receivable concentrations, and equity unappropriated reserves.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="156" note="Consolidated Statement of Financial Position" />
        </div>
      </div>

      {/* Monumental Interactive KPI Bar using AnimatedMetric */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <AnimatedMetric
          label="Total Balance Sheet Assets"
          value="1.85"
          prefix="PKR "
          suffix=" T"
          unit="Trillion"
          change={11.98}
          changeLabel="YoY Expansion"
          theme="white"
          source="Page 156"
        />

        <AnimatedMetric
          label="Shareholders' Equity"
          value="1.52"
          prefix="PKR "
          suffix=" T"
          unit="Trillion"
          change={12.44}
          changeLabel="82.01% Solvency"
          theme="white"
          source="Page 156"
        />

        <AnimatedMetric
          label="Liquid Treasury Buffer"
          value="332.07"
          prefix="PKR "
          suffix=" B"
          unit="Billion"
          change={18.4}
          changeLabel="T-Bills & Cash"
          theme="white"
          source="Note 24 & 25"
        />

        <AnimatedMetric
          label="Overdue Circular Debt"
          value="508.17"
          prefix="PKR "
          suffix=" B"
          unit="Billion"
          change={-15.2}
          invertSentiment={false}
          changeLabel="85.4% of Debtors"
          theme="white"
          source="Note 21.1"
        />
      </div>

      {/* Main Asymmetric Grid: Statement Table Left (58%) vs Analytical Visualizations Right (42%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Carefully Typeset Financial Statement Table */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-border-subtle shadow-subtle overflow-hidden">
          <div className="p-4 md:p-6 bg-sage/20 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-midnight text-base md:text-lg font-cinzel">Consolidated Balance Sheet Extract</h3>
              <p className="text-xs text-ink-secondary mt-0.5 font-mono">Reported in PKR Billion (Converted from PKR '000 baseline)</p>
            </div>
            
            <div className="flex gap-1 bg-white p-1 rounded-lg border border-border-subtle">
              {["all", "assets", "liab_equity"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setStatementFilter(filter)}
                  style={statementFilter === filter ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
                  className={`px-3 py-1 text-xs font-semibold rounded capitalize transition-all ${
                    statementFilter === filter
                      ? "shadow-sm"
                      : "text-ink-secondary hover:text-midnight"
                  }`}
                >
                  {filter === "all" ? "All" : filter === "assets" ? "Assets" : "Equity & Liab"}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto max-h-[480px]">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage/40 border-b border-border-subtle text-ink-secondary font-mono uppercase text-[10px] sticky top-0 z-10 backdrop-blur-sm">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Statement Line Item</th>
                  <th className="py-2.5 px-3 text-right">FY2025 (PKR B)</th>
                  <th className="py-2.5 px-3 text-right">FY2026 (PKR B)</th>
                  <th className="py-2.5 px-4 text-right">YoY Variance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/50 font-mono">
                {/* Non-Current Assets */}
                {(statementFilter === "all" || statementFilter === "assets") && (
                  <>
                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Non-Current Assets</td>
                    </tr>
                    {bs.nonCurrentAssets.map((item) => {
                      const diff = item.fy2026 - item.fy2025;
                      const pct = item.fy2025 !== 0 ? (diff / Math.abs(item.fy2025)) * 100 : 0;
                      return (
                        <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                          <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                          <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                          <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                          <td className="py-2 px-4 text-right">
                            <span className={pct > 0 ? "text-petrol font-semibold" : pct < 0 ? "text-amber-dark font-semibold" : "text-ink-secondary"}>
                              {formatPercent(pct)}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </>
                )}

                {/* Current Assets */}
                {(statementFilter === "all" || statementFilter === "assets") && (
                  <>
                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Current Assets</td>
                    </tr>
                    {bs.currentAssets.map((item) => {
                      const diff = item.fy2026 - item.fy2025;
                      const pct = item.fy2025 !== 0 ? (diff / Math.abs(item.fy2025)) * 100 : 0;
                      return (
                        <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                          <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                          <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                          <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                          <td className="py-2 px-4 text-right">
                            <span className={pct > 0 ? "text-petrol font-semibold" : pct < 0 ? "text-amber-dark font-semibold" : "text-ink-secondary"}>
                              {formatPercent(pct)}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </>
                )}

                {/* Equity & Liabilities */}
                {(statementFilter === "all" || statementFilter === "liab_equity") && (
                  <>
                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Shareholders' Equity & Liabilities</td>
                    </tr>
                    {bs.equity.map((item) => (
                      <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                        <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                        <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                        <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                        <td className="py-2 px-4 text-right font-semibold text-petrol">
                          {formatPercent(((item.fy2026 - item.fy2025) / item.fy2025) * 100)}
                        </td>
                      </tr>
                    ))}
                    {bs.currentLiabilities.map((item) => (
                      <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                        <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                        <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                        <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                        <td className="py-2 px-4 text-right font-semibold text-midnight">
                          {formatPercent(((item.fy2026 - item.fy2025) / item.fy2025) * 100)}
                        </td>
                      </tr>
                    ))}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Visual Capital Structure & Analytical Annotations */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Capital Structure Chart */}
          <div className="p-6 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
              <h4 className="font-bold text-midnight text-sm uppercase tracking-wider font-cinzel">Capital Structure (PKR Billion)</h4>
              <span className="text-xs font-mono font-bold text-petrol bg-petrol-subtle px-2.5 py-0.5 rounded border border-petrol/20">
                82% Equity
              </span>
            </div>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={capitalStructureData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <XAxis dataKey="name" tick={{ fill: '#68747C', fontSize: 10 }} />
                  <YAxis tick={{ fill: '#68747C', fontSize: 11 }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="p-3 bg-midnight text-porcelain rounded-lg text-xs shadow-xl border border-midnight-light/40">
                            <strong className="block mb-1 text-white">{d.name}</strong>
                            <div>FY25: <span className="font-mono text-sage-light">PKR {d.fy2025} B</span></div>
                            <div>FY26: <span className="font-mono text-petrol-light font-bold">PKR {d.fy2026} B</span></div>
                            <div className="text-[10px] text-amber-light font-mono mt-1">Capital Proportion: {d.share}</div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="fy2025" fill="#233449" name="FY2025" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="fy2026" fill="#397875" name="FY2026" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-center gap-6 pt-2 text-xs font-mono text-ink-secondary border-t border-border-subtle">
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#233449' }}></span> FY2025</span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#397875' }}></span> FY2026</span>
            </div>
          </div>

          {/* Analytical Annotations with TiltCard */}
          <TiltCard
            title="Balance Sheet Architectural Findings"
            subtitle="Fortress Solvency vs Circular Debt Concentration"
            tag="Note 21.1 & Note 35"
            tagColor="amber"
            theme="white"
          >
            <div className="space-y-3 text-xs leading-relaxed mt-3">
              <div className="p-3 bg-sage/20 rounded-lg border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-0.5">Fortress Debt-Free Structure:</strong>
                <p className="text-ink-secondary">
                  OGDCL maintains virtually <strong>0.00% bank borrowing</strong>. Total liabilities consist exclusively of deferred tax (PKR 73.01B), decommissioning provisions (PKR 60.72B), and operational trade payables (PKR 150.89B).
                </p>
              </div>

              <div className="p-3 bg-amber-subtle/50 rounded-lg border border-amber/20">
                <strong className="text-midnight block font-semibold mb-0.5">Circular Debt Asset Concentration:</strong>
                <p className="text-ink-secondary">
                  Trade receivables represent <strong>32.1% of total balance sheet assets</strong>, with PKR 508.17B overdue from SNGPL & SSGCL. SECP's deferral of IFRS 9 ECL until December 2026 protects reported equity from substantial non-cash impairment charges.
                </p>
              </div>
            </div>
          </TiltCard>

        </div>

      </div>

    </section>
  );
}
