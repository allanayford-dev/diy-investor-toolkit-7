import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 4000),
  mongoUri: process.env.MONGODB_URI ?? "",
  defaultPortfolioId: process.env.DEFAULT_PORTFOLIO_ID ?? "default",
};
