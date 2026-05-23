# 12. QA Test Strategy

## Pyramid

| Layer | Tool | Scope |
|-------|------|-------|
| Unit | Vitest | `@diy/domain` calculations |
| API integration | Vitest + supertest | routes + validation |
| E2E | Playwright | critical user journeys |

## Financial precision gates

- All calc tests use string fixtures → `decimal.js`
- No `===` on floats; compare `toFixed(2)`
- Golden vectors from video (PEP MOS, $7k cash %, inflation 30y)

## Unit coverage (required)

| Rule | File |
|------|------|
| Allocation % | `portfolio-calculations.test.ts` |
| Yield on cost | same |
| Acceptable buy / signal | same |
| Inflation COL | same |
| Position metrics | add `position-calculations.test.ts` Phase 2 |

## Integration

- Invalid suffix → 400
- Negative shares → 400
- Missing position PATCH → 404

## Regression from spreadsheet

When official 7.0 sheet available: export fixture rows, diff against API JSON (Phase 2).

## CI pipeline (recommended)

```yaml
- npm run build
- npm run test -w @diy/domain
- npm run test:e2e -w @diy/web  # with API + web running
```

## Manual QA checklist (MVP)

- [ ] Add ELHA with suffix, appears on dashboard
- [ ] Set cash $7000, allocation updates
- [ ] Add BTC, pie includes crypto
- [ ] Monthly recording appears on dividend dashboard
