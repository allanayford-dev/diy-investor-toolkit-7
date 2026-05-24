import { z } from "zod";

export const positiveDecimalString = z
  .string()
  .refine((v) => !Number.isNaN(Number(v)) && Number(v) > 0, {
    message: "Must be a positive number",
  });

export const nonNegativeDecimalString = z
  .string()
  .refine((v) => !Number.isNaN(Number(v)) && Number(v) >= 0, {
    message: "Must be a non-negative number",
  });

export const currencyCodeSchema = z.enum([
  "USD",
  "EUR",
  "CAD",
  "GBP",
  "AUD",
  "ZAR",
]);

export const SUPPORTED_CURRENCIES = currencyCodeSchema.options;

export const exchangeSuffixSchema = z
  .string()
  .regex(/^\.[A-Z]{2,3}$/, "Suffix must be like .AX or .AT")
  .optional();

export const objectIdSchema = z.string().min(1);

export type CurrencyCode = z.infer<typeof currencyCodeSchema>;
