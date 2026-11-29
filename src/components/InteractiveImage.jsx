import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, MapPin, Camera } from 'lucide-react';

export default function InteractiveImage({
  src,
  alt = "OGDCL Operations",
  caption,
  location,
  category = "Exploration & Production",
  aspectRatio = "aspect-[16/10]",
  className = "",
  attribution = "OGDCL Annual Report Photography",
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div 
        onClick={() => setIsOpen(true)}
        className={`group relative rounded-xl overflow-hidden border border-border-subtle bg-midnight cursor-pointer shadow-subtle hover:shadow-card-hover transition-all duration-300 ${className}`}
      >
        <div className={`relative w-full ${aspectRatio} overflow-hidden`}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep/90 via-midnight/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
          
          {/* Expand badge */}
          <div className="absolute top-3 right-3 p-1.5 rounded-md bg-midnight-deep/80 text-porcelain opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-white/20">
            <Maximize2 className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Caption strip */}
        {(caption || location || category) && (
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-midnight-deep via-midnight-dark/90 to-transparent text-porcelain flex items-end justify-between gap-3">
            <div>
              {category && (
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-light font-bold block mb-1">
                  {category}
                </span>
              )}
              {caption && <h5 className="text-xs md:text-sm font-semibold text-white leading-snug">{caption}</h5>}
              {location && (
                <p className="text-[11px] text-sage-light mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-petrol-light" />
                  <span>{location}</span>
                </p>
              )}
            </div>
            <span className="text-[9px] font-mono text-sage-dark bg-midnight-deep/80 px-2 py-0.5 rounded border border-midnight-light/40 hidden sm:inline">
              Click to Expand
            </span>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isOpen && (
          <div 
            style={{ backgroundColor: 'rgba(15, 24, 34, 0.92)' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 backdrop-blur-md animate-fade-in"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ backgroundColor: '#233449' }}
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-midnight-light/40 flex flex-col"
            >
              <div className="relative w-full max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full max-h-[70vh] object-contain"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  style={{ backgroundColor: 'rgba(15, 24, 34, 0.8)' }}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-midnight text-white transition-colors border border-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div 
                style={{ backgroundColor: '#172332', color: '#F5F6F2' }}
                className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-midnight-light/30"
              >
                <div>
                  <span className="text-xs font-mono uppercase text-amber-light font-bold block mb-1">
                    {category} • High-Resolution Operational Archive
                  </span>
                  <h4 className="text-base sm:text-lg font-bold font-cinzel text-white">{caption || alt}</h4>
                  {location && <p className="text-xs text-sage mt-0.5">{location}</p>}
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-sage-dark block">{attribution}</span>
                  <button
                    onClick={() => setIsOpen(false)}
                    style={{ backgroundColor: '#397875' }}
                    className="mt-2 px-4 py-1.5 rounded-lg text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    Close View
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
