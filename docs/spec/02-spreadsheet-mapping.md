# 2. Spreadsheet-to-Web-App Mapping

## Worksheets

| Spreadsheet tab | Video ~ts | Screenshot | Web module | API | DB entity | UI component | Priority | Confidence |
|-----------------|-----------|------------|------------|-----|-----------|--------------|----------|------------|
| Investment Dashboard | 00:45, 08:30 | not visible in video | `dashboard/investment` | `GET /dashboard/investment` | aggregates | `KpiCard`, `AllocationChart` | MVP | High |
| Dividend Dashboard | 15:00 | not visible in video | `dashboard/dividend` | `GET /dashboard/dividend` | aggregates | `KpiCard` | MVP | High |
| Stocks | 01:30 | not visible in video | `portfolio/positions` | `POST/PATCH /positions` | `Position` | `StockEntryForm` | MVP | High |
| Crypto | 07:45 | not visible in video | `portfolio/crypto` | `POST /crypto` | `CryptoPosition` | `CryptoEntryForm` | MVP | High |
| Sold Positions | 08:00 | not visible in video | `portfolio/transactions` | `POST /transactions` | `Transaction` | not built | Phase 2 | High |
| Dividend Portfolio Recording | 16:30 | not visible in video | `dividends/recording` | `POST /dividends/recordings` | `MonthlySnapshot` | `MonthlyRecordingForm` | MVP | High |
| Dividend Calendar | 17:30 | not visible in video | `dividends/calendar` | `GET /dividends/calendar` | `DividendPayment` | not built | Phase 2 | High |
| Daily Dividend Calendar | 18:30 | not visible in video | `dividends/calendar-daily` | `GET /dividends/calendar/daily` | `DividendPayment` | not built | Phase 2 | High |
| Stock Watchlist | 19:00 | not visible in video | `watchlist` | `CRUD /watchlist` | `WatchlistItem` | not built | Phase 2 | High |
| Portfolio Projection | 20:00 | not visible in video | `projections/portfolio` | `GET /projections/portfolio` | `ProjectionAssumptions` | not built | Phase 3 | High |
| Cost of Living | 20:45 | not visible in video | `projections/cost-of-living` | settings API | `CostOfLivingSettings` | not built | Phase 3 | High |
| Live Off Dividends | 21:00 | not visible in video | `projections/live-off` | `GET /projections/live-off` | computed | not built | Phase 3 | High |
| Ticker Data add-on | 01:00 | not visible in video | `integrations/market-data` | `POST /quotes/refresh` | `QuoteCache` | not built | Phase 2 | High |

## Stocks tab — field registry

| Field | Manual/Calc | Formula | Video ~ts | API | Entity | Component | Priority | Confidence |
|-------|-------------|---------|-----------|-----|--------|-----------|----------|------------|
| Ticker | Manual | — | 02:00 | POST body | `Position.ticker` | Input | MVP | High |
| Exchange suffix | Manual | — | 04:30 | POST body | `Position.exchangeSuffix` | Input | MVP | High |
| Shares | Manual | — | 05:30 | PATCH | `Position.shares` | Input | MVP | High |
| Purchase price | Manual | avg on rebuy | 05:30 | PATCH | `Position.purchasePrice` | Input | MVP | High |
| Cash (portfolio) | Manual | — | 03:30 | PATCH `/portfolio/cash` | `Portfolio.cashBalance` | Input | MVP | High |
| Current price | Calc | add-on | 01:30 | optional POST | `Position.currentPrice` | — | Phase 2 | High |
| Cost | Calc | not visible in video | — | derived | — | table | MVP | Medium |
| Market value | Calc | not visible in video | 02:15 | derived | — | table | MVP | Medium |
| Industry | Calc | add-on | 02:15 | — | `Position.industry` | — | Phase 2 | High |

## Manual workflows

| Workflow | Video ~ts | Web replacement | Priority |
|----------|-----------|-----------------|----------|
| Ticker Data refresh | 01:00 | `POST /quotes/refresh` | Phase 2 |
| Add intl stock ELHA + suffix | 04:30 | Stock form + suffix | MVP |
| Set currency EUR/CAD/USD | 02:45 | Settings | Phase 2 |
| Monthly recording | 16:30 | Recording form | MVP |
| Watchlist PEP + MOS | 19:00 | Watchlist CRUD | Phase 2 |
| Live-off projection | 21:00 | Projection engine | Phase 3 |
