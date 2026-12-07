import React from 'react';
import { IMAGES } from '../data/images';
import { RAW_FINANCIAL_DATA, formatBillion } from '../data/financialData';
import { ArrowRight } from 'lucide-react';
import SourceReference from '../components/SourceReference';

export default function Section01Cover({ onExplore }) {
  const getPnl = (id) => RAW_FINANCIAL_DATA.incomeStatement.find((i) => i.id === id);
  const netRevenue26 = getPnl('rev')?.fy2026;
  const pat26 = getPnl('pat')?.fy2026;
  const totalAssets26 = RAW_FINANCIAL_DATA.balanceSheet.totalAssets.fy2026;

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-6">
      <div className="bg-midnight text-porcelain rounded-2xl overflow-hidden border border-midnight-light/30 shadow-elevated grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-sage pb-4 border-b border-midnight-light/50">
              <span className="bg-petrol text-white font-bold px-2.5 py-0.5 rounded">
                FY2025 – FY2026
              </span>
              <span>PSX: OGDC • LSE: OGDC (GDS)</span>
            </div>

            <h1 className="font-cinzel text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white mt-6 leading-none">
              OGDCL
            </h1>
            <h2 className="font-serif text-xl sm:text-2xl text-sage mt-3 font-normal">
              Oil &amp; Gas Development Company Limited — Consolidated Financial Analysis
            </h2>
            <p className="text-sm text-sage-light/90 mt-4 leading-relaxed max-w-xl">
              An academic financial statement review comparing FY2025 and FY2026 consolidated performance, financial position, horizontal &amp; vertical trends, and key ratios using audited Annual Report disclosures.
            </p>
          </div>

          {/* 3-Presenter Structure Overview */}
          <div className="mt-8 pt-6 border-t border-midnight-light/50">
            <p className="font-mono text-[11px] uppercase tracking-wider text-amber-light mb-3">
              Three-Presenter Structure
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-midnight-dark/70 border border-midnight-light/40 rounded-lg p-3">
                <p className="font-mono text-[10px] text-amber-light uppercase">Presenter 1</p>
                <p className="font-semibold text-white mt-0.5">Company &amp; Performance</p>
                <p className="text-sage-dark text-[11px] mt-1">Intro, Income Statement, PBT &amp; PAT</p>
              </div>
              <div className="bg-midnight-dark/70 border border-midnight-light/40 rounded-lg p-3">
                <p className="font-mono text-[10px] text-amber-light uppercase">Presenter 2</p>
                <p className="font-semibold text-white mt-0.5">Financial Position</p>
                <p className="text-sage-dark text-[11px] mt-1">Balance Sheet, Assets, Equity &amp; Cash</p>
              </div>
              <div className="bg-midnight-dark/70 border border-midnight-light/40 rounded-lg p-3">
                <p className="font-mono text-[10px] text-amber-light uppercase">Presenter 3</p>
                <p className="font-semibold text-white mt-0.5">Analysis &amp; Conclusion</p>
                <p className="text-sage-dark text-[11px] mt-1">Horizontal, Vertical, Ratios &amp; Summary</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onExplore}
              className="no-print inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-petrol text-white hover:bg-petrol-light font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              <span>Start Presentation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="no-print font-mono text-xs text-sage-dark">
              Use Arrow Keys or Spacebar to navigate slides
            </span>
          </div>
        </div>

        {/* Right Visual & Headline Metrics Column */}
        <div className="lg:col-span-5 bg-sage-light text-midnight flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-border-subtle">
          <div className="h-56 lg:h-64 overflow-hidden">
            <img
              src={IMAGES.drillingRigTwilight}
              alt="OGDCL Drilling Operations"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 md:p-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-petrol font-bold">
              Consolidated FY2026 Snapshot
            </p>

            <div className="grid grid-cols-1 gap-3">
              <div className="bg-white rounded-lg p-3.5 border border-border-subtle flex items-baseline justify-between shadow-subtle">
                <div>
                  <p className="text-xs text-ink-secondary">Net Revenue (FY2026)</p>
                  <p className="font-cinzel text-2xl font-bold text-midnight">
                    PKR {formatBillion(netRevenue26)}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-700">
                  +11.97% YoY
                </span>
              </div>

              <div className="bg-white rounded-lg p-3.5 border border-border-subtle flex items-baseline justify-between shadow-subtle">
                <div>
                  <p className="text-xs text-ink-secondary">Profit After Tax (FY2026)</p>
                  <p className="font-cinzel text-2xl font-bold text-midnight">
                    PKR {formatBillion(pat26)}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-700">
                  +42.65% YoY
                </span>
              </div>

              <div className="bg-white rounded-lg p-3.5 border border-border-subtle flex items-baseline justify-between shadow-subtle">
                <div>
                  <p className="text-xs text-ink-secondary">Total Assets (30 June 2026)</p>
                  <p className="font-cinzel text-2xl font-bold text-midnight">
                    PKR {formatBillion(totalAssets26)}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-emerald-700">
                  +11.98% YoY
                </span>
              </div>
            </div>

            <SourceReference citation="OGDCL Consolidated Annual Report FY2026, pp. 308–313" />
          </div>
        </div>
      </div>
    </section>
  );
}
