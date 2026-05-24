# DIY Investor Toolkit 7.0 — Web Application

Monorepo for the spreadsheet-to-web transformation of the DIY Investor Toolkit.

## Structure

- `apps/web` — Next.js frontend (Shadcn UI, Tailwind)
- `apps/api` — Express API (Clean Architecture)
- `packages/contracts` — Shared Zod DTOs
- `packages/domain` — Calculation engine (decimal.js)
- `docs/spec` — Product and technical specifications

## Quick start

```bash
npm install
cp .env.example .env
# Set MONGODB_URI and RAPIDAPI_KEY in .env (see docs/rapidapi-setup.md)
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000

Without `MONGODB_URI`, the API uses an in-memory store (data lost on restart).

## Phase 2 features

- MongoDB Atlas persistence
- RapidAPI live quotes (`POST /api/v1/quotes/refresh`)
- Multi-currency display including **ZAR** (header selector)
- Sold positions + realized gains KPI
- Monthly & daily dividend calendars

## Documentation

See [docs/spec/](docs/spec/) for the full specification set.
