# 4. Frontend Technical Specification

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS, Shadcn-style components (`components/ui/`)
- Recharts for allocation pie

## Routes

| Route | Page | Data source |
|-------|------|-------------|
| `/` | Investment dashboard | `GET /dashboard/investment` |
| `/dividends` | Dividend dashboard | `GET /dashboard/dividend` |
| `/positions` | Stocks + cash form | `GET/POST /positions`, PATCH cash |
| `/crypto` | Crypto entry | `POST /crypto` |
| `/recordings` | Monthly log | `GET/POST /dividends/recordings` |

## Component map

| Component | Shadcn base | Usage |
|-----------|-------------|-------|
| `KpiCard` | Card | Dashboard metrics |
| `AllocationChart` | Recharts Pie | Stocks/crypto/cash |
| `StockEntryForm` | Input, Button | Manual position entry |
| `CryptoEntryForm` | Input, Button | BTC/ETH |
| `MonthlyRecordingForm` | Input, Button | Recording tab |
| `Nav` | Link | Section navigation |

## State

- Server Components fetch via `lib/api.ts`
- Client forms use `router.refresh()` after mutations
- Phase 2: `CurrencyContext` + `useCurrencyConverter` for global FX toggle

## Responsive

- KPI grid: 1 → 2 → 4 columns (`sm:`, `lg:`)
- Tables scroll on mobile

## Disclaimers

Footer on layout: educational use only, not financial advice.
