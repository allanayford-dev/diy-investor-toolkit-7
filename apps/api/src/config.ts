import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 4000),
  mongoUri: process.env.MONGODB_URI ?? "",
  mongoDbName: process.env.MONGODB_DB_NAME ?? "diy_investor_toolkit",
  defaultPortfolioId: process.env.DEFAULT_PORTFOLIO_ID ?? "default",
  rapidApiKey: process.env.RAPIDAPI_KEY ?? "",
  rapidApiStockHost:
    process.env.RAPIDAPI_STOCK_HOST ?? "yahoo-finance15.p.rapidapi.com",
  rapidApiStockQuotesPath:
    process.env.RAPIDAPI_STOCK_QUOTES_PATH ??
    "/api/v1/markets/stock/quotes",
  rapidApiCryptoHost:
    process.env.RAPIDAPI_CRYPTO_HOST ?? "yahoo-finance15.p.rapidapi.com",
  rapidApiCryptoQuotesPath:
    process.env.RAPIDAPI_CRYPTO_QUOTES_PATH ??
    "/api/v1/markets/crypto/quotes",
  rapidApiFxHost:
    process.env.RAPIDAPI_FX_HOST ??
    "currency-conversion-and-exchange-rates.p.rapidapi.com",
  rapidApiFxLatestPath:
    process.env.RAPIDAPI_FX_LATEST_PATH ?? "/latest",
};
