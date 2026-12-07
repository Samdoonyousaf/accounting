import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Menu,
  X,
  ArrowRight,
  Download,
} from 'lucide-react';

export const SECTIONS = [
  { id: 's01', num: '01', presenter: 'Overview', title: 'Cover', subtitle: 'OGDCL Financial Analysis (FY2025–FY2026)' },
  { id: 's02', num: '02', presenter: 'Presenter 1', title: 'Company Introduction', subtitle: 'Profile, Business Model, Competitors & Workforce' },
  { id: 's03', num: '03', presenter: 'Presenter 1', title: 'Income Statement', subtitle: 'Consolidated Statement of Profit or Loss' },
  { id: 's04', num: '04', presenter: 'Presenter 1', title: 'Revenue, Expenses & Profit', subtitle: 'PBT, Taxation & Net Profit Comparison' },
  { id: 's05', num: '05', presenter: 'Presenter 2', title: 'Balance Sheet', subtitle: 'Total Assets, Liabilities & Financial Position' },
  { id: 's06', num: '06', presenter: 'Presenter 2', title: 'Retained Earnings & Cash', subtitle: 'Unappropriated Profit & Cash Flow Summary' },
  { id: 's07', num: '07', presenter: 'Presenter 3', title: 'Horizontal Analysis', subtitle: 'Year-over-Year Changes & Percentage Variances' },
  { id: 's08', num: '08', presenter: 'Presenter 3', title: 'Vertical Analysis', subtitle: 'Common-Size Income Statement & Balance Sheet' },
  { id: 's09', num: '09', presenter: 'Presenter 3', title: 'Key Ratios & Comparison', subtitle: 'Core Financial Ratios & YoY Drivers' },
  { id: 's10', num: '10', presenter: 'Presenter 3', title: 'Conclusion & References', subtitle: 'Academic Summary & Official Citations' },
  { id: 's11', num: '11', presenter: 'Closing', title: 'Thank You', subtitle: 'Questions & Discussion' },
];

export default function Navigation({
  currentSection,
  onSelectSection,
  onPrev,
  onNext,
  isFullscreen,
  onToggleFullscreen,
  onDownloadPdf,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const activeIndex = SECTIONS.findIndex((s) => s.id === currentSection);
  const active = SECTIONS[activeIndex] || SECTIONS[0];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Top Editorial Header Bar in Deep Olive */}
      <header className="no-print fixed top-0 inset-x-0 z-40 h-14 bg-olive border-b border-olive-dark px-6 md:px-12 flex items-center justify-between text-cream">
        {/* Left: Brand Identity */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => onSelectSection('s01')}
        >
          <div className="w-7 h-7 rounded bg-cream text-olive flex items-center justify-center font-serif font-black text-xs tracking-wider">
            OG
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-cream text-sm tracking-tight font-serif">OGDCL</span>
            <span className="text-[11px] text-beige font-mono hidden sm:inline">
              | FINANCIAL ANALYSIS FY2025–FY2026
            </span>
          </div>
        </div>

        {/* Center: Active Slide & Presenter Badge */}
        <div className="hidden lg:flex items-center gap-2.5">
          <span className="font-mono text-[11px] font-bold text-olive bg-beige px-2.5 py-0.5 rounded">
            {active.presenter}
          </span>
          <span className="font-mono text-xs text-beige">
            {active.num} / {SECTIONS.length}
          </span>
          <span className="text-xs font-semibold text-cream uppercase tracking-wider font-serif">
            {active.title}
          </span>
        </div>

        {/* Right: Controls & Index Trigger */}
        <div className="flex items-center gap-2">
          {onDownloadPdf && (
            <button
              onClick={onDownloadPdf}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-cream hover:bg-olive-dark border border-olive-muted/50 transition-colors text-xs font-mono"
              title="Download Whole Presentation as PDF"
            >
              <Download className="w-3.5 h-3.5 text-beige" />
              <span className="hidden md:inline">Download PDF</span>
            </button>
          )}

          <button
            onClick={onToggleFullscreen}
            className="p-1.5 rounded text-beige hover:text-cream hover:bg-olive-dark transition-colors"
            title={isFullscreen ? 'Exit Fullscreen (F)' : 'Enter Fullscreen (F)'}
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-cream text-olive hover:bg-beige transition-colors text-xs font-mono font-bold"
          >
            <Menu className="w-3.5 h-3.5" />
            <span>Slides</span>
          </button>
        </div>
      </header>

      {/* Slide Navigation Footer Bar */}
      <footer className="no-print fixed bottom-0 inset-x-0 z-40 h-14 bg-cream/95 backdrop-blur-sm border-t border-beige-300 px-6 md:px-12 flex items-center justify-between text-olive">
        {/* Slide Progress Dots */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-[55%]">
          {SECTIONS.map((s) => {
            const isActive = s.id === currentSection;
            return (
              <button
                key={s.id}
                onClick={() => onSelectSection(s.id)}
                title={`${s.num}. ${s.title} (${s.presenter})`}
                className={`h-2 rounded-full transition-all ${
                  isActive ? 'w-7 bg-olive' : 'w-2 bg-beige-300 hover:bg-olive-muted'
                }`}
              />
            );
          })}
        </div>

        {/* Prev / Next Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline font-mono text-xs text-olive-muted mr-2">
            Slide {activeIndex + 1} of {SECTIONS.length}
          </span>
          <button
            onClick={onPrev}
            disabled={activeIndex === 0}
            className="flex items-center gap-1 px-3 py-1.5 rounded border border-beige-300 text-xs font-semibold text-olive hover:bg-beige disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>
          <button
            onClick={onNext}
            disabled={activeIndex === SECTIONS.length - 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded bg-olive text-cream text-xs font-semibold hover:bg-olive-dark disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* Slide Directory Drawer */}
      {drawerOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-olive-dark/40 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-md bg-cream border-l border-beige-300 h-full overflow-y-auto p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-beige-300">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-olive-muted">
                    Presentation Directory
                  </p>
                  <h2 className="font-serif text-xl font-bold text-olive">
                    OGDCL FY2025–FY2026
                  </h2>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 rounded hover:bg-beige text-olive"
                  aria-label="Close directory"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-1.5">
                {SECTIONS.map((s) => {
                  const isActive = s.id === currentSection;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        onSelectSection(s.id);
                        setDrawerOpen(false);
                      }}
                      className={`w-full text-left p-3 rounded-lg border transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-olive text-cream border-olive'
                          : 'bg-beige/40 text-olive border-beige-300 hover:bg-beige'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold opacity-75">{s.num}</span>
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                              isActive ? 'bg-cream text-olive' : 'bg-beige text-olive-muted'
                            }`}
                          >
                            {s.presenter}
                          </span>
                        </div>
                        <p className="font-serif font-bold text-sm mt-1">{s.title}</p>
                        <p
                          className={`text-xs ${
                            isActive ? 'text-beige' : 'text-olive-muted'
                          }`}
                        >
                          {s.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-beige-300 text-xs text-olive-muted font-mono">
              Consolidated Financial Statements • Units: PKR &apos;000 / Billion
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
