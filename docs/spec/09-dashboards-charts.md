# 9. Dashboard and Chart Specification

## Investment dashboard

| Chart / widget | Type | Data source | Filter | Video ~ts | Priority | Implemented |
|----------------|------|-------------|--------|-----------|----------|-------------|
| Portfolio value KPI | card | sum MV + cash | — | 08:30 | MVP | yes |
| Allocation pie | pie | stocks/crypto/cash % | — | 03:30 | MVP | yes |
| Allocation by position | list | per-ticker MV | excludes cash (video) | 12:00 | MVP | yes |
| Cost vs market value | line | recordings + positions | — | 11:00 | Phase 2 | no |
| Growth line | line | positions | — | 11:00 | Phase 2 | no |
| Industry bar | bar | by industry | — | 12:30 | Phase 2 | no |
| Wins vs losses | bar | unrealized | — | 13:00 | Phase 2 | no |
| Index (S&P 500) | line | external | index select | 11:30 | Phase 3 | no |

## Dividend dashboard

| Chart / widget | Type | Data source | Video ~ts | Priority | Implemented |
|----------------|------|-------------|-----------|----------|-------------|
| Expected yearly income | KPI | positions | 15:00 | MVP | yes |
| Yield on cost | KPI | calc | 15:00 | MVP | yes |
| Historical monthly | list/bar | recordings | 16:00 | MVP | list only |
| Income by industry | bar | positions | 15:30 | Phase 2 | no |
| Portfolio value over time | line | recordings | 16:00 | Phase 2 | no |

## Projection charts (Phase 3)

| Chart | Lines | Data |
|-------|-------|------|
| Live off dividends | Red = monthly dividends; Black = COL | projection + inflation |
| Future outlook | Portfolio value | DRIP on/off |

## Refresh rules

| Data | Refresh |
|------|---------|
| Dashboard GET | on navigation (`force-dynamic`) |
| After form POST | `router.refresh()` |
| Quotes Phase 2 | cron 15min + manual button |

## Empty states

- No positions: “No positions yet” on allocation list
- No recordings: prompt to add monthly recording
