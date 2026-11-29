import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';

export default function AnimatedMetric({
  label,
  value, // Numeric or formatted string
  numericValue, // Float for count-up if value is formatted string
  prefix = "",
  suffix = "",
  unit = "PKR B",
  change,
  changeLabel = "YoY",
  invertSentiment = false,
  source,
  formula,
  size = "default", // 'large', 'default', 'compact'
  theme = "white", // 'white', 'sage', 'midnight'
  subvalue,
}) {
  const [displayNum, setDisplayNum] = useState(0);

  // Parse target number
  let target = typeof numericValue === 'number' ? numericValue : parseFloat(value);
  if (isNaN(target)) target = 0;

  useEffect(() => {
    let start = 0;
    const duration = 900; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * ease;
      setDisplayNum(current);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setDisplayNum(target);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [target]);

  const isPositive = typeof change === 'number' && change > 0;
  const isNegative = typeof change === 'number' && change < 0;
  const isZero = typeof change === 'number' && change === 0;

  let sentimentClass = "text-ink-secondary bg-sage-light border-border-subtle";
  if (isPositive) {
    sentimentClass = invertSentiment
      ? "text-amber-dark bg-amber-subtle border-amber/30"
      : "text-petrol bg-petrol-subtle border-petrol/30";
  } else if (isNegative) {
    sentimentClass = invertSentiment
      ? "text-petrol bg-petrol-subtle border-petrol/30"
      : "text-amber-dark bg-amber-subtle border-amber/30";
  }

  const containerBg = {
    white: "bg-white border-border-subtle text-ink-primary shadow-subtle hover:shadow-card-hover",
    sage: "bg-sage/40 border-border-subtle text-ink-primary shadow-subtle hover:shadow-card-hover",
    midnight: "bg-midnight text-porcelain border-midnight-light/40 shadow-midnight-glow",
  }[theme];

  // Formatting display
  const formattedValue = typeof numericValue === 'number' || !isNaN(parseFloat(value))
    ? displayNum.toLocaleString('en-US', {
        minimumFractionDigits: target % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      })
    : value;

  return (
    <div 
      style={theme === 'midnight' ? { backgroundColor: '#233449', color: '#F5F6F2' } : theme === 'sage' ? { backgroundColor: 'rgba(220, 231, 225, 0.45)' } : { backgroundColor: '#FFFFFF' }}
      className={`rounded-xl p-5 border transition-all duration-300 hover:-translate-y-0.5 ${containerBg}`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${theme === 'midnight' ? 'text-sage-dark' : 'text-ink-secondary'}`}>
          {label}
        </span>
        {source && (
          <span className="group relative inline-flex items-center text-[10px] text-ink-muted cursor-help">
            <Info className="w-3.5 h-3.5 hover:text-petrol transition-colors" />
            <span className="absolute right-0 top-5 z-30 hidden group-hover:block w-52 p-2.5 text-[11px] rounded-lg bg-midnight-dark text-porcelain shadow-xl border border-midnight-light/30 pointer-events-none">
              Source: {source}
              {formula && (
                <div className="mt-1.5 pt-1.5 border-t border-midnight-light/30 text-[10px] text-sage font-mono">
                  {formula}
                </div>
              )}
            </span>
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-1.5 mb-2">
        {prefix && <span className="text-sm font-mono text-ink-secondary">{prefix}</span>}
        <span className={`font-mono-num font-black tracking-tight ${
          size === 'large' ? 'text-3xl sm:text-4xl' : size === 'compact' ? 'text-xl' : 'text-2xl sm:text-3xl'
        } ${theme === 'midnight' ? 'text-porcelain' : 'text-midnight'}`}>
          {formattedValue}
        </span>
        {unit && (
          <span className={`text-xs font-semibold ${theme === 'midnight' ? 'text-sage' : 'text-petrol'}`}>
            {unit}
          </span>
        )}
        {suffix && <span className="text-xs text-ink-secondary font-mono">{suffix}</span>}
      </div>

      {(subvalue || typeof change === 'number') && (
        <div className="flex items-center justify-between text-xs pt-2.5 border-t border-border-subtle/40">
          {subvalue && (
            <span className={`text-[11px] ${theme === 'midnight' ? 'text-sage-dark' : 'text-ink-secondary'}`}>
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
