import React, { useState } from 'react';
import { RAW_FINANCIAL_DATA } from '../data/financialData';
import { IMAGES } from '../data/images';
import SourceReference from '../components/SourceReference';
import InteractiveImage from '../components/InteractiveImage';
import { AlertTriangle, Info } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export default function Section03IndustryLandscape() {
  const [selectedPeer, setSelectedPeer] = useState("OGDCL (Oil & Gas Development Co)");
  const peers = RAW_FINANCIAL_DATA.competitorBenchmark;
  const customers = RAW_FINANCIAL_DATA.customerSales;

  const customerChartData = customers.map(c => ({
    name: c.name.length > 18 ? c.name.substring(0, 16) + '…' : c.name,
    fullName: c.name,
    revenueFY26: Number((c.fy2026 / 1000000).toFixed(2)),
    revenueFY25: Number((c.fy2025 / 1000000).toFixed(2)),
    product: c.product,
    share: c.grossShareFY26,
  }));

  const activePeer = peers.find(p => p.company === selectedPeer) || peers[0];

  const getShortName = (name) => {
    if (name.includes("OGDCL")) return "OGDCL (National Leader)";
    if (name.includes("Mari")) return "Mari Energies (Associate)";
    if (name.includes("Petroleum")) return "PPL (JV Partner)";
    if (name.includes("Oilfields")) return "POL (JV Partner)";
    return name.split(" ")[0];
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-12">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-petrol">
            Section 03 / 10 • Ecosystem & Peer Positioning
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-midnight tracking-tight font-cinzel mt-1">
            The Energy Landscape
          </h2>
          <p className="text-base text-ink-secondary mt-2 max-w-2xl font-light">
            Customer revenue concentrations (Gross Revenue basis) and verified benchmarking against audited disclosures in OGDCL's FY2025–FY2026 Annual Reports.
          </p>
        </div>
        <div>
          <SourceReference report="OGDCL Annual Report 2026" page="354, 359 & 375" note="Notes 15.1, 21.1 & 38.2" />
        </div>
      </div>

      {/* Customer Concentration Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Customer Sales Comparison Chart */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-xl border border-border-subtle shadow-subtle space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Concentration Analysis (Note 38.2)</span>
              <h3 className="text-lg md:text-xl font-bold text-midnight font-cinzel">Gross Revenue by Major Client (FY25 vs FY26)</h3>
            </div>
            <span className="text-xs font-mono font-bold text-midnight bg-sage/40 px-2.5 py-1 rounded border border-border-subtle">
              PKR Billion (Gross)
            </span>
          </div>

          <div className="h-64 sm:h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={customerChartData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                <XAxis dataKey="name" tick={{ fill: '#68747C', fontSize: 10 }} angle={-15} textAnchor="end" />
                <YAxis tick={{ fill: '#68747C', fontSize: 11 }} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="p-3 bg-midnight text-porcelain rounded-lg shadow-xl text-xs border border-midnight-light/40">
                          <strong className="block text-sm mb-1 text-white">{d.fullName}</strong>
                          <div className="text-sage">Product: <span className="font-mono text-white">{d.product}</span></div>
                          <div className="mt-1.5 pt-1.5 border-t border-midnight-light/30 flex justify-between gap-4">
                            <span>FY25: <strong className="font-mono text-sage-light">PKR {d.revenueFY25} B</strong></span>
                            <span>FY26: <strong className="font-mono text-petrol-light">PKR {d.revenueFY26} B</strong></span>
                          </div>
                          <div className="text-[10px] text-amber-light mt-1 font-mono">Share of FY26 Gross Revenue (500.10B): {d.share}%</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="revenueFY25" fill="#233449" name="FY2025" radius={[3, 3, 0, 0]} />
                <Bar dataKey="revenueFY26" fill="#397875" name="FY2026" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs font-mono text-ink-secondary pt-2 border-t border-border-subtle">
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#233449' }}></span> FY2025</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#397875' }}></span> FY2026</span>
          </div>
        </div>

        {/* Right: Customer Concentration Exposures */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-midnight flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber" />
              <span>Client Dependencies & Circular Risk (p. 375)</span>
            </h4>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3.5 bg-sage/20 rounded-lg border border-border-subtle">
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-midnight font-semibold">Attock Refinery Limited (ARL)</strong>
                  <span className="font-mono font-bold text-petrol text-xs">26.58% Gross</span>
                </div>
                <p className="text-ink-secondary">
                  Largest single client (PKR 132.90B vs 108.81B in FY25, +22.14% YoY). Commercial crude oil refining offtake.
                </p>
              </div>

              <div className="p-3.5 bg-amber-subtle/50 rounded-lg border border-amber/20">
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-midnight font-semibold">SNGPL & SSGCL Gas Offtake</strong>
                  <span className="font-mono font-bold text-amber-dark text-xs">31.26% Gross</span>
                </div>
                <p className="text-ink-secondary">
                  Combined gross sales of PKR 156.31B (SNGPL 104.03B + SSGCL 52.28B). Together they owe <strong>PKR 492.90B</strong> of the <strong>PKR 508.17B</strong> overdue circular debt (Note 21.1, p. 359).
                </p>
              </div>

              <div className="p-3.5 bg-sage/20 rounded-lg border border-border-subtle">
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-midnight font-semibold">Disclosed State-Owned Entities (SOEs)</strong>
                  <span className="font-mono font-bold text-midnight text-xs">47.69% Gross</span>
                </div>
                <p className="text-ink-secondary">
                  SNGPL (104.03B), SSGCL (52.28B), and other GoP entities (82.19B per Note 38.2) total <strong>PKR 238.50B</strong> (47.69% of PKR 500.10B gross revenue). Top 3 clients represent ~58% (FY25: ~56%).
                </p>
              </div>
            </div>
          </div>

          <InteractiveImage
            src={IMAGES.mountainPipeline}
            alt="Trans-Pakistan Hydrocarbon Transmission"
            caption="High-Pressure Transmission Trunklines"
            location="Indus & Balochistan Supply Corridors"
            category="Gas Transportation Network"
            aspectRatio="aspect-[16/7]"
            attribution="OGDCL Annual Report Photography"
          />
        </div>

      </div>

      {/* Comprehensive E&P Peer Benchmarking Matrix */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-border-subtle">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-petrol font-bold">Audited Disclosure Comparison</span>
            <h3 className="text-2xl font-bold text-midnight font-cinzel">E&P Sector Benchmark & JV Partners</h3>
          </div>
          <span className="text-xs font-mono text-ink-secondary">Select an entity to inspect verified report data</span>
        </div>

        {/* Operator Selectors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {peers.map((p) => {
            const isSelected = selectedPeer === p.company;
            return (
              <button
                key={p.company}
                onClick={() => setSelectedPeer(p.company)}
                style={isSelected ? { backgroundColor: '#233449', color: '#F5F6F2' } : {}}
                className={`p-4 rounded-xl text-left border transition-all duration-200 ${
                  isSelected 
                    ? "border-midnight shadow-md scale-[1.02]" 
                    : "bg-white hover:bg-sage/20 text-midnight border-border-subtle shadow-subtle"
                }`}
              >
                <span className={`text-[10px] font-mono uppercase block mb-1 ${isSelected ? "text-amber-light" : "text-petrol"}`}>
                  {p.revenueFY26 !== null ? "Audited in AR2026" : "External Peer (Not in AR)"}
                </span>
                <h5 className="font-bold text-xs truncate">{getShortName(p.company)}</h5>
                <span className={`text-[11px] block mt-1 ${isSelected ? "text-sage" : "text-ink-secondary"}`}>
                  {p.patFY26 !== null ? `PAT: PKR ${p.patFY26}B` : "Financials Not Disclosed"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Operator Detailed Architectural Profile */}
        <div className="p-6 md:p-8 bg-white rounded-xl border border-border-subtle shadow-subtle space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-border-subtle">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-petrol bg-petrol-subtle px-2.5 py-0.5 rounded border border-petrol/20">
                {activePeer.role}
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-midnight font-cinzel mt-1">
                {activePeer.company}
              </h4>
              <p className="text-xs text-ink-secondary mt-0.5">{activePeer.ownership} • <span className="font-mono text-petrol">{activePeer.dataStatus}</span></p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-ink-secondary uppercase block">
                {activePeer.netMarginFY26 !== null ? `FY26 Net Margin (PAT / ${activePeer.revenueLabel})` : "FY26 Net Profit Margin"}
              </span>
              <span className="text-3xl font-mono font-bold text-midnight">
                {activePeer.netMarginFY26 !== null ? `${activePeer.netMarginFY26}%` : "Unavailable"}
              </span>
            </div>
          </div>

          {activePeer.revenueFY26 !== null ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-sage/20 rounded-lg border border-border-subtle">
                <span className="text-[10px] font-mono uppercase text-ink-secondary block">FY26 {activePeer.revenueLabel}</span>
                <span className="text-lg font-mono font-bold text-midnight">PKR {activePeer.revenueFY26} B</span>
              </div>
              <div className="p-4 bg-sage/20 rounded-lg border border-border-subtle">
                <span className="text-[10px] font-mono uppercase text-ink-secondary block">FY26 Net Profit (PAT)</span>
                <span className="text-lg font-mono font-bold text-petrol">PKR {activePeer.patFY26} B</span>
              </div>
              <div className="p-4 bg-sage/20 rounded-lg border border-border-subtle">
                <span className="text-[10px] font-mono uppercase text-ink-secondary block">Total Assets (FY26)</span>
                <span className="text-lg font-mono font-bold text-midnight">PKR {activePeer.totalAssetsFY26} B</span>
              </div>
              <div className="p-4 bg-sage/20 rounded-lg border border-border-subtle">
                <span className="text-[10px] font-mono uppercase text-ink-secondary block">Total Equity / Net Assets</span>
                <span className="text-lg font-mono font-bold text-midnight">PKR {activePeer.equityFY26} B</span>
              </div>
            </div>
          ) : (
            <div className="p-5 bg-amber-subtle/40 rounded-lg border border-amber/30 flex items-start gap-3 text-xs text-ink-secondary">
              <Info className="w-4 h-4 text-amber-dark shrink-0 mt-0.5" />
              <div>
                <strong className="text-midnight block mb-0.5">Audit Scope Verification Notice:</strong>
                Financial statements and national market shares for <strong>{activePeer.company}</strong> are not published inside OGDCL's FY2025 or FY2026 Annual Reports. Per strict audit rules prohibiting unverified external estimates, financial figures are marked as unavailable rather than fabricated.
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-amber-subtle/30 rounded-lg border border-amber/20">
              <strong className="text-midnight font-semibold block mb-1">Circular Debt / Data Disclosure:</strong>
              <p className="text-ink-secondary leading-relaxed">{activePeer.circularDebtExposure}</p>
            </div>
            <div className="p-4 bg-sage/20 rounded-lg border border-border-subtle">
              <strong className="text-midnight font-semibold block mb-1">Operational Role & Verified Footprint:</strong>
              <p className="text-ink-secondary leading-relaxed">{activePeer.keyStrength}</p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
