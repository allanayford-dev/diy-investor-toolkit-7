---
name: DIY Toolkit 7.0 Spec
overview: Evidence-based conversion of the DIY Investor Toolkit 7.0 spreadsheet (YouTube transcript + mind map + existing PDF) into 14 markdown specifications under `docs/spec/`, architected as a Next.js + Express + MongoDB Atlas monorepo with Clean Architecture, shared Zod contracts, and phased delivery.
todos:
  - id: scaffold-monorepo
    content: Scaffold apps/web, apps/api, packages/contracts, packages/domain with TypeScript tooling
    status: completed
  - id: write-14-spec-docs
    content: Create docs/spec/01-prd.md through 14-roadmap.md with full feature registry tables
    status: completed
  - id: shared-zod-contracts
    content: Implement packages/contracts Zod schemas from doc 6 spec
    status: completed
  - id: domain-calculations
    content: Implement packages/domain calculation engine with decimal.js + unit tests from doc 8
    status: completed
  - id: mvp-api-ui
    content: Build MVP positions, cash, recordings, dashboards per Phase 1 roadmap
    status: completed
  - id: playwright-e2e
    content: Add Playwright scenarios from doc 13 against MVP flows
    status: completed
isProject: false
---

# DIY Investor Toolkit 7.0 — Web Application Specification Plan

## Evidence sources and confidence rules


| Source                                                                                                                                                                                                         | Role                                             | Limitation                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| [YouTube transcript](https://youtu.be/SSw1kKgreDQ) (22:57, Dividendology, Apr 2024)                                                                                                                            | Primary: tabs, workflows, narrated fields/charts | No cell-level formulas; no pixel-perfect column headers; timestamps **estimated** from narration order (~±60s) |
| [Technical Specification PDF](c:\Users\Allan\Downloads\Technical Specification DIY Investor Toolkit 7.0 Web Transformation.pdf)                                                                                | Cross-check architecture, Zod samples, roadmap   | Contains **estimated** timestamps; not independent of video                                                    |
| [Mind map image](C:\Users\Allan.cursor\projects\c-web-app\assets\c__Users_Allan_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_NotebookLM_Mind_Map-39d5e029-e645-4c69-956e-e39310a24f4b.png) | Feature taxonomy validation                      | No column-level detail                                                                                         |
| Video frames                                                                                                                                                                                                   | **Not available** in workspace                   | Screenshot ref = `not visible in video` unless mind map                                                        |


**Rule:** Anything not stated in transcript/mind map/PDF → label `**not visible in video`**. No financial advice; software tracking only.

**Deliverables (approved):** 14 files under `[docs/spec/](docs/spec/)` after plan approval.

**Market data (approved):** Spec documents TickerData API, open multi-provider, and manual MVP; implementation choice deferred.

---

## Repository layout (greenfield)

```text
c:\web-app\
  apps\
    web\          # Next.js 14+ App Router, Shadcn, Tailwind
    api\          # Express + TypeScript
  packages\
    contracts\    # Zod schemas, shared DTO types
    domain\       # Entities, calculation rules (decimal.js)
  docs\spec\      # 14 specification documents
```

```mermaid
flowchart TB
  subgraph client [apps/web]
    UI[Shadcn Pages]
    Hooks[useCurrency / React Query]
  end
  subgraph api [apps/api]
    Routes[Express Controllers]
    UC[Use Cases]
    Repo[Mongo Repositories]
  end
  subgraph shared [packages]
    Zod[contracts Zod DTOs]
    Calc[domain calculations]
  end
  UI -->|REST JSON| Routes
  Routes --> UC
  UC --> Calc
  UC --> Repo
  UI --> Zod
  Routes --> Zod
  Repo --> Atlas[(MongoDB Atlas)]
```



---

## 1. Worksheets / tabs (video-confirmed)


| #   | Spreadsheet tab                 | Video ~timestamp | Confidence | Web module                             |
| --- | ------------------------------- | ---------------- | ---------- | -------------------------------------- |
| 1   | Investment Dashboard            | 00:45, 08:30     | High       | `dashboard/investment`                 |
| 2   | Dividend Dashboard              | 15:00            | High       | `dashboard/dividend`                   |
| 3   | Stocks                          | 01:30            | High       | `portfolio/positions`                  |
| 4   | Crypto                          | 07:45            | High       | `portfolio/crypto`                     |
| 5   | Sold Positions                  | 08:00            | High       | `portfolio/transactions`               |
| 6   | Dividend Portfolio Recording    | 16:30            | High       | `dividends/recording`                  |
| 7   | Dividend Calendar (monthly)     | 17:30            | High       | `dividends/calendar`                   |
| 8   | Daily Dividend Calendar         | 18:30            | High       | `dividends/calendar-daily`             |
| 9   | Stock Watchlist                 | 19:00            | High       | `watchlist`                            |
| 10  | Portfolio Projection            | 20:00            | High       | `projections/portfolio`                |
| 11  | Cost of Living                  | 20:45            | High       | `projections/cost-of-living`           |
| 12  | Live Off Dividends Analysis     | 21:00            | High       | `projections/live-off`                 |
| —   | Ticker Data add-on (Extensions) | 01:00            | High       | `integrations/market-data` (not a tab) |


**Not visible in video:** exact tab order in workbook; hidden/helper sheets; named ranges.

---

## 2–5. Master feature registry (tables, inputs, calcs, formulas)

Each row will be expanded in `[docs/spec/02-spreadsheet-mapping.md](docs/spec/02-spreadsheet-mapping.md)` and `[docs/spec/08-calculation-rules.md](docs/spec/08-calculation-rules.md)`.

### Stocks tab — `Stocks` / Position table


| Column / field                  | Manual / Calc | Formula (visible or narrated)                       | Video ~ts | API                        | DB entity                   | UI component        | Priority |
| ------------------------------- | ------------- | --------------------------------------------------- | --------- | -------------------------- | --------------------------- | ------------------- | -------- |
| Ticker                          | Manual        | —                                                   | 02:00     | `POST /positions`          | `Position.ticker`           | `StockEntryForm`    | MVP      |
| Exchange suffix (e.g. `.AT`)    | Manual        | Required for intl; Greece example `ELHA` + `A`      | 04:30     | same                       | `Position.exchangeSuffix`   | `SuffixSelect`      | MVP      |
| Shares                          | Manual        | Update for multiple buys (avg cost workflow)        | 05:30     | `PATCH /positions/:id`     | `Position.shares`           | `SharesInput`       | MVP      |
| Purchase price (avg)            | Manual        | User updates avg when adding shares                 | 05:30     | same                       | `Position.purchasePrice`    | `PriceInput`        | MVP      |
| Cash position (portfolio-level) | Manual        | Affects allocation %                                | 03:30     | `PATCH /portfolio/cash`    | `Portfolio.cashBalance`     | `CashPositionInput` | MVP      |
| Base currency selector          | Manual        | `USD`, `EUR`, `CAD` demonstrated                    | 02:45     | `PATCH /settings/currency` | `UserSettings.baseCurrency` | `CurrencyToggle`    | Phase 2  |
| Current price                   | Calc          | Ticker Data refresh                                 | 01:30     | `GET /quotes`              | `Quote.price`               | read-only table     | Phase 2  |
| Cost                            | Calc          | **not visible in video** (likely shares × purchase) | —         | derived                    | computed                    | table col           | MVP      |
| Market value                    | Calc          | **not visible in video**                            | 02:15     | derived                    | computed                    | table col           | MVP      |
| Dollar gain                     | Calc          | narrated                                            | 02:15     | derived                    | —                           | table col           | MVP      |
| Growth %                        | Calc          | narrated                                            | 02:15     | derived                    | —                           | table col           | MVP      |
| Dividends paid (position)       | Calc          | narrated                                            | 02:15     | derived                    | `DividendAggregate`         | table col           | MVP      |
| Dividend yield                  | Calc          | narrated                                            | 02:15     | derived                    | —                           | table col           | Phase 2  |
| Dividend income (position)      | Calc          | narrated                                            | 02:15     | derived                    | —                           | table col           | MVP      |
| Industry                        | Calc          | auto via add-on                                     | 02:15     | `GET /metadata`            | `Position.industry`         | table col           | Phase 2  |
| Total return $ / %              | Calc          | narrated                                            | 02:15     | derived                    | —                           | table col           | MVP      |
| Dashboard summary metrics block | Calc          | “simple dashboard” on stocks tab                    | 02:15     | `GET /dashboard/summary`   | aggregates                  | `KpiStrip`          | MVP      |


### Crypto tab


| Column / field                                 | Manual / Calc | Video ~ts | Priority |
| ---------------------------------------------- | ------------- | --------- | -------- |
| Asset code (`BTC`, `ETH`)                      | Manual        | 07:45     | MVP      |
| Amount                                         | Manual        | 07:45     | MVP      |
| Purchase price                                 | Manual        | 07:45     | MVP      |
| Live price, cost, market value, $ gain, growth | Calc (add-on) | 07:45     | Phase 2  |


### Sold Positions tab


| Column / field            | Manual / Calc | Video ~ts | Priority |
| ------------------------- | ------------- | --------- | -------- |
| Ticker                    | Manual        | 08:00     | Phase 2  |
| Shares sold               | Manual        | 08:00     | Phase 2  |
| Purchase price            | Manual        | 08:00     | Phase 2  |
| Sale price                | Manual        | 08:00     | Phase 2  |
| Realized gain (dashboard) | Calc          | 08:00     | Phase 2  |


**Not visible in video:** sale date, fees, lot matching method.

### Dividend Portfolio Recording tab


| Column / field                   | Manual / Calc             | Video ~ts | Priority |
| -------------------------------- | ------------------------- | --------- | -------- |
| Historical dividend payments     | Manual (monthly ~2–3 min) | 16:30     | MVP      |
| Portfolio value (snapshot)       | Manual                    | 16:30     | MVP      |
| Projected annual dividend income | Manual                    | 16:30     | MVP      |


**Not visible in video:** exact column names, date granularity per row, sheet row structure.

### Cost of Living tab


| Field                     | Manual | Formula (narrated)                                                                | Video ~ts | Priority |
| ------------------------- | ------ | --------------------------------------------------------------------------------- | --------- | -------- |
| Monthly cost of living    | Manual | Black line baseline                                                               | 20:45     | Phase 3  |
| Average inflation rate %  | Manual | Compounds annually; example 2.25%; 30y example $3,750 → ~$731/mo equivalent cited | 20:45     | Phase 3  |
| Inflation-adjusted series | Calc   | `CurrentCost * (1 + rate)^Year` (PDF + narration)                                 | 20:45     | Phase 3  |


### Portfolio Projection tab


| Field                              | Manual                        | Video ~ts                                                        | Priority |
| ---------------------------------- | ----------------------------- | ---------------------------------------------------------------- | -------- |
| Starting portfolio size            | Manual                        | 20:00                                                            | Phase 3  |
| Price growth rate %                | Manual (7% → 5% example)      | 20:00                                                            | Phase 3  |
| Dividend growth rate %             | Manual                        | 20:00                                                            | Phase 3  |
| Starting dividend yield %          | Manual (from dashboard 4.09%) | 20:00                                                            | Phase 3  |
| Starting share price               | Manual optional               | 20:00                                                            | Phase 3  |
| Contribution type: lump vs monthly | Manual                        | 20:00                                                            | Phase 3  |
| Monthly contribution $             | Manual ($750 → $1,250 demo)   | 20:00                                                            | Phase 3  |
| Reinvest dividends toggle          | Manual ON/OFF                 | 11:30, 20:00                                                     | Phase 3  |
| Date column                        | Calc                          | `=TODAY()` top row; each row +1 month (narrated, not cell shown) | 06:30    |


### Live Off Dividends Analysis tab


| Column / field              | Calc                        | Video ~ts                | Priority |
| --------------------------- | --------------------------- | ------------------------ | -------- |
| Year                        | Calc                        | 21:00                    | Phase 3  |
| Date                        | Calc (auto month increment) | 21:00                    | Phase 3  |
| Monthly cost of living      | Calc (from Cost of Living)  | 21:00                    | Phase 3  |
| Monthly dividends           | Calc (red line)             | 21:00                    | Phase 3  |
| Can you live off dividends? | Calc                        | Yes when dividends > COL | 21:00    |
| Monthly contribution        | Calc                        | 21:00                    | Phase 3  |
| Total contribution          | Calc                        | 21:00                    | Phase 3  |
| Total dividends             | Calc                        | 21:00                    | Phase 3  |
| Account value               | Calc                        | 21:00                    | Phase 3  |
| Crossover / freedom date    | Calc                        | ~27 years in demo        | 21:00    |


### Stock Watchlist tab


| Field                                | Manual / Calc | Formula (narrated)                                        | Video ~ts | Priority |
| ------------------------------------ | ------------- | --------------------------------------------------------- | --------- | -------- |
| Ticker                               | Manual        | Pepsi `PEP` demo                                          | 19:00     | Phase 2  |
| Price, dividend, yield, payout ratio | Calc          | add-on                                                    | 19:00     | Phase 2  |
| Intrinsic value                      | Manual        | $200 example                                              | 19:00     | Phase 2  |
| Margin of safety %                   | Manual        | 20% removes buy signal                                    | 19:30     | Phase 2  |
| Acceptable buy price                 | Calc          | `Intrinsic * (1 - MOS)` → $180 vs $160 examples           | 19:00     | Phase 2  |
| Buy signal                           | Calc          | ON if acceptable buy price **>** current price (narrated) | 19:00     | Phase 2  |


**Note:** Narration says “acceptable buy price is higher than current trading price” for buy signal — spec must encode exactly as stated (verify against spreadsheet during implementation).

---

## 6. Charts specification (video + mind map)


| Chart                              | Type (as narrated)                                     | Data source                   | Filters / interaction    | Video ~ts | Priority |
| ---------------------------------- | ------------------------------------------------------ | ----------------------------- | ------------------------ | --------- | -------- |
| Allocation (Stocks/Crypto/Cash)    | **not visible in video** (pie implied)                 | positions + cash              | currency toggle          | 03:30     | MVP      |
| Stock breakdown                    | **not visible in video**                               | stocks                        | —                        | 08:30     | MVP      |
| Crypto breakdown                   | **not visible in video**                               | crypto                        | —                        | 08:30     | MVP      |
| Cost vs Market Value               | line (narrated)                                        | positions + recording history | —                        | 11:00     | Phase 2  |
| Growth                             | line (narrated)                                        | positions                     | —                        | 11:00     | Phase 2  |
| Allocation by position             | **not visible in video** (pie implied; BTC 42.8% etc.) | per-ticker MV                 | excludes cash in example | 12:00     | MVP      |
| Allocation by industry             | bar                                                    | stock industries              | —                        | 12:30     | Phase 2  |
| Total wins vs losses               | **not visible in video**                               | unrealized gains/losses       | —                        | 13:00     | Phase 2  |
| Market indices (S&P 500 etc.)      | line + today KPIs                                      | external index feed           | index selector           | 11:30     | Phase 3  |
| Dividend income by stock           | **not visible in video**                               | positions                     | —                        | 15:00     | MVP      |
| Dividend income by industry        | bar                                                    | dividends by industry         | —                        | 15:30     | Phase 2  |
| Historical monthly dividend income | bar                                                    | recording tab                 | —                        | 16:00     | MVP      |
| Portfolio value over time          | line                                                   | recording tab                 | —                        | 16:00     | MVP      |
| Live off: Red vs Black lines       | line                                                   | projection + COL              | 30y horizon              | 21:00     | Phase 3  |
| Future portfolio outlook           | **not visible in video**                               | projection + DRIP toggle      | reinvest on/off          | 11:30     | Phase 3  |


**Not visible in video:** axis labels, legend placement, Recharts vs Chart.js choice (frontend spec will standardize on Recharts + Shadcn chart wrappers).

---

## 7. KPI cards / dashboard metrics

### Investment Dashboard KPIs (narrated)


| Metric                            | Video ~ts | Endpoint field             | Component           | Priority |
| --------------------------------- | --------- | -------------------------- | ------------------- | -------- |
| Portfolio value                   | 08:30     | `portfolioValue`           | `KpiCard`           | MVP      |
| Portfolio cost                    | 08:30     | `portfolioCost`            | `KpiCard`           | MVP      |
| Dollar gain                       | 08:30     | `dollarGain`               | `KpiCard`           | MVP      |
| Percent gain/loss                 | 08:30     | `percentGain`              | `KpiCard`           | MVP      |
| Realized gains                    | 08:00     | `realizedGains`            | `KpiCard`           | Phase 2  |
| Gain/loss incl. dividends ($)     | 08:30     | `gainWithDividends`        | `KpiCard`           | Phase 2  |
| Gain/loss incl. dividends (%)     | 08:30     | `percentGainWithDividends` | `KpiCard`           | Phase 2  |
| Cash position                     | 03:30     | `cashBalance`              | `KpiCard`           | MVP      |
| Allocation % (stocks/crypto/cash) | 03:30     | `allocation`               | `AllocationSummary` | MVP      |
| Total holdings count              | 11:00     | `holdingsCount`            | `KpiCard`           | MVP      |
| Quick notes                       | 11:00     | `notes`                    | `NotesPanel`        | Phase 3  |


### Dividend Dashboard KPIs


| Metric                           | Video ~ts     | Priority |
| -------------------------------- | ------------- | -------- |
| Expected yearly dividend income  | 15:00         | MVP      |
| All-time dividend income         | 15:00         | Phase 2  |
| Average monthly dividends        | 15:00         | Phase 2  |
| Portfolio dividend yield         | 15:00         | MVP      |
| Dividend yield on cost           | 15:00         | MVP      |
| Projected annual dividend income | 15:00 / 16:30 | MVP      |


---

## 8. Manual workflows (user journeys)


| Workflow                | Steps (from video)                                             | Video ~ts    | Web replacement                         | Priority |
| ----------------------- | -------------------------------------------------------------- | ------------ | --------------------------------------- | -------- |
| Refresh market data     | Extensions → Ticker Data → Login → Refresh and return to sheet | 01:00        | Scheduled job + manual “Refresh quotes” | Phase 2  |
| Add US stock            | Enter ticker; add-on loads                                     | 02:00        | Add position form + quote fetch         | MVP      |
| Add intl stock          | Ticker + suffix (Greece `ELHA` + `A`)                          | 04:30        | Suffix validator + exchange directory   | Phase 2  |
| Update avg cost         | Change shares + purchase price                                 | 05:30        | Edit position                           | MVP      |
| Set display currency    | Enter EUR/USD/CAD code                                         | 02:45        | Global currency setting                 | Phase 2  |
| Set cash                | Enter cash on stocks tab                                       | 03:30        | Cash balance field                      | MVP      |
| Add crypto              | BTC/ETH, amount, purchase price                                | 07:45        | Crypto position form                    | MVP      |
| Record sold stock       | Ticker, shares, buy price, sell price                          | 08:00        | Close position / transaction            | Phase 2  |
| Monthly dividend log    | Copy from brokerage → recording tab                            | 16:30        | Monthly snapshot form or CSV row        | MVP      |
| Build watchlist         | Ticker, intrinsic value, MOS%                                  | 19:00        | Watchlist CRUD                          | Phase 2  |
| Run projections         | Assumptions + DRIP toggle                                      | 11:30, 20:00 | Projection wizard                       | Phase 3  |
| Financial freedom check | COL + inflation → live-off tab                                 | 20:45        | Live-off chart + crossover date         | Phase 3  |
| Fix errors              | Re-login + refresh add-on                                      | 22:00        | API health + retry UI                   | Phase 2  |


---

## 9–10. Web app features and automation opportunities

Documented in full in `[docs/spec/01-prd.md](docs/spec/01-prd.md)` and `[docs/spec/11-ai-features.md](docs/spec/11-ai-features.md)`.

**High-value replacements**

- Multi-currency normalized portfolio (brokerages cannot do per video) → `CurrencyService` + `decimal.js`
- Auto date timelines (no manual month rows) → server `DateSeriesGenerator`
- Dividend calendar from positions + recordings → no duplicate ticker entry
- Buy signal watchlist → push/email alerts (Phase 2+)
- Bulk CSV import for 1,000+ legacy users (PDF) → Phase 3

**Automation opportunities**


| Opportunity                                        | Trigger              | Phase |
| -------------------------------------------------- | -------------------- | ----- |
| Quote refresh (70+ exchanges)                      | cron / on-demand     | 2     |
| FX rates for base currency                         | daily cron           | 2     |
| Dividend calendar population                       | on position add      | 2     |
| Monthly recording reminders                        | email cron           | 3     |
| Industry tag backfill (LLM)                        | on missing metadata  | 3     |
| Concentration alerts (e.g. REIT >56% income)       | on dashboard load    | 3     |
| Brokerage sync (Plaid)                             | OAuth                | 3+    |
| Contribution sensitivity (“+$200/mo → 3y earlier”) | on projection change | 3     |


---

## Document deliverables (14 files)


| #   | File                                                                           | Contents                                                                                         |
| --- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 1   | `[docs/spec/01-prd.md](docs/spec/01-prd.md)`                                   | Vision, personas, FR/NFR, mind-map alignment, feature registry summary, out-of-scope             |
| 2   | `[docs/spec/02-spreadsheet-mapping.md](docs/spec/02-spreadsheet-mapping.md)`   | Full tab→module matrix with timestamp, confidence, API, entity, component, priority columns      |
| 3   | `[docs/spec/03-backend-spec.md](docs/spec/03-backend-spec.md)`                 | Clean Architecture layers, Express structure, Mongo collections, decimal.js, market-data options |
| 4   | `[docs/spec/04-frontend-spec.md](docs/spec/04-frontend-spec.md)`               | Next.js routes, Shadcn component map, state (React Query + currency context), responsive layouts |
| 5   | `[docs/spec/05-domain-model.md](docs/spec/05-domain-model.md)`                 | Entities, aggregates, indexes, relationships diagram                                             |
| 6   | `[docs/spec/06-dto-contracts.md](docs/spec/06-dto-contracts.md)`               | Zod schemas (extend PDF samples), request/response shapes, error codes                           |
| 7   | `[docs/spec/07-api-endpoints.md](docs/spec/07-api-endpoints.md)`               | REST catalog, auth, pagination, query params                                                     |
| 8   | `[docs/spec/08-calculation-rules.md](docs/spec/08-calculation-rules.md)`       | Formulas with decimal.js pseudocode, test vectors from video examples                            |
| 9   | `[docs/spec/09-dashboards-charts.md](docs/spec/09-dashboards-charts.md)`       | Per-chart data bindings, refresh rules, empty states                                             |
| 10  | `[docs/spec/10-import-export.md](docs/spec/10-import-export.md)`               | CSV templates, column mapping, validation, export formats                                        |
| 11  | `[docs/spec/11-ai-features.md](docs/spec/11-ai-features.md)`                   | Industry tagging, concentration alerts, sensitivity copy (non-advisory)                          |
| 12  | `[docs/spec/12-qa-strategy.md](docs/spec/12-qa-strategy.md)`                   | Unit/integration/E2E pyramid, financial precision gates                                          |
| 13  | `[docs/spec/13-playwright-scenarios.md](docs/spec/13-playwright-scenarios.md)` | 7+ scenarios from PDF + video (ELHA, EUR toggle, PEP MOS, DRIP, BTC pie, CSV, daily calendar)    |
| 14  | `[docs/spec/14-roadmap.md](docs/spec/14-roadmap.md)`                           | MVP / Phase 2 / Phase 3 milestones aligned to registry priorities                                |


---

## Domain model (summary for doc 5)

```mermaid
erDiagram
  User ||--o| Portfolio : owns
  Portfolio ||--o{ Position : contains
  Portfolio ||--o{ CryptoPosition : contains
  Portfolio ||--o{ Transaction : sold
  Portfolio ||--o{ MonthlySnapshot : records
  Portfolio ||--o{ DividendPayment : logs
  User ||--o{ WatchlistItem : monitors
  User ||--|| ProjectionAssumptions : configures
  User ||--|| CostOfLivingSettings : configures
  Position }o--|| QuoteCache : uses
```



**Core entities:** `User`, `Portfolio`, `Position`, `CryptoPosition`, `Transaction`, `DividendPayment`, `MonthlySnapshot`, `WatchlistItem`, `ProjectionAssumptions`, `CostOfLivingSettings`, `QuoteCache`, `ExchangeRate`.

---

## API surface (summary for doc 7)


| Endpoint                           | Method | Purpose                        | Priority |
| ---------------------------------- | ------ | ------------------------------ | -------- |
| `/api/v1/positions`                | POST   | Create stock position          | MVP      |
| `/api/v1/positions/:id`            | PATCH  | Update shares/avg price        | MVP      |
| `/api/v1/crypto`                   | POST   | Add crypto                     | MVP      |
| `/api/v1/portfolio/cash`           | PATCH  | Cash balance                   | MVP      |
| `/api/v1/dashboard/investment`     | GET    | Investment KPIs + chart series | MVP      |
| `/api/v1/dashboard/dividend`       | GET    | Dividend KPIs + chart series   | MVP      |
| `/api/v1/dividends/recordings`     | POST   | Monthly recording row          | MVP      |
| `/api/v1/dividends/calendar`       | GET    | `?year&month`                  | Phase 2  |
| `/api/v1/dividends/calendar/daily` | GET    | `?year`                        | Phase 2  |
| `/api/v1/transactions`             | POST   | Sold position                  | Phase 2  |
| `/api/v1/watchlist`                | CRUD   | Watchlist + buy signal         | Phase 2  |
| `/api/v1/settings/currency`        | PATCH  | Base currency                  | Phase 2  |
| `/api/v1/quotes/refresh`           | POST   | Manual refresh                 | Phase 2  |
| `/api/v1/projections/portfolio`    | GET    | Projection table               | Phase 3  |
| `/api/v1/projections/live-off`     | GET    | Crossover + series             | Phase 3  |
| `/api/v1/import/csv`               | POST   | Bulk 7.0 import                | Phase 3  |


Auth: JWT or session (spec will recommend NextAuth + API bearer for MVP).

---

## Calculation rules (summary for doc 8)

All money math via **decimal.js** (PDF + NFR).


| Rule                 | Narration / PDF                         | Test vector from video                     |
| -------------------- | --------------------------------------- | ------------------------------------------ |
| Yield on cost        | Annual dividends / total portfolio cost | 4.09% portfolio yield cited                |
| Allocation %         | Position MV / (total MV + cash)         | 68% cash with $7k cash demo                |
| Acceptable buy price | `IV * (1 - MOS)`                        | PEP $200 IV, 0% MOS → $180; 20% MOS → $160 |
| Buy signal           | Acceptable buy price > market price     | MOS 20% removes signal                     |
| COL inflation        | `monthly * (1 + rate)^year`             | $3,750 @ 2.25% → ~$731 in 30y (narrated)   |
| Live-off crossover   | Monthly dividends > monthly COL         | ~27 years in demo                          |
| Currency display     | Convert all metrics to base currency    | EUR/CAD/USD toggle                         |
| Date series          | Row0 `TODAY()`, +1 month per row        | Cost of living, projection, live-off       |


**not visible in video:** exact rounding mode, dividend per-share timing, tax withholding.

---

## Market data integration options (doc 3 appendix)


| Option              | Pros                           | Cons                       | MVP fit      |
| ------------------- | ------------------------------ | -------------------------- | ------------ |
| TickerData.com API  | Parity with spreadsheet add-on | Commercial dependency      | Phase 2      |
| Open multi-provider | Control, cost                  | Suffix mapping maintenance | Phase 2      |
| Manual entry        | Fast MVP                       | No live prices             | MVP fallback |


---

## Implementation roadmap (doc 14)

**Phase 1 — MVP (8–10 weeks indicative)**

- Auth, portfolio, manual stock/crypto/cash entry
- Investment + dividend dashboards (manual prices or stub quotes)
- Monthly recording + historical charts
- `decimal.js` calculation engine + unit tests
- Shadcn UI shell, mobile-responsive tables

**Phase 2**

- Market data integration (provider TBD)
- Multi-currency + FX
- Sold positions / realized gains
- Dividend + daily calendars
- Watchlist + buy signals
- Industry charts

**Phase 3**

- Portfolio projection + DRIP toggle
- Cost of living + live-off crossover chart
- CSV import/export
- AI insights (industry tag, concentration, sensitivity messaging)
- Index charts, notes, brokerage sync research

---

## QA and Playwright (docs 12–13)

- **Unit:** every rule in doc 8 with edge cases (zero shares, zero COL, 0% MOS)
- **Integration:** suffix validation for 70+ exchanges (config-driven fixture list)
- **E2E:** PDF scenarios 1–7 mapped to `tests/e2e/*.spec.ts` with video traceability column

---

## Implementation steps after approval

1. Scaffold monorepo (`apps/web`, `apps/api`, `packages/contracts`, `packages/domain`).
2. Write all 14 `docs/spec/*.md` files with full registry tables (expand rows above).
3. Implement shared Zod contracts from doc 6.
4. Build MVP API + DB schemas per doc 5.
5. Build MVP UI routes per doc 4.
6. Wire Playwright per doc 13.

No financial advice in UI copy; disclaimers on projection and watchlist modules.