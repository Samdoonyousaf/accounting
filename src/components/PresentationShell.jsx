import React, { useState, useEffect, useCallback } from 'react';
import Navigation, { SECTIONS } from './Navigation';

export default function PresentationShell({
  children,
  currentSection,
  onSectionChange,
  onDownloadPdf,
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeIndex = SECTIONS.findIndex((s) => s.id === currentSection);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentSection]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      onSectionChange(SECTIONS[activeIndex - 1].id);
    }
  }, [activeIndex, onSectionChange]);

  const handleNext = useCallback(() => {
    if (activeIndex < SECTIONS.length - 1) {
      onSectionChange(SECTIONS[activeIndex + 1].id);
    }
  }, [activeIndex, onSectionChange]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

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
        }
      } else if (e.key === '0') {
        onSectionChange(SECTIONS[9].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onSectionChange]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <div className="min-h-screen bg-porcelain text-midnight flex flex-col font-sans selection:bg-petrol selection:text-white">
      <Navigation
        currentSection={currentSection}
        onSelectSection={onSectionChange}
        onPrev={handlePrev}
        onNext={handleNext}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onDownloadPdf={onDownloadPdf}
      />

      <main className="flex-1 pt-20 pb-20 w-full bg-porcelain">
        <div className="w-full">{children}</div>
      </main>
    </div>
  );
}
