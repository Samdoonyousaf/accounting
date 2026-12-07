import React from 'react';
import { IMAGES } from '../data/images';
import { ArrowRight, Building2, TrendingUp, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Section01Cover({ onExplore }) {
  return (
    <section className="relative min-h-[calc(100vh-140px)] flex flex-col justify-between bg-midnight text-porcelain overflow-hidden rounded-2xl mx-4 sm:mx-6 md:mx-10 border border-border-subtle/20 shadow-2xl">
      
      {/* Background Twilight Drilling Rig Photography with Smooth Multi-stop Midnight Mask */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={IMAGES.drillingRigTwilight}
          alt="OGDCL Twilight Drilling Operations"
          className="w-full h-full object-cover object-right md:object-center filter brightness-90 contrast-110"
        />
        {/* Seamless multi-stop gradient mask to eliminate any visible blend seam */}
        <div 
          className="absolute inset-0 md:w-[75%]"
          style={{
            background: 'linear-gradient(to right, rgba(35, 52, 73, 0.98) 0%, rgba(35, 52, 73, 0.92) 50%, rgba(35, 52, 73, 0.5) 80%, transparent 100%)'
          }} 
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(23, 35, 50, 0.95) 0%, transparent 40%, rgba(35, 52, 73, 0.6) 100%)'
          }} 
        />
      </div>

      {/* Main Editorial Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-8 md:py-10 flex-1 flex flex-col justify-between">
        
        {/* Top Publication Folio */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-midnight-light/40 pb-4 text-xs font-mono text-sage">
          <div className="flex items-center gap-3">
            <span className="uppercase tracking-widest text-white font-bold bg-midnight-dark px-3 py-1 rounded border border-midnight-light/50 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-petrol animate-pulse" />
              Institutional Financial Research
            </span>
            <span className="text-sage-dark hidden sm:inline">PSX: OGDC • LSE: OGDC (GDS)</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-sage-dark">
            <span className="text-sage">ANNUAL REVIEW FY2025–FY2026</span>
            <span>•</span>
            <span>AUDITED CONSOLIDATED STATEMENTS (AR2026 pp. 308–313)</span>
          </div>
        </div>

        {/* Center Editorial Headline */}
        <div className="my-auto py-8 md:py-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-midnight-light/40 text-sage-light text-xs font-mono font-medium tracking-wider uppercase border border-midnight-light/60">
            <Building2 className="w-3.5 h-3.5 text-amber" />
            <span>74.97% GoP Holding (85.02% Post-8 July 2026) • National Flagship E&P</span>
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-white font-cinzel leading-none mb-4 drop-shadow-lg">
            OGDCL
          </h1>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair italic text-sage font-normal leading-tight mb-5">
            Financial Performance & Structural Analysis
          </h2>

          <p className="text-sm sm:text-base text-sage-light/90 font-light leading-relaxed mb-8 max-w-xl">
            A comprehensive comparative financial research monograph analyzing top-line revenue acceleration, the landmark <strong className="font-semibold text-amber">PKR 50.76 Billion Super Tax Reversal</strong>, sovereign circular debt exposure, and unmatched 82% equity solvency.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExplore}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-petrol text-white hover:bg-petrol-light active:scale-[0.98] transition-all duration-300 font-bold text-xs uppercase tracking-widest shadow-lg shadow-petrol/30 group"
            >
              <span>Explore Research Presentation</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
            </button>

            <span className="text-xs font-mono text-sage-dark hidden sm:inline flex items-center gap-1">
              Press <kbd className="px-2 py-0.5 rounded bg-midnight-light/50 border border-midnight-light text-white text-[10px]">Space</kbd> or <kbd className="px-2 py-0.5 rounded bg-midnight-light/50 border border-midnight-light text-white text-[10px]">Arrow Keys</kbd>
            </span>
          </div>
        </div>

        {/* Bottom Core Metric Ribbon */}
        <div className="pt-6 border-t border-midnight-light/40 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 bg-midnight-dark/60 p-5 rounded-xl backdrop-blur-sm border border-midnight-light/20">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-sage-dark block mb-1">FY2026 Net Revenue</span>
            <span className="text-2xl md:text-3xl font-mono font-bold text-white block">PKR 449.19 B</span>
            <span className="text-xs font-mono text-petrol-light font-semibold inline-flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +11.97% YoY (Gross: 500.10 B)
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-sage-dark block mb-1">FY2026 Net Profit (PAT)</span>
            <span className="text-2xl md:text-3xl font-mono font-bold text-white block">PKR 242.37 B</span>
            <span className="text-xs font-mono text-amber font-semibold inline-flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +42.65% YoY Surge
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-sage-dark block mb-1">Earnings Per Share (EPS)</span>
            <span className="text-2xl md:text-3xl font-mono font-bold text-white block">PKR 56.35</span>
            <span className="text-xs font-mono text-sage-light">vs PKR 39.50 in FY25</span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-sage-dark block mb-1">Shareholders' Equity</span>
            <span className="text-2xl md:text-3xl font-mono font-bold text-white block">PKR 1.52 T</span>
            <span className="text-xs font-mono text-sage-light inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-petrol-light" /> Zero Long-Term Debt
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
