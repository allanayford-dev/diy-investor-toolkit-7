import type { CurrencyCode } from "@diy/contracts";
import {
  calculateAllocation,
  calculateAllocationByPosition,
  calculatePortfolioGain,
  calculatePositionMetrics,
  calculateRealizedGain,
  calculateYieldOnCost,
  d,
  sumRealizedGains,
} from "@diy/domain";
import { config } from "../config.js";
import type { PositionDocument } from "../domain/entities.js";
import type { PortfolioRepository } from "../domain/repository.js";
import { convertAmount, ensureFxRates } from "../services/fx-service.js";
import { positionLabel } from "../services/symbol-utils.js";

function mapPosition(
  p: PositionDocument,
  baseCurrency: CurrencyCode,
  rates: Record<string, string>
) {
  const from = (p.quoteCurrency as CurrencyCode) ?? "USD";
  const convert = (v: string) =>
    convertAmount(v, from, baseCurrency, baseCurrency, rates);

  const annualPerShare = p.annualDividendPerShare
    ? convert(p.annualDividendPerShare)
    : undefined;

  const metrics = calculatePositionMetrics({
    shares: p.shares,
    purchasePrice: convert(p.purchasePrice),
    currentPrice: convert(p.currentPrice),
    annualDividendPerShare: annualPerShare,
  });

  return {
    id: p._id!,
    ticker: p.ticker,
    exchangeSuffix: p.exchangeSuffix,
    shares: p.shares,
    purchasePrice: convert(p.purchasePrice),
    currentPrice: convert(p.currentPrice),
    industry: p.industry,
    quoteCurrency: from,
    ...metrics,
  };
}

export async function getInvestmentDashboard(repo: PortfolioRepository) {
  const portfolioId = config.defaultPortfolioId;
  const portfolio = await repo.getPortfolio(portfolioId);
  const baseCurrency = portfolio.baseCurrency as CurrencyCode;
  const rates = await ensureFxRates(repo, baseCurrency);

  const positionsRaw = await repo.listPositions(portfolioId);
  const positions = positionsRaw.map((p) => mapPosition(p, baseCurrency, rates));

  const cryptoRaw = await repo.listCrypto(portfolioId);
  const crypto = cryptoRaw.map((c) => {
    const convert = (v: string) =>
      convertAmount(v, "USD", baseCurrency, baseCurrency, rates);
    const metrics = calculatePositionMetrics({
      shares: c.amount,
      purchasePrice: convert(c.purchasePrice),
      currentPrice: convert(c.currentPrice),
    });
    return {
      id: c._id!,
      assetCode: c.assetCode,
      amount: c.amount,
      purchasePrice: convert(c.purchasePrice),
      currentPrice: convert(c.currentPrice),
      ...metrics,
    };
  });

  const txs = await repo.listTransactions(portfolioId);
  const realizedGains = sumRealizedGains(
    txs.map((t) =>
      calculateRealizedGain(t.sharesSold, t.purchasePrice, t.salePrice)
    )
  );

  const stocksMV = positions.reduce((s, p) => s.plus(d(p.marketValue)), d(0));
  const cryptoMV = crypto.reduce((s, c) => s.plus(d(c.marketValue)), d(0));
  const stocksCost = positions.reduce((s, p) => s.plus(d(p.cost)), d(0));
  const cryptoCost = crypto.reduce((s, c) => s.plus(d(c.cost)), d(0));
  const totalCost = stocksCost.plus(cryptoCost);
  const totalMV = stocksMV.plus(cryptoMV);
  const cashBalance = convertAmount(
    portfolio.cashBalance,
    "USD",
    baseCurrency,
    baseCurrency,
    rates
  );

  const gain = calculatePortfolioGain(totalMV.toString(), totalCost.toString());
  const allocation = calculateAllocation({
    stocksMarketValue: stocksMV.toString(),
    cryptoMarketValue: cryptoMV.toString(),
    cashBalance,
  });

  const allocationByPosition = calculateAllocationByPosition(
    [
      ...positions.map((p) => ({
        label: positionLabel(p),
        marketValue: p.marketValue,
      })),
      ...crypto.map((c) => ({
        label: c.assetCode,
        marketValue: c.marketValue,
      })),
    ],
    false,
    cashBalance
  );

  return {
    portfolioValue: allocation.totalValue,
    portfolioCost: totalCost.toFixed(2),
    dollarGain: gain.dollarGain,
    percentGain: gain.percentGain,
    realizedGains: convertAmount(
      realizedGains,
      "USD",
      baseCurrency,
      baseCurrency,
      rates
    ),
    cashBalance,
    baseCurrency,
    holdingsCount: positions.length + crypto.length,
    allocation,
    positions,
    cryptoPositions: crypto,
    allocationByPosition,
  };
}

export async function getDividendDashboard(repo: PortfolioRepository) {
  const portfolioId = config.defaultPortfolioId;
  const portfolio = await repo.getPortfolio(portfolioId);
  const baseCurrency = portfolio.baseCurrency as CurrencyCode;
  const rates = await ensureFxRates(repo, baseCurrency);

  const positionsRaw = await repo.listPositions(portfolioId);
  const positions = positionsRaw.map((p) => mapPosition(p, baseCurrency, rates));

  const recordings = await repo.listRecordings(portfolioId);
  const annualDividends = positions.reduce(
    (s, p) => s.plus(d(p.dividendIncome)),
    d(0)
  );
  const totalCost = positions.reduce((s, p) => s.plus(d(p.cost)), d(0));

  const historicalMonthly = recordings.map((r) => ({
    month: r.month,
    amount: convertAmount(
      r.dividendPayments,
      "USD",
      baseCurrency,
      baseCurrency,
      rates
    ),
    portfolioValue: convertAmount(
      r.portfolioValue,
      "USD",
      baseCurrency,
      baseCurrency,
      rates
    ),
  }));

  const totalHistorical = recordings.reduce(
    (s, r) => s.plus(d(r.dividendPayments)),
    d(0)
  );

  const latestRecording = recordings[recordings.length - 1];

  return {
    baseCurrency,
    expectedYearlyIncome: annualDividends.toFixed(2),
    portfolioDividendYield: totalCost.isZero()
      ? "0.00"
      : annualDividends.div(totalCost).times(100).toFixed(2),
    dividendYieldOnCost: calculateYieldOnCost(
      annualDividends.toString(),
      totalCost.toString()
    ),
    projectedAnnualIncome: latestRecording
      ? convertAmount(
          latestRecording.projectedAnnualIncome,
          "USD",
          baseCurrency,
          baseCurrency,
          rates
        )
      : annualDividends.toFixed(2),
    historicalMonthly,
    allTimeDividendIncome: convertAmount(
      totalHistorical.toString(),
      "USD",
      baseCurrency,
      baseCurrency,
      rates
    ),
  };
}
