import type { PortfolioRepository } from "../domain/repository.js";
import type {
  CryptoDocument,
  DividendPaymentDocument,
  ExchangeRateDocument,
  MonthlyRecordingDocument,
  PortfolioDocument,
  PositionDocument,
  QuoteCacheDocument,
  TransactionDocument,
} from "../domain/entities.js";

const portfolios = new Map<string, PortfolioDocument>();
const positions: PositionDocument[] = [];
const cryptoPositions: CryptoDocument[] = [];
const recordings: MonthlyRecordingDocument[] = [];
const transactions: TransactionDocument[] = [];
const dividendPayments: DividendPaymentDocument[] = [];
const exchangeRates = new Map<string, ExchangeRateDocument>();

let positionId = 1;
let cryptoId = 1;
let recordingId = 1;
let transactionId = 1;
let dividendId = 1;

function ensurePortfolio(portfolioId: string): PortfolioDocument {
  let p = portfolios.get(portfolioId);
  if (!p) {
    p = {
      _id: portfolioId,
      cashBalance: "0",
      baseCurrency: "USD",
      updatedAt: new Date(),
    };
    portfolios.set(portfolioId, p);
  }
  return p;
}

export class MemoryPortfolioRepository implements PortfolioRepository {
  async getPortfolio(portfolioId: string): Promise<PortfolioDocument> {
    return { ...ensurePortfolio(portfolioId) };
  }

  async ensurePortfolio(portfolioId: string): Promise<PortfolioDocument> {
    return this.getPortfolio(portfolioId);
  }

  async updateCash(portfolioId: string, cashBalance: string): Promise<PortfolioDocument> {
    const p = ensurePortfolio(portfolioId);
    p.cashBalance = cashBalance;
    p.updatedAt = new Date();
    return { ...p };
  }

  async updateBaseCurrency(
    portfolioId: string,
    baseCurrency: string
  ): Promise<PortfolioDocument> {
    const p = ensurePortfolio(portfolioId);
    p.baseCurrency = baseCurrency;
    p.updatedAt = new Date();
    return { ...p };
  }

  async listPositions(portfolioId: string): Promise<PositionDocument[]> {
    return positions.filter((p) => p.portfolioId === portfolioId);
  }

  async createPosition(
    data: Omit<PositionDocument, "_id" | "createdAt" | "updatedAt">
  ): Promise<PositionDocument> {
    const doc: PositionDocument = {
      ...data,
      _id: String(positionId++),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    positions.push(doc);
    return doc;
  }

  async updatePosition(
    id: string,
    patch: Partial<PositionDocument>
  ): Promise<PositionDocument | null> {
    const idx = positions.findIndex((p) => p._id === id);
    if (idx < 0) return null;
    positions[idx] = { ...positions[idx], ...patch, updatedAt: new Date() };
    return positions[idx];
  }

  async updatePositionPrices(
    updates: Array<{ id: string; currentPrice: string; annualDividendPerShare?: string }>
  ): Promise<void> {
    for (const u of updates) {
      const p = positions.find((x) => x._id === u.id);
      if (p) {
        p.currentPrice = u.currentPrice;
        if (u.annualDividendPerShare) {
          p.annualDividendPerShare = u.annualDividendPerShare;
        }
        p.updatedAt = new Date();
      }
    }
  }

  async listCrypto(portfolioId: string): Promise<CryptoDocument[]> {
    return cryptoPositions.filter((c) => c.portfolioId === portfolioId);
  }

  async createCrypto(
    data: Omit<CryptoDocument, "_id" | "createdAt" | "updatedAt">
  ): Promise<CryptoDocument> {
    const doc: CryptoDocument = {
      ...data,
      _id: String(cryptoId++),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    cryptoPositions.push(doc);
    return doc;
  }

  async updateCryptoPrices(
    updates: Array<{ id: string; currentPrice: string }>
  ): Promise<void> {
    for (const u of updates) {
      const c = cryptoPositions.find((x) => x._id === u.id);
      if (c) {
        c.currentPrice = u.currentPrice;
        c.updatedAt = new Date();
      }
    }
  }

  async listRecordings(portfolioId: string): Promise<MonthlyRecordingDocument[]> {
    return recordings
      .filter((r) => r.portfolioId === portfolioId)
      .sort((a, b) => a.month.localeCompare(b.month));
  }

  async createRecording(
    data: Omit<MonthlyRecordingDocument, "_id" | "createdAt">
  ): Promise<MonthlyRecordingDocument> {
    const doc: MonthlyRecordingDocument = {
      ...data,
      _id: String(recordingId++),
      createdAt: new Date(),
    };
    recordings.push(doc);
    return doc;
  }

  async listTransactions(portfolioId: string): Promise<TransactionDocument[]> {
    return transactions.filter((t) => t.portfolioId === portfolioId);
  }

  async createTransaction(
    data: Omit<TransactionDocument, "_id" | "createdAt">
  ): Promise<TransactionDocument> {
    const doc: TransactionDocument = {
      ...data,
      _id: String(transactionId++),
      createdAt: new Date(),
    };
    transactions.push(doc);
    return doc;
  }

  async listDividendPayments(portfolioId: string): Promise<DividendPaymentDocument[]> {
    return dividendPayments.filter((d) => d.portfolioId === portfolioId);
  }

  async listDividendPaymentsByYear(
    portfolioId: string,
    year: string
  ): Promise<DividendPaymentDocument[]> {
    return dividendPayments.filter(
      (d) => d.portfolioId === portfolioId && d.payoutDate.startsWith(`${year}-`)
    );
  }

  async createDividendPayment(
    data: Omit<DividendPaymentDocument, "_id" | "createdAt">
  ): Promise<DividendPaymentDocument> {
    const doc: DividendPaymentDocument = {
      ...data,
      _id: String(dividendId++),
      createdAt: new Date(),
    };
    dividendPayments.push(doc);
    return doc;
  }

  async getExchangeRates(baseCurrency: string): Promise<ExchangeRateDocument | null> {
    return exchangeRates.get(baseCurrency) ?? null;
  }

  async upsertExchangeRates(
    baseCurrency: string,
    rates: Record<string, string>
  ): Promise<ExchangeRateDocument> {
    const doc: ExchangeRateDocument = {
      _id: baseCurrency,
      baseCurrency,
      rates,
      updatedAt: new Date(),
    };
    exchangeRates.set(baseCurrency, doc);
    return doc;
  }

  async upsertQuoteCache(_quotes: QuoteCacheDocument[]): Promise<void> {
    /* no-op for memory */
  }

  async reset(portfolioId: string): Promise<void> {
    ensurePortfolio(portfolioId).cashBalance = "0";
    ensurePortfolio(portfolioId).baseCurrency = "USD";
    for (let i = positions.length - 1; i >= 0; i--) {
      if (positions[i].portfolioId === portfolioId) positions.splice(i, 1);
    }
    for (let i = cryptoPositions.length - 1; i >= 0; i--) {
      if (cryptoPositions[i].portfolioId === portfolioId) cryptoPositions.splice(i, 1);
    }
    for (let i = recordings.length - 1; i >= 0; i--) {
      if (recordings[i].portfolioId === portfolioId) recordings.splice(i, 1);
    }
    for (let i = transactions.length - 1; i >= 0; i--) {
      if (transactions[i].portfolioId === portfolioId) transactions.splice(i, 1);
    }
    for (let i = dividendPayments.length - 1; i >= 0; i--) {
      if (dividendPayments[i].portfolioId === portfolioId) dividendPayments.splice(i, 1);
    }
  }
}
