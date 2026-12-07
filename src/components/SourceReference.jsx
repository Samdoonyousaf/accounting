import React from 'react';
import { FileText } from 'lucide-react';

export default function SourceReference({ citation, report, page, note, className = '' }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded bg-sage-light border border-border-subtle text-[11px] text-ink-primary ${className}`}
    >
      <FileText className="w-3 h-3 text-petrol shrink-0" />
      {citation ? (
        <span className="font-mono text-midnight">{citation}</span>
      ) : (
        <>
          <span className="font-semibold text-midnight">{report}</span>
          {page && <span className="font-mono text-ink-secondary">• p. {page}</span>}
          {note && <span className="font-mono text-ink-secondary">({note})</span>}
        </>
      )}
    </div>
  );
}
