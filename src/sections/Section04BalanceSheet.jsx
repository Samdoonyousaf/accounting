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
  ResponsiveContainer 
} from 'recharts';

export default function Section04BalanceSheet() {
  const [statementFilter, setStatementFilter] = useState("all"); // 'all', 'assets', 'liab_equity'
  const bs = RAW_FINANCIAL_DATA.balanceSheet;

  const capitalStructureData = [
    { name: "Shareholders' Equity", fy2025: toBillion(bs.equity[3].fy2025), fy2026: toBillion(bs.equity[3].fy2026), share: "82.01%" },
    { name: "Non-Current Liabilities", fy2025: toBillion(bs.nonCurrentLiabilities[4].fy2025), fy2026: toBillion(bs.nonCurrentLiabilities[4].fy2026), share: "9.70%" },
    { name: "Current Liabilities", fy2025: toBillion(bs.currentLiabilities[4].fy2025), fy2026: toBillion(bs.currentLiabilities[4].fy2026), share: "8.29%" },
  ];

  const renderVarianceCell = (fy25, fy26, invert = false) => {
    const diff = fy26 - fy25;
    if (fy25 === 0 && fy26 === 0) return <span className="text-ink-muted">0.00%</span>;
    if (fy25 === 0) return <span className="text-petrol font-semibold">New</span>;
    const pct = (diff / Math.abs(fy25)) * 100;
    let colorClass = "text-ink-secondary";
    if (pct > 0) colorClass = invert ? "text-amber-dark font-semibold" : "text-petrol font-semibold";
    else if (pct < 0) colorClass = invert ? "text-petrol font-semibold" : "text-amber-dark font-semibold";
    return <span className={colorClass}>{formatPercent(pct)}</span>;
  };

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
            Audited Consolidated Statement of Financial Position comparing FY2025 and FY2026. Evaluating liquidity, sovereign receivable concentrations, and unencumbered equity solvency.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="308–309" note="Consolidated Statement of Financial Position (AR2025 pp. 264–265)" />
        </div>
      </div>

      {/* Monumental Interactive KPI Bar using AnimatedMetric */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <AnimatedMetric
          label="Total Consolidated Assets"
          value="1.85"
          prefix="PKR "
          suffix=" T"
          unit="PKR 1,852.83 B"
          change={11.98}
          changeLabel="YoY Expansion"
          theme="white"
          source="AR2026 p. 309"
          formula="Non-Current (620.99B) + Current (1,231.84B)"
        />

        <AnimatedMetric
          label="Shareholders' Equity"
          value="1.52"
          prefix="PKR "
          suffix=" T"
          unit="PKR 1,519.55 B"
          change={12.71}
          changeLabel="82.01% of Assets"
          theme="white"
          source="AR2026 p. 308"
          formula="Share Capital + Reserves + Unappropriated Profit"
        />

        <AnimatedMetric
          label="Liquid Treasury Buffer"
          value="332.07"
          prefix="PKR "
          suffix=" B"
          unit="Billion"
          change={61.57}
          changeLabel="TDRs, Funds & Cash"
          theme="white"
          source="Notes 26 & 27 (p. 364)"
          formula="Other Financial Assets (269.92B) + Cash (62.14B)"
        />

        <AnimatedMetric
          label="Overdue Circular Debt"
          value="508.17"
          prefix="PKR "
          suffix=" B"
          unit="85.43% of Debtors"
          change={-7.60}
          invertSentiment={true}
          changeLabel="vs 549.98B in FY25"
          theme="white"
          source="Note 21.1 (p. 359)"
          formula="Overdue share of PKR 594.85B total trade debts"
        />
      </div>

      {/* Main Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Complete Consolidated Balance Sheet Table */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-border-subtle shadow-subtle overflow-hidden">
          <div className="p-4 md:p-6 bg-sage/20 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-midnight text-base md:text-lg font-cinzel">Consolidated Statement of Financial Position</h3>
              <p className="text-xs text-ink-secondary mt-0.5 font-mono">Converted to PKR Billion from exact audited PKR '000 (pp. 308–309)</p>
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

          <div className="overflow-x-auto max-h-[520px]">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage/40 border-b border-border-subtle text-ink-secondary font-mono uppercase text-[10px] sticky top-0 z-10 backdrop-blur-sm">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Statement Line Item</th>
                  <th className="py-2.5 px-3 text-right">FY2025 (PKR B)</th>
                  <th className="py-2.5 px-3 text-right">FY2026 (PKR B)</th>
                  <th className="py-2.5 px-4 text-right">YoY %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/50 font-mono">
                {/* Non-Current Assets */}
                {(statementFilter === "all" || statementFilter === "assets") && (
                  <>
                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Non-Current Assets</td>
                    </tr>
                    {bs.nonCurrentAssets.map((item) => (
                      <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                        <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                        <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                        <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                        <td className="py-2 px-4 text-right">{renderVarianceCell(item.fy2025, item.fy2026)}</td>
                      </tr>
                    ))}

                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Current Assets</td>
                    </tr>
                    {bs.currentAssets.map((item) => (
                      <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                        <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                        <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                        <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                        <td className="py-2 px-4 text-right">{renderVarianceCell(item.fy2025, item.fy2026)}</td>
                      </tr>
                    ))}

                    <tr style={{ backgroundColor: '#233449', color: '#F5F6F2' }} className="font-bold">
                      <td className="py-2.5 px-4 font-sans text-white">{bs.totalAssets.name}</td>
                      <td className="py-2.5 px-3 text-right text-sage-light">{formatBillion(bs.totalAssets.fy2025)}</td>
                      <td className="py-2.5 px-3 text-right text-white">{formatBillion(bs.totalAssets.fy2026)}</td>
                      <td className="py-2.5 px-4 text-right text-petrol-light">
                        {formatPercent(((bs.totalAssets.fy2026 - bs.totalAssets.fy2025) / bs.totalAssets.fy2025) * 100)}
                      </td>
                    </tr>
                  </>
                )}

                {/* Equity & Liabilities */}
                {(statementFilter === "all" || statementFilter === "liab_equity") && (
                  <>
                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Share Capital & Reserves</td>
                    </tr>
                    {bs.equity.map((item) => (
                      <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                        <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                        <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                        <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                        <td className="py-2 px-4 text-right">{renderVarianceCell(item.fy2025, item.fy2026)}</td>
                      </tr>
                    ))}

                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Non-Current Liabilities</td>
                    </tr>
                    {bs.nonCurrentLiabilities.map((item) => (
                      <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                        <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                        <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                        <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                        <td className="py-2 px-4 text-right">{renderVarianceCell(item.fy2025, item.fy2026, true)}</td>
                      </tr>
                    ))}

                    <tr className="bg-sage/10 font-bold font-sans text-midnight text-[11px]">
                      <td colSpan={4} className="py-2 px-4 uppercase tracking-wider font-mono">Current Liabilities</td>
                    </tr>
                    {bs.currentLiabilities.map((item) => (
                      <tr key={item.id} className={item.isSubtotal ? "bg-sage/20 font-bold" : "hover:bg-porcelain transition-colors"}>
                        <td className="py-2 px-4 font-sans text-midnight">{item.name}</td>
                        <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(item.fy2025)}</td>
                        <td className="py-2 px-3 text-right font-bold text-midnight">{formatBillion(item.fy2026)}</td>
                        <td className="py-2 px-4 text-right">{renderVarianceCell(item.fy2025, item.fy2026, true)}</td>
                      </tr>
                    ))}

                    <tr className="bg-sage/30 font-bold">
                      <td className="py-2 px-4 font-sans text-midnight">{bs.totalLiabilities.name}</td>
                      <td className="py-2 px-3 text-right text-ink-secondary">{formatBillion(bs.totalLiabilities.fy2025)}</td>
                      <td className="py-2 px-3 text-right text-midnight">{formatBillion(bs.totalLiabilities.fy2026)}</td>
                      <td className="py-2 px-4 text-right">{renderVarianceCell(bs.totalLiabilities.fy2025, bs.totalLiabilities.fy2026, true)}</td>
                    </tr>

                    <tr style={{ backgroundColor: '#233449', color: '#F5F6F2' }} className="font-bold">
                      <td className="py-2.5 px-4 font-sans text-white">{bs.totalEquityAndLiabilities.name}</td>
                      <td className="py-2.5 px-3 text-right text-sage-light">{formatBillion(bs.totalEquityAndLiabilities.fy2025)}</td>
                      <td className="py-2.5 px-3 text-right text-white">{formatBillion(bs.totalEquityAndLiabilities.fy2026)}</td>
                      <td className="py-2.5 px-4 text-right text-petrol-light">
                        {formatPercent(((bs.totalEquityAndLiabilities.fy2026 - bs.totalEquityAndLiabilities.fy2025) / bs.totalEquityAndLiabilities.fy2025) * 100)}
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Visual Capital Structure & Analytical Annotations */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-6 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
              <h4 className="font-bold text-midnight text-sm uppercase tracking-wider font-cinzel">Capital Structure (PKR Billion)</h4>
              <span className="text-xs font-mono font-bold text-petrol bg-petrol-subtle px-2.5 py-0.5 rounded border border-petrol/20">
                82.01% Equity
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
                            <div className="text-[10px] text-amber-light font-mono mt-1">FY26 Share of Assets: {d.share}</div>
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

          <TiltCard
            title="Balance Sheet Architectural Findings"
            subtitle="Zero Bank Debt vs Circular Debt Concentration"
            tag="Notes 9, 16, 21 & 26"
            tagColor="amber"
            theme="white"
          >
            <div className="space-y-3 text-xs leading-relaxed mt-3">
              <div className="p-3 bg-sage/20 rounded-lg border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-0.5">Debt-Free Capital Structure:</strong>
                <p className="text-ink-secondary">
                  OGDCL carries <strong>zero bank borrowings</strong>; only a PKR 2.02B joint-operation lease liability (Note 9, p. 338) exists. Liabilities comprise deferred tax (73.01B), decommissioning (60.72B), employee medical/leave benefits (46.06B), and payables (150.89B).
                </p>
              </div>

              <div className="p-3 bg-amber-subtle/50 rounded-lg border border-amber/20">
                <strong className="text-midnight block font-semibold mb-0.5">Circular Debt & PHL Settlement:</strong>
                <p className="text-ink-secondary">
                  Trade debts represent <strong>32.10% of total assets</strong> (PKR 594.85B), with PKR 508.17B overdue (SNGPL 251.44B, SSGCL 241.47B, refineries/power 15.27B). Current investments dropped from 84.52B to 0.40B after Power Holding Ltd (PHL) settled Rs 92.72B TFC mark-up in cash (Note 16.2, p. 356), boosting Other Financial Assets (bank TDRs & mutual funds, Note 26) to PKR 269.92B.
                </p>
              </div>
            </div>
          </TiltCard>

        </div>

      </div>

    </section>
  );
}
