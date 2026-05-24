import type {
  CryptoDocument,
  DividendPaymentDocument,
  ExchangeRateDocument,
  MonthlyRecordingDocument,
  PortfolioDocument,
  PositionDocument,
  QuoteCacheDocument,
  TransactionDocument,
} from "./entities.js";

export interface PortfolioRepository {
  getPortfolio(portfolioId: string): Promise<PortfolioDocument>;
  ensurePortfolio(portfolioId: string): Promise<PortfolioDocument>;
  updateCash(portfolioId: string, cashBalance: string): Promise<PortfolioDocument>;
  updateBaseCurrency(
    portfolioId: string,
    baseCurrency: string
  ): Promise<PortfolioDocument>;

  listPositions(portfolioId: string): Promise<PositionDocument[]>;
  createPosition(
    data: Omit<PositionDocument, "_id" | "createdAt" | "updatedAt">
  ): Promise<PositionDocument>;
  updatePosition(
    id: string,
    patch: Partial<PositionDocument>
  ): Promise<PositionDocument | null>;
  updatePositionPrices(
    updates: Array<{ id: string; currentPrice: string; annualDividendPerShare?: string }>
  ): Promise<void>;

  listCrypto(portfolioId: string): Promise<CryptoDocument[]>;
  createCrypto(
    data: Omit<CryptoDocument, "_id" | "createdAt" | "updatedAt">
  ): Promise<CryptoDocument>;
  updateCryptoPrices(
    updates: Array<{ id: string; currentPrice: string }>
  ): Promise<void>;

  listRecordings(portfolioId: string): Promise<MonthlyRecordingDocument[]>;
  createRecording(
    data: Omit<MonthlyRecordingDocument, "_id" | "createdAt">
  ): Promise<MonthlyRecordingDocument>;

  listTransactions(portfolioId: string): Promise<TransactionDocument[]>;
  createTransaction(
    data: Omit<TransactionDocument, "_id" | "createdAt">
  ): Promise<TransactionDocument>;

  listDividendPayments(portfolioId: string): Promise<DividendPaymentDocument[]>;
  listDividendPaymentsByYear(
    portfolioId: string,
    year: string
  ): Promise<DividendPaymentDocument[]>;
  createDividendPayment(
    data: Omit<DividendPaymentDocument, "_id" | "createdAt">
  ): Promise<DividendPaymentDocument>;

  getExchangeRates(baseCurrency: string): Promise<ExchangeRateDocument | null>;
  upsertExchangeRates(
    baseCurrency: string,
    rates: Record<string, string>
  ): Promise<ExchangeRateDocument>;

  upsertQuoteCache(quotes: QuoteCacheDocument[]): Promise<void>;

  reset?(portfolioId: string): Promise<void>;
}
