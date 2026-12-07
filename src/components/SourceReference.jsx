import React from 'react';
import { FileText } from 'lucide-react';

export default function SourceReference({ citation, report, page, note, className = '' }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded bg-beige/60 border border-olive-muted/30 text-[11px] text-olive ${className}`}
    >
      <FileText className="w-3 h-3 text-olive shrink-0" />
      {citation ? (
        <span className="font-mono text-olive-dark">{citation}</span>
      ) : (
        <>
          <span className="font-semibold text-olive-dark">{report}</span>
          {page && <span className="font-mono text-olive-muted">• p. {page}</span>}
          {note && <span className="font-mono text-olive-muted">({note})</span>}
        </>
      )}
    </div>
  );
}
