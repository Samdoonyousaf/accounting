import React from 'react';

export default function ImagePanel({
  src,
  alt = "OGDCL Operations",
  caption,
  location,
  category = "Field Operations",
  aspectRatio = "aspect-[16/10]",
  className = "",
  overlay = "cream", // 'cream', 'olive', 'none'
}) {
  const overlayClass = {
    cream: "cream-duotone-overlay",
    olive: "olive-dark-overlay opacity-60",
    none: "",
  }[overlay];

  return (
    <div className={`group relative rounded-2xl overflow-hidden border border-beige-300 shadow-editorial-lg bg-olive-dark ${className}`}>
      <div className={`relative w-full ${aspectRatio} overflow-hidden`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {overlay !== 'none' && (
          <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${overlayClass}`} />
        )}
      </div>

      {(caption || location || category) && (
        <div className="absolute bottom-0 inset-x-0 p-4 md:p-5 bg-gradient-to-t from-olive-deep via-olive-dark/80 to-transparent text-cream-100 flex items-end justify-between gap-3">
          <div>
            {category && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-beige-300 font-bold block mb-1">
                {category}
              </span>
            )}
            {caption && <h5 className="text-xs md:text-sm font-semibold text-cream-100 leading-snug">{caption}</h5>}
            {location && <p className="text-[11px] text-beige-200/80 mt-0.5">{location}</p>}
          </div>
          <div className="hidden sm:block text-right">
            <span className="text-[9px] font-mono text-beige-400 bg-olive-deep/80 px-2 py-0.5 rounded border border-olive-light/30">
              OGDCL Annual Report
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
