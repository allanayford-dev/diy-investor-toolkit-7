# 6. DTO and Contract Specification

Shared package: `packages/contracts` — imported by API and web.

## Stock position

```typescript
// createStockPositionSchema
{
  ticker: string;           // uppercase
  exchangeSuffix?: string;  // /^\.[A-Z]{2,3}$/
  shares: string;           // positive number string
  purchasePrice: string;
  currentPrice?: string;
  industry?: string;
}
```

## Crypto

```typescript
// createCryptoPositionSchema
{
  assetCode: string;  // BTC, ETH
  amount: string;
  purchasePrice: string;
  currentPrice?: string;
}
```

## Portfolio

```typescript
// updateCashBalanceSchema
{ cashBalance: string }  // >= 0

// investmentDashboardSchema — response
// dividendDashboardSchema — response
```

## Dividend recording

```typescript
// createMonthlyRecordingSchema
{
  month: "YYYY-MM";
  dividendPayments: string;
  portfolioValue: string;
  projectedAnnualIncome: string;
}
```

## Projection (Phase 3)

```typescript
// projectionSchema
{
  monthlySpend: number;
  inflationRate: number;  // 0-10
  monthlyContribution: number;
  reinvestDividends: boolean;
}
```

## Watchlist (Phase 2)

```typescript
// watchlistItemSchema
{
  ticker: string;
  intrinsicValue: string;
  marginOfSafetyPercent: number;  // 0-100
  currentPrice?: string;
}
```

## Error codes

| HTTP | Code | Meaning |
|------|------|---------|
| 400 | VALIDATION_ERROR | Zod failure |
| 404 | NOT_FOUND | Position missing |
| 500 | INTERNAL_ERROR | Unhandled |

## Source files

- `packages/contracts/src/position.ts`
- `packages/contracts/src/crypto.ts`
- `packages/contracts/src/portfolio.ts`
- `packages/contracts/src/dividend.ts`
- `packages/contracts/src/settings.ts`
