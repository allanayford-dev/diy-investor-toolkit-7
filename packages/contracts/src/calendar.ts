import { z } from "zod";
import { exchangeSuffixSchema, positiveDecimalString } from "./common.js";

export const createDividendPaymentSchema = z.object({
  ticker: z.string().min(1).toUpperCase(),
  exchangeSuffix: exchangeSuffixSchema,
  payoutDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  amount: positiveDecimalString,
});

export type CreateDividendPaymentDto = z.infer<typeof createDividendPaymentSchema>;

export const monthlyCalendarQuerySchema = z.object({
  year: z.string().regex(/^\d{4}$/),
  month: z.string().regex(/^(0[1-9]|1[0-2])$/).optional(),
});

export const dailyCalendarQuerySchema = z.object({
  year: z.string().regex(/^\d{4}$/),
});
