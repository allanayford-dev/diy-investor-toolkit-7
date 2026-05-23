import type {
  CryptoDocument,
  MonthlyRecordingDocument,
  PortfolioDocument,
  PositionDocument,
} from "../domain/entities.js";

const portfolio: PortfolioDocument = {
  _id: "default",
  cashBalance: "0",
  baseCurrency: "USD",
  updatedAt: new Date(),
};

const positions: PositionDocument[] = [];
const cryptoPositions: CryptoDocument[] = [];
const recordings: MonthlyRecordingDocument[] = [];

let positionId = 1;
let cryptoId = 1;
let recordingId = 1;

export const memoryStore = {
  getPortfolio(): PortfolioDocument {
    return { ...portfolio };
  },

  updateCash(cashBalance: string): PortfolioDocument {
    portfolio.cashBalance = cashBalance;
    portfolio.updatedAt = new Date();
    return { ...portfolio };
  },

  listPositions(portfolioId: string): PositionDocument[] {
    return positions.filter((p) => p.portfolioId === portfolioId);
  },

  createPosition(
    data: Omit<PositionDocument, "_id" | "createdAt" | "updatedAt">
  ): PositionDocument {
    const doc: PositionDocument = {
      ...data,
      _id: String(positionId++),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    positions.push(doc);
    return doc;
  },

  updatePosition(
    id: string,
    patch: Partial<PositionDocument>
  ): PositionDocument | null {
    const idx = positions.findIndex((p) => p._id === id);
    if (idx < 0) return null;
    positions[idx] = {
      ...positions[idx],
      ...patch,
      updatedAt: new Date(),
    };
    return positions[idx];
  },

  listCrypto(portfolioId: string): CryptoDocument[] {
    return cryptoPositions.filter((c) => c.portfolioId === portfolioId);
  },

  createCrypto(
    data: Omit<CryptoDocument, "_id" | "createdAt" | "updatedAt">
  ): CryptoDocument {
    const doc: CryptoDocument = {
      ...data,
      _id: String(cryptoId++),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    cryptoPositions.push(doc);
    return doc;
  },

  listRecordings(portfolioId: string): MonthlyRecordingDocument[] {
    return recordings
      .filter((r) => r.portfolioId === portfolioId)
      .sort((a, b) => a.month.localeCompare(b.month));
  },

  createRecording(
    data: Omit<MonthlyRecordingDocument, "_id" | "createdAt">
  ): MonthlyRecordingDocument {
    const doc: MonthlyRecordingDocument = {
      ...data,
      _id: String(recordingId++),
      createdAt: new Date(),
    };
    recordings.push(doc);
    return doc;
  },

  reset(): void {
    portfolio.cashBalance = "0";
    portfolio.updatedAt = new Date();
    positions.length = 0;
    cryptoPositions.length = 0;
    recordings.length = 0;
    positionId = 1;
    cryptoId = 1;
    recordingId = 1;
  },
};
