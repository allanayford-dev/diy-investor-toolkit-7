export interface PositionDocument {
  _id?: string;
  portfolioId: string;
  ticker: string;
  exchangeSuffix?: string;
  shares: string;
  purchasePrice: string;
  currentPrice: string;
  industry?: string;
  annualDividendPerShare?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CryptoDocument {
  _id?: string;
  portfolioId: string;
  assetCode: string;
  amount: string;
  purchasePrice: string;
  currentPrice: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioDocument {
  _id: string;
  cashBalance: string;
  baseCurrency: string;
  updatedAt: Date;
}

export interface MonthlyRecordingDocument {
  _id?: string;
  portfolioId: string;
  month: string;
  dividendPayments: string;
  portfolioValue: string;
  projectedAnnualIncome: string;
  createdAt: Date;
}
