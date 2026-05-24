import { d, toMoneyString } from "./decimal.js";

export function calculateRealizedGain(
  sharesSold: string,
  purchasePrice: string,
  salePrice: string
): string {
  const shares = d(sharesSold);
  const gain = shares.times(d(salePrice).minus(d(purchasePrice)));
  return toMoneyString(gain);
}

export function sumRealizedGains(
  gains: string[]
): string {
  return toMoneyString(gains.reduce((s, g) => s.plus(d(g)), d(0)));
}
