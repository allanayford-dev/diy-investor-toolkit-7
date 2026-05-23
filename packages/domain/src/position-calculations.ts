import { d, toMoneyString, toPercentString } from "./decimal.js";

export interface PositionInput {
  shares: string;
  purchasePrice: string;
  currentPrice: string;
  annualDividendPerShare?: string;
}

export interface PositionMetrics {
  cost: string;
  marketValue: string;
  dollarGain: string;
  growthPercent: string;
  dividendIncome: string;
  totalReturnDollar: string;
  totalReturnPercent: string;
}

export function calculatePositionMetrics(
  input: PositionInput
): PositionMetrics {
  const shares = d(input.shares);
  const purchasePrice = d(input.purchasePrice);
  const currentPrice = d(input.currentPrice);
  const cost = shares.times(purchasePrice);
  const marketValue = shares.times(currentPrice);
  const dollarGain = marketValue.minus(cost);
  const growthPercent = cost.isZero()
    ? d(0)
    : dollarGain.div(cost).times(100);
  const dividendIncome = input.annualDividendPerShare
    ? shares.times(d(input.annualDividendPerShare))
    : d(0);
  const totalReturnDollar = dollarGain.plus(dividendIncome);
  const totalReturnPercent = cost.isZero()
    ? d(0)
    : totalReturnDollar.div(cost).times(100);

  return {
    cost: toMoneyString(cost),
    marketValue: toMoneyString(marketValue),
    dollarGain: toMoneyString(dollarGain),
    growthPercent: toPercentString(growthPercent),
    dividendIncome: toMoneyString(dividendIncome),
    totalReturnDollar: toMoneyString(totalReturnDollar),
    totalReturnPercent: toPercentString(totalReturnPercent),
  };
}
