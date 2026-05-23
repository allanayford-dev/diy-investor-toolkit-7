# 5. Domain Model

## Entity relationship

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
  Position }o--o| QuoteCache : uses
```

## Aggregates

### Portfolio (root)

| Field | Type | Notes |
|-------|------|-------|
| `_id` | string | Default `default` for MVP |
| `cashBalance` | decimal string | Manual |
| `baseCurrency` | enum | USD, EUR, CAD, GBP, AUD |
| `updatedAt` | Date | |

### Position

| Field | Type | Manual |
|-------|------|--------|
| `ticker` | string | yes |
| `exchangeSuffix` | string? | yes (.AT) |
| `shares` | decimal string | yes |
| `purchasePrice` | decimal string | yes |
| `currentPrice` | decimal string | manual MVP / quote Phase 2 |
| `industry` | string? | Phase 2 |
| `annualDividendPerShare` | decimal string? | Phase 2 |

### CryptoPosition

| Field | Type |
|-------|------|
| `assetCode` | BTC, ETH, … |
| `amount` | decimal string |
| `purchasePrice` | decimal string |
| `currentPrice` | decimal string |

### MonthlySnapshot

| Field | Type |
|-------|------|
| `month` | YYYY-MM |
| `dividendPayments` | decimal string |
| `portfolioValue` | decimal string |
| `projectedAnnualIncome` | decimal string |

### WatchlistItem (Phase 2)

| Field | Type |
|-------|------|
| `ticker` | string |
| `intrinsicValue` | decimal string |
| `marginOfSafetyPercent` | number |

### ProjectionAssumptions (Phase 3)

Price/dividend growth rates, monthly contribution, `reinvestDividends`.

## Implementation

- TypeScript interfaces: `apps/api/src/domain/entities.ts`
- Calculations: `packages/domain/src/*`
