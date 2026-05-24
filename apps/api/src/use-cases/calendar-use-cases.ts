import type { CurrencyCode } from "@diy/contracts";
import { d } from "@diy/domain";
import { config } from "../config.js";
import type { PortfolioRepository } from "../domain/repository.js";
import { convertAmount, ensureFxRates } from "../services/fx-service.js";
import { positionLabel } from "../services/symbol-utils.js";

const MONTHS = [
  "01", "02", "03", "04", "05", "06",
  "07", "08", "09", "10", "11", "12",
];

export async function getMonthlyDividendCalendar(
  repo: PortfolioRepository,
  year: string,
  month?: string
) {
  const portfolioId = config.defaultPortfolioId;
  const portfolio = await repo.getPortfolio(portfolioId);
  const baseCurrency = portfolio.baseCurrency as CurrencyCode;
  const rates = await ensureFxRates(repo, baseCurrency);

  const payments = await repo.listDividendPaymentsByYear(portfolioId, year);
  const positions = await repo.listPositions(portfolioId);

  const tickers = positions.map((p) => ({
    key: positionLabel(p),
    ticker: p.ticker,
    exchangeSuffix: p.exchangeSuffix,
  }));

  const months = month ? [month] : MONTHS;
  const grid: Array<{
    ticker: string;
    label: string;
    months: Record<string, string>;
    total: string;
  }> = [];

  for (const t of tickers) {
    const monthTotals: Record<string, string> = {};
    let total = d(0);
    for (const m of months) {
      const prefix = `${year}-${m}`;
      const sum = payments
        .filter(
          (p) =>
            p.ticker === t.ticker &&
            (p.exchangeSuffix ?? "") === (t.exchangeSuffix ?? "") &&
            p.payoutDate.startsWith(prefix)
        )
        .reduce((s, p) => s.plus(d(p.amount)), d(0));
      monthTotals[m] = convertAmount(
        sum.toString(),
        "USD",
        baseCurrency,
        baseCurrency,
        rates
      );
      total = total.plus(sum);
    }
    grid.push({
      ticker: t.ticker,
      label: t.key,
      months: monthTotals,
      total: convertAmount(
        total.toString(),
        "USD",
        baseCurrency,
        baseCurrency,
        rates
      ),
    });
  }

  const monthlyTotals: Record<string, string> = {};
  for (const m of months) {
    const prefix = `${year}-${m}`;
    const sum = payments
      .filter((p) => p.payoutDate.startsWith(prefix))
      .reduce((s, p) => s.plus(d(p.amount)), d(0));
    monthlyTotals[m] = convertAmount(
      sum.toString(),
      "USD",
      baseCurrency,
      baseCurrency,
      rates
    );
  }

  return { year, month, baseCurrency, tickers: grid, monthlyTotals };
}

export async function getDailyDividendCalendar(
  repo: PortfolioRepository,
  year: string
) {
  const portfolioId = config.defaultPortfolioId;
  const portfolio = await repo.getPortfolio(portfolioId);
  const baseCurrency = portfolio.baseCurrency as CurrencyCode;
  const rates = await ensureFxRates(repo, baseCurrency);

  const payments = await repo.listDividendPaymentsByYear(portfolioId, year);
  const byDate: Record<string, string> = {};
  let highestDay = { date: "", amount: "0" };

  for (const p of payments) {
    const amt = convertAmount(
      p.amount,
      "USD",
      baseCurrency,
      baseCurrency,
      rates
    );
    const prev = byDate[p.payoutDate] ?? "0";
    const sum = d(prev).plus(d(amt));
    byDate[p.payoutDate] = sum.toFixed(2);
    if (sum.greaterThan(d(highestDay.amount))) {
      highestDay = { date: p.payoutDate, amount: sum.toFixed(2) };
    }
  }

  const yearTotal = payments.reduce((s, p) => s.plus(d(p.amount)), d(0));

  return {
    year,
    baseCurrency,
    byDate,
    highestDay,
    yearTotal: convertAmount(
      yearTotal.toString(),
      "USD",
      baseCurrency,
      baseCurrency,
      rates
    ),
  };
}
