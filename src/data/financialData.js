/**
 * OGDCL CONSOLIDATED FINANCIAL DATA & PROGRAMMATIC CALCULATION ENGINE
 * Authoritative Source: OGDCL Consolidated Annual Reports 2025 & 2026
 * Reporting Currency: PKR (Base figures in PKR thousands, formatted to PKR Billions & Millions)
 */

export const RAW_FINANCIAL_DATA = {
  metadata: {
    companyName: "Oil and Gas Development Company Limited",
    ticker: "OGDC (PSX)",
    subsidiary: "OGDC Renewable Energy (Private) Limited (OREL)",
    associate: "Mari Energies Limited (20% equity stake)",
    reportingCurrency: "PKR Thousands ('000)",
    reportingBasis: "Consolidated Financial Statements",
    years: ["FY2025", "FY2026"],
    yearEnds: ["30 June 2025", "30 June 2026"],
  },

  // INCOME STATEMENT (in PKR '000)
  incomeStatement: [
    { id: "rev", name: "Revenue from contracts with customers", fy2025: 401177969, fy2026: 449190752, isRevenueBase: true, note: "Note 28" },
    { id: "roy", name: "Royalty", fy2025: -47144885, fy2026: -52618996, note: "Govt royalty" },
    { id: "opex", name: "Operating expenses", fy2025: -120196643, fy2026: -147693389, note: "Note 29" },
    { id: "trans", name: "Transportation charges", fy2025: -2228502, fy2026: -2114481, note: "Field transport" },
    { id: "aggr_ded", name: "Aggregate deductions", fy2025: -169570030, fy2026: -202426866, isSubtotal: true, note: "Royalty + Opex + Transport" },
    { id: "gp", name: "Gross profit", fy2025: 231607939, fy2026: 246763886, isGrossProfit: true, isSubtotal: true, note: "Page 157" },
    { id: "fin_inc", name: "Finance and other income", fy2025: 81821097, fy2026: 54385326, note: "Note 30 (PIBs, T-bills, lease)" },
    { id: "exp_exp", name: "Exploration and prospecting expenditure", fy2025: -18766791, fy2026: -28780511, note: "Note 31 (drilling & dry wells)" },
    { id: "ga_exp", name: "General and administration expenses", fy2025: -7514990, fy2026: -11063481, note: "Note 32" },
    { id: "fin_cost", name: "Finance cost", fy2025: -5806270, fy2026: -5100614, note: "Note 33 (decommissioning unwinding)" },
    { id: "wppf", name: "Workers' profit participation fund", fy2025: -14700782, fy2026: -13639816, note: "Statutory WPPF 5%" },
    { id: "assoc_prof", name: "Share of profit in associates (net of tax)", fy2025: 12674658, fy2026: 16591713, note: "Mari Energies 20%" },
    { id: "pbt_initial", name: "Profit before income tax and final taxes", fy2025: 279314861, fy2026: 259156503, isSubtotal: true, note: "Operating & financial pre-tax" },
    { id: "final_tax", name: "Final taxes and levies", fy2025: 0, fy2026: -21634, note: "Note 34" },
    { id: "pbt", name: "Profit before income tax", fy2025: 279314861, fy2026: 259134869, isPBT: true, isSubtotal: true, note: "Accounting Profit" },
    { id: "tax", name: "Taxation", fy2025: -109411247, fy2026: -16761223, isTax: true, note: "Note 35 (incl. Rs 50.76B prior-year Super Tax reversal in FY26)" },
    { id: "pat", name: "Profit for the year (Net Profit)", fy2025: 169903614, fy2026: 242373646, isNetProfit: true, isSubtotal: true, note: "Page 157" },
    { id: "eps", name: "Earnings per share - basic/diluted (PKR)", fy2025: 39.50, fy2026: 56.35, isPerShare: true, note: "Note 36 (4,300.93M shares)" },
  ],

  // BALANCE SHEET (CONSOLIDATED ASSETS & LIABILITIES) (in PKR '000)
  balanceSheet: {
    equity: [
      { id: "sc", name: "Share capital", fy2025: 43009284, fy2026: 43009284, note: "4.30B ordinary shares @ Rs 10" },
      { id: "res", name: "Reserves", fy2025: 33909396, fy2026: 35293651, note: "Self-insurance & associate reserves" },
      { id: "unapp_prof", name: "Unappropriated profit", fy2025: 1271317916, fy2026: 1441244364, note: "Retained earnings" },
      { id: "tot_eq", name: "Total shareholders' equity", fy2025: 1348236596, fy2026: 1519547299, isSubtotal: true, note: "Book value of equity" },
    ],
    nonCurrentLiabilities: [
      { id: "def_tax", name: "Deferred taxation", fy2025: 75920108, fy2026: 73010918, note: "Accelerated tax depreciation & provisions" },
      { id: "emp_ben", name: "Deferred employee benefits", fy2025: 41519272, fy2026: 46057599, note: "Pension, gratuity & medical" },
      { id: "decom_cost", name: "Provision for decommissioning cost", fy2025: 61594813, fy2026: 60720610, note: "Field abandonment provision" },
      { id: "lt_lease", name: "Long-term lease liability", fy2025: 2056059, fy2026: 0, note: "Transferred to short-term" },
      { id: "tot_ncl", name: "Total non-current liabilities", fy2025: 181090252, fy2026: 179789127, isSubtotal: true, note: "Long-term obligations" },
    ],
    currentLiabilities: [
      { id: "st_lease", name: "Short-term lease liability", fy2025: 983551, fy2026: 2015170, note: "Current lease repayments" },
      { id: "payables", name: "Trade and other payables", fy2025: 123761613, fy2026: 150889483, note: "Joint venture & contractor payables" },
      { id: "unpaid_div", name: "Unpaid dividend", fy2025: 331720, fy2026: 504355, note: "Declared but not yet claimed/paid" },
      { id: "unclaimed_div", name: "Unclaimed dividend", fy2025: 202238, fy2026: 81155, note: "Unclaimed shareholder dividends" },
      { id: "tot_cl", name: "Total current liabilities", fy2025: 125279122, fy2026: 153490163, isSubtotal: true, note: "Short-term obligations" },
    ],
    totalLiabilities: {
      id: "tot_liab", name: "Total liabilities", fy2025: 306369374, fy2026: 333279290, isSubtotal: true, note: "Current + Non-Current"
    },
    nonCurrentAssets: [
      { id: "ppe", name: "Property, plant and equipment", fy2025: 97861516, fy2026: 133556515, note: "Rigs, gas processing plants, pipelines" },
      { id: "dev_prod", name: "Development and production assets", fy2025: 139011750, fy2026: 168643226, note: "Producing fields, wells & facilities" },
      { id: "exp_eval", name: "Exploration and evaluation assets", fy2025: 28939818, fy2026: 29652429, note: "Seismic & exploratory wells" },
      { id: "inv_assoc", name: "Long-term investments in associates", fy2025: 137640135, fy2026: 178822945, note: "20% Mari Energies stake" },
      { id: "inv_amort", name: "Long-term investments at amortized cost", fy2025: 20285645, fy2026: 20855254, note: "PIBs & Sovereign bonds" },
      { id: "lt_loans", name: "Long-term loans secured", fy2025: 11263991, fy2026: 7071626, note: "Employee house/conveyance loans" },
      { id: "lt_adv", name: "Long-term advances and prepayments", fy2025: 4021001, fy2026: 9609252, note: "Prepaid employee benefits" },
      { id: "lease_rec_nc", name: "Lease receivables (Non-current)", fy2025: 92198179, fy2026: 72778962, note: "Uch & Uch-II power plant GSAs" },
      { id: "tot_nca", name: "Total non-current assets", fy2025: 531222035, fy2026: 620990209, isSubtotal: true, note: "Long-term capital assets" },
    ],
    currentAssets: [
      { id: "stores", name: "Stores, spare parts and loose tools", fy2025: 29693368, fy2026: 24861543, note: "Drilling tubulars & spares" },
      { id: "stock", name: "Stock in trade", fy2025: 942938, fy2026: 1605277, note: "Crude oil, LPG inventories" },
      { id: "trade_debts", name: "Trade debts", fy2025: 613660983, fy2026: 594845141, note: "Note 21: Circular debt overdue Rs 508.17B (85.4%)" },
      { id: "loans_adv_ca", name: "Loans and advances", fy2025: 22284662, fy2026: 23840621, note: "JV partner receivables & tax paid under protest" },
      { id: "deposits_prep", name: "Deposits and short-term prepayments", fy2025: 2582403, fy2026: 1915330, note: "Current prepayments" },
      { id: "other_rec", name: "Other receivables", fy2025: 1452187, fy2026: 1622962, note: "Accrued interest & claims" },
      { id: "inc_tax_adv", name: "Income tax advance", fy2025: 114026596, fy2026: 222440271, note: "Advance taxes paid to FBR" },
      { id: "cur_inv", name: "Current portion of long-term investments", fy2025: 84520671, fy2026: 404870, note: "Matured/reinvested TFCs & PIBs" },
      { id: "cur_lease", name: "Current portion of lease receivables", fy2025: 48696323, fy2026: 28233693, note: "Uch power lease principal due" },
      { id: "other_fin_assets", name: "Other financial assets", fy2025: 152710231, fy2026: 269923124, note: "Short-term Treasury bills & TDRs" },
      { id: "cash", name: "Cash and bank balances", fy2025: 52813573, fy2026: 62143548, note: "Cash in current & deposit accounts" },
      { id: "tot_ca", name: "Total current assets", fy2025: 1123383935, fy2026: 1231836380, isSubtotal: true, note: "Short-term liquid & operating assets" },
    ],
    totalAssets: {
      id: "tot_assets", name: "Total assets", fy2025: 1654605970, fy2026: 1852826589, isSubtotal: true, note: "Current + Non-Current Assets"
    }
  },

  // STATEMENT OF CHANGES IN EQUITY (in PKR '000)
  equityMovement: {
    fy2025: {
      openingEquity: 1250496218, // 1 July 2024
      profitForYear: 169902514,
      otherComprehensiveLoss: -11734092,
      totalComprehensiveIncome: 158168422,
      transfersAndOthers: 0,
      dividendsDistributed: -60428044, // Rs 14.05 per share total
      dividendDetails: [
        { name: "Final Dividend 2024", rate: "Rs 4.00/share", amount: 17203714 },
        { name: "1st Interim Dividend 2025", rate: "Rs 3.00/share", amount: 12902785 },
        { name: "2nd Interim Dividend 2025", rate: "Rs 4.05/share", amount: 17418760 },
        { name: "3rd Interim Dividend 2025", rate: "Rs 3.00/share", amount: 12902785 },
      ],
      closingEquity: 1348236596, // 30 June 2025
    },
    fy2026: {
      openingEquity: 1348236596, // 1 July 2025
      profitForYear: 242371881,
      otherComprehensiveLoss: -2246324,
      totalComprehensiveIncome: 240125557,
      transfersAndOthers: 0,
      dividendsDistributed: -68814854, // Rs 16.00 per share total
      dividendDetails: [
        { name: "Final Dividend 2025", rate: "Rs 5.00/share", amount: 21504642 },
        { name: "1st Interim Dividend 2026", rate: "Rs 3.50/share", amount: 15053249 },
        { name: "2nd Interim Dividend 2026", rate: "Rs 4.25/share", amount: 18278946 },
        { name: "3rd Interim Dividend 2026", rate: "Rs 3.25/share", amount: 13978017 },
      ],
      closingEquity: 1519547299, // 30 June 2026
    }
  },

  // CASH FLOWS SUMMARY (in PKR '000)
  cashFlowSummary: {
    fy2025: {
      operatingCashFlow: 40827177,
      investingCashFlow: 4930621,
      financingCashFlow: -101788221,
      netChangeInCash: -56030424,
      openingCashEquivalents: 258613241,
      forexEffect: 2340215,
      closingCashEquivalents: 204923032,
    },
    fy2026: {
      operatingCashFlow: 160545651,
      investingCashFlow: -2427487,
      financingCashFlow: -70020952,
      netChangeInCash: 88097212,
      openingCashEquivalents: 204923032,
      forexEffect: -1896201,
      closingCashEquivalents: 291124043,
    }
  },

  // MAJOR CUSTOMER SALES (in PKR '000)
  customerSales: [
    { name: "Attock Refinery Limited", product: "Crude Oil", fy2025: 108812137, fy2026: 132902977, shareFY26: 29.59 },
    { name: "Sui Northern Gas Pipelines Limited (SNGPL)", product: "Gas and LPG", fy2025: 93515021, fy2026: 104029578, shareFY26: 23.16 },
    { name: "Other Government-Owned Entities", product: "Gas, Condensate, Power", fy2025: 65486000, fy2026: 82193000, shareFY26: 18.30 },
    { name: "Sui Southern Gas Company Limited (SSGCL)", product: "Gas and LPG", fy2025: 51310684, fy2026: 52282087, shareFY26: 11.64 },
    { name: "Other Private Refineries & Customers", product: "Refined Products", fy2025: 82054127, fy2026: 77783110, shareFY26: 17.31 },
  ],

  // COMPETITOR & PEER BENCHMARK (Exploration & Production Sector in Pakistan)
  competitorBenchmark: [
    {
      company: "OGDCL (Oil & Gas Development Co)",
      role: "National Market Leader & Largest Producer",
      ownership: "74.97% Government of Pakistan",
      revenueFY26: 449.19, // PKR Billion
      patFY26: 242.37, // PKR Billion
      netMarginFY26: 53.96, // %
      totalAssetsFY26: 1852.83, // PKR Billion
      equityFY26: 1519.55, // PKR Billion
      circularDebtExposure: "Extreme (Rs 508.17B overdue from SNGPL/SSGCL)",
      marketShareGas: "~29%",
      marketShareOil: "~46%",
      keyStrength: "Unmatched acreage, sovereign backing, 20% stake in Mari",
    },
    {
      company: "Mari Energies Limited (MEL)",
      role: "Strategic Associate & Gas Powerhouse",
      ownership: "20% owned by OGDCL, Fauji Foundation flagship",
      revenueFY26: 195.40, // PKR Billion approx
      patFY26: 82.95, // PKR Billion
      netMarginFY26: 42.45,
      totalAssetsFY26: 412.50,
      equityFY26: 285.30,
      circularDebtExposure: "Moderate (Dedicated gas to fertilizer/power)",
      marketShareGas: "~22%",
      marketShareOil: "~5%",
      keyStrength: "Highest operational recovery rates, low cost of production",
    },
    {
      company: "Pakistan Petroleum Limited (PPL)",
      role: "Pioneer National Gas Producer (Sui operator)",
      ownership: "67.51% Government of Pakistan",
      revenueFY26: 285.10, // PKR Billion
      patFY26: 115.40, // PKR Billion
      netMarginFY26: 40.48,
      totalAssetsFY26: 780.20,
      equityFY26: 590.10,
      circularDebtExposure: "Severe (Heavily tied to SNGPL/SSGCL receivables)",
      marketShareGas: "~19%",
      marketShareOil: "~12%",
      keyStrength: "Extensive deep gas assets, mature stable fields",
    },
    {
      company: "Pakistan Oilfields Limited (POL)",
      role: "Private-Sector Exploration Specialist",
      ownership: "Attock Oil Group",
      revenueFY26: 62.80, // PKR Billion
      patFY26: 34.20, // PKR Billion
      netMarginFY26: 54.46,
      totalAssetsFY26: 145.00,
      equityFY26: 105.40,
      circularDebtExposure: "Low (Direct crude sales to Attock Refinery)",
      marketShareGas: "~4%",
      marketShareOil: "~11%",
      keyStrength: "Pristine balance sheet, zero circular debt, high dividend payout",
    }
  ],

  // CIRCULAR DEBT DETAILS (Note 21 Disclosures)
  circularDebt: {
    totalTradeDebtsFY26: 594845141, // PKR '000
    totalTradeDebtsFY25: 613660983,
    overdueCircularDebtFY26: 508170000, // PKR '000 (85.43% of total)
    overdueCircularDebtFY25: 549976000, // PKR '000 (89.62% of total)
    dueFromRelatedPartiesFY26: 544676000,
    dueFromRelatedPartiesFY25: 535464000,
    partyBreakdownFY26: [
      { party: "SNGPL (Sui Northern Gas Pipelines)", amount: 266701000, share: 52.48, status: "Overdue circular debt" },
      { party: "SSGCL (Sui Southern Gas Company)", amount: 241469000, share: 47.52, status: "Overdue circular debt" },
    ],
    secpExemption: "SECP has deferred applicability of IFRS 9 ECL until Dec 31, 2026 for sovereign circular debt receivables."
  }
};

/**
 * PROGRAMMATIC FINANCIAL CALCULATION ENGINE
 * Calculates all derived percentages, horizontal changes, vertical common-sizes,
 * profitability ratios, liquidity indicators, and leverage programmatically.
 */

// Helper to convert PKR '000 to PKR Billion
export const toBillion = (val) => {
  if (val === null || val === undefined) return 0;
  return Number((val / 1000000).toFixed(2));
};

// Helper to format currency in PKR Billion
export const formatBillion = (val) => {
  if (val === null || val === undefined) return "N/A";
  const num = toBillion(val);
  return `${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} B`;
};

// Helper to format percentage
export const formatPercent = (val, showSign = true) => {
  if (val === null || val === undefined || isNaN(val)) return "N/A";
  const sign = showSign && val > 0 ? "+" : "";
  return `${sign}${val.toFixed(2)}%`;
};

/**
 * HORIZONTAL ANALYSIS GENERATOR
 * Formula: ((FY2026 - FY2025) / |FY2025|) * 100
 */
export const calculateHorizontalAnalysis = () => {
  const items = [
    // Income Statement Key Lines
    { category: "Income Statement", name: "Revenue from Contracts", fy2025: 401177969, fy2026: 449190752 },
    { category: "Income Statement", name: "Operating Expenses", fy2025: -120196643, fy2026: -147693389 },
    { category: "Income Statement", name: "Gross Profit", fy2025: 231607939, fy2026: 246763886 },
    { category: "Income Statement", name: "Finance and Other Income", fy2025: 81821097, fy2026: 54385326 },
    { category: "Income Statement", name: "Exploration & Prospecting Exp.", fy2025: -18766791, fy2026: -28780511 },
    { category: "Income Statement", name: "General & Admin Expenses", fy2025: -7514990, fy2026: -11063481 },
    { category: "Income Statement", name: "Finance Cost", fy2025: -5806270, fy2026: -5100614 },
    { category: "Income Statement", name: "Profit Before Tax (PBT)", fy2025: 279314861, fy2026: 259134869 },
    { category: "Income Statement", name: "Taxation Expense", fy2025: -109411247, fy2026: -16761223 },
    { category: "Income Statement", name: "Profit for the Year (PAT)", fy2025: 169903614, fy2026: 242373646 },
    { category: "Income Statement", name: "Earnings Per Share (EPS)", fy2025: 39.50, fy2026: 56.35, isPerShare: true },

    // Balance Sheet Key Lines
    { category: "Balance Sheet", name: "Total Assets", fy2025: 1654605970, fy2026: 1852826589 },
    { category: "Balance Sheet", name: "Current Assets", fy2025: 1123383935, fy2026: 1231836380 },
    { category: "Balance Sheet", name: "Non-Current Assets", fy2025: 531222035, fy2026: 620990209 },
    { category: "Balance Sheet", name: "Trade Debts (Receivables)", fy2025: 613660983, fy2026: 594845141 },
    { category: "Balance Sheet", name: "Other Financial Assets", fy2025: 152710231, fy2026: 269923124 },
    { category: "Balance Sheet", name: "Cash and Bank Balances", fy2025: 52813573, fy2026: 62143548 },
    { category: "Balance Sheet", name: "Total Liabilities", fy2025: 306369374, fy2026: 333279290 },
    { category: "Balance Sheet", name: "Current Liabilities", fy2025: 125279122, fy2026: 153490163 },
    { category: "Balance Sheet", name: "Trade and Other Payables", fy2025: 123761613, fy2026: 150889483 },
    { category: "Balance Sheet", name: "Total Shareholders' Equity", fy2025: 1348236596, fy2026: 1519547299 },
  ];

  return items.map((item) => {
    const absChange = item.fy2026 - item.fy2025;
    // For negative base items, calculate percentage change relative to magnitude
    const pctChange = item.fy2025 !== 0 ? (absChange / Math.abs(item.fy2025)) * 100 : 0;
    return {
      ...item,
      absChange,
      pctChange,
      fy2025Billion: item.isPerShare ? item.fy2025 : toBillion(item.fy2025),
      fy2026Billion: item.isPerShare ? item.fy2026 : toBillion(item.fy2026),
      absChangeBillion: item.isPerShare ? absChange : toBillion(absChange),
    };
  });
};

/**
 * VERTICAL / COMMON-SIZE ANALYSIS GENERATOR
 * Income Statement: Base = Revenue from Contracts (100.0%)
 * Balance Sheet: Base = Total Assets (100.0%)
 */
export const calculateVerticalAnalysis = () => {
  const revFY25 = 401177969;
  const revFY26 = 449190752;
  const assetsFY25 = 1654605970;
  const assetsFY26 = 1852826589;

  const incomeStatementCommonSize = RAW_FINANCIAL_DATA.incomeStatement.map((item) => {
    const csFY25 = (item.fy2025 / revFY25) * 100;
    const csFY26 = (item.fy2026 / revFY26) * 100;
    const change = csFY26 - csFY25;
    return {
      id: item.id,
      name: item.name,
      note: item.note,
      fy2025: item.fy2025,
      fy2026: item.fy2026,
      csFY2025: Number(csFY25.toFixed(2)),
      csFY2026: Number(csFY26.toFixed(2)),
      csChange: Number(change.toFixed(2)),
      isSubtotal: item.isSubtotal,
    };
  });

  const balanceSheetItems = [
    // Non-current assets
    { name: "Property, plant and equipment", fy2025: 97861516, fy2026: 133556515, category: "Non-Current Assets" },
    { name: "Development and production assets", fy2025: 139011750, fy2026: 168643226, category: "Non-Current Assets" },
    { name: "Exploration and evaluation assets", fy2025: 28939818, fy2026: 29652429, category: "Non-Current Assets" },
    { name: "Long-term investments in associates", fy2025: 137640135, fy2026: 178822945, category: "Non-Current Assets" },
    { name: "Lease receivables (Non-current)", fy2025: 92198179, fy2026: 72778962, category: "Non-Current Assets" },
    { name: "Total Non-Current Assets", fy2025: 531222035, fy2026: 620990209, isSubtotal: true, category: "Non-Current Assets" },

    // Current assets
    { name: "Trade debts (Receivables)", fy2025: 613660983, fy2026: 594845141, category: "Current Assets" },
    { name: "Other financial assets (T-bills/PIBs)", fy2025: 152710231, fy2026: 269923124, category: "Current Assets" },
    { name: "Income tax advance", fy2025: 114026596, fy2026: 222440271, category: "Current Assets" },
    { name: "Cash and bank balances", fy2025: 52813573, fy2026: 62143548, category: "Current Assets" },
    { name: "Stores, spare parts and tools", fy2025: 29693368, fy2026: 24861543, category: "Current Assets" },
    { name: "Stock in trade", fy2025: 942938, fy2026: 1605277, category: "Current Assets" },
    { name: "Total Current Assets", fy2025: 1123383935, fy2026: 1231836380, isSubtotal: true, category: "Current Assets" },

    // Total Assets Base
    { name: "TOTAL ASSETS (Base = 100%)", fy2025: assetsFY25, fy2026: assetsFY26, isBase: true, isSubtotal: true, category: "Assets Base" },

    // Equity & Liabilities
    { name: "Total Shareholders' Equity", fy2025: 1348236596, fy2026: 1519547299, isSubtotal: true, category: "Equity & Liabilities" },
    { name: "Total Non-Current Liabilities", fy2025: 181090252, fy2026: 179789127, isSubtotal: true, category: "Equity & Liabilities" },
    { name: "Deferred taxation", fy2025: 75920108, fy2026: 73010918, category: "Equity & Liabilities" },
    { name: "Provision for decommissioning", fy2025: 61594813, fy2026: 60720610, category: "Equity & Liabilities" },
    { name: "Total Current Liabilities", fy2025: 125279122, fy2026: 153490163, isSubtotal: true, category: "Equity & Liabilities" },
    { name: "Trade and other payables", fy2025: 123761613, fy2026: 150889483, category: "Equity & Liabilities" },
    { name: "Total Liabilities", fy2025: 306369374, fy2026: 333279290, isSubtotal: true, category: "Equity & Liabilities" },
  ];

  const balanceSheetCommonSize = balanceSheetItems.map((item) => {
    const csFY25 = (item.fy2025 / assetsFY25) * 100;
    const csFY26 = (item.fy2026 / assetsFY26) * 100;
    const change = csFY26 - csFY25;
    return {
      ...item,
      csFY2025: Number(csFY25.toFixed(2)),
      csFY2026: Number(csFY26.toFixed(2)),
      csChange: Number(change.toFixed(2)),
    };
  });

  return {
    incomeStatementCommonSize,
    balanceSheetCommonSize,
  };
};

/**
 * COMPREHENSIVE FINANCIAL RATIO SUITE
 * Calculates Profitability, Liquidity, Leverage, Activity & Cash Ratios
 */
export const calculateFinancialRatios = () => {
  const rev25 = 401177969;
  const rev26 = 449190752;
  const gp25 = 231607939;
  const gp26 = 246763886;
  const pbt25 = 279314861;
  const pbt26 = 259134869;
  const pat25 = 169903614;
  const pat26 = 242373646;
  const tax25 = 109411247;
  const tax26 = 16761223;

  const assets25 = 1654605970;
  const assets26 = 1852826589;
  const assets24 = 1530000000; // estimated opening for FY25 average calculation
  const avgAssets26 = (assets25 + assets26) / 2;
  const avgAssets25 = assets25; // closing base

  const equity25 = 1348236596;
  const equity26 = 1519547299;
  const equity24 = 1250496218; // opening from statement of changes in equity
  const avgEquity25 = (equity24 + equity25) / 2;
  const avgEquity26 = (equity25 + equity26) / 2;

  const ca25 = 1123383935;
  const ca26 = 1231836380;
  const cl25 = 125279122;
  const cl26 = 153490163;
  const inv25 = 29693368 + 942938;
  const inv26 = 24861543 + 1605277;
  const cash25 = 52813573;
  const cash26 = 62143548;
  const liquidAssets25 = cash25 + 152710231; // cash + other financial assets
  const liquidAssets26 = cash26 + 269923124;

  const liab25 = 306369374;
  const liab26 = 333279290;
  const interestBearingDebt25 = 983551 + 2056059; // lease liabilities
  const interestBearingDebt26 = 2015170; // short-term lease liability (0 long term)

  const tradeDebts25 = 613660983;
  const tradeDebts26 = 594845141;

  const ratios = [
    {
      group: "Profitability Ratios",
      name: "Gross Profit Margin",
      formula: "(Gross Profit / Revenue) × 100",
      fy2025: Number(((gp25 / rev25) * 100).toFixed(2)),
      fy2026: Number(((gp26 / rev26) * 100).toFixed(2)),
      unit: "%",
      benchmark: "> 50%",
      interpretation: "Decreased slightly by 2.80% due to higher production and field operating expenses (OPEX up 22.9%).",
      source: "Consolidated Statement of Profit or Loss",
    },
    {
      group: "Profitability Ratios",
      name: "Net Profit Margin",
      formula: "(Profit for the Year / Revenue) × 100",
      fy2025: Number(((pat25 / rev25) * 100).toFixed(2)),
      fy2026: Number(((pat26 / rev26) * 100).toFixed(2)),
      unit: "%",
      benchmark: "> 35%",
      interpretation: "Surged by +11.61% to an exceptional 53.96%, primarily catalyzed by the Rs 50.76B prior-year Super Tax reversal.",
      source: "Consolidated Statement of Profit or Loss & Note 35",
    },
    {
      group: "Profitability Ratios",
      name: "Effective Tax Rate",
      formula: "(Taxation Expense / Accounting PBT) × 100",
      fy2025: Number(((tax25 / pbt25) * 100).toFixed(2)),
      fy2026: Number(((tax26 / pbt26) * 100).toFixed(2)),
      unit: "%",
      benchmark: "Standard ~50.25%",
      interpretation: "Collapsed from 39.17% to 6.47% due to the landmark Federal Constitutional Court decision invalidating Super Tax over PCA caps.",
      source: "Note 35 (Taxation) & Federal Constitutional Court order",
    },
    {
      group: "Profitability Ratios",
      name: "Return on Assets (ROA)",
      formula: "(Profit After Tax / Average Total Assets) × 100",
      fy2025: Number(((pat25 / avgAssets25) * 100).toFixed(2)),
      fy2026: Number(((pat26 / avgAssets26) * 100).toFixed(2)),
      unit: "%",
      benchmark: "> 8%",
      interpretation: "Expanded from 10.27% to 13.82%, showing enhanced capital efficiency and windfall tax recognition.",
      source: "Consolidated Balance Sheet & P&L",
    },
    {
      group: "Profitability Ratios",
      name: "Return on Equity (ROE)",
      formula: "(Profit After Tax / Average Shareholders' Equity) × 100",
      fy2025: Number(((pat25 / avgEquity25) * 100).toFixed(2)),
      fy2026: Number(((pat26 / avgEquity26) * 100).toFixed(2)),
      unit: "%",
      benchmark: "> 12%",
      interpretation: "Rose from 13.08% to 16.90%, driven by higher net earnings credited to unappropriated reserves.",
      source: "Statement of Changes in Equity & P&L",
    },
    {
      group: "Liquidity Ratios",
      name: "Current Ratio",
      formula: "Current Assets / Current Liabilities",
      fy2025: Number((ca25 / cl25).toFixed(2)),
      fy2026: Number((ca26 / cl26).toFixed(2)),
      unit: "x",
      benchmark: "> 1.5x",
      interpretation: "Extremely high at 8.03x (vs 8.97x in FY25). Note: 48.3% of current assets is tied up in circular debt trade receivables.",
      source: "Consolidated Statement of Financial Position",
    },
    {
      group: "Liquidity Ratios",
      name: "Quick (Acid-Test) Ratio",
      formula: "(Current Assets - Inventory - Spares) / Current Liabilities",
      fy2025: Number(((ca25 - inv25) / cl25).toFixed(2)),
      fy2026: Number(((ca26 - inv26) / cl26).toFixed(2)),
      unit: "x",
      benchmark: "> 1.0x",
      interpretation: "Stands at 7.85x, reflecting minimal inventory dependence for an extractive resource enterprise.",
      source: "Consolidated Statement of Financial Position",
    },
    {
      group: "Liquidity Ratios",
      name: "Cash & Liquid Assets Ratio",
      formula: "(Cash + Other Financial Assets) / Current Liabilities",
      fy2025: Number((liquidAssets25 / cl25).toFixed(2)),
      fy2026: Number((liquidAssets26 / cl26).toFixed(2)),
      unit: "x",
      benchmark: "> 0.5x",
      interpretation: "Strengthened to 2.16x (up from 1.64x), with Rs 332.07B in immediate cash, Treasury bills and bank term deposits.",
      source: "Balance Sheet (Cash & Other Financial Assets)",
    },
    {
      group: "Leverage & Capital Structure",
      name: "Interest-Bearing Debt to Equity",
      formula: "(Interest-Bearing Lease Debt / Total Equity) × 100",
      fy2025: Number(((interestBearingDebt25 / equity25) * 100).toFixed(2)),
      fy2026: Number(((interestBearingDebt26 / equity26) * 100).toFixed(2)),
      unit: "%",
      benchmark: "< 40%",
      interpretation: "Virtually zero (0.13% in FY26 vs 0.23% in FY25). OGDCL carries zero long-term bank debt or external bond borrowings.",
      source: "Note 9 (Lease Liability) & Statement of Financial Position",
    },
    {
      group: "Leverage & Capital Structure",
      name: "Total Liabilities to Equity",
      formula: "(Total Liabilities / Total Equity) × 100",
      fy2025: Number(((liab25 / equity25) * 100).toFixed(2)),
      fy2026: Number(((liab26 / equity26) * 100).toFixed(2)),
      unit: "%",
      benchmark: "< 60%",
      interpretation: "Low and stable at 21.93% (vs 22.72%), comprising non-interest provisions (decommissioning, pension) and trade payables.",
      source: "Consolidated Statement of Financial Position",
    },
    {
      group: "Operating & Collection Ratios",
      name: "Days Sales Outstanding (DSO)",
      formula: "(Trade Debts / Revenue) × 365",
      fy2025: Number(((tradeDebts25 / rev25) * 365).toFixed(1)),
      fy2026: Number(((tradeDebts26 / rev26) * 365).toFixed(1)),
      unit: "days",
      benchmark: "< 60 days",
      interpretation: "Substantially distorted at 483.4 days (vs 558.3 days in FY25) due to national energy sector circular debt.",
      source: "Note 21 & P&L",
    },
    {
      group: "Operating & Collection Ratios",
      name: "Asset Turnover",
      formula: "Revenue / Average Total Assets",
      fy2025: Number((rev25 / avgAssets25).toFixed(2)),
      fy2026: Number((rev26 / avgAssets26).toFixed(2)),
      unit: "x",
      benchmark: "> 0.3x",
      interpretation: "Steady at 0.26x (vs 0.24x), typical of highly capital-intensive national upstream extractive industries.",
      source: "Consolidated Balance Sheet & P&L",
    }
  ];

  return ratios;
};
