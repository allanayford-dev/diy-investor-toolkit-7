import { d, toMoneyString } from "./decimal.js";

export function calculateInflationAdjustedMonthlyCost(
  monthlyCost: string,
  inflationRatePercent: number,
  yearOffset: number
): string {
  const base = d(monthlyCost);
  const rate = d(inflationRatePercent).div(100);
  const multiplier = d(1).plus(rate).pow(yearOffset);
  return toMoneyString(base.times(multiplier));
}

export function canLiveOffDividends(
  monthlyDividends: string,
  monthlyCostOfLiving: string
): boolean {
  return d(monthlyDividends).greaterThan(d(monthlyCostOfLiving));
}

export function generateMonthlyDateSeries(
  startDate: Date,
  months: number
): Date[] {
  const dates: Date[] = [];
  for (let i = 0; i < months; i++) {
    const d = new Date(startDate);
    d.setMonth(d.getMonth() + i);
    dates.push(d);
  }
  return dates;
}
