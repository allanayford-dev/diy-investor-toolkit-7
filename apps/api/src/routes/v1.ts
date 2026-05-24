import { Router } from "express";
import {
  createCryptoPositionSchema,
  createDividendPaymentSchema,
  createMonthlyRecordingSchema,
  createStockPositionSchema,
  createTransactionSchema,
  updateCashBalanceSchema,
  updateCurrencySettingsSchema,
  updateStockPositionSchema,
} from "@diy/contracts";
import {
  calculatePositionMetrics,
  calculateRealizedGain,
} from "@diy/domain";
import { config } from "../config.js";
import { getRepository, resetRepositoryForTests } from "../infrastructure/repository-factory.js";
import { validateBody } from "../middleware/validate.js";
import {
  getDailyDividendCalendar,
  getMonthlyDividendCalendar,
} from "../use-cases/calendar-use-cases.js";
import {
  getDividendDashboard,
  getInvestmentDashboard,
} from "../use-cases/portfolio-use-cases.js";
import { refreshQuotes } from "../use-cases/refresh-quotes-use-case.js";
import { ensureFxRates, fetchFxRates } from "../services/fx-service.js";
import type { CurrencyCode } from "@diy/contracts";

export const v1Router = Router();
const portfolioId = () => config.defaultPortfolioId;

v1Router.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    version: "7.0.0",
    storage: config.mongoUri ? "mongodb" : "memory",
  });
});

if (process.env.ENABLE_TEST_ROUTES === "true") {
  v1Router.post("/test/reset", async (_req, res) => {
    resetRepositoryForTests();
    const repo = getRepository();
    await repo.reset?.(portfolioId());
    res.json({ ok: true });
  });
}

v1Router.get("/dashboard/investment", async (_req, res, next) => {
  try {
    res.json(await getInvestmentDashboard(getRepository()));
  } catch (e) {
    next(e);
  }
});

v1Router.get("/dashboard/dividend", async (_req, res, next) => {
  try {
    res.json(await getDividendDashboard(getRepository()));
  } catch (e) {
    next(e);
  }
});

v1Router.get("/positions", async (_req, res, next) => {
  try {
    const dashboard = await getInvestmentDashboard(getRepository());
    res.json(dashboard.positions);
  } catch (e) {
    next(e);
  }
});

v1Router.post(
  "/positions",
  validateBody(createStockPositionSchema),
  async (req, res, next) => {
    try {
      const repo = getRepository();
      const body = req.body;
      const doc = await repo.createPosition({
        portfolioId: portfolioId(),
        ticker: body.ticker,
        exchangeSuffix: body.exchangeSuffix,
        shares: body.shares,
        purchasePrice: body.purchasePrice,
        currentPrice: body.currentPrice ?? body.purchasePrice,
        industry: body.industry,
      });
      const metrics = calculatePositionMetrics({
        shares: doc.shares,
        purchasePrice: doc.purchasePrice,
        currentPrice: doc.currentPrice,
      });
      res.status(201).json({ id: doc._id, ticker: doc.ticker, ...metrics });
    } catch (e) {
      next(e);
    }
  }
);

v1Router.patch(
  "/positions/:id",
  validateBody(updateStockPositionSchema),
  async (req, res, next) => {
    try {
      const id = String(req.params.id);
      const repo = getRepository();
      const existing = (await repo.listPositions(portfolioId())).find(
        (p) => p._id === id
      );
      if (!existing) {
        res.status(404).json({ error: "Position not found" });
        return;
      }
      const patch = req.body;
      const updated = await repo.updatePosition(id, {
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
    } catch (e) {
      next(e);
    }
  }
);

v1Router.get("/crypto", async (_req, res, next) => {
  try {
    const dashboard = await getInvestmentDashboard(getRepository());
    res.json(dashboard.cryptoPositions);
  } catch (e) {
    next(e);
  }
});

v1Router.post(
  "/crypto",
  validateBody(createCryptoPositionSchema),
  async (req, res, next) => {
    try {
      const body = req.body;
      const doc = await getRepository().createCrypto({
        portfolioId: portfolioId(),
        assetCode: body.assetCode,
        amount: body.amount,
        purchasePrice: body.purchasePrice,
        currentPrice: body.currentPrice ?? body.purchasePrice,
      });
      res.status(201).json(doc);
    } catch (e) {
      next(e);
    }
  }
);

v1Router.patch(
  "/portfolio/cash",
  validateBody(updateCashBalanceSchema),
  async (req, res, next) => {
    try {
      const portfolio = await getRepository().updateCash(
        portfolioId(),
        req.body.cashBalance
      );
      res.json(portfolio);
    } catch (e) {
      next(e);
    }
  }
);

v1Router.patch(
  "/settings/currency",
  validateBody(updateCurrencySettingsSchema),
  async (req, res, next) => {
    try {
      const repo = getRepository();
      const base = req.body.baseCurrency as CurrencyCode;
      const portfolio = await repo.updateBaseCurrency(portfolioId(), base);
      if (config.rapidApiKey) {
        const rates = await fetchFxRates(base);
        await repo.upsertExchangeRates(base, rates);
      } else {
        await ensureFxRates(repo, base);
      }
      res.json({
        baseCurrency: portfolio.baseCurrency,
        rates: await repo.getExchangeRates(base),
      });
    } catch (e) {
      next(e);
    }
  }
);

v1Router.get("/settings/currency", async (_req, res, next) => {
  try {
    const repo = getRepository();
    const portfolio = await repo.getPortfolio(portfolioId());
    const base = portfolio.baseCurrency as CurrencyCode;
    const rates = await ensureFxRates(repo, base);
    res.json({ baseCurrency: base, rates });
  } catch (e) {
    next(e);
  }
});

v1Router.post("/quotes/refresh", async (_req, res, next) => {
  try {
    res.json(await refreshQuotes(getRepository()));
  } catch (e) {
    next(e);
  }
});

v1Router.get("/transactions", async (_req, res, next) => {
  try {
    const repo = getRepository();
    const txs = await repo.listTransactions(portfolioId());
    res.json(
      txs.map((t) => ({
        id: t._id,
        ticker: t.ticker,
        exchangeSuffix: t.exchangeSuffix,
        sharesSold: t.sharesSold,
        purchasePrice: t.purchasePrice,
        salePrice: t.salePrice,
        saleDate: t.saleDate,
        realizedGain: calculateRealizedGain(
          t.sharesSold,
          t.purchasePrice,
          t.salePrice
        ),
      }))
    );
  } catch (e) {
    next(e);
  }
});

v1Router.post(
  "/transactions",
  validateBody(createTransactionSchema),
  async (req, res, next) => {
    try {
      const body = req.body;
      const doc = await getRepository().createTransaction({
        portfolioId: portfolioId(),
        ...body,
      });
      res.status(201).json({
        id: doc._id,
        ...body,
        realizedGain: calculateRealizedGain(
          body.sharesSold,
          body.purchasePrice,
          body.salePrice
        ),
      });
    } catch (e) {
      next(e);
    }
  }
);

v1Router.get("/dividends/recordings", async (_req, res, next) => {
  try {
    res.json(await getRepository().listRecordings(portfolioId()));
  } catch (e) {
    next(e);
  }
});

v1Router.post(
  "/dividends/recordings",
  validateBody(createMonthlyRecordingSchema),
  async (req, res, next) => {
    try {
      const doc = await getRepository().createRecording({
        portfolioId: portfolioId(),
        ...req.body,
      });
      res.status(201).json(doc);
    } catch (e) {
      next(e);
    }
  }
);

v1Router.post(
  "/dividends/payments",
  validateBody(createDividendPaymentSchema),
  async (req, res, next) => {
    try {
      const doc = await getRepository().createDividendPayment({
        portfolioId: portfolioId(),
        ...req.body,
      });
      res.status(201).json(doc);
    } catch (e) {
      next(e);
    }
  }
);

v1Router.get("/dividends/calendar", async (req, res, next) => {
  try {
    const year = String(req.query.year ?? new Date().getFullYear());
    const month = req.query.month ? String(req.query.month) : undefined;
    res.json(
      await getMonthlyDividendCalendar(getRepository(), year, month)
    );
  } catch (e) {
    next(e);
  }
});

v1Router.get("/dividends/calendar/daily", async (req, res, next) => {
  try {
    const year = String(req.query.year ?? new Date().getFullYear());
    res.json(await getDailyDividendCalendar(getRepository(), year));
  } catch (e) {
    next(e);
  }
});
