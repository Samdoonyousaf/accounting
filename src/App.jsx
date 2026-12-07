import React, { useState, useEffect, useCallback } from 'react';
import PresentationShell from './components/PresentationShell';
import Section01Cover from './sections/Section01Cover';
import Section02CompanyProfile from './sections/Section02CompanyProfile';
import Section05IncomeStatement from './sections/Section05IncomeStatement';
import Section03ProfitabilityComparison from './sections/Section03ProfitabilityComparison';
import Section04BalanceSheet from './sections/Section04BalanceSheet';
import Section06ChangesInEquity from './sections/Section06ChangesInEquity';
import Section07HorizontalAnalysis from './sections/Section07HorizontalAnalysis';
import Section08VerticalAnalysis from './sections/Section08VerticalAnalysis';
import Section09FinancialFindings from './sections/Section09FinancialFindings';
import Section10ConclusionReferences from './sections/Section10ConclusionReferences';
import Section11ThankYou from './sections/Section11ThankYou';

export default function App() {
  const [currentSection, setCurrentSection] = useState('s01');
  const [isPrinting, setIsPrinting] = useState(false);

  const handleDownloadPdf = useCallback(() => {
    setIsPrinting(true);
  }, []);

  useEffect(() => {
    if (!isPrinting) return;
    const timer = setTimeout(() => {
      window.print();
    }, 650);

    const handleAfterPrint = () => {
      setIsPrinting(false);
    };

    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [isPrinting]);

  const renderSection = () => {
    switch (currentSection) {
      case 's01':
        return <Section01Cover onExplore={() => setCurrentSection('s02')} />;
      case 's02':
        return <Section02CompanyProfile />;
      case 's03':
        return <Section05IncomeStatement />;
      case 's04':
        return <Section03ProfitabilityComparison />;
      case 's05':
        return <Section04BalanceSheet />;
      case 's06':
        return <Section06ChangesInEquity />;
      case 's07':
        return <Section07HorizontalAnalysis />;
      case 's08':
        return <Section08VerticalAnalysis />;
      case 's09':
        return <Section09FinancialFindings />;
      case 's10':
        return (
          <Section10ConclusionReferences
            onRestart={() => setCurrentSection('s01')}
            onDownloadPdf={handleDownloadPdf}
          />
        );
      case 's11':
        return <Section11ThankYou />;
      default:
        return <Section01Cover onExplore={() => setCurrentSection('s02')} />;
    }
  };

  if (isPrinting) {
    return (
      <div className="bg-porcelain text-midnight min-h-screen">
        <div className="no-print fixed top-4 right-4 z-50 bg-midnight text-porcelain px-4 py-2.5 rounded-xl shadow-md flex items-center gap-3 text-xs font-mono">
          <span>Preparing all 11 slides for PDF export...</span>
          <button
            onClick={() => setIsPrinting(false)}
            className="px-2.5 py-1 rounded bg-petrol text-white font-bold hover:bg-petrol-light"
          >
            Back to Slides
          </button>
        </div>
        <div className="print-section-break py-4">
          <Section01Cover onExplore={() => {}} />
        </div>
        <div className="print-section-break">
          <Section02CompanyProfile />
        </div>
        <div className="print-section-break">
          <Section05IncomeStatement />
        </div>
        <div className="print-section-break">
          <Section03ProfitabilityComparison />
        </div>
        <div className="print-section-break">
          <Section04BalanceSheet />
        </div>
        <div className="print-section-break">
          <Section06ChangesInEquity />
        </div>
        <div className="print-section-break">
          <Section07HorizontalAnalysis printAllTabs={true} />
        </div>
        <div className="print-section-break">
          <Section08VerticalAnalysis printAllTabs={true} />
        </div>
        <div className="print-section-break">
          <Section09FinancialFindings />
        </div>
        <div className="print-section-break">
          <Section10ConclusionReferences onRestart={() => {}} onDownloadPdf={handleDownloadPdf} />
        </div>
        <div className="print-section-break">
          <Section11ThankYou />
        </div>
      </div>
    );
  }

  return (
    <PresentationShell
      currentSection={currentSection}
      onSectionChange={setCurrentSection}
      onDownloadPdf={handleDownloadPdf}
    >
      {renderSection()}
    </PresentationShell>
  );
}
