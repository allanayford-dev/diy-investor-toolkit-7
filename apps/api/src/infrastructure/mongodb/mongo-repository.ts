import { ObjectId } from "mongodb";
import type { PortfolioRepository } from "../../domain/repository.js";
import type {
  CryptoDocument,
  DividendPaymentDocument,
  ExchangeRateDocument,
  MonthlyRecordingDocument,
  PortfolioDocument,
  PositionDocument,
  QuoteCacheDocument,
  TransactionDocument,
} from "../../domain/entities.js";
import { getDb } from "./client.js";

function idStr(id: unknown): string {
  return id instanceof ObjectId ? id.toHexString() : String(id);
}

function mapDoc<T extends { _id?: unknown }>(doc: T): Omit<T, "_id"> & { _id: string } {
  const { _id, ...rest } = doc;
  return { ...rest, _id: idStr(_id) } as Omit<T, "_id"> & { _id: string };
}

export class MongoPortfolioRepository implements PortfolioRepository {
  private db() {
    return getDb();
  }

  async ensurePortfolio(portfolioId: string): Promise<PortfolioDocument> {
    const col = (await this.db()).collection<PortfolioDocument>("portfolios");
    const existing = await col.findOne({ _id: portfolioId });
    if (existing) return existing;
    const doc: PortfolioDocument = {
      _id: portfolioId,
      cashBalance: "0",
      baseCurrency: "USD",
      updatedAt: new Date(),
    };
    await col.insertOne(doc);
    return doc;
  }

  async getPortfolio(portfolioId: string): Promise<PortfolioDocument> {
    return this.ensurePortfolio(portfolioId);
  }

  async updateCash(portfolioId: string, cashBalance: string): Promise<PortfolioDocument> {
    const col = (await this.db()).collection<PortfolioDocument>("portfolios");
    await this.ensurePortfolio(portfolioId);
    await col.updateOne(
      { _id: portfolioId },
      { $set: { cashBalance, updatedAt: new Date() } }
    );
    return (await col.findOne({ _id: portfolioId }))!;
  }

  async updateBaseCurrency(
    portfolioId: string,
    baseCurrency: string
  ): Promise<PortfolioDocument> {
    const col = (await this.db()).collection<PortfolioDocument>("portfolios");
    await this.ensurePortfolio(portfolioId);
    await col.updateOne(
      { _id: portfolioId },
      { $set: { baseCurrency, updatedAt: new Date() } }
    );
    return (await col.findOne({ _id: portfolioId }))!;
  }

  async listPositions(portfolioId: string): Promise<PositionDocument[]> {
    const docs = await (await this.db())
      .collection("positions")
      .find({ portfolioId })
      .sort({ ticker: 1 })
      .toArray();
    return docs.map((d) => mapDoc(d as unknown as PositionDocument));
  }

  async createPosition(
    data: Omit<PositionDocument, "_id" | "createdAt" | "updatedAt">
  ): Promise<PositionDocument> {
    const col = (await this.db()).collection("positions");
    const now = new Date();
    const _id = new ObjectId();
    const doc = { ...data, _id, createdAt: now, updatedAt: now };
    await col.insertOne(doc);
    return mapDoc({ ...doc, _id } as unknown as PositionDocument);
  }

  async updatePosition(
    id: string,
    patch: Partial<PositionDocument>
  ): Promise<PositionDocument | null> {
    const col = (await this.db()).collection("positions");
    const result = await col.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { ...patch, updatedAt: new Date() } },
      { returnDocument: "after" }
    );
    if (!result) return null;
    return mapDoc(result as unknown as PositionDocument);
  }

  async updatePositionPrices(
    updates: Array<{ id: string; currentPrice: string; annualDividendPerShare?: string }>
  ): Promise<void> {
    const col = (await this.db()).collection("positions");
    await Promise.all(
      updates.map((u) =>
        col.updateOne(
          { _id: new ObjectId(u.id) },
          {
            $set: {
              currentPrice: u.currentPrice,
              ...(u.annualDividendPerShare
                ? { annualDividendPerShare: u.annualDividendPerShare }
                : {}),
              updatedAt: new Date(),
            },
          }
        )
      )
    );
  }

  async listCrypto(portfolioId: string): Promise<CryptoDocument[]> {
    const docs = await (await this.db())
      .collection("crypto_positions")
      .find({ portfolioId })
      .toArray();
    return docs.map((d) => mapDoc(d as unknown as CryptoDocument));
  }

  async createCrypto(
    data: Omit<CryptoDocument, "_id" | "createdAt" | "updatedAt">
  ): Promise<CryptoDocument> {
    const col = (await this.db()).collection("crypto_positions");
    const now = new Date();
    const _id = new ObjectId();
    const doc = { ...data, _id, createdAt: now, updatedAt: now };
    await col.insertOne(doc);
    return mapDoc({ ...doc, _id } as unknown as CryptoDocument);
  }

  async updateCryptoPrices(
    updates: Array<{ id: string; currentPrice: string }>
  ): Promise<void> {
    const col = (await this.db()).collection("crypto_positions");
    await Promise.all(
      updates.map((u) =>
        col.updateOne(
          { _id: new ObjectId(u.id) },
          { $set: { currentPrice: u.currentPrice, updatedAt: new Date() } }
        )
      )
    );
  }

  async listRecordings(portfolioId: string): Promise<MonthlyRecordingDocument[]> {
    const docs = await (await this.db())
      .collection("monthly_recordings")
      .find({ portfolioId })
      .sort({ month: 1 })
      .toArray();
    return docs.map((d) => mapDoc(d as unknown as MonthlyRecordingDocument));
  }

  async createRecording(
    data: Omit<MonthlyRecordingDocument, "_id" | "createdAt">
  ): Promise<MonthlyRecordingDocument> {
    const col = (await this.db()).collection("monthly_recordings");
    const _id = new ObjectId();
    const doc = { ...data, _id, createdAt: new Date() };
    await col.insertOne(doc);
    return mapDoc({ ...doc, _id } as unknown as MonthlyRecordingDocument);
  }

  async listTransactions(portfolioId: string): Promise<TransactionDocument[]> {
    const docs = await (await this.db())
      .collection("transactions")
      .find({ portfolioId })
      .sort({ createdAt: -1 })
      .toArray();
    return docs.map((d) => mapDoc(d as unknown as TransactionDocument));
  }

  async createTransaction(
    data: Omit<TransactionDocument, "_id" | "createdAt">
  ): Promise<TransactionDocument> {
    const col = (await this.db()).collection("transactions");
    const _id = new ObjectId();
    const doc = { ...data, _id, createdAt: new Date() };
    await col.insertOne(doc);
    return mapDoc({ ...doc, _id } as unknown as TransactionDocument);
  }

  async listDividendPayments(portfolioId: string): Promise<DividendPaymentDocument[]> {
    const docs = await (await this.db())
      .collection("dividend_payments")
      .find({ portfolioId })
      .sort({ payoutDate: 1 })
      .toArray();
    return docs.map((d) => mapDoc(d as unknown as DividendPaymentDocument));
  }

  async listDividendPaymentsByYear(
    portfolioId: string,
    year: string
  ): Promise<DividendPaymentDocument[]> {
    const docs = await (await this.db())
      .collection("dividend_payments")
      .find({ portfolioId, payoutDate: { $regex: `^${year}-` } })
      .sort({ payoutDate: 1 })
      .toArray();
    return docs.map((d) => mapDoc(d as unknown as DividendPaymentDocument));
  }

  async createDividendPayment(
    data: Omit<DividendPaymentDocument, "_id" | "createdAt">
  ): Promise<DividendPaymentDocument> {
    const col = (await this.db()).collection("dividend_payments");
    const _id = new ObjectId();
    const doc = { ...data, _id, createdAt: new Date() };
    await col.insertOne(doc);
    return mapDoc({ ...doc, _id } as unknown as DividendPaymentDocument);
  }

  async getExchangeRates(baseCurrency: string): Promise<ExchangeRateDocument | null> {
    return (await this.db())
      .collection<ExchangeRateDocument>("exchange_rates")
      .findOne({ _id: baseCurrency });
  }

  async upsertExchangeRates(
    baseCurrency: string,
    rates: Record<string, string>
  ): Promise<ExchangeRateDocument> {
    const col = (await this.db()).collection<ExchangeRateDocument>("exchange_rates");
    const doc: ExchangeRateDocument = {
      _id: baseCurrency,
      baseCurrency,
      rates,
      updatedAt: new Date(),
    };
    await col.updateOne({ _id: baseCurrency }, { $set: doc }, { upsert: true });
    return doc;
  }

  async upsertQuoteCache(quotes: QuoteCacheDocument[]): Promise<void> {
    const col = (await this.db()).collection<QuoteCacheDocument>("quote_cache");
    await Promise.all(
      quotes.map((q) =>
        col.updateOne({ _id: q.symbol }, { $set: q }, { upsert: true })
      )
    );
  }

  async reset(portfolioId: string): Promise<void> {
    const database = await this.db();
    await database.collection("positions").deleteMany({ portfolioId });
    await database.collection("crypto_positions").deleteMany({ portfolioId });
    await database.collection("monthly_recordings").deleteMany({ portfolioId });
    await database.collection("transactions").deleteMany({ portfolioId });
    await database.collection("dividend_payments").deleteMany({ portfolioId });
    await database.collection<PortfolioDocument>("portfolios").updateOne(
      { _id: portfolioId },
      { $set: { cashBalance: "0", baseCurrency: "USD", updatedAt: new Date() } }
    );
  }
}
