import React from 'react';

export default function Section11ThankYou() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-6">
      <div className="min-h-[calc(100vh-200px)] bg-olive text-cream rounded-2xl border border-olive-dark flex flex-col items-center justify-center text-center px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-beige mb-4">
          OGDCL Financial Analysis (FY2025 – FY2026)
        </p>
        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-cream">
          Thank You
        </h2>
        <p className="text-base sm:text-lg text-beige mt-4 max-w-md">
          Thank you for your time and attention.
        </p>
        <div className="mt-8 pt-6 border-t border-olive-muted/40">
          <p className="font-mono text-xs uppercase tracking-widest text-beige/90">
            Questions &amp; Discussion
          </p>
        </div>
      </div>
    </section>
  );
}
