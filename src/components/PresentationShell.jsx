import React, { useState, useEffect, useCallback } from 'react';
import Navigation, { SECTIONS } from './Navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function PresentationShell({ children, currentSection, onSectionChange, onDownloadPdf }) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeIndex = SECTIONS.findIndex((s) => s.id === currentSection);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      onSectionChange(SECTIONS[activeIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeIndex, onSectionChange]);

  const handleNext = useCallback(() => {
    if (activeIndex < SECTIONS.length - 1) {
      onSectionChange(SECTIONS[activeIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeIndex, onSectionChange]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key >= '1' && e.key <= '9') {
        const targetIdx = parseInt(e.key, 10) - 1;
        if (targetIdx < SECTIONS.length) {
          onSectionChange(SECTIONS[targetIdx].id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (e.key === '0') {
        onSectionChange(SECTIONS[9].id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onSectionChange]);

  // Fullscreen change listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <div className="min-h-screen bg-porcelain text-midnight flex flex-col font-sans selection:bg-petrol selection:text-white">
      {/* Fixed Top Editorial Header */}
      <Navigation
        currentSection={currentSection}
        onSelectSection={(id) => {
          onSectionChange(id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPrev={handlePrev}
        onNext={handleNext}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onDownloadPdf={onDownloadPdf}
      />

      {/* Main Slide Presentation Stage: with precise padding so zero content overlaps */}
      <main className="flex-1 pt-20 pb-20 w-full bg-porcelain">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
