import { z } from "zod";
import { nonNegativeDecimalString } from "./common.js";

export const updateCashBalanceSchema = z.object({
  cashBalance: nonNegativeDecimalString,
});

export const allocationSchema = z.object({
  stocksPercent: z.string(),
  cryptoPercent: z.string(),
  cashPercent: z.string(),
  stocksValue: z.string(),
  cryptoValue: z.string(),
  cashValue: z.string(),
});

export const investmentDashboardSchema = z.object({
  portfolioValue: z.string(),
  portfolioCost: z.string(),
  dollarGain: z.string(),
  percentGain: z.string(),
  realizedGains: z.string(),
  cashBalance: z.string(),
  baseCurrency: z.string(),
  holdingsCount: z.number(),
  allocation: allocationSchema,
  positions: z.array(z.any()),
  cryptoPositions: z.array(z.any()),
  allocationByPosition: z.array(
    z.object({ label: z.string(), value: z.string(), percent: z.string() })
  ),
});

export const dividendDashboardSchema = z.object({
  expectedYearlyIncome: z.string(),
  portfolioDividendYield: z.string(),
  dividendYieldOnCost: z.string(),
  projectedAnnualIncome: z.string(),
  historicalMonthly: z.array(
    z.object({
      month: z.string(),
      amount: z.string(),
      portfolioValue: z.string().optional(),
    })
  ),
});

export type UpdateCashBalanceDto = z.infer<typeof updateCashBalanceSchema>;
export type InvestmentDashboardDto = z.infer<typeof investmentDashboardSchema>;
export type DividendDashboardDto = z.infer<typeof dividendDashboardSchema>;
