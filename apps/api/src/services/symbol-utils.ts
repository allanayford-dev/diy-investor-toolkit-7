import type { PositionDocument } from "../domain/entities.js";

/** Yahoo-style symbol: AAPL or ELHA.AT */
export function toMarketSymbol(
  ticker: string,
  exchangeSuffix?: string
): string {
  if (exchangeSuffix) {
    const suffix = exchangeSuffix.startsWith(".")
      ? exchangeSuffix
      : `.${exchangeSuffix}`;
    return `${ticker.toUpperCase()}${suffix.toUpperCase()}`;
  }
  return ticker.toUpperCase();
}

export function toCryptoSymbol(assetCode: string): string {
  const code = assetCode.toUpperCase();
  return `${code}-USD`;
}

export function positionLabel(p: Pick<PositionDocument, "ticker" | "exchangeSuffix">): string {
  return toMarketSymbol(p.ticker, p.exchangeSuffix);
}
