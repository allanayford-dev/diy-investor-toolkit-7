# RapidAPI setup

## Required

1. Create a [RapidAPI](https://rapidapi.com/) account.
2. Subscribe to these APIs (or set env hosts/paths to your chosen alternatives):

| Purpose | Default API | Endpoints used |
|---------|-------------|----------------|
| Stock quotes | [Yahoo Finance15](https://rapidapi.com/sparior/api/yahoo-finance15) | `GET /api/v1/markets/stock/quotes?ticker=AAPL,ELHA.AT` |
| Crypto quotes | [Yahoo Finance15](https://rapidapi.com/sparior/api/yahoo-finance15) | `GET /api/v1/markets/crypto/quotes?ticker=BTC-USD` |
| FX rates | [Currency Conversion and Exchange Rates](https://rapidapi.com/apilayerapps/api/currency-conversion-and-exchange-rates) | `GET /latest?base=USD&symbols=EUR,ZAR,...` |

3. Copy your **RapidAPI Key** to `.env`:

```env
RAPIDAPI_KEY=your_key_here
MONGODB_URI=your_atlas_connection_string
```

4. Restart the API: `npm run dev -w @diy/api`

5. In the web app header, click **Refresh quotes** to pull live prices.

## Supported display currencies

`USD`, `EUR`, `CAD`, `GBP`, `AUD`, `ZAR` — use the header currency selector.

## Alternative RapidAPI providers

Override hosts in `.env` if your subscribed API uses different paths. The client sends:

- Header `X-RapidAPI-Key`
- Header `X-RapidAPI-Host`

## Without RapidAPI

- Portfolio works with manual prices.
- FX falls back to stub rates when `RAPIDAPI_KEY` is empty.
- `/quotes/refresh` returns an error asking for a key.
