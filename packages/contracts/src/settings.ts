import { z } from "zod";
import { currencyCodeSchema } from "./common.js";

export const updateCurrencySettingsSchema = z.object({
  baseCurrency: currencyCodeSchema,
});

export type UpdateCurrencySettingsDto = z.infer<
  typeof updateCurrencySettingsSchema
>;
