import React from 'react';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';

export default function FinancialMetric({
  label,
  value,
  subvalue,
  unit = "PKR B",
  change,
  changeLabel = "YoY",
  invertSentiment = false, // If positive number means higher expense (negative sentiment)
  source,
  formula,
  size = "default", // 'large', 'default', 'compact'
  theme = "cream", // 'cream', 'beige', 'olive'
}) {
  const isPositive = typeof change === 'number' && change > 0;
  const isNegative = typeof change === 'number' && change < 0;
  const isZero = typeof change === 'number' && change === 0;

  let sentimentClass = "text-olive-muted bg-olive-surface/50 border-olive-muted/20";
  if (isPositive) {
    sentimentClass = invertSentiment 
      ? "text-finance-negative bg-finance-negbg border-finance-negative/30" 
      : "text-finance-positive bg-finance-posbg border-finance-positive/30";
  } else if (isNegative) {
    sentimentClass = invertSentiment 
      ? "text-finance-positive bg-finance-posbg border-finance-positive/30" 
      : "text-finance-negative bg-finance-negbg border-finance-negative/30";
  }

  const containerBg = {
    cream: "bg-cream-100/90 border-beige-300/80 shadow-card-soft",
    beige: "bg-beige/70 border-olive-muted/30 shadow-card-soft",
    olive: "bg-olive-dark text-cream-100 border-olive-light/30 shadow-editorial-lg",
  }[theme];

  return (
    <div className={`rounded-xl p-5 border transition-all duration-300 hover:shadow-editorial hover:-translate-y-0.5 ${containerBg}`}>
      <div className="flex items-start justify-between gap-3 mb-2">
        <span className={`text-xs font-semibold tracking-wider uppercase ${theme === 'olive' ? 'text-beige-200' : 'text-olive-muted'}`}>
          {label}
        </span>
        {source && (
          <span className="group relative inline-flex items-center text-[10px] text-olive-muted cursor-help">
            <Info className="w-3 h-3 hover:text-olive transition-colors" />
            <span className="absolute right-0 top-5 z-30 hidden group-hover:block w-48 p-2 text-[11px] rounded bg-olive-deep text-cream-100 shadow-xl border border-olive-light/30 pointer-events-none">
              Source: {source}
              {formula && <div className="mt-1 pt-1 border-t border-olive-light/20 text-[10px] text-beige font-mono">{formula}</div>}
            </span>
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className={`font-mono-num font-bold tracking-tight ${size === 'large' ? 'text-3xl md:text-4xl' : size === 'compact' ? 'text-xl' : 'text-2xl md:text-3xl'} ${theme === 'olive' ? 'text-cream-100' : 'text-olive-dark'}`}>
          {value}
        </span>
        {unit && (
          <span className={`text-xs font-medium ${theme === 'olive' ? 'text-beige-300' : 'text-olive-muted'}`}>
            {unit}
          </span>
        )}
      </div>

      {(subvalue || typeof change === 'number') && (
        <div className="flex items-center justify-between text-xs pt-2 border-t border-beige-300/40">
          {subvalue && (
            <span className={theme === 'olive' ? 'text-beige-300/80' : 'text-olive-muted text-[11px]'}>
              {subvalue}
            </span>
          )}
          {typeof change === 'number' && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[11px] font-semibold border ${sentimentClass}`}>
              {isPositive && <TrendingUp className="w-3 h-3" />}
              {isNegative && <TrendingDown className="w-3 h-3" />}
              {isZero && <Minus className="w-3 h-3" />}
              {change > 0 ? `+${change.toFixed(2)}%` : `${change.toFixed(2)}%`}
              <span className="text-[9px] opacity-75">{changeLabel}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
