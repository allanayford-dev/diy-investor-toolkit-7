import { Router } from "express";
import {
  createCryptoPositionSchema,
  createMonthlyRecordingSchema,
  createStockPositionSchema,
  updateCashBalanceSchema,
  updateStockPositionSchema,
} from "@diy/contracts";
import { calculatePositionMetrics } from "@diy/domain";
import { config } from "../config.js";
import { memoryStore } from "../infrastructure/memory-store.js";
import { validateBody } from "../middleware/validate.js";
import {
  getDividendDashboard,
  getInvestmentDashboard,
} from "../use-cases/portfolio-use-cases.js";

export const v1Router = Router();
const portfolioId = () => config.defaultPortfolioId;

v1Router.get("/health", (_req, res) => {
  res.json({ status: "ok", version: "7.0.0" });
});

if (process.env.ENABLE_TEST_ROUTES === "true") {
  v1Router.post("/test/reset", (_req, res) => {
    memoryStore.reset();
    res.json({ ok: true });
  });
}

v1Router.get("/dashboard/investment", (_req, res) => {
  res.json(getInvestmentDashboard());
});

v1Router.get("/dashboard/dividend", (_req, res) => {
  res.json(getDividendDashboard());
});

v1Router.get("/positions", (_req, res) => {
  const positions = memoryStore
    .listPositions(portfolioId())
    .map((p) => {
      const metrics = calculatePositionMetrics({
        shares: p.shares,
        purchasePrice: p.purchasePrice,
        currentPrice: p.currentPrice,
        annualDividendPerShare: p.annualDividendPerShare,
      });
      return { id: p._id, ticker: p.ticker, exchangeSuffix: p.exchangeSuffix, ...metrics };
    });
  res.json(positions);
});

v1Router.post(
  "/positions",
  validateBody(createStockPositionSchema),
  (req, res) => {
    const body = req.body;
    const currentPrice = body.currentPrice ?? body.purchasePrice;
    const doc = memoryStore.createPosition({
      portfolioId: portfolioId(),
      ticker: body.ticker,
      exchangeSuffix: body.exchangeSuffix,
      shares: body.shares,
      purchasePrice: body.purchasePrice,
      currentPrice,
      industry: body.industry,
    });
    const metrics = calculatePositionMetrics({
      shares: doc.shares,
      purchasePrice: doc.purchasePrice,
      currentPrice: doc.currentPrice,
    });
    res.status(201).json({ id: doc._id, ticker: doc.ticker, ...metrics });
  }
);

v1Router.patch(
  "/positions/:id",
  validateBody(updateStockPositionSchema),
  (req, res) => {
    const id = String(req.params.id);
    const patch = req.body;
    const existing = memoryStore
      .listPositions(portfolioId())
      .find((p) => p._id === id);
    if (!existing) {
      res.status(404).json({ error: "Position not found" });
      return;
    }
    const updated = memoryStore.updatePosition(id, {
      shares: patch.shares ?? existing.shares,
      purchasePrice: patch.purchasePrice ?? existing.purchasePrice,
      currentPrice: patch.currentPrice ?? existing.currentPrice,
      industry: patch.industry ?? existing.industry,
    });
    if (!updated) {
      res.status(404).json({ error: "Position not found" });
      return;
    }
    const metrics = calculatePositionMetrics({
      shares: updated.shares,
      purchasePrice: updated.purchasePrice,
      currentPrice: updated.currentPrice,
    });
    res.json({ id: updated._id, ticker: updated.ticker, ...metrics });
  }
);

v1Router.get("/crypto", (_req, res) => {
  res.json(memoryStore.listCrypto(portfolioId()));
});

v1Router.post(
  "/crypto",
  validateBody(createCryptoPositionSchema),
  (req, res) => {
    const body = req.body;
    const doc = memoryStore.createCrypto({
      portfolioId: portfolioId(),
      assetCode: body.assetCode,
      amount: body.amount,
      purchasePrice: body.purchasePrice,
      currentPrice: body.currentPrice ?? body.purchasePrice,
    });
    res.status(201).json(doc);
  }
);

v1Router.patch(
  "/portfolio/cash",
  validateBody(updateCashBalanceSchema),
  (req, res) => {
    const portfolio = memoryStore.updateCash(req.body.cashBalance);
    res.json(portfolio);
  }
);

v1Router.get("/dividends/recordings", (_req, res) => {
  res.json(memoryStore.listRecordings(portfolioId()));
});

v1Router.post(
  "/dividends/recordings",
  validateBody(createMonthlyRecordingSchema),
  (req, res) => {
    const doc = memoryStore.createRecording({
      portfolioId: portfolioId(),
      ...req.body,
    });
    res.status(201).json(doc);
  }
);
