import React, { useState } from 'react';
import { IMAGES } from '../data/images';
import TiltCard from '../components/TiltCard';
import InteractiveImage from '../components/InteractiveImage';
import { 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen, 
  RotateCcw,
  FileCheck2,
  Download
} from 'lucide-react';

export default function Section10ConclusionReferences({ onRestart, onDownloadPdf, printAllTabs = false }) {
  const [activeTab, setActiveTab] = useState("findings"); // 'findings', 'strengths_risks', 'references'

  const references = [
    {
      title: "OGDCL Consolidated Annual Report 2026",
      sourceType: "Primary Statutory Source",
      period: "Year ended 30 June 2026 (Authorized 04 Sep 2026)",
      auditors: "A.F. Ferguson & Co., Chartered Accountants (24 Sep 2026)",
      keyPages: "Consolidated Report: pp. 303–399 (Statements pp. 308–313; Notes 1–51 pp. 314–399); Profile & Analysis: pp. 6–9, 80–85, 110–115, 404–405",
      notesCited: "Notes 1, 2.1.2, 4, 9, 10, 15, 16, 19, 21, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 38.2, 39, 43, 47, 48, 49",
    },
    {
      title: "OGDCL Consolidated Annual Report 2025",
      sourceType: "Primary Comparative Statutory Source",
      period: "Year ended 30 June 2025",
      auditors: "A.F. Ferguson & Co., Chartered Accountants (05 Oct 2025)",
      keyPages: "Consolidated Report: pp. 259–355 (Statements pp. 264–269; Notes 1–49 pp. 270–355)",
      notesCited: "Cross-check of FY2025 comparative consolidated BS, P&L, SOCIE, Cash Flows & FY2024 opening balances (comparative FY24 marked unaudited on p. 263)",
    },
    {
      title: "Federal Constitutional Court (FCC) Super Tax Decision",
      sourceType: "Judicial Authority (Disclosed in Note 35.1)",
      period: "Short Order: 27 Jan 2026 • Detailed Order: 29 Apr 2026",
      auditors: "Disclosed in AR2026 Note 35.1 (p. 370)",
      keyPages: "Petitions challenging Sections 4B & 4C of Income Tax Ordinance, 2001",
      notesCited: "Fifth Schedule Rules 4AA & 4B and PCA rate caps; resulted in PKR 50,761,609k prior-year Super Tax reversal",
    },
    {
      title: "SECP IFRS 9 Circular Debt Exemption Directives",
      sourceType: "Regulatory Directive (Disclosed in Note 2.1.2)",
      period: "S.R.O. 985(I)/2019 (02 Sep 2019) & S.R.O. 25(I)/2026 (06 Jan 2026)",
      auditors: "Securities & Exchange Commission of Pakistan",
      keyPages: "Disclosed in AR2026 Note 2.1.2 (pp. 314–315) & AR2025 Note 2.1.2 (pp. 270–271)",
      notesCited: "Deferred ECL under IFRS 9 until 31 Dec 2026 on Rs 591,866M trade debts & Rs 101,013M lease receivables",
    },
    {
      title: "Mari Energies Limited (MEL) Summarized Audited Accounts",
      sourceType: "Associate Financial Disclosure (Note 15.1)",
      period: "Year ended 30 June 2026",
      auditors: "Audited associate figures per OGDCL Note 15.1 (p. 354)",
      keyPages: "AR2026 Note 15.1 (pp. 352–354)",
      notesCited: "20% equity stake: carrying value PKR 64.71B (market value PKR 161.91B); MEL profit PKR 86.88B; OGDCL share PKR 17.38B",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 10 / 10 • Executive Synthesis
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            The Financial Picture
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Comprehensive executive summary, balanced assessment of strengths and sovereign exposures, and verified annual report citations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 no-print">
          {onDownloadPdf && (
            <button
              onClick={onDownloadPdf}
              style={{ backgroundColor: '#233449', color: '#F5F6F2' }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl hover:opacity-90 text-xs font-bold transition-all shadow-md active:scale-95 border border-midnight-light/40"
            >
              <Download className="w-3.5 h-3.5 text-amber-light" />
              <span>Download Full Presentation (PDF)</span>
            </button>
          )}
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-petrol hover:bg-petrol-light text-white text-xs font-bold transition-all shadow-md active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart Presentation</span>
          </button>
        </div>
      </div>

      {/* Navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-3 no-print">
        {[
          { id: "findings", label: "Executive Findings (5 Pillars)" },
          { id: "strengths_risks", label: "Strategic Strengths & Risks" },
          { id: "references", label: "Audit Trail & Verified Citations" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={activeTab === tab.id ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === tab.id
                ? "shadow-sm"
                : "text-ink-secondary hover:text-midnight hover:bg-sage/20"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 5 Executive Pillars */}
      {(printAllTabs || activeTab === "findings") && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <TiltCard
              title="Net Revenue Growth Across Products"
              subtitle="+11.97% YoY (Gross +11.10%)"
              tag="Finding 01"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                Net revenue expanded to <strong>PKR 449.19 Billion</strong> (Gross revenue PKR 500.10B less Rs 50.90B levies, Note 28 p. 364), driven by higher crude oil (+6%), gas (+2%), and LPG (+5%) quantities sold alongside +22.14% ARL crude offtake.
              </p>
            </TiltCard>

            <TiltCard
              title="Super Tax Reversal Drives Record PAT"
              subtitle="+42.65% PAT vs −7.23% PBT"
              tag="Finding 02"
              tagColor="petrol"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                Consolidated PAT surged to <strong>PKR 242.37 Billion</strong> (EPS Rs 56.35). While PBT fell −7.23% (PKR 259.13B) on higher OPEX & drilling costs, Note 35.1 reversed <strong>PKR 50.76 Billion</strong> of prior-year Super Tax per the FCC ruling.
              </p>
            </TiltCard>

            <TiltCard
              title="Zero Bank-Debt Capital Structure"
              subtitle="82.01% Equity Solvency"
              tag="Finding 03"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                OGDCL carries <strong>zero bank debt</strong> (only PKR 2.02B joint-operation lease liability, Note 9). Equity represents <strong>82.01% of total assets</strong> (PKR 1,519.55B), underpinned by PKR 1,441.24B in unappropriated profit.
              </p>
            </TiltCard>

            <TiltCard
              title="Circular Debt Working Capital Lockup"
              subtitle="PKR 508.17B Overdue (−7.60% YoY)"
              tag="Finding 04"
              tagColor="amber"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                <strong>PKR 508.17 Billion (85.43%)</strong> of trade debts is overdue (SNGPL 251.44B, SSGCL 241.47B, refineries/power 15.27B; Note 21.1). DSO stands at 483.4 days, with IFRS 9 ECL deferred by SECP SRO 25(I)/2026 until 31 Dec 2026.
              </p>
            </TiltCard>

            <TiltCard
              title="Liquidity Cushion & Associate Income"
              subtitle="PKR 332.07B Liquid Buffer"
              tag="Finding 05"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                After PHL settled Rs 92.72B TFC mark-up in cash, OGDCL holds <strong>PKR 332.07B</strong> in bank TDRs, NIT/mutual funds, and cash (Notes 26–27). Associates netted <strong>PKR 16.59B</strong> profit (MEL +17.38B; MEL book value 64.71B, total associates 178.82B).
              </p>
            </TiltCard>

            <div style={{ backgroundColor: '#233449', color: '#F5F6F2' }} className="p-6 rounded-xl shadow-midnight-glow space-y-3 flex flex-col justify-between border border-midnight-light/40">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-light">Final Assessment</span>
                <h4 className="text-lg font-bold font-cinzel text-white mt-1">Institutional Conclusion</h4>
                <p className="text-xs text-sage-light leading-relaxed mt-2">
                  OGDCL exhibits exceptional balance sheet solvency, strong operating cash recovery (PKR 160.55B in FY26 vs 40.83B in FY25), and self-funded capex, though headline PAT growth outpaced core pre-tax earnings due to judicial tax relief and working capital remains tied to sovereign gas sector reforms.
                </p>
              </div>
              <div className="pt-3 border-t border-midnight-light/30 text-[11px] text-sage font-mono">
                Audited Consolidated Review FY2025–FY2026 Complete
              </div>
            </div>

          </div>

          <InteractiveImage
            src={IMAGES.upstreamPanorama}
            alt="OGDCL Upstream Processing Operations"
            caption="OGDCL Hydrocarbon Extraction & Refining Facilities"
            location="Indus Basin & Potohar Concessions"
            category="Strategic Sovereign Energy Asset"
            aspectRatio="aspect-[21/9]"
            attribution="OGDCL Annual Report Photography"
          />
        </div>
      )}

      {/* TAB 2: Strategic Strengths & Risks */}
      {(printAllTabs || activeTab === "strengths_risks") && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-6 md:p-8 rounded-xl bg-white border border-border-subtle shadow-subtle space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border-subtle">
              <CheckCircle2 className="w-5 h-5 text-petrol" />
              <h3 className="text-lg font-bold text-midnight font-cinzel">Institutional Strengths</h3>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">Dominant Reserves & National Output (pp. 8, 112):</strong>
                <p className="text-ink-secondary">Produces 51% of Pakistan's crude oil, 28% of natural gas, and 33% of LPG; holds 53% of national oil reserves, 31% of gas reserves, and 82 exploration licenses (102,787 sq. km operated).</p>
              </div>

              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">Debt-Free, Self-Funded Capex (pp. 308, 313):</strong>
                <p className="text-ink-secondary">Zero bank borrowings; self-funded PKR 108.20B in FY26 capital expenditure and PKR 32.83B in associate equity injections from internal liquidity and operating cash flow.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">Operating Cash Flow & Dividend Recovery (pp. 312–313):</strong>
                <p className="text-ink-secondary">Operating cash flow jumped nearly 4x to PKR 160.55B (vs 40.83B in FY25), aided by PHL TFC settlement and lower cash tax outflows. Declared Rs 17.00/sh for FY26 (Rs 16.00/sh or PKR 68.81B recognized in SOCIE).</p>
              </div>

              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">Strategic Associates Portfolio (Note 15, pp. 352–355):</strong>
                <p className="text-ink-secondary">Total associate book value stands at PKR 178.82B: 20% stake in Mari Energies carries book value PKR 64.71B (market value PKR 161.91B) and earned Rs 17.38B profit share, alongside Reko Diq (PMPL, 90.69B) and Abu Dhabi Block 5 (PIOL, 23.42B).</p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 rounded-xl bg-white border border-border-subtle shadow-subtle space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border-subtle">
              <AlertTriangle className="w-5 h-5 text-amber-dark" />
              <h3 className="text-lg font-bold text-midnight font-cinzel">Structural Risks & Vulnerabilities</h3>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">Systemic Circular Debt Lockup (Note 21.1, p. 359):</strong>
                <p className="text-ink-secondary">PKR 508.17B in overdue trade debts (plus PKR 7.21B overdue lease receivables) ties up working capital at 483.4 days DSO, leaving cash collection reliant on GoP energy-sector settlements.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">IFRS 9 ECL Waiver Sunset (Note 2.1.2, p. 315):</strong>
                <p className="text-ink-secondary">SECP's SRO 25(I)/2026 deferral expires for years ending after 31 December 2026. Unless extended or circular debt is settled, applying IFRS 9 ECL to Rs 692.88B of exempt receivables could materially impact earnings.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">Operating Cost Inflation & Exploration Risk (pp. 367–368):</strong>
                <p className="text-ink-secondary">Operating expenses grew +22.88% (driven by salaries/pension charges) while exploration expenses jumped +53.36% with PKR 6.16B dry well write-offs; security constraints also delayed seismic surveys in several blocks (p. 114).</p>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">Non-Recurring Tax Reversal Base & Reko Diq Slowdown:</strong>
                <p className="text-ink-secondary">FY26 PAT growth (+42.65%) was amplified by a one-time PKR 50.76B Super Tax reversal while PBT fell −7.23%. Additionally, Barrick Mining announced a project review & development slowdown at Reko Diq in April 2026 (Note 15.3, p. 356).</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: Audit Trail & Verified Citations */}
      {(printAllTabs || activeTab === "references") && (
        <div className="space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-petrol" />
              <h3 className="text-lg md:text-xl font-bold text-midnight font-cinzel">Authoritative Statutory Citations & Audit Reconciliation</h3>
            </div>

            <div className="space-y-4">
              {references.map((ref, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-sage/10 border border-border-subtle text-xs space-y-1.5 hover:border-petrol/30 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="font-bold text-midnight text-sm">{ref.title}</h5>
                    <span className="font-mono text-[10px] bg-white text-petrol px-2.5 py-0.5 rounded border border-border-subtle font-semibold">
                      {ref.sourceType}
                    </span>
                  </div>
                  <div className="text-ink-secondary flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
                    <span><strong>Period:</strong> {ref.period}</span>
                    <span><strong>Authority / Audit:</strong> {ref.auditors}</span>
                  </div>
                  <div className="text-ink-secondary font-mono text-[11px]">
                    <span><strong>Printed Pages:</strong> {ref.keyPages}</span>
                  </div>
                  <p className="text-ink-primary text-[11px] pt-1.5 border-t border-border-subtle">
                    <strong>Disclosures & Notes:</strong> {ref.notesCited}
                  </p>
                </div>
              ))}
            </div>

            {/* Reporting Basis & Consistency Verification Box */}
            <div className="mt-6 p-5 rounded-xl bg-petrol-subtle/40 border border-petrol/20 text-xs text-ink-secondary leading-relaxed space-y-2">
              <div className="flex items-center gap-2 text-midnight font-bold font-cinzel text-sm">
                <FileCheck2 className="w-4 h-4 text-petrol" />
                <span>Consolidated Reporting Basis & Year-to-Year Consistency Audit</span>
              </div>
              <p>
                <strong>1. Consolidated vs. Unconsolidated Basis:</strong> This presentation uses <strong>Audited Consolidated Financial Statements</strong> consistently throughout (`AR2026 pp. 308–313` & `AR2025 pp. 264–269`). Unconsolidated parent-only statements (`AR2026 pp. 210–215`) exclude wholly owned subsidiary OREL's administrative expenses (`PKR 1,765k` in FY26; `PKR 1,100k` in FY25), resulting in slightly different parent-only G&A, PBT, and PAT (`242,373,646k` vs Consolidated `242,371,881k`).
              </p>
              <p>
                <strong>2. FY2025 Comparative Verification & Reclassifications:</strong> Cross-checking AR2026 comparative FY2025 figures against AR2025 consolidated statements confirms <strong>100% numerical identity</strong> across Revenue (`401,177,969k`), PBT (`279,313,761k`), PAT (`169,902,514k`), Total Assets (`1,654,605,970k`), and Total Equity (`1,348,236,596k`). Only presentation reclassifications occurred in AR2026: <em>"Sales – net"</em> was titled <em>"Revenue from contracts with customers"</em>; an IFRIC 21 line <em>"Final taxes - levies"</em> was introduced above PBT (FY25: nil; FY26: `21,634k`); and Long-term investments were separated into Notes 15 & 16.
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
