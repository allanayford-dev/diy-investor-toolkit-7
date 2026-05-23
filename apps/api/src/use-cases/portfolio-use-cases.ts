import {
  calculateAllocation,
  calculateAllocationByPosition,
  calculatePortfolioGain,
  calculatePositionMetrics,
  calculateYieldOnCost,
  d,
} from "@diy/domain";
import { config } from "../config.js";
import { memoryStore } from "../infrastructure/memory-store.js";
import type { PositionDocument } from "../domain/entities.js";

function mapPosition(p: PositionDocument) {
  const metrics = calculatePositionMetrics({
    shares: p.shares,
    purchasePrice: p.purchasePrice,
    currentPrice: p.currentPrice,
    annualDividendPerShare: p.annualDividendPerShare,
  });
  return {
    id: p._id!,
    ticker: p.ticker,
    exchangeSuffix: p.exchangeSuffix,
    shares: p.shares,
    purchasePrice: p.purchasePrice,
    currentPrice: p.currentPrice,
    industry: p.industry,
    ...metrics,
  };
}

export function getInvestmentDashboard() {
  const portfolioId = config.defaultPortfolioId;
  const portfolio = memoryStore.getPortfolio();
  const positions = memoryStore.listPositions(portfolioId).map(mapPosition);
  const crypto = memoryStore.listCrypto(portfolioId).map((c) => {
    const metrics = calculatePositionMetrics({
      shares: c.amount,
      purchasePrice: c.purchasePrice,
      currentPrice: c.currentPrice,
    });
    return {
      id: c._id!,
      assetCode: c.assetCode,
      amount: c.amount,
      purchasePrice: c.purchasePrice,
      currentPrice: c.currentPrice,
      ...metrics,
    };
  });

  const stocksMV = positions.reduce(
    (s, p) => s.plus(d(p.marketValue)),
    d(0)
  );
  const cryptoMV = crypto.reduce((s, c) => s.plus(d(c.marketValue)), d(0));
  const stocksCost = positions.reduce((s, p) => s.plus(d(p.cost)), d(0));
  const cryptoCost = crypto.reduce((s, c) => s.plus(d(c.cost)), d(0));
  const totalCost = stocksCost.plus(cryptoCost);
  const totalMV = stocksMV.plus(cryptoMV);
  const gain = calculatePortfolioGain(totalMV.toString(), totalCost.toString());
  const allocation = calculateAllocation({
    stocksMarketValue: stocksMV.toString(),
    cryptoMarketValue: cryptoMV.toString(),
    cashBalance: portfolio.cashBalance,
  });

  const allocationByPosition = calculateAllocationByPosition(
    [
      ...positions.map((p) => ({
        label: p.exchangeSuffix
          ? `${p.ticker}${p.exchangeSuffix}`
          : p.ticker,
        marketValue: p.marketValue,
      })),
      ...crypto.map((c) => ({
        label: c.assetCode,
        marketValue: c.marketValue,
      })),
    ],
    false,
    portfolio.cashBalance
  );

  return {
    portfolioValue: allocation.totalValue,
    portfolioCost: totalCost.toFixed(2),
    dollarGain: gain.dollarGain,
    percentGain: gain.percentGain,
    cashBalance: portfolio.cashBalance,
    holdingsCount: positions.length + crypto.length,
    allocation,
    positions,
    cryptoPositions: crypto,
    allocationByPosition,
  };
}

export function getDividendDashboard() {
  const portfolioId = config.defaultPortfolioId;
  const positions = memoryStore.listPositions(portfolioId);
  const recordings = memoryStore.listRecordings(portfolioId);
  const positionsMapped = positions.map((p) => mapPosition(p));

  const annualDividends = positionsMapped.reduce(
    (s, p) => s.plus(d(p.dividendIncome)),
    d(0)
  );
  const totalCost = positionsMapped.reduce(
    (s, p) => s.plus(d(p.cost)),
    d(0)
  );

  const latestRecording = recordings[recordings.length - 1];
  const historicalMonthly = recordings.map((r) => ({
    month: r.month,
    amount: r.dividendPayments,
    portfolioValue: r.portfolioValue,
  }));

  const totalHistorical = recordings.reduce(
    (s, r) => s.plus(d(r.dividendPayments)),
    d(0)
  );

  return {
    expectedYearlyIncome: annualDividends.toFixed(2),
    portfolioDividendYield: totalCost.isZero()
      ? "0.00"
      : annualDividends.div(totalCost).times(100).toFixed(2),
    dividendYieldOnCost: calculateYieldOnCost(
      annualDividends.toString(),
      totalCost.toString()
    ),
    projectedAnnualIncome:
      latestRecording?.projectedAnnualIncome ?? annualDividends.toFixed(2),
    historicalMonthly,
    allTimeDividendIncome: totalHistorical.toFixed(2),
  };
}
