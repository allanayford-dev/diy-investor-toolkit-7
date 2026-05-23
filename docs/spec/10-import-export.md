# 10. Import/Export Specification

## Phase 3: Bulk CSV import

**Source:** PDF; not demonstrated in video.

### Expected columns (DIY Toolkit 7.0 legacy)

| CSV column | Maps to entity | Notes |
|------------|----------------|-------|
| ticker | Position.ticker | required |
| suffix | exchangeSuffix | optional |
| shares | shares | |
| purchase_price | purchasePrice | |
| month | MonthlySnapshot.month | YYYY-MM |
| dividend_payments | dividendPayments | |
| portfolio_value | portfolioValue | |
| projected_annual_income | projectedAnnualIncome | |

### Validation

- Zod row schema per entity type
- Reject duplicate `portfolioId + month`
- `decimal.js` parse all money fields

### API

`POST /api/v1/import/csv` — `multipart/form-data`, returns `{ imported: { positions, recordings } }`.

## Export (Phase 3)

| Format | Contents |
|--------|----------|
| CSV | positions + recordings |
| JSON | full portfolio snapshot |

## Brokerage sync (research)

Plaid or similar — Phase 3+; replaces manual monthly recording.

**not visible in video**
