import { z } from "zod";
import { positiveDecimalString } from "./common.js";

export const createCryptoPositionSchema = z.object({
  assetCode: z.string().min(2).toUpperCase(),
  amount: positiveDecimalString,
  purchasePrice: positiveDecimalString,
  currentPrice: positiveDecimalString.optional(),
});

export const cryptoPositionResponseSchema = z.object({
  id: z.string(),
  assetCode: z.string(),
  amount: z.string(),
  purchasePrice: z.string(),
  currentPrice: z.string(),
  cost: z.string(),
  marketValue: z.string(),
  dollarGain: z.string(),
  growthPercent: z.string(),
});

export type CreateCryptoPositionDto = z.infer<typeof createCryptoPositionSchema>;
export type CryptoPositionResponseDto = z.infer<
  typeof cryptoPositionResponseSchema
>;
