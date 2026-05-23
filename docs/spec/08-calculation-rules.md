# 8. Calculation Rules

All monetary arithmetic uses `decimal.js` (`packages/domain`).

## Position metrics

| Output | Formula | Confidence |
|--------|---------|------------|
| cost | shares × purchasePrice | Medium (not visible in video) |
| marketValue | shares × currentPrice | Medium |
| dollarGain | marketValue − cost | High (narrated) |
| growthPercent | (dollarGain / cost) × 100 | High |
| dividendIncome | shares × annualDividendPerShare | Medium |
| totalReturnDollar | dollarGain + dividendIncome | High |
| totalReturnPercent | (totalReturnDollar / cost) × 100 | High |

Implementation: `calculatePositionMetrics()` in `position-calculations.ts`.

## Portfolio allocation

| Output | Formula | Test vector |
|--------|---------|-------------|
| *Percent | part / (stocksMV + cryptoMV + cash) × 100 | $7k cash ≈ 68% (video) |

Implementation: `calculateAllocation()`.

## Yield on cost

```
yieldOnCost = (annualDividends / totalPortfolioCost) × 100
```

Video cites portfolio dividend yield **4.09%** — use as integration test target.

## Watchlist

```
acceptableBuyPrice = intrinsicValue × (1 − MOS/100)
buySignal = acceptableBuyPrice > currentMarketPrice
```

| IV | MOS | Acceptable | Video ~ts |
|----|-----|------------|-----------|
| 200 | 10% | 180 | 19:00 |
| 200 | 20% | 160 | 19:30 |

## Inflation (cost of living)

```
adjustedMonthly = monthlyCost × (1 + inflationRate/100)^yearOffset
```

Test: $3,750 @ 2.25% for 30 years → ~$7,310 via `(1+r)^30`; video narration cites ~$731 (possible transcript typo — verify against sheet).

## Live off dividends

```
canLiveOff = monthlyDividends > monthlyCostOfLiving
```

Crossover: first period where `canLiveOff === true` (video ~27 years demo).

## Date series

```
row[0].date = TODAY()
row[n].date = row[0].date + n months
```

Implementation: `generateMonthlyDateSeries()`.

## Rounding

- Money: 2 decimal places, `ROUND_HALF_UP`
- **not visible in video:** per-share dividend timing, tax, FX spread
