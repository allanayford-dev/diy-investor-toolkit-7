# 11. AI Features Specification

**Disclaimer:** AI outputs are informational labels only—not buy/sell recommendations.

## Phase 3 features

| Feature | Trigger | Input | Output | Priority |
|---------|---------|-------|--------|----------|
| Industry categorization | Missing `industry` on intl ticker | ticker, suffix | industry tag | Phase 3 |
| Concentration alert | Dashboard load | dividend by industry | e.g. “Real estate 56% of income” | Phase 3 |
| Contribution sensitivity | Projection change | assumptions delta | “+$200/mo → ~3 years earlier” | Phase 3 |

## Industry categorization

- LLM prompt with ticker + exchange
- Fallback: manual user edit
- Store on `Position.industry`

## Concentration alert

Video example: real estate **56%** of dividend income (15:30) — threshold configurable (default 40%).

```typescript
if (sectorPercent > threshold) {
  return { type: "concentration", sector, percent };
}
```

## Sensitivity analysis

Run projection twice (baseline vs +contribution); diff crossover months.

**not visible in video:** model choice, prompt templates.

## Non-goals

- Automated trading
- Personalized financial advice copy
