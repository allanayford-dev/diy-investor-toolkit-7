import { config } from "../config.js";
import type { CryptoDocument, PositionDocument } from "../domain/entities.js";
import { rapidApiGet, RapidApiError } from "./rapidapi-client.js";
import { toCryptoSymbol, toMarketSymbol } from "./symbol-utils.js";

export interface StockQuoteResult {
  symbol: string;
  price: string;
  currency?: string;
  dividendYield?: string;
}

export interface CryptoQuoteResult {
  symbol: string;
  price: string;
}

/**
 * RapidAPI: Yahoo Finance15 (default host)
 * - Stock: GET /api/v1/markets/stock/quotes?ticker=AAPL,ELHA.AT
 * - Crypto: GET /api/v1/markets/crypto/quotes?ticker=BTC-USD
 * @see https://rapidapi.com/sparior/api/yahoo-finance15
 */
export async function fetchStockQuotes(
  symbols: string[]
): Promise<Map<string, StockQuoteResult>> {
  const map = new Map<string, StockQuoteResult>();
  if (symbols.length === 0) return map;

  try {
    const data = await rapidApiGet<{
      body?: Array<{
        symbol?: string;
        regularMarketPrice?: number;
        currency?: string;
        dividendYield?: number;
      }>;
    }>(config.rapidApiStockHost, config.rapidApiStockQuotesPath, {
      ticker: symbols.join(","),
    });

    const rows = data.body ?? (Array.isArray(data) ? data : []);
    for (const row of rows as Array<{
      symbol?: string;
      regularMarketPrice?: number;
      currency?: string;
      dividendYield?: number;
    }>) {
      if (!row.symbol || row.regularMarketPrice == null) continue;
      map.set(row.symbol.toUpperCase(), {
        symbol: row.symbol.toUpperCase(),
        price: String(row.regularMarketPrice),
        currency: row.currency,
        dividendYield: row.dividendYield
          ? String(row.dividendYield * 100)
          : undefined,
      });
    }
  } catch (err) {
    if (err instanceof RapidApiError) throw err;
    throw new RapidApiError(`Stock quote fetch failed: ${String(err)}`);
  }

  return map;
}

export async function fetchCryptoQuotes(
  symbols: string[]
): Promise<Map<string, CryptoQuoteResult>> {
  const map = new Map<string, CryptoQuoteResult>();
  if (symbols.length === 0) return map;

  try {
    const data = await rapidApiGet<{
      body?: Array<{
        symbol?: string;
        regularMarketPrice?: number;
      }>;
    }>(config.rapidApiCryptoHost, config.rapidApiCryptoQuotesPath, {
      ticker: symbols.join(","),
    });

    const rows = data.body ?? (Array.isArray(data) ? data : []);
    for (const row of rows as Array<{
      symbol?: string;
      regularMarketPrice?: number;
    }>) {
      if (!row.symbol || row.regularMarketPrice == null) continue;
      map.set(row.symbol.toUpperCase(), {
        symbol: row.symbol.toUpperCase(),
        price: String(row.regularMarketPrice),
      });
    }
  } catch (err) {
    if (err instanceof RapidApiError) throw err;
    throw new RapidApiError(`Crypto quote fetch failed: ${String(err)}`);
  }

  return map;
}

export function buildQuoteMaps(
  positions: PositionDocument[],
  crypto: CryptoDocument[]
): {
  stockSymbols: string[];
  symbolByPositionId: Map<string, string>;
  cryptoSymbols: string[];
  symbolByCryptoId: Map<string, string>;
} {
  const symbolByPositionId = new Map<string, string>();
  const stockSymbols: string[] = [];
  for (const p of positions) {
    const sym = toMarketSymbol(p.ticker, p.exchangeSuffix);
    symbolByPositionId.set(p._id!, sym);
    stockSymbols.push(sym);
  }

  const symbolByCryptoId = new Map<string, string>();
  const cryptoSymbols: string[] = [];
  for (const c of crypto) {
    const sym = toCryptoSymbol(c.assetCode);
    symbolByCryptoId.set(c._id!, sym);
    cryptoSymbols.push(sym);
  }

  return { stockSymbols, symbolByPositionId, cryptoSymbols, symbolByCryptoId };
}
