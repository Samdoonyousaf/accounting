import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from 'recharts';
import { calculateFinancialRatios } from '../data/financialData';
import SourceReference from '../components/SourceReference';

const ESSENTIAL_RATIO_NAMES = [
  'Gross Profit Margin',
  'Net Profit Margin',
  'Effective Tax Rate',
  'Return on Assets (ROA)',
  'Return on Equity (ROE)',
  'Current Ratio',
  'Total Liabilities to Equity',
  'Ending Trade-Debt Days (DSO Proxy)',
];

export default function Section09FinancialFindings() {
  const allRatios = calculateFinancialRatios();
  const ratios = allRatios.filter((r) => ESSENTIAL_RATIO_NAMES.includes(r.name));

  const yoyChangeData = [
    { item: 'Net Revenue', pct: 11.97 },
    { item: 'OPEX', pct: 22.88 },
    { item: 'Exploration', pct: 53.36 },
    { item: 'PBT', pct: -7.23 },
    { item: 'Taxation', pct: -84.68 },
    { item: 'Net Profit', pct: 42.65 },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 3 • Slide 09
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Key Financial Ratios &amp; YoY Comparisons
          </h2>
        </div>
        <p className="text-xs font-mono text-ink-secondary">
          8 Essential Ratios • Audited Consolidated Basis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 8 Essential Ratios Table */}
        <div className="lg:col-span-7 bg-white border border-border-subtle rounded-xl overflow-hidden shadow-subtle">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-midnight text-white font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-2.5 px-4 text-left">Ratio</th>
                  <th className="py-2.5 px-4 text-right">FY2025</th>
                  <th className="py-2.5 px-4 text-right">FY2026</th>
                  <th className="py-2.5 px-4 text-left">Key Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {ratios.map((r) => (
                  <tr key={r.name} className="hover:bg-porcelain text-ink-primary">
                    <td className="py-2 px-4">
                      <p className="font-semibold text-midnight">{r.name}</p>
                      <p className="text-[10px] font-mono text-ink-secondary">{r.formula}</p>
                    </td>
                    <td className="py-2 px-4 text-right font-mono">
                      {r.fy2025}
                      {r.unit}
                    </td>
                    <td className="py-2 px-4 text-right font-mono font-bold text-petrol">
                      {r.fy2026}
                      {r.unit}
                    </td>
                    <td className="py-2 px-4 text-xs text-ink-secondary max-w-xs">
                      {r.interpretation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* YoY % Change Chart */}
        <div className="lg:col-span-5 bg-white border border-border-subtle rounded-xl p-5 shadow-subtle flex flex-col justify-between">
          <div>
            <h3 className="font-cinzel text-lg font-bold text-midnight mb-1">
              YoY Percentage Shifts (FY2025 → FY2026)
            </h3>
            <p className="text-xs text-ink-secondary mb-3">
              Comparing revenue, cost expansion, pre-tax profit, tax reversal, and net income growth.
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yoyChangeData} margin={{ top: 10, right: 12, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D8DFDA" vertical={false} />
                <XAxis
                  dataKey="item"
                  tick={{ fill: '#26313B', fontSize: 10 }}
                  axisLine={{ stroke: '#BCCFC5' }}
                />
                <YAxis
                  tick={{ fill: '#26313B', fontSize: 11 }}
                  axisLine={{ stroke: '#BCCFC5' }}
                  unit="%"
                />
                <ReferenceLine y={0} stroke="#233449" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F5F6F2',
                    borderColor: '#BCCFC5',
                    color: '#233449',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [`${value > 0 ? '+' : ''}${value}%`, 'YoY Change']}
                />
                <Bar dataKey="pct" radius={[4, 4, 0, 0]}>
                  {yoyChangeData.map((entry) => (
                    <Cell
                      key={entry.item}
                      fill={entry.pct >= 0 ? '#397875' : '#C58B4A'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <SourceReference citation="Calculated from OGDCL Consolidated Financial Statements — AR2025 pp. 264–266 & AR2026 pp. 83, 308–310" />
    </section>
  );
}
