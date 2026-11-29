import React from 'react';
import { SECTIONS } from './Navigation';

export default function ProgressIndicator({ currentSection, onSelectSection }) {
  return (
    <nav aria-label="Section navigation" className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-3 py-2 rounded-full bg-cream-100/95 backdrop-blur-md border border-beige-300 shadow-editorial hidden sm:flex items-center gap-1.5">
      {SECTIONS.map((sec) => {
        const isActive = sec.id === currentSection;
        return (
          <button
            key={sec.id}
            onClick={() => onSelectSection(sec.id)}
            title={`${sec.num}: ${sec.title}`}
            aria-label={`${sec.num}: ${sec.title}`}
            className={`transition-all duration-300 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
              isActive
                ? "w-8 h-6 bg-olive text-cream-100 shadow-sm"
                : "w-6 h-6 bg-beige/60 text-olive-muted hover:bg-beige hover:text-olive-dark"
            }`}
          >
            {sec.num}
          </button>
        );
      })}
    </nav>
  );
}
