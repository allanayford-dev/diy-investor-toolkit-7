import Decimal from "decimal.js";

Decimal.set({ precision: 28, rounding: Decimal.ROUND_HALF_UP });

export { Decimal };

export function d(value: string | number): Decimal {
  return new Decimal(value);
}

export function toMoneyString(value: Decimal): string {
  return value.toFixed(2);
}

export function toPercentString(value: Decimal): string {
  return value.toFixed(2);
}
