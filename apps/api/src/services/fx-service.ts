import { config } from "../config.js";
import { currencyCodeSchema, type CurrencyCode } from "@diy/contracts";
import { d, toMoneyString } from "@diy/domain";
import type { PortfolioRepository } from "../domain/repository.js";
import { rapidApiGet, RapidApiError } from "./rapidapi-client.js";

const SUPPORTED = currencyCodeSchema.options;

/**
 * RapidAPI: Currency Conversion and Exchange Rates (default host)
 * GET /latest?base=USD&symbols=EUR,ZAR,CAD,...
 * @see https://rapidapi.com/apilayerapps/api/currency-conversion-and-exchange-rates
 */
export async function fetchFxRates(
  base: CurrencyCode
): Promise<Record<string, string>> {
  const symbols = SUPPORTED.filter((c) => c !== base).join(",");

  try {
    const data = await rapidApiGet<{
      rates?: Record<string, number>;
      data?: { rates?: Record<string, number> };
    }>(config.rapidApiFxHost, config.rapidApiFxLatestPath, {
      base,
      symbols,
    });

    const raw = data.rates ?? data.data?.rates ?? {};
    const rates: Record<string, string> = { [base]: "1" };
    for (const [code, rate] of Object.entries(raw)) {
      rates[code] = String(rate);
    }
    return rates;
  } catch (err) {
    if (err instanceof RapidApiError) throw err;
    throw new RapidApiError(`FX rate fetch failed: ${String(err)}`);
  }
}

export async function ensureFxRates(
  repo: PortfolioRepository,
  baseCurrency: CurrencyCode
): Promise<Record<string, string>> {
  const cached = await repo.getExchangeRates(baseCurrency);
  const maxAgeMs = 60 * 60 * 1000;
  if (
    cached &&
    Date.now() - new Date(cached.updatedAt).getTime() < maxAgeMs
  ) {
    return cached.rates;
  }

  if (!config.rapidApiKey) {
    const fallback: Record<string, string> = { [baseCurrency]: "1" };
    for (const c of SUPPORTED) {
      if (c !== baseCurrency) fallback[c] = c === "ZAR" ? "18.5" : "1";
    }
    return fallback;
  }

  const rates = await fetchFxRates(baseCurrency);
  await repo.upsertExchangeRates(baseCurrency, rates);
  return rates;
}

/** Rates are quoted as target currency per 1 unit of base (e.g. 1 USD = 18.5 ZAR). */
export function convertAmount(
  amount: string,
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode,
  baseCurrency: CurrencyCode,
  rates: Record<string, string>
): string {
  if (fromCurrency === toCurrency) return amount;
  const amt = d(amount);
  const inBase =
    fromCurrency === baseCurrency
      ? amt
      : amt.div(d(rates[fromCurrency] ?? "1"));
  const converted =
    toCurrency === baseCurrency
      ? inBase
      : inBase.times(d(rates[toCurrency] ?? "1"));
  return toMoneyString(converted);
}
