# 1. Product Requirements Document

## Vision

Transform the DIY Investor Toolkit 7.0 Google Sheets workbook (Ticker Data 7.0) into a centralized web application for international investors tracking stocks, crypto, cash, dividends, and long-term financial-freedom projections—without spreadsheet add-on or manual date maintenance.

**Source:** Video transcript 00:00–01:00; mind map root node.

## Personas

| Persona | Need |
|---------|------|
| Dividend growth investor | Track yield on cost, industry concentration, monthly income |
| International holder | US + AU + EU tickers in one view with currency toggle |
| Spreadsheet migrator | Import legacy 7.0 CSV, retain historical recordings |

## Functional requirements

| ID | Requirement | Video ~ts | Priority |
|----|-------------|-----------|----------|
| FR-01 | Investment dashboard KPIs | 08:30 | MVP |
| FR-02 | Dividend dashboard KPIs | 15:00 | MVP |
| FR-03 | Stock positions (ticker, suffix, shares, avg price) | 02:00 | MVP |
| FR-04 | Crypto positions (BTC, ETH) | 07:45 | MVP |
| FR-05 | Cash position affecting allocation | 03:30 | MVP |
| FR-06 | Monthly dividend recording | 16:30 | MVP |
| FR-07 | Multi-currency display (USD, EUR, CAD) | 02:45 | Phase 2 |
| FR-08 | 70+ exchange ticker refresh | 04:00 | Phase 2 |
| FR-09 | Sold positions / realized gains | 08:00 | Phase 2 |
| FR-10 | Dividend + daily calendars | 17:30 | Phase 2 |
| FR-11 | Stock watchlist + buy signal | 19:00 | Phase 2 |
| FR-12 | Portfolio projection + DRIP toggle | 11:30 | Phase 3 |
| FR-13 | Cost of living + live-off crossover | 20:45 | Phase 3 |
| FR-14 | Bulk CSV import | PDF | Phase 3 |

## Non-functional requirements

| ID | Requirement |
|----|-------------|
| NFR-01 | Financial math via `decimal.js` (no float drift) |
| NFR-02 | Mobile-responsive Shadcn UI |
| NFR-03 | Automated date series (no manual month rows) |
| NFR-04 | MongoDB Atlas persistence (memory store for local dev) |

## Out of scope (MVP)

- Brokerage OAuth (Plaid) — Phase 3+ research
- Tax reporting
- Investment recommendations

## Mind map alignment

| Mind map branch | PRD coverage |
|-----------------|--------------|
| Core Dashboards | FR-01, FR-02 |
| Key Automation | FR-07, FR-08, NFR-03 |
| Asset Classes | FR-03, FR-04 |
| Structured Analysis | FR-11–FR-13 |
| Data Management | FR-06, FR-10 |
