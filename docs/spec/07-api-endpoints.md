# 7. API Endpoint Specification

Base URL: `http://localhost:4000/api/v1` (dev)

## MVP (implemented)

| Endpoint | Method | Body | Response | Priority |
|----------|--------|------|----------|----------|
| `/health` | GET | — | `{ status, version }` | MVP |
| `/dashboard/investment` | GET | — | Investment dashboard DTO | MVP |
| `/dashboard/dividend` | GET | — | Dividend dashboard DTO | MVP |
| `/positions` | GET | — | Position[] with metrics | MVP |
| `/positions` | POST | `CreateStockPositionDto` | Position + metrics | MVP |
| `/positions/:id` | PATCH | `UpdateStockPositionDto` | Position + metrics | MVP |
| `/crypto` | GET | — | CryptoPosition[] | MVP |
| `/crypto` | POST | `CreateCryptoPositionDto` | CryptoPosition | MVP |
| `/portfolio/cash` | PATCH | `{ cashBalance }` | Portfolio | MVP |
| `/dividends/recordings` | GET | — | MonthlySnapshot[] | MVP |
| `/dividends/recordings` | POST | `CreateMonthlyRecordingDto` | Snapshot | MVP |

## Phase 2

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/settings/currency` | PATCH | Base currency |
| `/quotes/refresh` | POST | Refresh all quotes |
| `/transactions` | POST | Sold position |
| `/dividends/calendar` | GET | `?year=&month=` |
| `/dividends/calendar/daily` | GET | `?year=` |
| `/watchlist` | GET/POST/PATCH/DELETE | Watchlist CRUD |

## Phase 3

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/projections/portfolio` | GET | Projection table |
| `/projections/live-off` | GET | Crossover + series |
| `/import/csv` | POST | Bulk 7.0 import |

## Auth (future)

- Bearer JWT or session cookie
- MVP: single default portfolio, no auth
