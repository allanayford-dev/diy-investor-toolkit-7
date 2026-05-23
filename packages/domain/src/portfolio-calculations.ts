import { d, toMoneyString, toPercentString } from "./decimal.js";

export interface AllocationInput {
  stocksMarketValue: string;
  cryptoMarketValue: string;
  cashBalance: string;
}

export interface AllocationResult {
  stocksPercent: string;
  cryptoPercent: string;
  cashPercent: string;
  stocksValue: string;
  cryptoValue: string;
  cashValue: string;
  totalValue: string;
}

export function calculateAllocation(input: AllocationInput): AllocationResult {
  const stocks = d(input.stocksMarketValue);
  const crypto = d(input.cryptoMarketValue);
  const cash = d(input.cashBalance);
  const total = stocks.plus(crypto).plus(cash);

  const pct = (part: typeof stocks) =>
    total.isZero() ? d(0) : part.div(total).times(100);

  return {
    stocksPercent: toPercentString(pct(stocks)),
    cryptoPercent: toPercentString(pct(crypto)),
    cashPercent: toPercentString(pct(cash)),
    stocksValue: toMoneyString(stocks),
    cryptoValue: toMoneyString(crypto),
    cashValue: toMoneyString(cash),
    totalValue: toMoneyString(total),
  };
}

export function calculateYieldOnCost(
  annualDividends: string,
  totalPortfolioCost: string
): string {
  const dividends = d(annualDividends);
  const cost = d(totalPortfolioCost);
  if (cost.isZero()) return "0.00";
  return toPercentString(dividends.div(cost).times(100));
}

export function calculatePortfolioGain(
  totalMarketValue: string,
  totalCost: string
): { dollarGain: string; percentGain: string } {
  const mv = d(totalMarketValue);
  const cost = d(totalCost);
  const dollarGain = mv.minus(cost);
  const percentGain = cost.isZero() ? d(0) : dollarGain.div(cost).times(100);
  return {
    dollarGain: toMoneyString(dollarGain),
    percentGain: toPercentString(percentGain),
  };
}

export interface PositionAllocationItem {
  label: string;
  marketValue: string;
}

export function calculateAllocationByPosition(
  positions: PositionAllocationItem[],
  includeCash: boolean,
  cashBalance: string
): Array<{ label: string; value: string; percent: string }> {
  const items = [...positions];
  if (includeCash && !d(cashBalance).isZero()) {
    items.push({ label: "Cash", marketValue: cashBalance });
  }
  const total = items.reduce(
    (sum, p) => sum.plus(d(p.marketValue)),
    d(0)
  );
  return items.map((p) => {
    const mv = d(p.marketValue);
    const percent = total.isZero() ? d(0) : mv.div(total).times(100);
    return {
      label: p.label,
      value: toMoneyString(mv),
      percent: toPercentString(percent),
    };
  });
}
