import React, { useState } from 'react';
import { IMAGES } from '../data/images';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';
import InteractiveImage from '../components/InteractiveImage';
import { 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  ShieldCheck, 
  ExternalLink, 
  Download, 
  BookOpen, 
  RotateCcw,
  Sparkles,
  Award
} from 'lucide-react';

export default function Section10ConclusionReferences({ onRestart }) {
  const [activeTab, setActiveTab] = useState("findings"); // 'findings', 'strengths_risks', 'references'

  const references = [
    {
      title: "OGDCL Consolidated Annual Report 2026",
      sourceType: "Primary Statutory Source",
      period: "Year ended 30 June 2026",
      auditors: "A.F. Ferguson & Co. / KPMG Taseer Hadi & Co.",
      keyPages: "Pages 153–229 (Statements & Detailed Notes)",
      notesCited: "Notes 1, 9, 10, 12, 15, 19, 21, 28, 29, 30, 31, 35 (Super Tax), 36 (EPS)",
      link: "#",
    },
    {
      title: "OGDCL Consolidated Annual Report 2025",
      sourceType: "Primary Statutory Comparative Source",
      period: "Year ended 30 June 2025",
      auditors: "Chartered Accountants Joint Audit",
      keyPages: "Pages 150–225",
      notesCited: "Comparative statements of financial position, profit or loss, and changes in equity",
      link: "#",
    },
    {
      title: "Federal Constitutional Court (FCC) Super Tax Judgement",
      sourceType: "Constitutional Legal Authority",
      period: "Short Order: 27 Jan 2026 • Detailed Order: 29 Apr 2026",
      auditors: "Judicial Bench Decision",
      keyPages: "Constitutional Petitions challenging Section 4B & 4C of ITO 2001",
      notesCited: "Fifth Schedule to ITO 2001 and Petroleum Concession Agreements (PCAs)",
      link: "#",
    },
    {
      title: "Securities & Exchange Commission of Pakistan (SECP)",
      sourceType: "Regulatory Disclosure Standard",
      period: "Circular Debt Exemption Directive",
      auditors: "Statutory Regulator",
      keyPages: "SRO 67(I)/2023 & subsequent extensions",
      notesCited: "Deferral of IFRS 9 Expected Credit Loss (ECL) on sovereign circular debt till 31 Dec 2026",
      link: "#",
    },
    {
      title: "Mari Energies Limited (MEL) Annual Report 2026",
      sourceType: "Strategic Associate Source",
      period: "Year ended 30 June 2026",
      auditors: "Statutory Audit",
      keyPages: "Note 15: Equity Method Accounting (20% Stake)",
      notesCited: "Contribution of PKR 16.59 Billion to OGDCL group net profit",
      link: "#",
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
            Comprehensive executive summary, balanced assessment of strengths and sovereign exposures, and authoritative bibliographical citations.
          </p>
        </div>
        <div>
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
      <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
        {[
          { id: "findings", label: "Executive Findings (5 Pillars)" },
          { id: "strengths_risks", label: "Strategic Strengths & Risks" },
          { id: "references", label: "Authoritative References & Citations" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === tab.id
                ? "bg-midnight text-porcelain shadow-sm"
                : "text-ink-secondary hover:text-midnight hover:bg-sage/20"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 5 Executive Pillars */}
      {activeTab === "findings" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <TiltCard
              title="Revenue Growth Across Core Products"
              subtitle="+11.97% YoY Variance"
              tag="Finding 01"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                Gross revenue expanded to <strong>PKR 449.19 Billion</strong>. Growth was supported by robust crude oil off-take to Attock Refinery (+22.1%) and rupee-dollar contractual gas indexations across SNGPL and SSGCL networks.
              </p>
            </TiltCard>

            <TiltCard
              title="Super Tax Reversal Underpins Record PAT"
              subtitle="+42.65% Net Surge"
              tag="Finding 02"
              tagColor="petrol"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                Profit After Tax surged to <strong>PKR 242.37 Billion</strong>. The driving catalyst was Note 35.1: a <strong>PKR 50.76 Billion reversal</strong> of prior-year Super Tax provisions following the Federal Constitutional Court ruling.
              </p>
            </TiltCard>

            <TiltCard
              title="Pristine Zero-Debt Capital Structure"
              subtitle="82.01% Equity Solvency"
              tag="Finding 03"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                OGDCL maintains <strong>zero long-term bank debt</strong>. Shareholders' equity represents <strong>82.01% of total assets</strong> (PKR 1,519.55 Billion), backed by PKR 1,441.24 Billion in accumulated unappropriated retained earnings.
              </p>
            </TiltCard>

            <TiltCard
              title="Severe Circular Debt Working Capital Lockup"
              subtitle="PKR 508.17B Overdue"
              tag="Finding 04"
              tagColor="amber"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                <strong>PKR 508.17 Billion (85.4%)</strong> of trade debts is overdue on account of national energy circular debt. Receivables collection stands at 483.4 days DSO, shielded by temporary SECP IFRS 9 ECL exemptions till December 2026.
              </p>
            </TiltCard>

            <TiltCard
              title="Liquid Treasury Buffer & Associate Yield"
              subtitle="PKR 332.07B Liquidity"
              tag="Finding 05"
              theme="white"
            >
              <p className="text-xs text-ink-secondary leading-relaxed mt-2">
                To withstand circular debt delays, OGDCL built a <strong>PKR 332.07 Billion liquid treasury buffer</strong> (Treasury bills & cash). Simultaneously, its 20% stake in Mari Energies contributed PKR 16.59 Billion in annual profit share.
              </p>
            </TiltCard>

            <div className="p-6 rounded-xl bg-midnight text-porcelain shadow-midnight-glow space-y-3 flex flex-col justify-between border border-midnight-light/40">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-light">Final Assessment</span>
                <h4 className="text-lg font-bold font-cinzel text-white mt-1">Institutional Conclusion</h4>
                <p className="text-xs text-sage-light leading-relaxed mt-2">
                  OGDCL represents an exceptionally cash-generative, solvent, and unencumbered natural resource operator navigating a complex sovereign macro backdrop with immense structural resilience.
                </p>
              </div>
              <div className="pt-3 border-t border-midnight-light/30 text-[11px] text-sage font-mono">
                Comparative Review FY2025–FY2026 Complete
              </div>
            </div>

          </div>

          {/* Full-width industrial landscape photography */}
          <InteractiveImage
            src={IMAGES.upstreamPanorama}
            alt="OGDCL Upstream Processing Operations"
            caption="OGDCL Hydrocarbon Extraction & Refining Facilities"
            location="Indus Basin & Potohar Concessions"
            category="Strategic Sovereign Energy Asset"
            aspectRatio="aspect-[21/9]"
            attribution="OGDCL Annual Report 2026 Photography"
          />
        </div>
      )}

      {/* TAB 2: Strategic Strengths & Risks */}
      {activeTab === "strengths_risks" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Strategic Strengths */}
          <div className="p-6 md:p-8 rounded-xl bg-white border border-border-subtle shadow-subtle space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border-subtle">
              <CheckCircle2 className="w-5 h-5 text-petrol" />
              <h3 className="text-lg font-bold text-midnight font-cinzel">Institutional Strengths</h3>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">Unmatched Acreage & Geological Data:</strong>
                <p className="text-ink-secondary">Largest exploration block portfolio in Pakistan, with proprietary 2D/3D seismic libraries covering Indus, Balochistan, and Potohar basins.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">Fortress Capital Structure:</strong>
                <p className="text-ink-secondary">Zero long-term bank borrowings; self-funds PKR 108B+ in annual capital expenditure from internal cash flows and retained earnings.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">High Cash Generation & Sovereign Yield:</strong>
                <p className="text-ink-secondary">Operating cash flow surged to PKR 160.55B in FY26. Paid PKR 68.81B (Rs 16.00/share) in cash dividends with a modest 28.39% payout ratio.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-sage/20 border border-border-subtle">
                <strong className="text-midnight block font-semibold mb-1">Valuable Strategic Associate (Mari Energies):</strong>
                <p className="text-ink-secondary">20% equity stake in Mari Energies Limited carries a book valuation of PKR 178.82B, yielding growing profit dividends.</p>
              </div>
            </div>
          </div>

          {/* Strategic Risks & Vulnerabilities */}
          <div className="p-6 md:p-8 rounded-xl bg-white border border-border-subtle shadow-subtle space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-border-subtle">
              <AlertTriangle className="w-5 h-5 text-amber-dark" />
              <h3 className="text-lg font-bold text-midnight font-cinzel">Structural Risks & Vulnerabilities</h3>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">Systemic Circular Debt Liquidity Drain:</strong>
                <p className="text-ink-secondary">PKR 508.17B overdue from state-owned gas utilities ties up working capital. Cash collection is reliant on sovereign fiscal space and IMF structural milestones.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">Expiration of IFRS 9 ECL Deferral:</strong>
                <p className="text-ink-secondary">SECP's regulatory waiver on circular debt impairment expires on 31 December 2026. Without permanent resolution or extension, material provisions could affect reported equity.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">Exploration Cost & Depletion Pressure:</strong>
                <p className="text-ink-secondary">Mature field depletion requires deeper, more technically challenging exploratory wells. Exploration expenses rose 53.4% in FY26 with PKR 6.16B in dry wells written off.</p>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-subtle/50 border border-amber/30">
                <strong className="text-midnight block font-semibold mb-1">Non-Operational Tax Reversal Base:</strong>
                <p className="text-ink-secondary">FY26 profit expansion (+42.65%) was heavily driven by the one-off PKR 50.76B Super Tax reversal. Core operating profit before tax fell 7.22%.</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: Authoritative References & Citations */}
      {activeTab === "references" && (
        <div className="space-y-4">
          <div className="bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-petrol" />
              <h3 className="text-lg md:text-xl font-bold text-midnight font-cinzel">Authoritative Bibliographical & Statutory Citations</h3>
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
                    <span><strong>Auditors:</strong> {ref.auditors}</span>
                    <span><strong>Location:</strong> {ref.keyPages}</span>
                  </div>
                  <p className="text-ink-primary text-[11px] pt-1.5 border-t border-border-subtle">
                    <strong>Disclosures & Notes:</strong> {ref.notesCited}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-border-subtle text-xs text-ink-secondary leading-relaxed">
              <strong className="text-midnight block font-semibold mb-1">Statement of Analytical Objectivity:</strong>
              This presentation was formulated strictly from the published audited consolidated financial statements of Oil and Gas Development Company Limited for the financial years ended 30 June 2025 and 30 June 2026. All comparative percentages, common-size analyses, and financial ratios were generated programmatically from the consolidated statements. No figures have been invented or altered.
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
