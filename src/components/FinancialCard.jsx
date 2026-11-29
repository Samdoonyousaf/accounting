import React from 'react';

export default function FinancialCard({
  title,
  subtitle,
  tag,
  children,
  className = "",
  theme = "beige", // 'cream', 'beige', 'olive'
}) {
  const themes = {
    cream: "bg-cream-100/95 border-beige-300 text-olive shadow-card-soft",
    beige: "bg-beige/70 border-olive-muted/30 text-olive-dark shadow-card-soft hover:bg-beige/85",
    olive: "bg-olive-dark border-olive-light/30 text-cream-100 shadow-editorial-lg",
  };

  return (
    <div className={`rounded-2xl p-6 border transition-all duration-300 ${themes[theme]} ${className}`}>
      {(title || tag) && (
        <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b border-current/10">
          <div>
            {title && <h4 className={`text-base md:text-lg font-bold tracking-tight ${theme === 'olive' ? 'text-cream-100' : 'text-olive-dark'}`}>{title}</h4>}
            {subtitle && <p className={`text-xs mt-0.5 ${theme === 'olive' ? 'text-beige-300' : 'text-olive-muted'}`}>{subtitle}</p>}
          </div>
          {tag && (
            <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded-full font-bold tracking-wider ${
              theme === 'olive' ? 'bg-olive text-beige-200 border border-olive-light/40' : 'bg-cream-50 text-olive border border-beige-300'
            }`}>
              {tag}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
