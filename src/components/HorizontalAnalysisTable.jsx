import React, { useState } from 'react';
import { calculateHorizontalAnalysis, formatBillion, formatPercent } from '../data/financialData';
import { ArrowUpDown, Sparkles } from 'lucide-react';

export default function HorizontalAnalysisTable() {
  const [filter, setFilter] = useState("all");
  const [sortField, setSortField] = useState("default");
  const [sortAsc, setSortAsc] = useState(false);

  const rawData = calculateHorizontalAnalysis();

  const filtered = rawData.filter(item => {
    if (filter === "all") return true;
    return item.category.toLowerCase().includes(filter.toLowerCase());
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortField === "pct") {
      const av = a.pctChange ?? (sortAsc ? Infinity : -Infinity);
      const bv = b.pctChange ?? (sortAsc ? Infinity : -Infinity);
      return sortAsc ? av - bv : bv - av;
    }
    if (sortField === "abs") {
      return sortAsc ? a.absChange - b.absChange : b.absChange - a.absChange;
    }
    if (sortField === "name") {
      return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    }
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-border-subtle shadow-subtle overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-4 md:p-6 border-b border-border-subtle bg-sage/20 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Comparative Mathematics</span>
          <h3 className="text-lg md:text-xl font-bold text-midnight tracking-tight font-cinzel">Horizontal Analysis (FY2025 vs FY2026)</h3>
          <p className="text-xs text-ink-secondary mt-0.5 font-mono">
            Formula: <span className="bg-white px-2 py-0.5 rounded border border-border-subtle text-midnight">Δ% = ((FY26 − FY25) ÷ |FY25|) × 100</span> (Expenses shown as positive cost magnitudes)
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-border-subtle">
          {["all", "income", "balance"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={filter === type ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all capitalize ${
                filter === type
                  ? "shadow-sm"
                  : "text-ink-secondary hover:text-midnight hover:bg-sage/20"
              }`}
            >
              {type === "all" ? "All Statements" : type === "income" ? "Income Statement" : "Balance Sheet"}
            </button>
          ))}
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto max-h-[540px]">
        <table className="w-full text-left text-xs md:text-sm">
          <thead className="bg-sage/40 border-b border-border-subtle text-ink-secondary font-semibold uppercase tracking-wider text-[11px] sticky top-0 z-10 backdrop-blur-sm">
            <tr>
              <th className="py-3 px-4 md:px-6 cursor-pointer hover:text-midnight" onClick={() => handleSort("name")}>
                <div className="flex items-center gap-1.5">
                  Line Item <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-4 text-right">Statement</th>
              <th className="py-3 px-4 text-right">FY2025 (PKR B)</th>
              <th className="py-3 px-4 text-right">FY2026 (PKR B)</th>
              <th className="py-3 px-4 text-right cursor-pointer hover:text-midnight" onClick={() => handleSort("abs")}>
                <div className="flex items-center justify-end gap-1.5">
                  Absolute Change <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-4 md:px-6 text-right cursor-pointer hover:text-midnight" onClick={() => handleSort("pct")}>
                <div className="flex items-center justify-end gap-1.5">
                  % Change YoY <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle/50 font-mono">
            {sorted.map((row, idx) => {
              const isPat = row.name.includes("PAT");
              const isPbt = row.name.includes("PBT");
              const badgeClass =
                row.isFavorable === true
                  ? "bg-petrol-subtle text-petrol-dark border border-petrol/20"
                  : row.isFavorable === false
                  ? "bg-amber-subtle text-amber-dark border border-amber/30"
                  : "bg-sage/30 text-ink-secondary border border-border-subtle";

              return (
                <tr 
                  key={idx} 
                  className={`hover:bg-porcelain transition-colors ${
                    isPat ? "bg-petrol-subtle/40 font-semibold" : isPbt ? "bg-amber-subtle/20 font-medium" : ""
                  }`}
                >
                  <td className="py-3 px-4 md:px-6 font-sans text-midnight font-medium">
                    <div className="flex items-center gap-2">
                      {isPat && <Sparkles className="w-4 h-4 text-petrol inline shrink-0" />}
                      <span>{row.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right text-xs text-ink-secondary font-medium font-sans">
                    {row.category}
                  </td>
                  <td className="py-3 px-4 text-right text-ink-secondary">
                    {row.isPerShare ? `PKR ${row.fy2025.toFixed(2)}` : formatBillion(row.fy2025)}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-midnight">
                    {row.isPerShare ? `PKR ${row.fy2026.toFixed(2)}` : formatBillion(row.fy2026)}
                  </td>
                  <td className="py-3 px-4 text-right text-xs">
                    <span className={row.isFavorable === true ? "text-petrol font-semibold" : row.isFavorable === false ? "text-amber-dark font-semibold" : "text-ink-secondary"}>
                      {row.isPerShare 
                        ? (row.absChange > 0 ? `+${row.absChange.toFixed(2)}` : row.absChange.toFixed(2)) 
                        : (row.absChange > 0 ? `+${formatBillion(row.absChange)}` : formatBillion(row.absChange))}
                    </span>
                  </td>
                  <td className="py-3 px-4 md:px-6 text-right">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeClass}`}>
                      {row.pctChange === null ? "N/A (Base = 0)" : formatPercent(row.pctChange)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Analytical Callout Footer */}
      <div className="p-4 md:p-5 bg-sage/20 border-t border-border-subtle flex flex-col md:flex-row items-start md:items-center justify-between text-xs text-ink-secondary gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#397875' }}></span>
          <span>Favorable Movements: PAT (+42.65%), Taxation (−84.68% Super Tax reversal), Other Financial Assets (+76.76%), PPE (+36.48%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#C58B4A' }}></span>
          <span>Headwinds: Finance & Other Income (−33.53%), Exploration (+53.36%), OPEX (+22.88%), PBT (−7.23%)</span>
        </div>
      </div>
    </div>
  );
}
