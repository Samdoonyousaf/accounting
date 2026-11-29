import React from 'react';
import { formatBillion, formatPercent } from '../data/financialData';

export default function KPIComparison({
  title,
  subtitle,
  fy2025Val,
  fy2026Val,
  unit = "PKR B",
  formatValue = (v) => formatBillion(v),
  source,
  note,
  invertSentiment = false,
}) {
  const diff = fy2026Val - fy2025Val;
  const pct = fy2025Val !== 0 ? (diff / Math.abs(fy2025Val)) * 100 : 0;
  const maxVal = Math.max(Math.abs(fy2025Val), Math.abs(fy2026Val), 1);
  const bar25 = (Math.abs(fy2025Val) / maxVal) * 100;
  const bar26 = (Math.abs(fy2026Val) / maxVal) * 100;

  const isPositive = pct > 0;
  const isGood = invertSentiment ? !isPositive : isPositive;

  return (
    <div className="bg-beige/60 hover:bg-beige/80 transition-all duration-300 rounded-xl p-5 border border-olive-muted/30 shadow-card-soft">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-olive-dark text-sm md:text-base tracking-tight">{title}</h4>
          {subtitle && <p className="text-xs text-olive-muted mt-0.5">{subtitle}</p>}
        </div>
        <span className={`text-xs font-mono px-2 py-0.5 rounded font-bold border ${isGood ? 'bg-finance-posbg text-finance-positive border-finance-positive/30' : 'bg-finance-negbg text-finance-negative border-finance-negative/30'}`}>
          {formatPercent(pct)}
        </span>
      </div>

      <div className="space-y-3 mt-4">
        {/* FY2025 Bar */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-olive-muted font-medium">FY2025</span>
            <span className="font-mono-num font-semibold text-olive">{formatValue(fy2025Val)} {unit}</span>
          </div>
          <div className="w-full bg-cream-100/80 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-olive-muted/60 h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${bar25}%` }}
            />
          </div>
        </div>

        {/* FY2026 Bar */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-olive-dark font-bold">FY2026</span>
            <span className="font-mono-num font-bold text-olive-dark">{formatValue(fy2026Val)} {unit}</span>
          </div>
          <div className="w-full bg-cream-100/80 rounded-full h-2.5 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ease-out ${isGood ? 'bg-olive' : 'bg-finance-negative'}`}
              style={{ width: `${bar26}%` }}
            />
          </div>
        </div>
      </div>

      {/* Delta & Source metadata */}
      <div className="flex items-center justify-between pt-3 mt-3 border-t border-olive-muted/20 text-[11px] text-olive-muted">
        <span>Change: <strong className="font-mono">{diff > 0 ? `+${formatValue(diff)}` : formatValue(diff)} {unit}</strong></span>
        {source && <span className="italic">{source}</span>}
      </div>
      {note && <p className="mt-2 text-[11px] text-olive-light/90 leading-relaxed">{note}</p>}
    </div>
  );
}
