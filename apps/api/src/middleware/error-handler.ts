import type { ErrorRequestHandler } from "express";
import { RapidApiError } from "../services/rapidapi-client.js";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof RapidApiError) {
    res.status(err.statusCode === 401 ? 401 : 502).json({
      error: err.message,
      code: "RAPIDAPI_ERROR",
    });
    return;
  }
  console.error(err);
  res.status(500).json({
    error: err instanceof Error ? err.message : "Internal server error",
  });
};
