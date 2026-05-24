import { config } from "../config.js";
import type { PortfolioRepository } from "../domain/repository.js";
import {
  buildQuoteMaps,
  fetchCryptoQuotes,
  fetchStockQuotes,
} from "../services/market-data-service.js";
import { RapidApiError } from "../services/rapidapi-client.js";

export async function refreshQuotes(repo: PortfolioRepository) {
  const portfolioId = config.defaultPortfolioId;
  const positions = await repo.listPositions(portfolioId);
  const crypto = await repo.listCrypto(portfolioId);

  const { stockSymbols, symbolByPositionId, cryptoSymbols, symbolByCryptoId } =
    buildQuoteMaps(positions, crypto);

  let stockQuotes = new Map<string, { price: string; dividendYield?: string }>();
  let cryptoQuotes = new Map<string, { price: string }>();

  if (config.rapidApiKey) {
    const [stocks, cryptos] = await Promise.all([
      fetchStockQuotes([...new Set(stockSymbols)]),
      fetchCryptoQuotes([...new Set(cryptoSymbols)]),
    ]);
    stockQuotes = stocks;
    cryptoQuotes = cryptos;
  } else {
    throw new RapidApiError(
      "RAPIDAPI_KEY is not set — add your RapidAPI key to refresh live quotes"
    );
  }

  const positionUpdates: Array<{
    id: string;
    currentPrice: string;
    annualDividendPerShare?: string;
  }> = [];

  for (const [id, sym] of symbolByPositionId) {
    const q = stockQuotes.get(sym.toUpperCase());
    if (q) {
      positionUpdates.push({
        id,
        currentPrice: q.price,
        ...(q.dividendYield
          ? {
              annualDividendPerShare: String(
                (Number(q.price) * Number(q.dividendYield)) / 100
              ),
            }
          : {}),
      });
    }
  }

  const cryptoUpdates: Array<{ id: string; currentPrice: string }> = [];
  for (const [id, sym] of symbolByCryptoId) {
    const q = cryptoQuotes.get(sym.toUpperCase());
    if (q) cryptoUpdates.push({ id, currentPrice: q.price });
  }

  if (positionUpdates.length) await repo.updatePositionPrices(positionUpdates);
  if (cryptoUpdates.length) await repo.updateCryptoPrices(cryptoUpdates);

  return {
    refreshed: {
      stocks: positionUpdates.length,
      crypto: cryptoUpdates.length,
    },
    symbols: {
      stocks: stockSymbols,
      crypto: cryptoSymbols,
    },
  };
}
