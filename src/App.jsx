import React, { useState } from 'react';
import PresentationShell from './components/PresentationShell';
import Section01Cover from './sections/Section01Cover';
import Section02CompanyProfile from './sections/Section02CompanyProfile';
import Section03IndustryLandscape from './sections/Section03IndustryLandscape';
import Section04BalanceSheet from './sections/Section04BalanceSheet';
import Section05IncomeStatement from './sections/Section05IncomeStatement';
import Section06ChangesInEquity from './sections/Section06ChangesInEquity';
import Section07HorizontalAnalysis from './sections/Section07HorizontalAnalysis';
import Section08VerticalAnalysis from './sections/Section08VerticalAnalysis';
import Section09FinancialFindings from './sections/Section09FinancialFindings';
import Section10ConclusionReferences from './sections/Section10ConclusionReferences';

export default function App() {
  const [currentSection, setCurrentSection] = useState("s01");

  const renderSection = () => {
    switch (currentSection) {
      case "s01":
        return <Section01Cover onExplore={() => setCurrentSection("s02")} />;
      case "s02":
        return <Section02CompanyProfile />;
      case "s03":
        return <Section03IndustryLandscape />;
      case "s04":
        return <Section04BalanceSheet />;
      case "s05":
        return <Section05IncomeStatement />;
      case "s06":
        return <Section06ChangesInEquity />;
      case "s07":
        return <Section07HorizontalAnalysis />;
      case "s08":
        return <Section08VerticalAnalysis />;
      case "s09":
        return <Section09FinancialFindings />;
      case "s10":
        return <Section10ConclusionReferences onRestart={() => setCurrentSection("s01")} />;
      default:
        return <Section01Cover onExplore={() => setCurrentSection("s02")} />;
    }
  };

  return (
    <PresentationShell
      currentSection={currentSection}
      onSectionChange={setCurrentSection}
    >
      {renderSection()}
    </PresentationShell>
  );
}
