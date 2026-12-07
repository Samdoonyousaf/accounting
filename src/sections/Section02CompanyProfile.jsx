import React from 'react';
import { RAW_FINANCIAL_DATA, formatBillion } from '../data/financialData';
import { IMAGES } from '../data/images';
import SourceReference from '../components/SourceReference';
import { Building2, Layers, Users, Award } from 'lucide-react';

export default function Section02CompanyProfile() {
  const { productRevenue, competitorBenchmark } = RAW_FINANCIAL_DATA;

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-4 space-y-5">
      {/* Slide Header */}
      <div className="border-b border-beige-300 pb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider bg-beige text-olive px-2.5 py-0.5 rounded font-bold">
            Presenter 1 • Slide 02
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-olive mt-1">
            Company Introduction &amp; Business Overview
          </h2>
        </div>
        <p className="text-xs font-mono text-olive-muted">
          Single-Slide Overview: Identity • Business Model • Competitors • Workforce
        </p>
      </div>

      {/* 4-Quadrant Clean Academic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 1. What OGDCL Is */}
        <div className="bg-beige/40 border border-beige-300 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-olive font-serif font-bold text-lg mb-2">
              <Building2 className="w-5 h-5 text-olive-muted" />
              <h3>1. Company Identity &amp; Ownership</h3>
            </div>
            <p className="text-sm text-olive leading-relaxed">
              <strong>Oil &amp; Gas Development Company Limited (OGDCL)</strong> is Pakistan&apos;s flagship national Exploration &amp; Production (E&amp;P) enterprise, listed on the Pakistan Stock Exchange (<strong>OGDC</strong>) and London Stock Exchange (GDS).
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div className="bg-cream border border-beige-300 rounded-lg p-3">
                <p className="font-mono text-[10px] text-olive-muted uppercase">GoP Ownership (30 Jun 2026)</p>
                <p className="font-serif text-xl font-bold text-olive mt-0.5">74.97%</p>
                <p className="text-[11px] text-olive-muted">85.02% post-8 July 2026 (Note 1.1)</p>
              </div>
              <div className="bg-cream border border-beige-300 rounded-lg p-3">
                <p className="font-mono text-[10px] text-olive-muted uppercase">Exploration Footprint</p>
                <p className="font-serif text-xl font-bold text-olive mt-0.5">82 Licenses</p>
                <p className="text-[11px] text-olive-muted">56 operated + 26 non-operated</p>
              </div>
            </div>
          </div>
          <SourceReference citation="AR2026 Note 1.1 (p. 316) & Directors' Report" className="mt-3" />
        </div>

        {/* 2. Business Model & Revenue Mix */}
        <div className="bg-beige/40 border border-beige-300 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-olive font-serif font-bold text-lg mb-2">
              <Layers className="w-5 h-5 text-olive-muted" />
              <h3>2. Business Model &amp; Product Mix (FY2026)</h3>
            </div>
            <p className="text-sm text-olive leading-relaxed mb-3">
              Upstream exploration, drilling, field development, and sale of hydrocarbons to refineries (ARL) and state gas utilities (SNGPL, SSGCL).
            </p>
            <div className="space-y-2">
              {productRevenue.items.map((item) => (
                <div key={item.id} className="text-xs">
                  <div className="flex justify-between font-mono mb-0.5">
                    <span className="font-semibold text-olive">{item.name}</span>
                    <span className="text-olive-muted">
                      PKR {formatBillion(item.grossFY26)} ({item.grossShareFY26}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-cream rounded-full overflow-hidden border border-beige-300">
                    <div
                      className="h-full bg-olive rounded-full"
                      style={{ width: `${Math.min(item.grossShareFY26, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <SourceReference citation="AR2026 Note 28: Gross Sales PKR 500.10 B (p. 364)" className="mt-3" />
        </div>

        {/* 3. Competitors & Peer Context */}
        <div className="bg-beige/40 border border-beige-300 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-olive font-serif font-bold text-lg mb-2">
              <Award className="w-5 h-5 text-olive-muted" />
              <h3>3. Competitors &amp; Sector Context</h3>
            </div>
            <p className="text-sm text-olive leading-relaxed mb-3">
              Domestic E&amp;P peers include <strong>PPL</strong>, <strong>POL</strong>, and associate <strong>Mari Energies Limited (MEL)</strong> (20% OGDCL stake).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-beige-300 text-left font-mono text-[11px] text-olive-muted">
                    <th className="py-1.5 pr-2">Entity</th>
                    <th className="py-1.5 px-2 text-right">Revenue (PKR B)</th>
                    <th className="py-1.5 px-2 text-right">PAT (PKR B)</th>
                    <th className="py-1.5 pl-2 text-right">Source Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-300/60">
                  {competitorBenchmark.map((c, idx) => (
                    <tr key={c.company} className={idx === 0 ? 'bg-cream font-semibold' : ''}>
                      <td className="py-1.5 pr-2">{c.company}</td>
                      <td className="py-1.5 px-2 text-right font-mono">
                        {c.revenueFY26 !== null ? c.revenueFY26.toFixed(2) : 'N/A'}
                      </td>
                      <td className="py-1.5 px-2 text-right font-mono">
                        {c.patFY26 !== null ? c.patFY26.toFixed(2) : 'N/A'}
                      </td>
                      <td className="py-1.5 pl-2 text-right text-[11px] text-olive-muted">
                        {idx === 0
                          ? 'Target (Net)'
                          : c.revenueFY26 !== null
                          ? 'Associate (Note 15.1)'
                          : 'Peer (Not in AR)'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceReference citation="AR2026 Note 15.1 (p. 354); PPL/POL financials not disclosed in OGDCL AR" className="mt-3" />
        </div>

        {/* 4. Workforce & Human Capital */}
        <div className="bg-beige/40 border border-beige-300 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-olive font-serif font-bold text-lg mb-2">
              <Users className="w-5 h-5 text-olive-muted" />
              <h3>4. Workforce &amp; Employee Profile</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 space-y-2.5">
                <p className="text-sm text-olive leading-relaxed">
                  Total workforce stood at <strong>9,864</strong> employees at 30 June 2026 (vs <strong>10,303</strong> at 30 June 2025; average <strong>10,084</strong>).
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-cream border border-beige-300 rounded-lg p-2.5">
                    <p className="font-mono text-[10px] text-olive-muted">Regular Staff (FY26)</p>
                    <p className="font-serif text-lg font-bold text-olive">9,607</p>
                    <p className="text-[11px] text-olive-muted">FY25: 9,968</p>
                  </div>
                  <div className="bg-cream border border-beige-300 rounded-lg p-2.5">
                    <p className="font-mono text-[10px] text-olive-muted">Contractual (FY26)</p>
                    <p className="font-serif text-lg font-bold text-olive">257</p>
                    <p className="text-[11px] text-olive-muted">FY25: 335</p>
                  </div>
                </div>
              </div>
              <div className="sm:col-span-5 h-32 rounded-lg overflow-hidden border border-beige-300">
                <img
                  src={IMAGES.processingPlant}
                  alt="OGDCL Processing Facility"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <SourceReference citation="AR2026 Note 42: Number of Employees (p. 385)" className="mt-3" />
        </div>
      </div>
    </section>
  );
}
