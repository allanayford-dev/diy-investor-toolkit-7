# 14. Implementation Roadmap

## Phase 1 — MVP (current)

| Item | Status |
|------|--------|
| Monorepo scaffold | done |
| 14 spec documents | done |
| `@diy/contracts` Zod | done |
| `@diy/domain` + unit tests | done |
| Express API (memory store) | done |
| Next.js dashboards, positions, crypto, recordings | done |
| Playwright MVP scenarios | done |

## Phase 2 (8–12 weeks)

- MongoDB Atlas repositories
- TickerData or open quote provider
- Multi-currency `PATCH /settings/currency`
- Sold positions / realized gains
- Dividend + daily calendars
- Watchlist + buy signal UI
- Industry allocation chart

## Phase 3 (12+ weeks)

- Portfolio projection + DRIP
- Cost of living + live-off chart
- CSV import/export
- AI industry tags + concentration alerts
- Auth (multi-user)
- Index charts, notes panel

## Milestones

```mermaid
gantt
  title DIY Toolkit Web
  dateFormat YYYY-MM
  section MVP
  Spec_and_core     :done, 2026-05, 1M
  section Phase2
  Market_data       :2026-06, 2M
  section Phase3
  Projections_AI    :2026-08, 3M
```

## Success metrics

- Calc unit tests 100% pass on doc 8 rules
- MVP E2E green in CI
- Parity checklist vs spreadsheet (Phase 2)
