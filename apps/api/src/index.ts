import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { errorHandler } from "./middleware/error-handler.js";
import { getRepository } from "./infrastructure/repository-factory.js";
import { v1Router } from "./routes/v1.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:3000" }));
app.use(express.json());

app.use("/api/v1", v1Router);
app.use(errorHandler);

async function start() {
  await getRepository().ensurePortfolio(config.defaultPortfolioId);
  app.listen(config.port, () => {
    console.log(
      `API listening on http://localhost:${config.port} [${config.mongoUri ? "mongodb" : "memory"}]`
    );
  });
}

start().catch((err) => {
  console.error("Failed to start API", err);
  process.exit(1);
});
