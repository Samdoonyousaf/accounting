import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Minimize2, 
  Menu, 
  X, 
  ArrowRight,
  Layers,
  Download
} from 'lucide-react';

export const SECTIONS = [
  { id: "s01", num: "01", title: "Cinematic Cover", subtitle: "Financial Performance & Structural Review" },
  { id: "s02", num: "02", title: "Company Profile", subtitle: "Strategic Identity & Exploration Architecture" },
  { id: "s03", num: "03", title: "Energy Landscape", subtitle: "E&P Value Chain & Competitor Benchmark" },
  { id: "s04", num: "04", title: "Balance Sheet", subtitle: "Consolidated Financial Position & Capital Structure" },
  { id: "s05", num: "05", title: "Income Statement", subtitle: "Operational Engine & Super Tax Reversal" },
  { id: "s06", num: "06", title: "Changes in Equity", subtitle: "Retained Earnings & Dividend Evolution" },
  { id: "s07", num: "07", title: "Horizontal Analysis", subtitle: "Comparative Movements & YoY Variances" },
  { id: "s08", num: "08", title: "Vertical Analysis", subtitle: "Common-Size Proportions & Asset Composition" },
  { id: "s09", num: "09", title: "Financial Findings", subtitle: "Key Ratios, Circular Debt & Tax Catalyst" },
  { id: "s10", num: "10", title: "Conclusion & References", subtitle: "Executive Assessment & Statutory Citations" },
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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Top Editorial Header Bar in Midnight Navy */}
      <header 
        style={{ backgroundColor: 'rgba(35, 52, 73, 0.96)', borderColor: 'rgba(46, 68, 95, 0.4)' }}
        className="fixed top-0 inset-x-0 z-40 h-14 backdrop-blur-md border-b px-6 md:px-12 flex items-center justify-between text-porcelain"
      >
        
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectSection("s01")}>
          <div 
            style={{ backgroundColor: '#397875' }}
            className="w-7 h-7 rounded text-white flex items-center justify-center font-cinzel font-black text-xs tracking-wider shadow-sm"
          >
            OG
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-white text-sm tracking-tight font-cinzel">OGDCL</span>
            <span className="text-[11px] text-sage-dark font-mono hidden sm:inline">| INSTITUTIONAL RESEARCH FY2025–FY2026</span>
          </div>
        </div>

        {/* Center: Active Section Title */}
        <div className="hidden lg:flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold text-amber-light bg-midnight-dark px-2.5 py-0.5 rounded border border-midnight-light/40">
            SECTION {SECTIONS[activeIndex]?.num}
          </span>
          <span className="text-xs font-semibold text-white uppercase tracking-wider font-cinzel">
            {SECTIONS[activeIndex]?.title}
          </span>
        </div>

        {/* Right: Controls & Index Trigger */}
        <div className="flex items-center gap-2">
          {onDownloadPdf && (
            <button
              onClick={onDownloadPdf}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-sage hover:text-white hover:bg-midnight-light border border-midnight-light/50 transition-colors text-xs font-mono"
              title="Download Whole Presentation as PDF"
            >
              <Download className="w-3.5 h-3.5 text-amber-light" />
              <span className="hidden md:inline">Download PDF</span>
            </button>
          )}

          <button
            onClick={onToggleFullscreen}
            className="p-1.5 rounded text-sage hover:text-white hover:bg-midnight-light transition-colors"
            title={isFullscreen ? "Exit Fullscreen (F)" : "Enter Fullscreen (F)"}
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setDrawerOpen(true)}
            style={{ backgroundColor: '#397875' }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded hover:opacity-90 text-white transition-all text-xs font-semibold shadow-sm ml-1"
          >
            <Menu className="w-3.5 h-3.5" />
            <span>Table of Contents</span>
          </button>
        </div>
      </header>

      {/* Dedicated Integrated Presentation Footer in Midnight Navy */}
      <footer 
        style={{ backgroundColor: 'rgba(35, 52, 73, 0.96)', borderColor: 'rgba(46, 68, 95, 0.4)' }}
        className="fixed bottom-0 inset-x-0 z-40 h-12 backdrop-blur-md border-t px-6 md:px-12 flex items-center justify-between text-xs text-porcelain"
      >
        
        {/* Left: Slide Information */}
        <div className="flex items-center gap-2 font-mono text-sage-dark">
          <span className="font-bold text-white">{SECTIONS[activeIndex]?.num}</span>
          <span>/</span>
          <span>10</span>
          <span className="hidden sm:inline text-sage">• {SECTIONS[activeIndex]?.subtitle}</span>
        </div>

        {/* Center: 10 Segmented Interactive Progress Pills */}
        <div className="flex items-center gap-1.5">
          {SECTIONS.map((sec) => {
            const isActive = sec.id === currentSection;
            return (
              <button
                key={sec.id}
                onClick={() => onSelectSection(sec.id)}
                title={`${sec.num}: ${sec.title}`}
                style={{
                  backgroundColor: isActive ? '#D9A469' : 'rgba(76, 155, 151, 0.35)'
                }}
                className={`transition-all duration-300 rounded-sm h-1.5 ${
                  isActive 
                    ? "w-8 md:w-10 shadow-sm" 
                    : "w-3 md:w-4 hover:opacity-100"
                }`}
              />
            );
          })}
        </div>

        {/* Right: Previous / Next & Keyboard Shortcuts */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-sage-dark hidden md:inline mr-2">
            Keys: <kbd className="px-1 py-0.5 bg-midnight-dark rounded text-[10px] text-sage">←</kbd> <kbd className="px-1 py-0.5 bg-midnight-dark rounded text-[10px] text-sage">→</kbd>
          </span>

          <button
            onClick={onPrev}
            disabled={activeIndex === 0}
            className="p-1 rounded text-sage hover:text-white hover:bg-midnight-light disabled:opacity-20 disabled:hover:bg-transparent transition-colors"
            title="Previous (Left Arrow)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={onNext}
            disabled={activeIndex === SECTIONS.length - 1}
            className="p-1 rounded text-sage hover:text-white hover:bg-midnight-light disabled:opacity-20 disabled:hover:bg-transparent transition-colors"
            title="Next (Right Arrow / Space)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* Slide-out Full Table of Contents Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-midnight-deep/75 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl border-l border-border-subtle flex flex-col p-6 overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-border-subtle mb-4">
              <div>
                <span className="text-xs font-mono text-ink-secondary uppercase tracking-widest font-bold">Research Monograph</span>
                <h3 className="text-lg font-bold text-midnight font-cinzel">Table of Contents</h3>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded hover:bg-sage/40 text-ink-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5 flex-1">
              {SECTIONS.map((sec) => {
                const isActive = sec.id === currentSection;
                return (
                  <button
                    key={sec.id}
                    onClick={() => {
                      onSelectSection(sec.id);
                      setDrawerOpen(false);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-all flex items-start gap-3 ${
                      isActive
                        ? "bg-midnight text-porcelain border-midnight shadow-sm"
                        : "bg-porcelain hover:bg-sage/30 border-border-subtle text-ink-primary"
                    }`}
                  >
                    <span className={`font-mono text-xs font-bold px-1.5 py-0.5 rounded ${
                      isActive ? "bg-petrol text-white" : "bg-white text-ink-secondary border border-border-subtle"
                    }`}>
                      {sec.num}
                    </span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-xs leading-tight uppercase tracking-wider">{sec.title}</h4>
                      <p className={`text-[11px] mt-0.5 line-clamp-1 ${isActive ? "text-sage-light" : "text-ink-secondary"}`}>
                        {sec.subtitle}
                      </p>
                    </div>
                    {isActive && <ArrowRight className="w-3.5 h-3.5 text-amber-light self-center" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-border-subtle text-xs text-ink-secondary flex items-center justify-between font-mono">
              <span>PSX: OGDC • LSE: OGDC</span>
              <span>FY2025 vs FY2026</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
