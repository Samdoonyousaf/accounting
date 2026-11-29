import React from 'react';
import { AlertCircle, CheckCircle2, TrendingUp, Sparkles, AlertTriangle } from 'lucide-react';

export default function FinancialInsight({
  type = "positive", // 'positive', 'warning', 'critical', 'insight'
  title,
  subtitle,
  children,
  source,
  stat,
  statLabel,
}) {
  const configs = {
    positive: {
      border: "border-finance-positive/40",
      bg: "bg-finance-posbg/40",
      icon: CheckCircle2,
      iconColor: "text-finance-positive",
      badge: "Positive Driver",
      badgeClass: "bg-finance-posbg text-finance-positive border-finance-positive/30",
    },
    warning: {
      border: "border-amber-600/40",
      bg: "bg-amber-50/60",
      icon: AlertTriangle,
      iconColor: "text-amber-700",
      badge: "Analytical Note",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
    },
    critical: {
      border: "border-finance-negative/40",
      bg: "bg-finance-negbg/50",
      icon: AlertCircle,
      iconColor: "text-finance-negative",
      badge: "Risk & Exposure",
      badgeClass: "bg-finance-negbg text-finance-negative border-finance-negative/30",
    },
    insight: {
      border: "border-olive-light/40",
      bg: "bg-beige/50",
      icon: Sparkles,
      iconColor: "text-olive-dark",
      badge: "Research Insight",
      badgeClass: "bg-olive text-cream-100 border-olive-light/30",
    }
  };

  const config = configs[type] || configs.insight;
  const IconComponent = config.icon;

  return (
    <div className={`rounded-2xl p-6 border ${config.border} ${config.bg} shadow-card-soft transition-all duration-300 hover:shadow-editorial`}>
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-cream-50/80 shadow-sm">
            <IconComponent className={`w-4 h-4 ${config.iconColor}`} />
          </div>
          <div>
            <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${config.badgeClass}`}>
              {config.badge}
            </span>
            <h4 className="font-bold text-olive-dark text-base md:text-lg mt-1 tracking-tight">{title}</h4>
            {subtitle && <p className="text-xs text-olive-muted">{subtitle}</p>}
          </div>
        </div>

        {stat && (
          <div className="text-right">
            <span className="text-xl md:text-2xl font-mono-num font-bold text-olive-dark block">{stat}</span>
            {statLabel && <span className="text-[10px] font-mono uppercase text-olive-muted">{statLabel}</span>}
          </div>
        )}
      </div>

      <div className="text-xs md:text-sm text-olive leading-relaxed space-y-2 mt-3 pt-3 border-t border-olive-muted/15">
        {children}
      </div>

      {source && (
        <div className="mt-4 pt-2 border-t border-olive-muted/15 flex items-center justify-between text-[11px] text-olive-muted italic">
          <span>Authority Reference:</span>
          <span className="font-medium text-olive">{source}</span>
        </div>
      )}
    </div>
  );
}
