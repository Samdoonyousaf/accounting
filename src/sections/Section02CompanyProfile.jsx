import React from 'react';
import { IMAGES } from '../data/images';
import { RAW_FINANCIAL_DATA } from '../data/financialData';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';
import InteractiveImage from '../components/InteractiveImage';
import { 
  Flame, 
  Droplets, 
  Layers, 
  Zap, 
  History, 
  GitBranch,
  ShieldCheck
} from 'lucide-react';

export default function Section02CompanyProfile() {
  const milestones = [
    { year: "1961", title: "Statutory Inception", desc: "Established as Oil & Gas Development Corporation (public sector corporation) to spearhead domestic hydrocarbon exploration." },
    { year: "1997", title: "Corporate Conversion", desc: "Incorporated on 23 October 1997 as a public limited company under the Companies Ordinance, 1984 (now Companies Act, 2017)." },
    { year: "2003", title: "PSX Listing", desc: "Listed on the Pakistan Stock Exchange (PSX: OGDC) in October 2003." },
    { year: "2006", title: "London GDS Listing", desc: "Global Depository Shares (1 GDS = 10 ordinary shares) listed on the London Stock Exchange in December 2006." },
    { year: "FY24–26", title: "Subsidiary & Diversified Associates", desc: "OREL incorporated (7 June 2024, pre-commencement); total associate book value reached PKR 178.82B (MEL Rs 64.71B, PMPL Rs 90.69B, PIOL Rs 23.42B)." },
  ];

  const products = [
    { name: "Natural Gas", share: "45.83% Gross • 42% Net", vol: "667 MMcf/day avg. net saleable (243,523 MMSCF); primary supplier to SNGPL & SSGCL", icon: Flame, color: "text-petrol" },
    { name: "Crude Oil", share: "44.11% Gross • 49% Net", vol: "32,861 BBL/day avg. net saleable (11.99M bbl); supplied to ARL, Enar, PARCO & PRL", icon: Droplets, color: "text-amber" },
    { name: "LPG", share: "9.79% Gross • ~9% Net", vol: "670 Tons/day avg. net saleable (244,656 M.Ton); extracted at Nashpa, KPD-TAY & Sinjhoro", icon: Zap, color: "text-petrol-dark" },
    { name: "Sulphur", share: "0.27% Gross (PKR 1.37B)", vol: "40 Tons/day avg. net saleable (14,526 M.Ton); recovered from sour gas treating at Dakhni", icon: Layers, color: "text-ink-secondary" },
  ];

  const own = RAW_FINANCIAL_DATA.ownershipStructure;

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 02 / 10 • Institutional Profile
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            Understanding OGDCL
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Pakistan’s national flagship upstream exploration and production company, stewarding sovereign acreage, domestic supply security, and strategic energy & mineral investments.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="6–9, 112–114, 314, 404–405" note="Note 1, Note 4.1, Note 28 & Shareholding" />
        </div>
      </div>

      {/* Asymmetric Editorial Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Operational & Ownership Hierarchy */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          
          <TiltCard
            title="Equity Ownership Structure"
            subtitle="Authorised: 5.0B shares • Issued: 4,300,928,400 Shares"
            tag="PSX & LSE Listed"
            tagColor="petrol"
            theme="white"
            expandedContent={
              <div className="space-y-3 text-xs leading-relaxed text-ink-secondary">
                <p>
                  Incorporated on 23 October 1997 under the Companies Ordinance, 1984 (now Companies Act, 2017) as successor to the Oil and Gas Development Corporation (established 1961).
                </p>
                <p>
                  At 30 June 2026, the Government of Pakistan (Direct <strong>67.48%</strong> + Privatisation Commission <strong>7.50%</strong>) held <strong>74.97%</strong>. Pursuant to the Supreme Court decision, the <strong>10.05%</strong> OEET shares transferred back to GoP effective <strong>8 July 2026</strong>, raising total GoP holding to <strong>85.02%</strong> (Note 4.1, p. 334; Categories of Shareholders, pp. 404–405).
                </p>
                <div className="p-3 bg-sage/30 rounded-lg border border-border-subtle font-mono text-[11px]">
                  <strong>Audited Associate & Subsidiary Stakes (Note 15, p. 352):</strong><br />
                  • OREL (Subsidiary): 100% owned (pre-commencement)<br />
                  • Mari Energies Ltd (MEL): 20% — Carrying value PKR 64.71B (Market value PKR 161.91B)<br />
                  • PMPL / Reko Diq: 33.33% in PMPL (8.33% effective) — Carrying value PKR 90.69B<br />
                  • PIOL (Abu Dhabi Block 5): 25% — Carrying value PKR 23.42B
                </div>
              </div>
            }
          >
            {/* Visual Ownership Proportion Bar */}
            <div className="mt-3 space-y-3">
              <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-sage/40 border border-border-subtle/50">
                <div style={{ width: `${own.gopCombinedAtYearEnd.pct}%`, backgroundColor: '#233449' }} className="h-full" title="74.97% GoP (67.48% Direct + 7.50% Privatisation Commission)"></div>
                <div style={{ width: `${own.oeet.pct}%`, backgroundColor: '#397875' }} className="h-full" title="10.05% OEET (Transferred to GoP on 8 July 2026)"></div>
                <div style={{ width: `${own.freeFloat.pct}%`, backgroundColor: '#C58B4A' }} className="h-full" title="14.98% Free Float / Institutions & Public"></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded bg-midnight/5 border border-midnight/10">
                  <strong className="text-midnight block font-bold text-xs">74.97%</strong>
                  <span className="text-ink-secondary text-[10px]">GoP (30 Jun 2026)</span>
                </div>
                <div className="p-2 rounded bg-petrol/5 border border-petrol/10">
                  <strong className="text-petrol block font-bold text-xs">10.05%</strong>
                  <span className="text-ink-secondary text-[10px]">OEET → GoP (Jul 26)</span>
                </div>
                <div className="p-2 rounded bg-amber/5 border border-amber/10">
                  <strong className="text-amber-dark block font-bold text-xs">14.98%</strong>
                  <span className="text-ink-secondary text-[10px]">Free Float</span>
                </div>
              </div>

              <div className="text-xs text-ink-secondary space-y-1.5 pt-2 border-t border-border-subtle leading-relaxed">
                <p>
                  <strong>Dual Listing:</strong> PSX: <strong>OGDC</strong> & London Stock Exchange GDSs: <strong>OGDC</strong> (Note 1.1, p. 314).
                </p>
                <p>
                  <strong>Group & Associates:</strong> 100% owner of OREL; 20% stake in Mari Energies (<strong>PKR 64.71B</strong> book / <strong>PKR 161.91B</strong> market value); total associates <strong>PKR 178.82B</strong> incl. PMPL & PIOL.
                </p>
              </div>
            </div>
          </TiltCard>

          {/* Strategic Market Position Callouts (AR2026 pp. 8–9 & p. 112, Source: PPIS) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-xl border border-border-subtle shadow-subtle hover:border-petrol/40 transition-colors">
              <span className="text-3xl font-mono font-bold text-midnight block">51%</span>
              <span className="text-xs font-bold text-petrol uppercase tracking-wide block mt-1">National Crude Oil Share</span>
              <p className="text-[11px] text-ink-secondary mt-1 leading-snug">Also holds 53% of Pakistan's oil reserves (AR2026 pp. 8, 112; Source: PPIS).</p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-border-subtle shadow-subtle hover:border-petrol/40 transition-colors">
              <span className="text-3xl font-mono font-bold text-midnight block">28%</span>
              <span className="text-xs font-bold text-petrol uppercase tracking-wide block mt-1">National Gas • 33% LPG</span>
              <p className="text-[11px] text-ink-secondary mt-1 leading-snug">Holds 31% of national gas reserves and 31% of exploration area (pp. 8, 112, 114).</p>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Industrial Photography */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <InteractiveImage
            src={IMAGES.processingPlant}
            alt="OGDCL Gas Processing & Conditioning Facility"
            caption="Natural Gas Processing & Desulfurization Plant"
            location="Major Processing Complexes (Uch, Qadirpur, Nashpa, KPD-TAY)"
            category="Upstream Infrastructure Asset"
            aspectRatio="aspect-[16/11]"
            attribution="Authentic OGDCL Annual Report Photography"
          />

          <div className="p-4 bg-sage/30 rounded-xl border border-border-subtle flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-petrol shrink-0" />
              <span><strong>82 Exploration Licenses</strong> (57 operated incl. 15 wholly owned + 25 non-operated; Directors' Report p. 114)</span>
            </span>
            <span className="font-mono text-[11px] text-ink-muted">Click image above to inspect</span>
          </div>
        </div>

      </div>

      {/* Upstream Hydrocarbon Value Chain Flow */}
      <div className="p-6 md:p-8 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-petrol" />
            <h3 className="text-lg font-bold text-midnight font-cinzel">Exploration & Production Value Chain</h3>
          </div>
          <span className="text-xs font-mono text-ink-secondary">Upstream Extraction to Wholesale Off-Take</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <TiltCard
            title="01 / Seismic & Survey"
            subtitle="Geological Imaging"
            tag="102,787 sq. km"
            theme="sage"
            className="p-4"
          >
            <p className="text-[11px] text-ink-secondary leading-relaxed mt-2">
              Acquired 686 Line km 2D (53% of national 2D) & 501 sq. km 3D (34% of national 3D) seismic data across Pakistan in FY26 (p. 114).
            </p>
          </TiltCard>

          <TiltCard
            title="02 / Drilling & Appraisal"
            subtitle="Well Execution"
            tag="23 Wells Spudded"
            theme="sage"
            className="p-4"
          >
            <p className="text-[11px] text-ink-secondary leading-relaxed mt-2">
              Drilled 58,333m in FY26 (vs 27,101m in FY25), achieving 9 discoveries. Exploration expense rose 53.36% to PKR 28.78B (Note 31, p. 368).
            </p>
          </TiltCard>

          <TiltCard
            title="03 / Processing & Plant"
            subtitle="Hydrocarbon Treatment"
            tag="51% Oil • 33% LPG"
            theme="sage"
            className="p-4"
          >
            <p className="text-[11px] text-ink-secondary leading-relaxed mt-2">
              Field plants (Qadirpur, Uch, Nashpa, Sinjhoro, Dakhni) scrub sour gas, extract LPG, recover sulphur, and stabilize crude.
            </p>
          </TiltCard>

          <TiltCard
            title="04 / Wholesale Offtake"
            subtitle="Commercial Delivery"
            tag="PKR 500.10B Gross"
            tagColor="amber"
            theme="midnight"
            className="p-4"
          >
            <p className="text-[11px] text-sage-light leading-relaxed mt-2">
              Delivering PKR 449.19B net sales (PKR 500.10B gross before Rs 50.90B levies) to ARL, SNGPL, SSGCL & power producers (Note 28, p. 364).
            </p>
          </TiltCard>
        </div>
      </div>

      {/* Commercial Hydrocarbon Portfolio (Note 28 p. 364 & Company Profile p. 8 & Note 47 p. 392) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-ink-secondary px-1">
          <span className="font-bold text-midnight uppercase">FY2026 Hydrocarbon Revenue & Production Mix</span>
          <span>Source: Note 28 (p. 364), Note 47 (p. 392) & Profile (p. 8)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="p-5 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-2 hover:border-petrol/40 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-midnight">{p.name}</span>
                  <Icon className={`w-4 h-4 ${p.color}`} />
                </div>
                <span className="text-sm font-mono font-bold text-petrol block">{p.share}</span>
                <p className="text-[11px] text-ink-secondary leading-relaxed">{p.vol}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Structured Chronological Milestones */}
      <div className="space-y-4 pt-4 border-t border-border-subtle">
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-midnight flex items-center gap-2">
          <History className="w-4 h-4 text-petrol" />
          <span>Institutional Milestones & Corporate Genesis</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {milestones.map((m, idx) => (
            <div key={idx} className="p-4 bg-white rounded-lg border border-border-subtle shadow-subtle space-y-1 hover:shadow-card-hover transition-all">
              <span className="font-mono text-xs font-bold text-petrol block">{m.year}</span>
              <h6 className="font-bold text-xs text-midnight leading-tight">{m.title}</h6>
              <p className="text-[10px] text-ink-secondary leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
