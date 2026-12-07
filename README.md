# OGDCL Interactive Financial Analysis Presentation (FY2025 vs FY2026)

A digital financial research presentation comparing **Oil & Gas Development Company Limited (OGDCL)** for the financial years ended 30 June 2025 and 30 June 2026.

Designed in the **Midnight Teal — Porcelain — Sage** visual identity, featuring interactive 3D physics cards, animated count-up metrics, authentic annual report photography with lightbox modals, and financial data visualizations.

---

## 🎨 Visual Identity

- **Porcelain Canvas:** `#F5F6F2`
- **Midnight Navy:** `#233449`
- **Petrol Teal:** `#397875`
- **Soft Sage:** `#DCE7E1`
- **Warm Amber:** `#C58B4A`
- **Subtle Borders:** `#D8DFDA`

---

## 📑 11-Slide Three-Presenter Structure

1. **Cover:** Consolidated FY2025–FY2026 headline figures (`PKR 449.19B` Net Revenue, `PKR 242.37B` PAT, `PKR 1,852.83B` Total Assets) and three-presenter outline.
2. **Presenter 1 — Company Introduction (Single Slide):** Sovereign ownership (`74.97%` GoP at 30 June 2026; `85.02%` post-8 July 2026), business model & product mix, domestic E&P sector context (MEL Note 15.1, PPL, POL), and workforce (`9,864` employees, Note 42).
3. **Presenter 1 — Consolidated Income Statement:** Full FY2025 vs FY2026 Statement of Profit or Loss (`PKR '000`, `PKR B`, and YoY %), distinguishing `Profit before income tax and final taxes` (`PKR 259.15B`) from `Profit before income tax` (`PKR 259.13B`).
4. **Presenter 1 — Revenue, Expenses, PBT & Net Profit Comparison:** Earnings bridge chart and analysis of PBT (`-7.23%`) vs. PAT (`+42.65%`) driven by the **PKR 50.76 Billion Super Tax reversal** (Note 35.1).
5. **Presenter 2 — Consolidated Balance Sheet & Total Assets:** Total Assets (`PKR 1,852.83B`), Total Equity (`82.01%` of assets), Total Liabilities (`17.99%` of assets; `PKR 0` bank borrowings), and Trade Debts (`PKR 594.85B`, with `PKR 508.17B` overdue per Note 21.1).
6. **Presenter 2 — Retained Earnings & Cash Flow Summary:** Exact SOCIE Unappropriated Profit walk (`PKR 1,271.32B` → `PKR 1,441.24B`), distinguishing SOCIE declared dividends (`PKR 68.81B`) from Net Cash from Financing Activities (`PKR -70.02B`).
7. **Presenter 3 — Horizontal Analysis:** Year-over-year monetary (`FY2026 − FY2025`) and percentage (`Change / FY2025 × 100`) movements across Income Statement and Balance Sheet, with zero-base items marked `Undefined (Base = 0)`.
8. **Presenter 3 — Vertical / Common-Size Analysis:** Income Statement (`Base = Net Revenue`, `100.00%`) and Balance Sheet (`Base = Total Assets`, `100.00%`) with basis-point structural shifts.
9. **Presenter 3 — Key Financial Ratios & YoY Comparisons:** Core profitability, solvency, liquidity, and efficiency ratios including `Ending Trade-Debt Days (DSO Proxy)` (`558.3 days` → `483.4 days`, using closing trade debts ÷ net revenue × 365).
10. **Presenter 3 — Conclusion & Official References:** Executive findings, full-presentation PDF export, and audited Annual Report citations.
11. **Thank You:** Minimal closing slide (`THANK YOU`, `Thank you for your time and attention.`, `Questions & Discussion`).

---

## ⌨️ Presentation Navigation & Shortcuts

- **Advance Slide:** `Right Arrow` (`→`), `Page Down`, or `Spacebar`
- **Previous Slide:** `Left Arrow` (`←`), `Page Up`, or `Shift + Spacebar`
- **Direct Jump:** Number keys `1` through `9`, and `0` (for Section 10)
- **Table of Contents:** Click top-right button or press `Esc`
- **Toggle Fullscreen:** Press `F`

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Samdoonyousaf/accounting.git
cd accounting

# Install dependencies
npm install

# Start development server
npm run dev
```

The presentation will launch on `http://localhost:3000/` (or `http://localhost:3001/`).

---

## 🛠️ Tech Stack

- **React 18**
- **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion 11** (3D tilt physics, smooth slide transitions, expandable drawers)
- **Recharts 2** (Waterfall bridges, off-take distributions, capital structure charts)
- **Lucide React** (Editorial and financial iconography)

---

## 📄 Data Sources

All figures are programmatically derived from the official published annual reports:
- *Oil & Gas Development Company Limited Consolidated Annual Report 2026* (Joint Audit by A.F. Ferguson & Co. and KPMG Taseer Hadi & Co.)
- *Oil & Gas Development Company Limited Consolidated Annual Report 2025*
- *Federal Constitutional Court (FCC) Landmark Judgement on Section 4B & 4C (Super Tax)*
- *Securities & Exchange Commission of Pakistan (SECP) Directives on IFRS 9 ECL Circular Debt Deferral*
