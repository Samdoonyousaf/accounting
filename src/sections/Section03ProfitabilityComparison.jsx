import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { RAW_FINANCIAL_DATA, toBillion, formatBillion } from '../data/financialData';
import SourceReference from '../components/SourceReference';

export default function Section03ProfitabilityComparison() {
  const getPnl = (id) => RAW_FINANCIAL_DATA.incomeStatement.find((i) => i.id === id);
  const rev = getPnl('rev');
  const opex = getPnl('opex');
  const gp = getPnl('gp');
  const pbt = getPnl('pbt');
  const tax = getPnl('tax');
  const pat = getPnl('pat');

  const comparisonData = [
    {
      metric: 'Net Revenue',
      FY2025: Number(toBillion(rev.fy2025).toFixed(2)),
      FY2026: Number(toBillion(rev.fy2026).toFixed(2)),
    },
    {
      metric: 'Operating Exp.',
      FY2025: Number(toBillion(Math.abs(opex.fy2025)).toFixed(2)),
      FY2026: Number(toBillion(Math.abs(opex.fy2026)).toFixed(2)),
    },
    {
      metric: 'Gross Profit',
      FY2025: Number(toBillion(gp.fy2025).toFixed(2)),
      FY2026: Number(toBillion(gp.fy2026).toFixed(2)),
    },
    {
      metric: 'PBT',
      FY2025: Number(toBillion(pbt.fy2025).toFixed(2)),
      FY2026: Number(toBillion(pbt.fy2026).toFixed(2)),
    },
    {
      metric: 'Taxation',
      FY2025: Number(toBillion(Math.abs(tax.fy2025)).toFixed(2)),
      FY2026: Number(toBillion(Math.abs(tax.fy2026)).toFixed(2)),
    },
    {
      metric: 'Net Profit (PAT)',
      FY2025: Number(toBillion(pat.fy2025).toFixed(2)),
      FY2026: Number(toBillion(pat.fy2026).toFixed(2)),
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 1 • Slide 04
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Revenue, Expenses, PBT &amp; Net Profit Comparison
          </h2>
        </div>
        <p className="text-xs font-mono text-ink-secondary">
          Consolidated Figures in PKR Billion
        </p>
      </div>

      {/* Main Content: Chart + Analytical Interpretation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Bar Chart */}
        <div className="lg:col-span-7 bg-white border border-border-subtle rounded-xl p-5 shadow-subtle">
          <h3 className="font-cinzel text-lg font-bold text-midnight mb-1">
            FY2025 vs FY2026 Earnings Bridge (PKR Billion)
          </h3>
          <p className="text-xs text-ink-secondary mb-4">
            Comparing top-line growth, cost expansion, pre-tax profit, taxation, and net income.
          </p>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D8DFDA" vertical={false} />
                <XAxis
                  dataKey="metric"
                  tick={{ fill: '#26313B', fontSize: 11 }}
                  axisLine={{ stroke: '#BCCFC5' }}
                />
                <YAxis
                  tick={{ fill: '#26313B', fontSize: 11 }}
                  axisLine={{ stroke: '#BCCFC5' }}
                  unit="B"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F5F6F2',
                    borderColor: '#BCCFC5',
                    color: '#233449',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [`PKR ${value} B`, undefined]}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#233449' }} />
                <Bar dataKey="FY2025" fill="#233449" radius={[4, 4, 0, 0]} />
                <Bar dataKey="FY2026" fill="#397875" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3 Key Analytical Takeaways */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
            <p className="font-mono text-[11px] uppercase text-petrol font-bold">
              1. Revenue vs Operating Costs
            </p>
            <p className="font-cinzel text-lg font-bold text-midnight mt-1">
              Revenue +11.97% | OPEX +22.88%
            </p>
            <p className="text-xs text-ink-primary mt-1.5 leading-relaxed">
              Net revenue grew from PKR {formatBillion(rev.fy2025)} to PKR {formatBillion(rev.fy2026)}, while operating expenses rose by PKR 27.50B and exploration expenditure rose 53.36% to PKR 28.78B.
            </p>
          </div>

          <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
            <p className="font-mono text-[11px] uppercase text-amber-dark font-bold">
              2. Why PBT Declined (-7.23%)
            </p>
            <p className="font-cinzel text-lg font-bold text-midnight mt-1">
              PKR {formatBillion(pbt.fy2025)} → PKR {formatBillion(pbt.fy2026)}
            </p>
            <p className="text-xs text-ink-primary mt-1.5 leading-relaxed">
              Finance &amp; other income dropped 33.53% (PKR 81.82B → PKR 54.39B) alongside higher operating and exploration costs, lowering PBT to PKR 259.13B (after PKR 0.02B IFRIC 21 final taxes; PKR 259.15B before final taxes).
            </p>
          </div>

          <div className="bg-midnight text-white border border-midnight-light rounded-xl p-4 shadow-subtle">
            <p className="font-mono text-[11px] uppercase text-amber-light font-bold">
              3. Why Net Profit Surged (+42.65%)
            </p>
            <p className="font-cinzel text-lg font-bold text-white mt-1">
              PKR {formatBillion(pat.fy2025)} → PKR {formatBillion(pat.fy2026)}
            </p>
            <p className="text-xs text-sage mt-1.5 leading-relaxed">
              Following the Federal Constitutional Court decision capping Super Tax under PCA / Fifth Schedule limits, OGDCL recognized a{' '}
              <strong className="text-amber-light">PKR 50.76 Billion prior-year Super Tax reversal</strong> (Note 35.1), cutting Taxation by 84.68% (PKR 109.41B → PKR 16.76B) and lifting net margin from 42.35% to 53.96%.
            </p>
          </div>
        </div>
      </div>

      <SourceReference citation="AR2026 Consolidated P&L (p. 310), Note 29 (p. 367), Note 30 (p. 368), Note 35.1 (p. 371)" />
    </section>
  );
}
