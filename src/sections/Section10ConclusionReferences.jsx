import React from 'react';
import { Download, RotateCcw, CheckCircle2, BookOpen } from 'lucide-react';
import SourceReference from '../components/SourceReference';

export default function Section10ConclusionReferences({ onRestart, onDownloadPdf }) {
  const conclusions = [
    {
      title: '1. Resilient Top-Line Growth',
      text: 'Net revenue increased +11.97% (PKR 401.18B → PKR 449.19B), led by Crude Oil (+17.95% gross) and Natural Gas (+6.98% gross).',
    },
    {
      title: '2. Operational Pressure vs. Tax Catalyst',
      text: 'Operating expenses (+22.88%), exploration (+53.36%), and lower finance income (-33.53%) reduced PBT by 7.23%, but the PKR 50.76B Super Tax reversal (Note 35.1) drove a +42.65% surge in Net Profit to PKR 242.37B.',
    },
    {
      title: '3. Equity Solvency & Zero Bank Debt',
      text: 'Total Assets reached PKR 1,852.83B (+11.98%), funded 82.01% by equity. Total Liabilities (PKR 333.28B, 17.99% of assets) comprise payables, deferred tax, decommissioning, employee benefits, and PKR 2.02B leases—with PKR 0 bank borrowings.',
    },
    {
      title: '4. Primary Risk: Circular Debt Lockup',
      text: 'As at 30 June 2026, Trade Debts stood at PKR 594.85B (PKR 508.17B overdue from SNGPL/SSGCL, Note 21.1), keeping ending trade-debt days (DSO proxy) elevated at 483.4 days (improved from 558.3 days in FY2025).',
    },
  ];

  const references = [
    'OGDCL Annual Report 2026 — Consolidated Financial Statements (pp. 308–313) and Notes 1–51 (pp. 314–399).',
    'OGDCL Annual Report 2025 — Consolidated Financial Statements (pp. 264–269) and Notes 1–49 (pp. 270–355).',
    'Note 15.1 (AR2026 p. 354): Mari Energies Limited (MEL) audited associate summary.',
    'Note 21.1 (AR2026 p. 359) & Note 2.1.2 (p. 315): Overdue trade debts & SECP SRO 25(I)/2026 ECL deferral.',
    'Note 35.1 (AR2026 p. 371): Super Tax reversal (PKR 50.76 Billion) & Note 42 (p. 385): Workforce headcount.',
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-petrol text-white px-2.5 py-0.5 rounded font-bold">
            Presenter 3 • Slide 10
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-midnight mt-1">
            Conclusion &amp; Official References
          </h2>
        </div>
        <div className="no-print flex items-center gap-2">
          {onDownloadPdf && (
            <button
              onClick={onDownloadPdf}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-petrol text-white hover:bg-petrol-light text-xs font-mono font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          )}
          {onRestart && (
            <button
              onClick={onRestart}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-subtle bg-white text-midnight hover:bg-sage-light text-xs font-mono font-bold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Academic Conclusion */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-cinzel text-lg font-bold text-midnight flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-petrol" />
            <span>Executive &amp; Academic Conclusion</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {conclusions.map((c) => (
              <div
                key={c.title}
                className="bg-white border border-border-subtle rounded-xl p-4 shadow-subtle"
              >
                <p className="font-cinzel font-bold text-sm text-midnight">{c.title}</p>
                <p className="text-xs text-ink-primary mt-1.5 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Official References */}
        <div className="lg:col-span-5 bg-white border border-border-subtle rounded-xl p-5 shadow-subtle flex flex-col justify-between">
          <div>
            <h3 className="font-cinzel text-lg font-bold text-midnight flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-petrol" />
              <span>Audited Source References</span>
            </h3>
            <ul className="space-y-2.5 text-xs text-ink-primary list-disc pl-4">
              {references.map((ref) => (
                <li key={ref} className="leading-relaxed">
                  {ref}
                </li>
              ))}
            </ul>
          </div>
          <SourceReference
            citation="100% Verified Consolidated Figures • Zero Unaudited Estimates"
            className="mt-4"
          />
        </div>
      </div>
    </section>
  );
}
