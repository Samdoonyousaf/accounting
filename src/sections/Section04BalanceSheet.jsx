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
import {
  RAW_FINANCIAL_DATA,
  toBillion,
  formatBillion,
  formatPercent,
  calculateHorizontalAnalysis,
} from '../data/financialData';
import SourceReference from '../components/SourceReference';

export default function Section04BalanceSheet() {
  const bs = RAW_FINANCIAL_DATA.balanceSheet;
  const totalAssets = bs.totalAssets;
  const totalEquity = bs.equity.find((i) => i.id === 'tot_eq');
  const totalLiabilities = bs.totalLiabilities;
  const nonCurrentAssets = bs.nonCurrentAssets.find((i) => i.id === 'tot_nca');
  const currentAssets = bs.currentAssets.find((i) => i.id === 'tot_ca');
  const tradeDebts = bs.currentAssets.find((i) => i.id === 'trade_debts');

  const bsRows = calculateHorizontalAnalysis().filter(
    (row) => row.category === 'Balance Sheet'
  );

  const chartData = [
    {
      category: 'Non-Current Assets',
      FY2025: Number(toBillion(nonCurrentAssets.fy2025).toFixed(2)),
      FY2026: Number(toBillion(nonCurrentAssets.fy2026).toFixed(2)),
    },
    {
      category: 'Current Assets',
      FY2025: Number(toBillion(currentAssets.fy2025).toFixed(2)),
      FY2026: Number(toBillion(currentAssets.fy2026).toFixed(2)),
    },
    {
      category: 'Total Equity',
      FY2025: Number(toBillion(totalEquity.fy2025).toFixed(2)),
      FY2026: Number(toBillion(totalEquity.fy2026).toFixed(2)),
    },
    {
      category: 'Total Liabilities',
      FY2025: Number(toBillion(totalLiabilities.fy2025).toFixed(2)),
      FY2026: Number(toBillion(totalLiabilities.fy2026).toFixed(2)),
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 2 • Slide 05
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Consolidated Balance Sheet &amp; Total Assets
          </h2>
        </div>
        <p className="text-xs font-mono text-ink-secondary">
          Statement of Financial Position • As at 30 June
        </p>
      </div>

      {/* Headline Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-midnight text-white border border-midnight-light rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-amber-light uppercase">Total Assets (FY26)</p>
          <p className="font-cinzel text-2xl font-bold text-white mt-1">
            PKR {formatBillion(totalAssets.fy2026)}
          </p>
          <p className="font-mono text-xs text-sage mt-0.5">+11.98% vs FY25</p>
        </div>
        <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-ink-secondary uppercase">Total Equity (FY26)</p>
          <p className="font-cinzel text-2xl font-bold text-midnight mt-1">
            PKR {formatBillion(totalEquity.fy2026)}
          </p>
          <p className="font-mono text-xs text-emerald-700 mt-0.5">82.01% of Total Assets</p>
        </div>
        <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-ink-secondary uppercase">Total Liabilities (FY26)</p>
          <p className="font-cinzel text-2xl font-bold text-midnight mt-1">
            PKR {formatBillion(totalLiabilities.fy2026)}
          </p>
          <p className="font-mono text-xs text-ink-secondary mt-0.5">17.99% of Assets • PKR 0 Bank Debt</p>
        </div>
        <div className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle">
          <p className="font-mono text-[11px] text-ink-secondary uppercase">Trade Debts (30 Jun 2026)</p>
          <p className="font-cinzel text-2xl font-bold text-midnight mt-1">
            PKR {formatBillion(tradeDebts.fy2026)}
          </p>
          <p className="font-mono text-xs text-amber-dark mt-0.5">PKR 508.17B Overdue (Note 21.1)</p>
        </div>
      </div>

      {/* Table + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white border border-border-subtle rounded-xl overflow-hidden shadow-subtle">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-midnight text-white font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-2.5 px-4 text-left">Balance Sheet Item</th>
                  <th className="py-2.5 px-4 text-right">FY2025 (PKR B)</th>
                  <th className="py-2.5 px-4 text-right">FY2026 (PKR B)</th>
                  <th className="py-2.5 px-4 text-right">YoY %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {bsRows.map((row) => {
                  const isTotal = [
                    'Total Assets',
                    "Total Shareholders' Equity",
                    'Total Liabilities',
                  ].includes(row.name);
                  return (
                    <tr
                      key={row.name}
                      className={
                        isTotal
                          ? 'bg-sage-light font-bold text-midnight'
                          : 'hover:bg-porcelain text-ink-primary'
                      }
                    >
                      <td className="py-1.5 px-4">{row.name}</td>
                      <td className="py-1.5 px-4 text-right font-mono">{formatBillion(row.fy2025)}</td>
                      <td className="py-1.5 px-4 text-right font-mono">{formatBillion(row.fy2026)}</td>
                      <td
                        className={`py-1.5 px-4 text-right font-mono font-semibold ${
                          row.pctChange >= 0 ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {formatPercent(row.pctChange)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-border-subtle rounded-xl p-5 shadow-subtle flex flex-col justify-between">
          <div>
            <h3 className="font-cinzel text-lg font-bold text-midnight mb-1">
              Asset &amp; Capital Structure (PKR Billion)
            </h3>
            <p className="text-xs text-ink-secondary mb-3">
              Current assets (PKR 1,231.84B) represent 66.48% of total assets, while equity funds 82.01%.
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 12, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D8DFDA" vertical={false} />
                <XAxis
                  dataKey="category"
                  tick={{ fill: '#26313B', fontSize: 10 }}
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
      </div>

      <SourceReference citation="OGDCL Consolidated Statement of Financial Position — AR2026 pp. 308–309 & AR2025 pp. 264–265" />
    </section>
  );
}
