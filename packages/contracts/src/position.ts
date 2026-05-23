import { z } from "zod";
import {
  exchangeSuffixSchema,
  nonNegativeDecimalString,
  positiveDecimalString,
} from "./common.js";

export const createStockPositionSchema = z.object({
  ticker: z.string().min(1).toUpperCase(),
  exchangeSuffix: exchangeSuffixSchema,
  shares: positiveDecimalString,
  purchasePrice: positiveDecimalString,
  currentPrice: positiveDecimalString.optional(),
  industry: z.string().min(1).optional(),
});

export const updateStockPositionSchema = z.object({
  shares: positiveDecimalString.optional(),
  purchasePrice: positiveDecimalString.optional(),
  currentPrice: positiveDecimalString.optional(),
  industry: z.string().min(1).optional(),
});

export const stockPositionResponseSchema = z.object({
  id: z.string(),
  ticker: z.string(),
  exchangeSuffix: z.string().optional(),
  shares: z.string(),
  purchasePrice: z.string(),
  currentPrice: z.string(),
  industry: z.string().optional(),
  cost: z.string(),
  marketValue: z.string(),
  dollarGain: z.string(),
  growthPercent: z.string(),
  dividendIncome: z.string().optional(),
  totalReturnDollar: z.string(),
  totalReturnPercent: z.string(),
});

export type CreateStockPositionDto = z.infer<typeof createStockPositionSchema>;
export type UpdateStockPositionDto = z.infer<typeof updateStockPositionSchema>;
export type StockPositionResponseDto = z.infer<
  typeof stockPositionResponseSchema
>;
