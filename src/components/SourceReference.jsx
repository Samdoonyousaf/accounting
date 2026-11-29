import React from 'react';
import { FileCheck } from 'lucide-react';

export default function SourceReference({
  report = "OGDCL Annual Report 2026",
  page,
  note,
  description,
}) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-border-subtle text-[11px] text-ink-primary shadow-subtle hover:border-petrol/40 transition-colors">
      <FileCheck className="w-3.5 h-3.5 text-petrol shrink-0" />
      <span className="font-semibold text-midnight">{report}</span>
      {page && <span className="font-mono text-ink-secondary">p. {page}</span>}
      {note && <span className="font-mono text-ink-secondary font-medium">• {note}</span>}
      {description && <span className="text-ink-secondary italic hidden md:inline">({description})</span>}
    </div>
  );
}
