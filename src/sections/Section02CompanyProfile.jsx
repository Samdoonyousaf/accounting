import React from 'react';
import { IMAGES } from '../data/images';
import SourceReference from '../components/SourceReference';
import TiltCard from '../components/TiltCard';
import InteractiveImage from '../components/InteractiveImage';
import { 
  Building2, 
  Flame, 
  Droplets, 
  Globe2, 
  History, 
  PieChart, 
  Layers, 
  Zap, 
  CheckCircle2,
  GitBranch,
  ShieldCheck,
  TrendingUp,
  Award
} from 'lucide-react';

export default function Section02CompanyProfile() {
  const milestones = [
    { year: "1961", title: "Statutory Inception", desc: "Formed under the Oil & Gas Development Corporation Ordinance to spearhead sovereign exploration." },
    { year: "1997", title: "Corporate Restructuring", desc: "Incorporated on 23 October 1997 as a public limited corporate entity under the Companies Ordinance." },
    { year: "2003", title: "Capital Market Listing", desc: "Initial public offering and benchmark listing on the Pakistan Stock Exchange (PSX: OGDC)." },
    { year: "2006", title: "Global GDR Issuance", desc: "Issued Global Depository Receipts on the London Stock Exchange (LSE: OGDC), expanding global investor reach." },
    { year: "FY25–26", title: "Renewables & Associate Surge", desc: "Wholly owned subsidiary OREL established; 20% stake in Mari Energies surged to PKR 178.82 Billion." },
  ];

  const products = [
    { name: "Natural Gas", share: "45.2% Revenue", vol: "Largest national supplier to SNGPL & SSGCL", icon: Flame, color: "text-petrol" },
    { name: "Crude Oil", share: "44.6% Revenue", vol: "Primary supplier to Attock Refinery (ARL) & PRL", icon: Droplets, color: "text-amber" },
    { name: "LPG & Condensate", share: "8.8% Revenue", vol: "Extracted at field processing plants for domestic cylinder market", icon: Zap, color: "text-petrol-dark" },
    { name: "Refined Sulphur", share: "1.4% Revenue", vol: "By-product recovered from sour gas treating plants (Dakhni)", icon: Layers, color: "text-sage-dark" },
  ];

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
            Pakistan’s premier national upstream exploration and production conglomerate, stewarding sovereign acreage, domestic supply security, and strategic energy infrastructure.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="159" note="Note 1: Legal Status & Corporate Structure" />
        </div>
      </div>

      {/* Asymmetric Editorial Hero: Structured Facts Left (42%) vs High-Contrast Industrial Visual Right (58%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Deliberate Operational & Ownership Hierarchy */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          
          {/* Ownership Architecture Data Block with TiltCard */}
          <TiltCard
            title="Equity Ownership Structure"
            subtitle="Authorised Capital: 5.0B shares • Issued: 4,300,928,400 Shares"
            tag="PSX & LSE Listed"
            tagColor="petrol"
            theme="white"
            expandedContent={
              <div className="space-y-3 text-xs leading-relaxed text-ink-secondary">
                <p>
                  OGDCL was incorporated in Pakistan on 23 October 1997 as a public limited company under the Companies Ordinance, 1984 (now Companies Act, 2017).
                </p>
                <p>
                  The Federal Government directly and indirectly controls <strong>74.97%</strong> of the share capital, granting OGDCL strategic sovereign stewardship over Pakistan’s petroleum exploration blocks.
                </p>
                <div className="p-3 bg-sage/30 rounded-lg border border-border-subtle font-mono text-[11px]">
                  <strong>Audited Listing Details:</strong><br />
                  • Pakistan Stock Exchange (PSX: OGDC)<br />
                  • London Stock Exchange GDRs (LSE: OGDC)<br />
                  • Transfer Agent: Central Depository Company of Pakistan (CDC)
                </div>
              </div>
            }
          >
            {/* Visual Ownership Proportion Bar */}
            <div className="mt-3 space-y-3">
              <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-sage/40 border border-border-subtle/50">
                <div style={{ width: '74.97%', backgroundColor: '#233449' }} className="h-full" title="74.97% Government of Pakistan"></div>
                <div style={{ width: '10.05%', backgroundColor: '#397875' }} className="h-full" title="10.05% Employee Trust"></div>
                <div style={{ width: '14.98%', backgroundColor: '#C58B4A' }} className="h-full" title="14.98% Free Float / Institutions"></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded bg-midnight/5 border border-midnight/10">
                  <strong className="text-midnight block font-bold text-xs">74.97%</strong>
                  <span className="text-ink-secondary text-[10px]">Govt of Pakistan</span>
                </div>
                <div className="p-2 rounded bg-petrol/5 border border-petrol/10">
                  <strong className="text-petrol block font-bold text-xs">10.05%</strong>
                  <span className="text-ink-secondary text-[10px]">Employee Trust</span>
                </div>
                <div className="p-2 rounded bg-amber/5 border border-amber/10">
                  <strong className="text-amber-dark block font-bold text-xs">14.98%</strong>
                  <span className="text-ink-secondary text-[10px]">Free Float</span>
                </div>
              </div>

              <div className="text-xs text-ink-secondary space-y-1.5 pt-2 border-t border-border-subtle leading-relaxed">
                <p>
                  <strong>Dual Listing:</strong> PSX: <strong>OGDC</strong> & LSE: <strong>OGDC</strong> (GDRs).
                </p>
                <p>
                  <strong>Subsidiaries & Associates:</strong> 100% owner of OGDC Renewable Energy (OREL); 20% strategic equity owner in Mari Energies Limited (PKR 178.82B market cap equivalent).
                </p>
              </div>
            </div>
          </TiltCard>

          {/* Strategic Market Position Callouts */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-xl border border-border-subtle shadow-subtle hover:border-petrol/40 transition-colors">
              <span className="text-3xl font-mono font-bold text-midnight block">~46%</span>
              <span className="text-xs font-bold text-petrol uppercase tracking-wide block mt-1">National Oil Output</span>
              <p className="text-[11px] text-ink-secondary mt-1 leading-snug">Primary feedstock supplier to domestic crude refineries (ARL, PRL, NRL).</p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-border-subtle shadow-subtle hover:border-petrol/40 transition-colors">
              <span className="text-3xl font-mono font-bold text-midnight block">~29%</span>
              <span className="text-xs font-bold text-petrol uppercase tracking-wide block mt-1">National Gas Output</span>
              <p className="text-[11px] text-ink-secondary mt-1 leading-snug">Continuous fuel stream to SNGPL, SSGCL, and dedicated IPP power generators.</p>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Industrial Photography with Lightbox */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <InteractiveImage
            src={IMAGES.processingPlant}
            alt="OGDCL Gas Processing & Conditioning Facility"
            caption="Natural Gas Processing & Desulfurization Plant"
            location="Qadirpur & Nashpa Extraction Complexes"
            category="Upstream Infrastructure Asset"
            aspectRatio="aspect-[16/11]"
            attribution="Authentic OGDCL Annual Report 2026 Photography"
          />

          <div className="p-4 bg-sage/30 rounded-xl border border-border-subtle flex items-center justify-between text-xs text-ink-secondary">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-petrol" />
              <span>Stewardship over 48 exploration concessions across Pakistan</span>
            </span>
            <span className="font-mono text-[11px] text-ink-muted">Click image above to inspect in full resolution</span>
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
          <span className="text-xs font-mono text-ink-secondary">Upstream Extraction to Sovereign Off-Take</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <TiltCard
            title="01 / Seismic & Survey"
            subtitle="Geological Imaging"
            tag="Acreage"
            theme="sage"
            className="p-4"
          >
            <p className="text-[11px] text-ink-secondary leading-relaxed mt-2">
              Operating proprietary 2D/3D seismic survey crews across the Indus Basin and frontier Balochistan blocks.
            </p>
          </TiltCard>

          <TiltCard
            title="02 / Drilling & Appraisal"
            subtitle="Well Execution"
            tag="Capex"
            theme="sage"
            className="p-4"
          >
            <p className="text-[11px] text-ink-secondary leading-relaxed mt-2">
              Deploying exploratory rigs. FY26 drilling and exploration write-offs expanded 53.4% to PKR 28.78 Billion.
            </p>
          </TiltCard>

          <TiltCard
            title="03 / Processing & Plant"
            subtitle="Hydrocarbon Treatment"
            tag="Refining"
            theme="sage"
            className="p-4"
          >
            <p className="text-[11px] text-ink-secondary leading-relaxed mt-2">
              Field plants (Qadirpur, Uch, Nashpa, Sinjhoro) scrub sour gas, extract commercial LPG, and dehydrate condensate.
            </p>
          </TiltCard>

          <TiltCard
            title="04 / Wholesale Offtake"
            subtitle="Commercial Delivery"
            tag="Revenue"
            tagColor="amber"
            theme="midnight"
            className="p-4"
          >
            <p className="text-[11px] text-sage-light leading-relaxed mt-2">
              Wholesale distribution to SNGPL, SSGCL, Attock Refinery, and power producers under sovereign Gas Sales Agreements.
            </p>
          </TiltCard>
        </div>
      </div>

      {/* Commercial Hydrocarbon Portfolio */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((p, idx) => {
          const Icon = p.icon;
          return (
            <div key={idx} className="p-5 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-2 hover:border-petrol/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-midnight">{p.name}</span>
                <Icon className={`w-4 h-4 ${p.color}`} />
              </div>
              <span className="text-base font-mono font-bold text-petrol block">{p.share}</span>
              <p className="text-[11px] text-ink-secondary leading-relaxed">{p.vol}</p>
            </div>
          );
        })}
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
