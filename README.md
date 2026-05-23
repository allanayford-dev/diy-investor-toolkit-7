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
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000

## Documentation

See [docs/spec/](docs/spec/) for the full specification set.
