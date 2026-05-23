import { z } from "zod";
import { nonNegativeDecimalString, positiveDecimalString } from "./common.js";

export const createMonthlyRecordingSchema = z.object({
  month: z.string().regex(/^\d{4}-\d{2}$/, "Month must be YYYY-MM"),
  dividendPayments: nonNegativeDecimalString,
  portfolioValue: nonNegativeDecimalString,
  projectedAnnualIncome: nonNegativeDecimalString,
});

export type CreateMonthlyRecordingDto = z.infer<
  typeof createMonthlyRecordingSchema
>;

export const projectionSchema = z.object({
  monthlySpend: z.number().positive(),
  inflationRate: z.number().min(0).max(10),
  monthlyContribution: z.number().min(0),
  reinvestDividends: z.boolean(),
  startingPortfolioSize: z.number().positive().optional(),
  priceGrowthRate: z.number().min(0).max(50).optional(),
  dividendGrowthRate: z.number().min(0).max(50).optional(),
  startingDividendYield: z.number().min(0).max(100).optional(),
});

export const watchlistItemSchema = z.object({
  ticker: z.string().min(1).toUpperCase(),
  intrinsicValue: positiveDecimalString,
  marginOfSafetyPercent: z.number().min(0).max(100),
  currentPrice: positiveDecimalString.optional(),
});

export type ProjectionDto = z.infer<typeof projectionSchema>;
export type WatchlistItemDto = z.infer<typeof watchlistItemSchema>;
