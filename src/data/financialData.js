/**
 * OGDCL CONSOLIDATED FINANCIAL DATA & PROGRAMMATIC CALCULATION ENGINE
 * Authoritative Source: OGDCL Consolidated Annual Reports 2025 & 2026
 * Printed Page Mapping:
 *   - AR 2026 Consolidated Financial Statements: pp. 308–313; Notes 1–51: pp. 314–399
 *   - AR 2025 Consolidated Financial Statements: pp. 264–269; Notes 1–49: pp. 270–355
 * Reporting Currency: PKR (Base figures in PKR thousands, formatted to PKR Billions & Millions)
 */

export const RAW_FINANCIAL_DATA = {
  metadata: {
    companyName: "Oil and Gas Development Company Limited",
    ticker: "OGDC (PSX & LSE GDRs)",
    subsidiary: "OGDC Renewable Energy (Private) Limited (OREL, 100% owned, pre-commencement)",
    associates: [
      "Mari Energies Limited (MEL, 20% stake)",
      "Pakistan International Oil Limited (PIOL, 25% stake)",
      "Pakistan Minerals (Private) Limited (PMPL, 33.33% stake / 8.33% effective in Reko Diq)",
    ],
    reportingCurrency: "PKR Thousands ('000)",
    reportingBasis: "Audited Consolidated Financial Statements",
    years: ["FY2025", "FY2026"],
    yearEnds: ["30 June 2025", "30 June 2026"],
    issuedShares: 4300928400,
    totalAssetsFY24: 1604254040, // Audited Consolidated Balance Sheet as at 30 June 2024 (AR2025 p. 265)
    totalEquityFY24: 1250496218, // Audited Consolidated Balance Sheet as at 30 June 2024 (AR2025 p. 264)
  },

  // OWNERSHIP STRUCTURE (As at 30 June 2026, AR2026 pp. 404–405 & Note 4.1 p. 334)
  ownershipStructure: {
    issuedShares: 4300928400,
    gopDirect: { shares: 2902148181, pct: 67.48, label: "Government of Pakistan (Direct)" },
    privatisationCommission: { shares: 322460900, pct: 7.50, label: "Privatisation Commission of Pakistan" },
    gopCombinedAtYearEnd: { shares: 3224609081, pct: 74.97, label: "Total GoP Holding at 30 June 2026" },
    oeet: { shares: 432189039, pct: 10.05, label: "OGDCL Employees' Empowerment Trust (transferred to GoP on 8 July 2026)" },
    gopPostTransfer: { shares: 3656798120, pct: 85.02, label: "Total GoP Holding Post-8 July 2026" },
    freeFloat: { shares: 644130280, pct: 14.98, label: "Institutions, Mutual Funds & General Public" },
  },

  // PRODUCT REVENUE & MARKET SHARE (AR2026 Note 28 pp. 364–365 & Company Profile pp. 8–9, Directors' Report p. 112)
  productRevenue: {
    grossRevenueFY25: 450123003,
    grossRevenueFY26: 500095653,
    govtLeviesFY25: -48945034,
    govtLeviesFY26: -50904901,
    netRevenueFY25: 401177969,
    netRevenueFY26: 449190752,
    items: [
      { id: "gas", name: "Natural Gas", grossFY25: 214236502, grossFY26: 229179475, grossShareFY26: 45.83, netShareFY26: 42, nationalOutputShare: "28%", dailyAvg: "667 MMcf/day", fields: "Uch, Qadirpur, KPD-TAY, Nashpa, Sinjhoro" },
      { id: "oil", name: "Crude Oil", grossFY25: 187035698, grossFY26: 220601176, grossShareFY26: 44.11, netShareFY26: 49, nationalOutputShare: "51%", dailyAvg: "32,861 BBL/day", fields: "Nashpa, Pasakhi, Kunnar, Chanda, Rajian, Mela, Sinjhoro" },
      { id: "lpg", name: "LPG", grossFY25: 48098417, grossFY26: 48945752, grossShareFY26: 9.79, netShareFY26: 9, nationalOutputShare: "33%", dailyAvg: "670 Tons/day", fields: "Nashpa, KPD-TAY, Sinjhoro, Bobi, Kunnar" },
      { id: "sulphur", name: "Sulphur", grossFY25: 752386, grossFY26: 1369250, grossShareFY26: 0.27, netShareFY26: null, nationalOutputShare: "N/A", dailyAvg: "40 Tons/day", fields: "Dakhni" },
    ],
  },

  // CONSOLIDATED STATEMENT OF PROFIT OR LOSS (in PKR '000) — AR2026 pp. 310–311 & AR2025 p. 266
  incomeStatement: [
    { id: "rev", name: "Revenue from contracts with customers (Net sales)", fy2025: 401177969, fy2026: 449190752, isRevenueBase: true, note: "Note 28 (p. 364)" },
    { id: "roy", name: "Royalty", fy2025: -47144885, fy2026: -52618996, note: "Govt royalty (p. 310)" },
    { id: "opex", name: "Operating expenses", fy2025: -120196643, fy2026: -147693389, note: "Note 29 (p. 367)" },
    { id: "trans", name: "Transportation charges", fy2025: -2228502, fy2026: -2114481, note: "Field transport (p. 310)" },
    { id: "aggr_ded", name: "Aggregate cost of sales & levies", fy2025: -169570030, fy2026: -202426866, isSubtotal: true, note: "Royalty + Opex + Transport" },
    { id: "gp", name: "Gross profit", fy2025: 231607939, fy2026: 246763886, isGrossProfit: true, isSubtotal: true, note: "AR2026 p. 310" },
    { id: "fin_inc", name: "Finance and other income", fy2025: 81821097, fy2026: 54385326, note: "Note 30 (p. 368)" },
    { id: "exp_exp", name: "Exploration and prospecting expenditure", fy2025: -18766791, fy2026: -28780511, note: "Note 31 (p. 368)" },
    { id: "ga_exp", name: "General and administration expenses", fy2025: -7516090, fy2026: -11065246, note: "Note 32 (p. 368, Consolidated)" },
    { id: "fin_cost", name: "Finance cost", fy2025: -5806270, fy2026: -5100614, note: "Note 33 (p. 370)" },
    { id: "wppf", name: "Workers' profit participation fund", fy2025: -14700782, fy2026: -13639816, note: "Statutory WPPF (p. 310)" },
    { id: "assoc_prof", name: "Share of profit in associates - net of taxation", fy2025: 12674658, fy2026: 16591713, note: "Note 15 (MEL +17.38B, PIOL -0.29B, PMPL -0.49B)" },
    { id: "pbt_initial", name: "Profit before income tax and final taxes", fy2025: 279313761, fy2026: 259154738, isSubtotal: true, note: "AR2026 p. 310" },
    { id: "final_tax", name: "Final taxes - levies", fy2025: 0, fy2026: -21634, note: "Note 34 (p. 370, IFRIC 21)" },
    { id: "pbt", name: "Profit before income tax", fy2025: 279313761, fy2026: 259133104, isPBT: true, isSubtotal: true, note: "Consolidated PBT (p. 310)" },
    { id: "tax", name: "Taxation", fy2025: -109411247, fy2026: -16761223, isTax: true, note: "Note 35 (p. 370, incl. Rs 50.76B Super Tax reversal)" },
    { id: "pat", name: "Profit for the year (Net Profit)", fy2025: 169902514, fy2026: 242371881, isNetProfit: true, isSubtotal: true, note: "Consolidated PAT (p. 310)" },
    { id: "eps", name: "Earnings per share - basic and diluted (PKR)", fy2025: 39.50, fy2026: 56.35, isPerShare: true, note: "Note 36 (p. 372)" },
  ],

  // CONSOLIDATED STATEMENT OF FINANCIAL POSITION (in PKR '000) — AR2026 pp. 308–309 & AR2025 pp. 264–265
  balanceSheet: {
    equity: [
      { id: "sc", name: "Share capital", fy2025: 43009284, fy2026: 43009284, note: "Note 4 (p. 334): 4.30B shares @ Rs 10" },
      { id: "res", name: "Reserves", fy2025: 33909396, fy2026: 35293651, note: "Note 5 (p. 334)" },
      { id: "unapp_prof", name: "Unappropriated profit", fy2025: 1271317916, fy2026: 1441244364, note: "Retained earnings (p. 308)" },
      { id: "tot_eq", name: "Total shareholders' equity", fy2025: 1348236596, fy2026: 1519547299, isSubtotal: true, note: "AR2026 p. 308" },
    ],
    nonCurrentLiabilities: [
      { id: "def_tax", name: "Deferred taxation", fy2025: 75920108, fy2026: 73010918, note: "Note 6 (p. 334)" },
      { id: "emp_ben", name: "Deferred employee benefits", fy2025: 41519272, fy2026: 46057599, note: "Note 7 (p. 335)" },
      { id: "decom_cost", name: "Provision for decommissioning cost", fy2025: 61594813, fy2026: 60720610, note: "Note 8 (p. 338)" },
      { id: "lt_lease", name: "Long term lease liability", fy2025: 2056059, fy2026: 0, note: "Note 9 (p. 338)" },
      { id: "tot_ncl", name: "Total non-current liabilities", fy2025: 181090252, fy2026: 179789127, isSubtotal: true, note: "AR2026 p. 308" },
    ],
    currentLiabilities: [
      { id: "st_lease", name: "Short term lease liability", fy2025: 983551, fy2026: 2015170, note: "Note 9 (p. 338)" },
      { id: "payables", name: "Trade and other payables", fy2025: 123761613, fy2026: 150889483, note: "Note 10 (p. 339)" },
      { id: "unpaid_div", name: "Unpaid dividend", fy2025: 331720, fy2026: 504355, note: "AR2026 p. 308" },
      { id: "unclaimed_div", name: "Unclaimed dividend", fy2025: 202238, fy2026: 81155, note: "AR2026 p. 308" },
      { id: "tot_cl", name: "Total current liabilities", fy2025: 125279122, fy2026: 153490163, isSubtotal: true, note: "AR2026 p. 308" },
    ],
    totalLiabilities: {
      id: "tot_liab", name: "Total liabilities", fy2025: 306369374, fy2026: 333279290, isSubtotal: true, note: "AR2026 p. 308"
    },
    totalEquityAndLiabilities: {
      id: "tot_eq_liab", name: "Total equity and liabilities", fy2025: 1654605970, fy2026: 1852826589, isSubtotal: true, note: "AR2026 p. 308"
    },
    nonCurrentAssets: [
      { id: "ppe", name: "Property, plant and equipment", fy2025: 97861516, fy2026: 133556515, note: "Note 12" },
      { id: "dev_prod", name: "Development and production assets", fy2025: 139011750, fy2026: 168643226, note: "Note 13" },
      { id: "exp_eval", name: "Exploration and evaluation assets", fy2025: 28939818, fy2026: 29652429, note: "Note 14 (p. 352)" },
      { id: "inv_assoc", name: "Long term investments in associates", fy2025: 137640135, fy2026: 178822945, note: "Note 15 (p. 352): MEL, PIOL & PMPL" },
      { id: "inv_amort", name: "Long term investments at amortized cost", fy2025: 20285645, fy2026: 20855254, note: "Note 16 (p. 356): PIBs" },
      { id: "lt_loans", name: "Long term loans - secured", fy2025: 11263991, fy2026: 7071626, note: "Note 17 (p. 357)" },
      { id: "lt_adv", name: "Long term advances and prepayments", fy2025: 4021001, fy2026: 9609252, note: "Note 18 (p. 358)" },
      { id: "lease_rec_nc", name: "Lease receivables (Non-current)", fy2025: 92198179, fy2026: 72778962, note: "Note 19 (p. 358): Uch & Uch-II GSAs" },
      { id: "tot_nca", name: "Total non-current assets", fy2025: 531222035, fy2026: 620990209, isSubtotal: true, note: "AR2026 p. 309" },
    ],
    currentAssets: [
      { id: "stores", name: "Stores, spare parts and loose tools", fy2025: 29693368, fy2026: 24861543, note: "Note 20 (p. 359)" },
      { id: "stock", name: "Stock in trade", fy2025: 942938, fy2026: 1605277, note: "AR2026 p. 309" },
      { id: "trade_debts", name: "Trade debts", fy2025: 613660983, fy2026: 594845141, note: "Note 21 (p. 359): Rs 508.17B overdue" },
      { id: "loans_adv_ca", name: "Loans and advances", fy2025: 22284662, fy2026: 23840621, note: "Note 22 (p. 360)" },
      { id: "deposits_prep", name: "Deposits and short term prepayments", fy2025: 2582403, fy2026: 1915330, note: "Note 23 (p. 362)" },
      { id: "other_rec", name: "Other receivables", fy2025: 1452187, fy2026: 1622962, note: "Note 24 (p. 362)" },
      { id: "inc_tax_adv", name: "Income tax - advance", fy2025: 114026596, fy2026: 222440271, note: "Note 25 (p. 362)" },
      { id: "cur_inv", name: "Current portion of long term investments", fy2025: 84520671, fy2026: 404870, note: "Note 16 (p. 356): PHL TFCs settled" },
      { id: "cur_lease", name: "Current portion of lease receivables", fy2025: 48696323, fy2026: 28233693, note: "Note 19 (p. 358)" },
      { id: "other_fin_assets", name: "Other financial assets", fy2025: 152710231, fy2026: 269923124, note: "Note 26 (p. 364): TDRs & Mutual Funds" },
      { id: "cash", name: "Cash and bank balances", fy2025: 52813573, fy2026: 62143548, note: "Note 27 (p. 364)" },
      { id: "tot_ca", name: "Total current assets", fy2025: 1123383935, fy2026: 1231836380, isSubtotal: true, note: "AR2026 p. 309" },
    ],
    totalAssets: {
      id: "tot_assets", name: "Total assets", fy2025: 1654605970, fy2026: 1852826589, isSubtotal: true, note: "AR2026 p. 309"
    }
  },

  // CONSOLIDATED STATEMENT OF CHANGES IN EQUITY (in PKR '000) — AR2026 p. 312 & AR2025 p. 268
  equityMovement: {
    fy2025: {
      openingEquity: 1250496218, // 1 July 2024
      profitForYear: 169902514,
      otherComprehensiveLoss: -11734092,
      totalComprehensiveIncome: 158168422,
      transfersAndOthers: 0,
      dividendsDistributed: -60428044, // Rs 14.05/sh recognized in SOCIE (FY25 declared total incl. Final 2025 = Rs 15.05/sh)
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
      dividendsDistributed: -68814854, // Rs 16.00/sh recognized in SOCIE (FY26 declared total incl. Final 2026 Rs 6.00/sh = Rs 17.00/sh per Note 49)
      finalProposedPostYearEnd: { rate: "Rs 6.00/share", amount: 25806000, date: "04 September 2026", note: "Note 49.1 (p. 398)" },
      dividendDetails: [
        { name: "Final Dividend 2025", rate: "Rs 5.00/share", amount: 21504642 },
        { name: "1st Interim Dividend 2026", rate: "Rs 3.50/share", amount: 15053249 },
        { name: "2nd Interim Dividend 2026", rate: "Rs 4.25/share", amount: 18278946 },
        { name: "3rd Interim Dividend 2026", rate: "Rs 3.25/share", amount: 13978017 },
      ],
      closingEquity: 1519547299, // 30 June 2026
    }
  },

  // CONSOLIDATED STATEMENT OF CASH FLOWS (in PKR '000) — AR2026 p. 313 & AR2025 p. 269
  cashFlowSummary: {
    fy2025: {
      operatingCashFlow: 40827177,
      investingCashFlow: 4930620, // AR2025 p. 269: 4,930,620; AR2026 p. 313 comparative: 4,930,621 (Rs 1k rounding)
      investingCashFlowAR26Comp: 4930621,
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

  // MAJOR CUSTOMER SALES (GROSS REVENUE BASIS, in PKR '000) — Note 38.2 (AR2026 p. 375) & Note 36.2 (AR2025 p. 335)
  // Note 38.2 discloses customers >= 10% of overall gross revenue (Rs 500,095,653k FY26; Rs 450,123,003k FY25),
  // constituting 57.83% (~58%) in FY26 and 56.35% (~56%) in FY25, plus other GoP-owned entities.
  customerSales: [
    { name: "Attock Refinery Limited (ARL)", product: "Crude oil", fy2025: 108812137, fy2026: 132902977, grossShareFY26: 26.58, isSOE: false },
    { name: "Sui Northern Gas Pipelines Limited (SNGPL)", product: "Gas & LPG", fy2025: 93515021, fy2026: 104029578, grossShareFY26: 20.80, isSOE: true },
    { name: "Other Government-Owned Entities", product: "Crude oil, LPG & gas", fy2025: 65486000, fy2026: 82193000, grossShareFY26: 16.44, isSOE: true },
    { name: "Sui Southern Gas Company Limited (SSGCL)", product: "Gas & LPG", fy2025: 51310684, fy2026: 52282087, grossShareFY26: 10.45, isSOE: true },
    { name: "Other Private Refineries & Customers", product: "Crude, Gas & LPG (Gross residual)", fy2025: 130999161, fy2026: 128688011, grossShareFY26: 25.73, isSOE: false },
  ],

  // COMPETITOR & PEER BENCHMARK (Strictly Verified Against OGDCL AR 2026 Disclosures)
  // Audited financial figures for MEL are sourced from Note 15.1 (AR2026 p. 354).
  // Financial statements of PPL and POL are NOT contained in OGDCL's FY25–FY26 Annual Reports and are marked unverified/not disclosed.
  competitorBenchmark: [
    {
      company: "OGDCL (Oil & Gas Development Co)",
      role: "National Market Leader & Flagship E&P",
      ownership: "74.97% GoP at 30 June 2026 (85.02% post-OEET transfer on 8 July 2026)",
      dataStatus: "Audited Consolidated (AR2026 pp. 308–311)",
      revenueLabel: "Net Sales",
      revenueFY26: 449.19, // Net Revenue (Gross Revenue: 500.10B)
      grossRevenueFY26: 500.10,
      patFY26: 242.37,
      netMarginFY26: 53.96, // PAT / Net Sales
      totalAssetsFY26: 1852.83,
      equityFY26: 1519.55,
      circularDebtExposure: "Rs 508.17B overdue trade debts (85.43% of trade debts; Note 21.1 p. 359)",
      marketShareGas: "28%",
      marketShareOil: "51%",
      marketShareSource: "PPIS via AR2026 pp. 8 & 112",
      keyStrength: "53% national oil reserves, 31% gas reserves, 102,787 sq. km operated acreage, zero bank debt.",
    },
    {
      company: "Mari Energies Limited (MEL)",
      role: "Associate & Joint Venture Partner (20% OGDCL Stake)",
      ownership: "20% owned by OGDCL (Note 15.1, p. 352)",
      dataStatus: "Audited Associate Summary in OGDCL Note 15.1 (AR2026 p. 354)",
      revenueLabel: "Gross Revenue",
      revenueFY26: 218.01, // 218,008,203 PKR '000 (Gross revenue disclosed in Note 15.1)
      grossRevenueFY26: 218.01,
      patFY26: 86.88, // 86,878,198 PKR '000
      netMarginFY26: 39.85, // 86,878,198 / 218,008,203 (on Gross Revenue basis)
      totalAssetsFY26: 498.24, // 191.94B current + 306.30B non-current = 498,239,850 PKR '000
      equityFY26: 329.51, // Total net assets 329,510,951 PKR '000 (322.51B attributable to Group)
      circularDebtExposure: "Not separately quantified in OGDCL AR2026 Note 15.1",
      marketShareGas: "Not disclosed in OGDCL AR",
      marketShareOil: "Not disclosed in OGDCL AR",
      marketShareSource: "Unavailable in OGDCL AR2026",
      keyStrength: "Contributed Rs 17.38B profit share to OGDCL in FY26; JV operator in Waziristan (35% OGDCL) & Block-28.",
    },
    {
      company: "Pakistan Petroleum Limited (PPL)",
      role: "SOE Peer & Joint Venture Partner",
      ownership: "Government-controlled SOE (JV partner across Tal, Nashpa, Mela, Adhi, PMPL & PIOL)",
      dataStatus: "External Peer — Financial Statements Not in OGDCL Annual Reports",
      revenueLabel: "N/A",
      revenueFY26: null,
      grossRevenueFY26: null,
      patFY26: null,
      netMarginFY26: null,
      totalAssetsFY26: null,
      equityFY26: null,
      circularDebtExposure: "External peer financial statements not included in OGDCL AR2025/AR2026",
      marketShareGas: "Not disclosed in OGDCL AR",
      marketShareOil: "Not disclosed in OGDCL AR",
      marketShareSource: "Unavailable in OGDCL AR2026",
      keyStrength: "Co-investor with OGDCL (25% each in PIOL Abu Dhabi; 33.33% each in PMPL Reko Diq) and operator of Adhi (50% OGDCL).",
    },
    {
      company: "Pakistan Oilfields Limited (POL)",
      role: "Private-Sector Peer & Joint Venture Partner",
      ownership: "Private-sector E&P JV partner (Note 48, pp. 396–398)",
      dataStatus: "External Peer — Financial Statements Not in OGDCL Annual Reports",
      revenueLabel: "N/A",
      revenueFY26: null,
      grossRevenueFY26: null,
      patFY26: null,
      netMarginFY26: null,
      totalAssetsFY26: null,
      equityFY26: null,
      circularDebtExposure: "External peer financial statements not included in OGDCL AR2025/AR2026",
      marketShareGas: "Not disclosed in OGDCL AR",
      marketShareOil: "Not disclosed in OGDCL AR",
      marketShareSource: "Unavailable in OGDCL AR2026",
      keyStrength: "Operator of Pindori D&PL (50% OGDCL) & Saruna West (30% OGDCL); JV partner in Tal Block (25%) & Jhal Magsi South (24%).",
    }
  ],

  // CIRCULAR DEBT DETAILS — Note 21.1 (AR2026 p. 359), Note 2.1.2 (p. 315) & Note 20.1 (AR2025 p. 320)
  circularDebt: {
    totalTradeDebtsFY26: 594845141, // PKR '000
    totalTradeDebtsFY25: 613660983,
    overdueCircularDebtFY26: 508170000, // PKR '000 (85.43% of total trade debts)
    overdueCircularDebtFY25: 549976000, // PKR '000 (89.62% of total trade debts)
    dueFromRelatedPartiesFY26: 544676000, // Note 21.2 (Rs 544,676M; exact aging table Note 39.1.3: Rs 544,675,611k)
    dueFromRelatedPartiesFY25: 535464000,
    sepcExemptTradeDebtsFY26: 591866000, // Note 2.1.2 (p. 315)
    sepcExemptLeaseRecFY26: 101013000, // Note 2.1.2 (p. 315)
    overdueLeaseRecFY26: 7208000, // Note 19.2 (p. 358): Rs 7,208M overdue out of Rs 10,648M billed
    partyBreakdownFY26: [
      { party: "SNGPL (Sui Northern Gas Pipelines)", amount: 251435000, fy2025: 264208000, shareOfOverdue: 49.48, status: "Overdue circular debt (Note 21.1)" },
      { party: "SSGCL (Sui Southern Gas Company)", amount: 241469000, fy2025: 231980000, shareOfOverdue: 47.52, status: "Overdue circular debt (Note 21.1)" },
      { party: "Oil Refineries & Power Producers", amount: 15266000, fy2025: 53788000, shareOfOverdue: 3.00, status: "Remaining overdue circular debt (Note 21.1)" },
    ],
    secpExemption: "SECP SRO 25(I)/2026 (06 Jan 2026) deferred IFRS 9 ECL applicability on GoP/circular-debt receivables until financial years ending on or before 31 Dec 2026 (Note 2.1.2, p. 315)."
  }
};

/**
 * PROGRAMMATIC FINANCIAL CALCULATION ENGINE
 */

export const toBillion = (val) => {
  if (val === null || val === undefined) return 0;
  return Number((val / 1000000).toFixed(2));
};

export const formatBillion = (val) => {
  if (val === null || val === undefined) return "N/A";
  const num = toBillion(val);
  return `${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} B`;
};

export const formatPercent = (val, showSign = true) => {
  if (val === null || val === undefined || isNaN(val)) return "N/A";
  const sign = showSign && val > 0 ? "+" : "";
  return `${sign}${val.toFixed(2)}%`;
};

/**
 * HORIZONTAL ANALYSIS GENERATOR
 * Evaluates expenses as positive cost magnitudes so YoY growth/reduction signs match standard financial analysis
 * (e.g., OPEX increase = +22.88% [cost rise], Taxation drop = -84.68% [tax savings]).
 * Formula: ((FY2026 - FY2025) / |FY2025|) * 100
 */
export const calculateHorizontalAnalysis = () => {
  const items = [
    // Income Statement Key Lines (positive magnitudes for expenses with polarity flag)
    { category: "Income Statement", name: "Gross Revenue (incl. govt. levies)", fy2025: 450123003, fy2026: 500095653, polarity: "positive_good" },
    { category: "Income Statement", name: "Revenue from Contracts (Net Sales)", fy2025: 401177969, fy2026: 449190752, polarity: "positive_good" },
    { category: "Income Statement", name: "Royalty", fy2025: 47144885, fy2026: 52618996, polarity: "cost" },
    { category: "Income Statement", name: "Operating Expenses", fy2025: 120196643, fy2026: 147693389, polarity: "cost" },
    { category: "Income Statement", name: "Transportation Charges", fy2025: 2228502, fy2026: 2114481, polarity: "cost" },
    { category: "Income Statement", name: "Gross Profit", fy2025: 231607939, fy2026: 246763886, polarity: "positive_good" },
    { category: "Income Statement", name: "Finance and Other Income", fy2025: 81821097, fy2026: 54385326, polarity: "positive_good" },
    { category: "Income Statement", name: "Exploration & Prospecting Exp.", fy2025: 18766791, fy2026: 28780511, polarity: "cost" },
    { category: "Income Statement", name: "General & Admin Expenses", fy2025: 7516090, fy2026: 11065246, polarity: "cost" },
    { category: "Income Statement", name: "Finance Cost", fy2025: 5806270, fy2026: 5100614, polarity: "cost" },
    { category: "Income Statement", name: "Workers' Profit Participation Fund", fy2025: 14700782, fy2026: 13639816, polarity: "cost" },
    { category: "Income Statement", name: "Share of Profit in Associates (Net)", fy2025: 12674658, fy2026: 16591713, polarity: "positive_good" },
    { category: "Income Statement", name: "Profit Before Income Tax & Final Taxes", fy2025: 279313761, fy2026: 259154738, polarity: "positive_good" },
    { category: "Income Statement", name: "Final Taxes - Levies (IFRIC 21)", fy2025: 0, fy2026: 21634, polarity: "cost" },
    { category: "Income Statement", name: "Profit Before Income Tax (PBT)", fy2025: 279313761, fy2026: 259133104, polarity: "positive_good" },
    { category: "Income Statement", name: "Taxation Expense", fy2025: 109411247, fy2026: 16761223, polarity: "cost" },
    { category: "Income Statement", name: "Profit for the Year (PAT)", fy2025: 169902514, fy2026: 242371881, polarity: "positive_good" },
    { category: "Income Statement", name: "Earnings Per Share (EPS)", fy2025: 39.50, fy2026: 56.35, isPerShare: true, polarity: "positive_good" },

    // Balance Sheet Key Lines
    { category: "Balance Sheet", name: "Total Assets", fy2025: 1654605970, fy2026: 1852826589, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Non-Current Assets", fy2025: 531222035, fy2026: 620990209, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Property, Plant and Equipment", fy2025: 97861516, fy2026: 133556515, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Development & Production Assets", fy2025: 139011750, fy2026: 168643226, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Long-Term Investments in Associates", fy2025: 137640135, fy2026: 178822945, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Current Assets", fy2025: 1123383935, fy2026: 1231836380, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Trade Debts (Receivables)", fy2025: 613660983, fy2026: 594845141, polarity: "neutral" },
    { category: "Balance Sheet", name: "Income Tax - Advance", fy2025: 114026596, fy2026: 222440271, polarity: "neutral" },
    { category: "Balance Sheet", name: "Other Financial Assets (TDRs & Funds)", fy2025: 152710231, fy2026: 269923124, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Cash and Bank Balances", fy2025: 52813573, fy2026: 62143548, polarity: "positive_good" },
    { category: "Balance Sheet", name: "Total Liabilities", fy2025: 306369374, fy2026: 333279290, polarity: "neutral" },
    { category: "Balance Sheet", name: "Non-Current Liabilities", fy2025: 181090252, fy2026: 179789127, polarity: "neutral" },
    { category: "Balance Sheet", name: "Current Liabilities", fy2025: 125279122, fy2026: 153490163, polarity: "neutral" },
    { category: "Balance Sheet", name: "Trade and Other Payables", fy2025: 123761613, fy2026: 150889483, polarity: "neutral" },
    { category: "Balance Sheet", name: "Total Shareholders' Equity", fy2025: 1348236596, fy2026: 1519547299, polarity: "positive_good" },
  ];

  return items.map((item) => {
    const absChange = item.fy2026 - item.fy2025;
    const pctChange = item.fy2025 !== 0 ? (absChange / Math.abs(item.fy2025)) * 100 : null;
    // Determine financial favorability
    let isFavorable = null;
    if (pctChange !== null && absChange !== 0) {
      if (item.polarity === "positive_good") isFavorable = absChange > 0;
      else if (item.polarity === "cost") isFavorable = absChange < 0;
    }
    return {
      ...item,
      absChange,
      pctChange,
      isFavorable,
      fy2025Billion: item.isPerShare ? item.fy2025 : toBillion(item.fy2025),
      fy2026Billion: item.isPerShare ? item.fy2026 : toBillion(item.fy2026),
      absChangeBillion: item.isPerShare ? absChange : toBillion(absChange),
    };
  });
};

/**
 * VERTICAL / COMMON-SIZE ANALYSIS GENERATOR
 * Income Statement: Base = Revenue from Contracts (100.00%)
 * Balance Sheet: Base = Total Assets (100.00%) — Complete additive statement lines
 */
export const calculateVerticalAnalysis = () => {
  const revFY25 = 401177969;
  const revFY26 = 449190752;
  const assetsFY25 = 1654605970;
  const assetsFY26 = 1852826589;

  const incomeStatementCommonSize = RAW_FINANCIAL_DATA.incomeStatement
    .filter((item) => !item.isPerShare)
    .map((item) => {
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
        isBase: item.isRevenueBase,
      };
    });

  const balanceSheetItems = [
    // Non-current assets (all lines sum to 531,222,035 and 620,990,209)
    { name: "Property, plant and equipment", fy2025: 97861516, fy2026: 133556515, category: "Non-Current Assets" },
    { name: "Development and production assets", fy2025: 139011750, fy2026: 168643226, category: "Non-Current Assets" },
    { name: "Exploration and evaluation assets", fy2025: 28939818, fy2026: 29652429, category: "Non-Current Assets" },
    { name: "Long-term investments in associates", fy2025: 137640135, fy2026: 178822945, category: "Non-Current Assets" },
    { name: "Long-term investments at amortized cost", fy2025: 20285645, fy2026: 20855254, category: "Non-Current Assets" },
    { name: "Long-term loans - secured", fy2025: 11263991, fy2026: 7071626, category: "Non-Current Assets" },
    { name: "Long-term advances and prepayments", fy2025: 4021001, fy2026: 9609252, category: "Non-Current Assets" },
    { name: "Lease receivables (Non-current)", fy2025: 92198179, fy2026: 72778962, category: "Non-Current Assets" },
    { name: "Total Non-Current Assets", fy2025: 531222035, fy2026: 620990209, isSubtotal: true, category: "Non-Current Assets" },

    // Current assets (all lines sum to 1,123,383,935 and 1,231,836,380)
    { name: "Stores, spare parts and loose tools", fy2025: 29693368, fy2026: 24861543, category: "Current Assets" },
    { name: "Stock in trade", fy2025: 942938, fy2026: 1605277, category: "Current Assets" },
    { name: "Trade debts (Receivables)", fy2025: 613660983, fy2026: 594845141, category: "Current Assets" },
    { name: "Loans and advances", fy2025: 22284662, fy2026: 23840621, category: "Current Assets" },
    { name: "Deposits and short-term prepayments", fy2025: 2582403, fy2026: 1915330, category: "Current Assets" },
    { name: "Other receivables", fy2025: 1452187, fy2026: 1622962, category: "Current Assets" },
    { name: "Income tax - advance", fy2025: 114026596, fy2026: 222440271, category: "Current Assets" },
    { name: "Current portion of long-term investments", fy2025: 84520671, fy2026: 404870, category: "Current Assets" },
    { name: "Current portion of lease receivables", fy2025: 48696323, fy2026: 28233693, category: "Current Assets" },
    { name: "Other financial assets (TDRs & Funds)", fy2025: 152710231, fy2026: 269923124, category: "Current Assets" },
    { name: "Cash and bank balances", fy2025: 52813573, fy2026: 62143548, category: "Current Assets" },
    { name: "Total Current Assets", fy2025: 1123383935, fy2026: 1231836380, isSubtotal: true, category: "Current Assets" },

    // Total Assets Base
    { name: "TOTAL ASSETS (Base = 100%)", fy2025: assetsFY25, fy2026: assetsFY26, isBase: true, isSubtotal: true, category: "Assets Base" },

    // Equity & Liabilities (sum to 100.00%)
    { name: "Share capital", fy2025: 43009284, fy2026: 43009284, category: "Equity" },
    { name: "Reserves", fy2025: 33909396, fy2026: 35293651, category: "Equity" },
    { name: "Unappropriated profit", fy2025: 1271317916, fy2026: 1441244364, category: "Equity" },
    { name: "Total Shareholders' Equity", fy2025: 1348236596, fy2026: 1519547299, isSubtotal: true, category: "Equity" },
    { name: "Deferred taxation", fy2025: 75920108, fy2026: 73010918, category: "Non-Current Liabilities" },
    { name: "Deferred employee benefits", fy2025: 41519272, fy2026: 46057599, category: "Non-Current Liabilities" },
    { name: "Provision for decommissioning cost", fy2025: 61594813, fy2026: 60720610, category: "Non-Current Liabilities" },
    { name: "Long-term lease liability", fy2025: 2056059, fy2026: 0, category: "Non-Current Liabilities" },
    { name: "Total Non-Current Liabilities", fy2025: 181090252, fy2026: 179789127, isSubtotal: true, category: "Non-Current Liabilities" },
    { name: "Short-term lease liability", fy2025: 983551, fy2026: 2015170, category: "Current Liabilities" },
    { name: "Trade and other payables", fy2025: 123761613, fy2026: 150889483, category: "Current Liabilities" },
    { name: "Unpaid & unclaimed dividends", fy2025: 533958, fy2026: 585510, category: "Current Liabilities" },
    { name: "Total Current Liabilities", fy2025: 125279122, fy2026: 153490163, isSubtotal: true, category: "Current Liabilities" },
    { name: "Total Liabilities", fy2025: 306369374, fy2026: 333279290, isSubtotal: true, category: "Total Liabilities" },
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
 * Uses exact audited Consolidated balances (including FY2024 opening Total Assets & Equity from AR2025 pp. 264–265).
 */
export const calculateFinancialRatios = () => {
  const rev25 = 401177969;
  const rev26 = 449190752;
  const gp25 = 231607939;
  const gp26 = 246763886;
  const pbt25 = 279313761;
  const pbt26 = 259133104;
  const pat25 = 169902514;
  const pat26 = 242371881;
  const tax25 = 109411247;
  const tax26 = 16761223;

  const assets24 = 1604254040; // Audited Consolidated Total Assets as at 30 June 2024 (AR2025 p. 265)
  const assets25 = 1654605970; // AR2026 p. 309 & AR2025 p. 265
  const assets26 = 1852826589; // AR2026 p. 309
  const avgAssets25 = (assets24 + assets25) / 2; // 1,629,430,005
  const avgAssets26 = (assets25 + assets26) / 2; // 1,753,716,280

  const equity24 = 1250496218; // Audited Consolidated Equity as at 30 June 2024 (AR2025 p. 264)
  const equity25 = 1348236596;
  const equity26 = 1519547299;
  const avgEquity25 = (equity24 + equity25) / 2; // 1,299,366,407
  const avgEquity26 = (equity25 + equity26) / 2; // 1,433,891,948

  const ca25 = 1123383935;
  const ca26 = 1231836380;
  const cl25 = 125279122;
  const cl26 = 153490163;
  const inv25 = 29693368 + 942938;
  const inv26 = 24861543 + 1605277;
  const cash25 = 52813573;
  const cash26 = 62143548;
  const liquidAssets25 = cash25 + 152710231; // Cash & bank balances + Other financial assets (TDRs & Funds)
  const liquidAssets26 = cash26 + 269923124;

  const liab25 = 306369374;
  const liab26 = 333279290;
  const interestBearingDebt25 = 983551 + 2056059; // Short + long-term lease liabilities (Note 9)
  const interestBearingDebt26 = 2015170; // Short-term lease liability (0 long-term)

  const tradeDebts25 = 613660983;
  const tradeDebts26 = 594845141;

  return [
    {
      group: "Profitability Ratios",
      name: "Gross Profit Margin",
      formula: "(Gross Profit ÷ Net Revenue) × 100",
      fy2025: Number(((gp25 / rev25) * 100).toFixed(2)), // 57.73%
      fy2026: Number(((gp26 / rev26) * 100).toFixed(2)), // 54.94%
      unit: "%",
      benchmark: "> 50%",
      interpretation: "Compressed by 2.79 percentage points as field operating expenses rose +22.88% YoY (higher staff/pension costs & amortization).",
      source: "Consolidated P&L (AR2026 p. 310)",
    },
    {
      group: "Profitability Ratios",
      name: "Net Profit Margin",
      formula: "(Profit for the Year ÷ Net Revenue) × 100",
      fy2025: Number(((pat25 / rev25) * 100).toFixed(2)), // 42.35%
      fy2026: Number(((pat26 / rev26) * 100).toFixed(2)), // 53.96%
      unit: "%",
      benchmark: "> 35%",
      interpretation: "Expanded by +11.61 percentage points to 53.96%, propelled by the Rs 50.76B prior-year Super Tax reversal despite a −7.23% PBT decline.",
      source: "Consolidated P&L & Note 35.1 (pp. 310, 370)",
    },
    {
      group: "Profitability Ratios",
      name: "Effective Tax Rate",
      formula: "(Taxation Expense ÷ Consolidated PBT) × 100",
      fy2025: Number(((tax25 / pbt25) * 100).toFixed(2)), // 39.17%
      fy2026: Number(((tax26 / pbt26) * 100).toFixed(2)), // 6.47%
      unit: "%",
      benchmark: "Statutory ~50.25%",
      interpretation: "Collapsed from 39.17% to 6.47% after the Federal Constitutional Court capped Super Tax under PCA / Fifth Schedule limits (excl. reversal, current tax was 27.24% of PBT).",
      source: "Note 35 & 35.2 (AR2026 pp. 370–371)",
    },
    {
      group: "Profitability Ratios",
      name: "Return on Assets (ROA)",
      formula: "(Profit After Tax ÷ Average Total Assets) × 100",
      fy2025: Number(((pat25 / avgAssets25) * 100).toFixed(2)), // 10.43%
      fy2026: Number(((pat26 / avgAssets26) * 100).toFixed(2)), // 13.82%
      unit: "%",
      benchmark: "> 8%",
      interpretation: "Improved from 10.43% to 13.82% using audited opening/closing asset averages (FY24 assets Rs 1,604.25B; FY25 Rs 1,654.61B; FY26 Rs 1,852.83B).",
      source: "AR2025 p. 265 & AR2026 pp. 309–310",
    },
    {
      group: "Profitability Ratios",
      name: "Return on Equity (ROE)",
      formula: "(Profit After Tax ÷ Average Shareholders' Equity) × 100",
      fy2025: Number(((pat25 / avgEquity25) * 100).toFixed(2)), // 13.08%
      fy2026: Number(((pat26 / avgEquity26) * 100).toFixed(2)), // 16.90%
      unit: "%",
      benchmark: "> 12%",
      interpretation: "Rose from 13.08% to 16.90% (consistent with AR2026 DuPont Analysis p. 83: 17% vs 13%), driven by net earnings accretion.",
      source: "AR2026 pp. 83, 308, 310 & 312",
    },
    {
      group: "Liquidity Ratios",
      name: "Current Ratio",
      formula: "Current Assets ÷ Current Liabilities",
      fy2025: Number((ca25 / cl25).toFixed(2)), // 8.97x
      fy2026: Number((ca26 / cl26).toFixed(2)), // 8.03x
      unit: "x",
      benchmark: "> 1.5x",
      interpretation: "Remains exceptionally elevated at 8.03x (vs 8.97x in FY25), though 48.29% of current assets is locked in trade debts.",
      source: "Consolidated Balance Sheet (pp. 308–309)",
    },
    {
      group: "Liquidity Ratios",
      name: "Quick (Acid-Test) Ratio",
      formula: "(Current Assets − Stores & Stock) ÷ Current Liabilities",
      fy2025: Number(((ca25 - inv25) / cl25).toFixed(2)), // 8.72x
      fy2026: Number(((ca26 - inv26) / cl26).toFixed(2)), // 7.85x
      unit: "x",
      benchmark: "> 1.0x",
      interpretation: "Stands at 7.85x (vs 8.72x), reflecting negligible inventory dependence for an upstream producer.",
      source: "Consolidated Balance Sheet (pp. 308–309)",
    },
    {
      group: "Liquidity Ratios",
      name: "Cash & Short-Term Investments Ratio",
      formula: "(Cash & Bank + Other Financial Assets) ÷ Current Liabilities",
      fy2025: Number((liquidAssets25 / cl25).toFixed(2)), // 1.64x
      fy2026: Number((liquidAssets26 / cl26).toFixed(2)), // 2.16x
      unit: "x",
      benchmark: "> 0.5x",
      interpretation: "Strengthened from 1.64x to 2.16x, backed by Rs 332.07B in cash, bank TDRs (Rs 228.98B), and NIT/mutual funds (Rs 40.94B).",
      source: "Notes 26 & 27 (AR2026 p. 364)",
    },
    {
      group: "Leverage & Capital Structure",
      name: "Lease Debt to Equity",
      formula: "(Total Lease Liabilities ÷ Total Equity) × 100",
      fy2025: Number(((interestBearingDebt25 / equity25) * 100).toFixed(2)), // 0.23%
      fy2026: Number(((interestBearingDebt26 / equity26) * 100).toFixed(2)), // 0.13%
      unit: "%",
      benchmark: "< 40%",
      interpretation: "Virtually zero (0.13% in FY26 vs 0.23% in FY25). OGDCL carries zero bank borrowings; only Rs 2.02B Waziristan joint-operation facility lease remains.",
      source: "Note 9 (AR2026 p. 338)",
    },
    {
      group: "Leverage & Capital Structure",
      name: "Total Liabilities to Equity",
      formula: "(Total Liabilities ÷ Total Equity) × 100",
      fy2025: Number(((liab25 / equity25) * 100).toFixed(2)), // 22.72%
      fy2026: Number(((liab26 / equity26) * 100).toFixed(2)), // 21.93%
      unit: "%",
      benchmark: "< 60%",
      interpretation: "Conservative at 21.93% (vs 22.72%), driven by non-debt obligations: deferred tax (Rs 73.01B), decommissioning (Rs 60.72B), and payables (Rs 150.89B).",
      source: "Consolidated Balance Sheet (p. 308)",
    },
    {
      group: "Operating & Collection Ratios",
      name: "Days Sales Outstanding (DSO)",
      formula: "(Ending Trade Debts ÷ Net Revenue) × 365",
      fy2025: Number(((tradeDebts25 / rev25) * 365).toFixed(1)), // 558.3 days
      fy2026: Number(((tradeDebts26 / rev26) * 365).toFixed(1)), // 483.4 days
      unit: "days",
      benchmark: "< 60 days",
      interpretation: "Improved by 74.9 days yet remains severely stretched at 483.4 days (~16.1 months) due to circular debt arrears from SNGPL & SSGCL.",
      source: "Note 21 & P&L (pp. 310, 359)",
    },
    {
      group: "Operating & Collection Ratios",
      name: "Total Asset Turnover",
      formula: "Net Revenue ÷ Average Total Assets",
      fy2025: Number((rev25 / avgAssets25).toFixed(2)), // 0.25x
      fy2026: Number((rev26 / avgAssets26).toFixed(2)), // 0.26x
      unit: "x",
      benchmark: "> 0.3x",
      interpretation: "Edged up from 0.25x to 0.26x (exact match to AR2026 DuPont Analysis p. 83: 25% to 26%), reflecting capital-intensive reserves and receivable lockup.",
      source: "AR2025 p. 265 & AR2026 pp. 83, 309–310",
    }
  ];
};
