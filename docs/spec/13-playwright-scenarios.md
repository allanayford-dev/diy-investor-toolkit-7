# 13. Playwright Test Scenarios

Implementation: `apps/web/e2e/*.spec.ts`

| # | Scenario | Video/PDF ref | Priority | Automated |
|---|----------|---------------|----------|-----------|
| 1 | International stock ELHA + suffix, dashboard USD | 04:30 | MVP | yes |
| 2 | Currency switch EUR (Phase 2) | 02:45 | Phase 2 | stub skip |
| 3 | Watchlist PEP MOS 20% buy signal off | 19:30 | Phase 2 | stub skip |
| 4 | DRIP toggle shifts live-off date | 11:30 | Phase 3 | stub skip |
| 5 | Add 0.5 BTC, allocation pie crypto segment | 07:45 | MVP | yes |
| 6 | Bulk CSV import | PDF | Phase 3 | stub skip |
| 7 | Daily dividend calendar May 15 | 18:30 | Phase 2 | stub skip |

## Scenario 1 — ELHA international

1. Go to `/positions`
2. Fill ticker `ELHA`, suffix `.AT`, shares `7`, price `1.9`
3. Submit
4. Go to `/`
5. Expect text `ELHA` or allocation list contains ELHA

## Scenario 5 — BTC allocation

1. Go to `/crypto`
2. Add BTC amount `0.5`, price `50000`
3. Go to `/`
4. Expect chart legend or copy contains `Crypto`

## Running

```bash
npm run dev   # API + web
npm run test:e2e -w @diy/web
```

Base URL: `http://localhost:3000` (configurable via `PLAYWRIGHT_BASE_URL`).
