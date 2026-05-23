# 3. Backend Technical Specification

## Stack

- Node.js, Express 4, TypeScript
- MongoDB Atlas (production); in-memory store (local MVP)
- `@diy/contracts` (Zod), `@diy/domain` (decimal.js)

## Clean Architecture layers

```
apps/api/src/
  domain/entities.ts       # Persistence shapes
  use-cases/               # Application logic
  infrastructure/          # memory-store, mongo (Phase 2)
  routes/                  # HTTP adapters
  middleware/validate.ts   # Zod body validation
```

| Layer | Responsibility |
|-------|----------------|
| Entities | `PositionDocument`, `PortfolioDocument`, etc. |
| Use cases | `getInvestmentDashboard`, `getDividendDashboard` |
| Controllers | Express routers in `routes/v1.ts` |
| Infrastructure | `memoryStore`, future `MongoPortfolioRepository` |

## MongoDB collections (Atlas)

| Collection | Indexes |
|------------|---------|
| `portfolios` | `_id` |
| `positions` | `portfolioId`, `ticker` |
| `crypto_positions` | `portfolioId` |
| `monthly_recordings` | `portfolioId`, `month` unique |
| `transactions` | `portfolioId`, `date` |
| `watchlist_items` | `userId`, `ticker` |
| `quote_cache` | `ticker+suffix`, TTL |

## Market data options (deferred)

| Option | Phase | Notes |
|--------|-------|-------|
| Manual `currentPrice` on create | MVP | Implemented |
| TickerData.com API | 2 | Parity with Sheets add-on |
| Open multi-provider | 2 | Suffix map for 70+ exchanges |
| Scheduled cron refresh | 2 | Replaces Extensions → Refresh |

## Configuration

See `.env.example`: `PORT`, `MONGODB_URI`, `CORS_ORIGIN`, `DEFAULT_PORTFOLIO_ID`.

## Error format

```json
{ "error": "Validation failed", "details": { "fieldErrors": {} } }
```
