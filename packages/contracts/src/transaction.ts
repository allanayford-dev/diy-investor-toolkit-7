import { z } from "zod";
import { exchangeSuffixSchema, positiveDecimalString } from "./common.js";

export const createTransactionSchema = z.object({
  ticker: z.string().min(1).toUpperCase(),
  exchangeSuffix: exchangeSuffixSchema,
  sharesSold: positiveDecimalString,
  purchasePrice: positiveDecimalString,
  salePrice: positiveDecimalString,
  saleDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const transactionResponseSchema = z.object({
  id: z.string(),
  ticker: z.string(),
  exchangeSuffix: z.string().optional(),
  sharesSold: z.string(),
  purchasePrice: z.string(),
  salePrice: z.string(),
  realizedGain: z.string(),
  saleDate: z.string().optional(),
});

export type CreateTransactionDto = z.infer<typeof createTransactionSchema>;
