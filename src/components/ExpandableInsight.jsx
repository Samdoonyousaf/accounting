import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function ExpandableInsight({
  type = "positive", // 'positive', 'warning', 'critical', 'insight'
  title,
  subtitle,
  summary,
  detailedContent,
  stat,
  statLabel,
  source,
  defaultOpen = false,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const configs = {
    positive: {
      border: "border-petrol/30 hover:border-petrol/60",
      bg: "bg-white",
      icon: CheckCircle2,
      iconColor: "text-petrol",
      badge: "Performance Driver",
      badgeClass: "bg-petrol-subtle text-petrol-dark border-petrol/30",
    },
    warning: {
      border: "border-amber/40 hover:border-amber/70",
      bg: "bg-white",
      icon: AlertTriangle,
      iconColor: "text-amber-dark",
      badge: "Analytical Note",
      badgeClass: "bg-amber-subtle text-amber-dark border-amber/30",
    },
    critical: {
      border: "border-amber-dark/40 hover:border-amber-dark/70",
      bg: "bg-white",
      icon: AlertTriangle,
      iconColor: "text-amber-dark",
      badge: "Sovereign Risk",
      badgeClass: "bg-amber-subtle text-amber-dark border-amber/40",
    },
    insight: {
      border: "border-border-subtle hover:border-petrol/40",
      bg: "bg-white",
      icon: Sparkles,
      iconColor: "text-midnight",
      badge: "Research Insight",
      badgeClass: "bg-sage/40 text-midnight border-border-subtle",
    }
  };

  const config = configs[type] || configs.insight;
  const IconComponent = config.icon;

  return (
    <div className={`rounded-xl border ${config.border} ${config.bg} shadow-subtle transition-all duration-300 overflow-hidden`}>
      {/* Header bar */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 md:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none hover:bg-porcelain/50 transition-colors"
      >
        <div className="flex items-start gap-3.5">
          <div className="p-2 rounded-lg bg-porcelain border border-border-subtle text-midnight shrink-0 mt-0.5">
            <IconComponent className={`w-4 h-4 ${config.iconColor}`} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${config.badgeClass}`}>
                {config.badge}
              </span>
            </div>
            <h4 className="font-bold text-midnight text-base md:text-lg font-cinzel tracking-tight">{title}</h4>
            {subtitle && <p className="text-xs text-ink-secondary mt-0.5">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-5">
          {stat && (
            <div className="text-right">
              <span className="text-xl md:text-2xl font-mono-num font-black text-midnight block">{stat}</span>
              {statLabel && <span className="text-[10px] font-mono uppercase text-ink-secondary">{statLabel}</span>}
            </div>
          )}
          <div className={`p-1.5 rounded-full border border-border-subtle text-ink-secondary transition-transform duration-300 ${isOpen ? 'rotate-180 bg-sage/30' : 'bg-porcelain'}`}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Summary paragraph */}
      {summary && (
        <div className="px-5 md:px-6 pb-4 text-xs sm:text-sm text-ink-primary font-light leading-relaxed">
          {summary}
        </div>
      )}

      {/* Expanded Details */}
      <AnimatePresence>
        {isOpen && detailedContent && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-porcelain/40 px-5 md:px-6 py-4 text-xs sm:text-sm text-ink-primary leading-relaxed space-y-3"
          >
            {detailedContent}

            {source && (
              <div className="pt-3 border-t border-border-subtle/40 flex items-center justify-between text-[11px] text-ink-secondary italic">
                <span>Authority Reference:</span>
                <span className="font-medium text-midnight">{source}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
