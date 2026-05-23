import { d, toMoneyString } from "./decimal.js";

export function calculateAcceptableBuyPrice(
  intrinsicValue: string,
  marginOfSafetyPercent: number
): string {
  const iv = d(intrinsicValue);
  const mos = d(marginOfSafetyPercent).div(100);
  return toMoneyString(iv.times(d(1).minus(mos)));
}

/** Per video narration: buy signal when acceptable buy price > current market price */
export function calculateBuySignal(
  acceptableBuyPrice: string,
  currentMarketPrice: string
): boolean {
  return d(acceptableBuyPrice).greaterThan(d(currentMarketPrice));
}
