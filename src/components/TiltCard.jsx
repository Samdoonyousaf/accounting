import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Maximize2, X, Info } from 'lucide-react';

export default function TiltCard({
  title,
  subtitle,
  tag,
  tagColor = "petrol", // 'petrol', 'amber', 'midnight', 'sage'
  children,
  expandedContent,
  className = "",
  theme = "white", // 'white', 'sage', 'midnight'
  onClick,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current || isExpanded) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize from -1 to 1
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    // Subtle 3D tilt: max 5 degrees
    setRotateX(-normY * 5);
    setRotateY(normX * 5);

    // Glare position
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.12,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos(prev => ({ ...prev, opacity: 0 }));
  };

  const themes = {
    white: "bg-white border-border-subtle text-ink-primary shadow-subtle hover:shadow-card-hover",
    sage: "bg-sage/40 border-border-subtle text-ink-primary shadow-subtle hover:shadow-card-hover",
    midnight: "bg-midnight text-porcelain border-midnight-light/40 shadow-midnight-glow",
  };

  const tagColors = {
    petrol: "bg-petrol-subtle text-petrol-dark border-petrol/20",
    amber: "bg-amber-subtle text-amber-dark border-amber/30",
    midnight: "bg-midnight-light/20 text-midnight border-midnight/20",
    sage: "bg-sage-light text-ink-primary border-border-subtle",
  };

  return (
    <>
      <div className="perspective-1000 w-full">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{
            rotateX,
            rotateY,
            scale: glarePos.opacity > 0 ? 1.015 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 24,
            mass: 0.6,
          }}
          onClick={() => {
            if (expandedContent) setIsExpanded(true);
            if (onClick) onClick();
          }}
          className={`relative rounded-xl p-5 md:p-6 border transition-all duration-200 cursor-pointer overflow-hidden ${themes[theme]} ${className}`}
          style={{ 
            transformStyle: 'preserve-3d',
            ...(theme === 'midnight' 
              ? { backgroundColor: '#233449', color: '#F5F6F2' } 
              : theme === 'sage' 
              ? { backgroundColor: 'rgba(220, 231, 225, 0.45)' } 
              : { backgroundColor: '#FFFFFF' })
          }}
        >
          {/* Subtle cursor glare overlay */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,${glarePos.opacity}) 0%, transparent 60%)`,
            }}
          />

          {/* Header */}
          {(title || tag) && (
            <div className="flex items-start justify-between gap-3 mb-3 pb-2.5 border-b border-border-subtle/40">
              <div>
                {title && (
                  <h4 className={`text-sm md:text-base font-bold tracking-tight font-cinzel ${theme === 'midnight' ? 'text-porcelain' : 'text-midnight'}`}>
                    {title}
                  </h4>
                )}
                {subtitle && (
                  <p className={`text-xs mt-0.5 ${theme === 'midnight' ? 'text-sage-light' : 'text-ink-secondary'}`}>
                    {subtitle}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {tag && (
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold border tracking-wider ${tagColors[tagColor] || tagColors.petrol}`}>
                    {tag}
                  </span>
                )}
                {expandedContent && (
                  <span className="text-[10px] font-mono text-ink-muted hover:text-petrol transition-colors" title="Click to inspect breakdown">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="relative z-10">
            {children}
          </div>

          {expandedContent && (
            <div className="mt-3 pt-2 border-t border-border-subtle/30 flex items-center justify-between text-[11px] text-petrol font-semibold">
              <span>View Financial Deep-Dive</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          )}
        </motion.div>
      </div>

      {/* Expanded Modal / Overlay View */}
      <AnimatePresence>
        {isExpanded && expandedContent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-deep/75 backdrop-blur-sm animate-fade-in">
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-white rounded-2xl p-6 md:p-8 shadow-2xl border border-border-subtle max-h-[85vh] overflow-y-auto text-ink-primary"
            >
              <div className="flex items-start justify-between pb-4 border-b border-border-subtle mb-4">
                <div>
                  {tag && (
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold border mb-1.5 inline-block ${tagColors[tagColor]}`}>
                      {tag}
                    </span>
                  )}
                  <h3 className="text-xl font-bold font-cinzel text-midnight">{title}</h3>
                  {subtitle && <p className="text-xs text-ink-secondary mt-0.5">{subtitle}</p>}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanded(false);
                  }}
                  className="p-1.5 rounded-lg hover:bg-sage/40 text-ink-secondary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-xs sm:text-sm text-ink-primary leading-relaxed space-y-3">
                {expandedContent}
              </div>

              <div className="mt-6 pt-4 border-t border-border-subtle flex justify-end">
                <button
                  onClick={() => setIsExpanded(false)}
                  className="px-4 py-2 rounded-lg bg-midnight text-porcelain text-xs font-semibold hover:bg-midnight-light transition-colors"
                >
                  Close Analysis
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
