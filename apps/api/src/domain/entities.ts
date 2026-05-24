export interface PositionDocument {
  _id?: string;
  portfolioId: string;
  ticker: string;
  exchangeSuffix?: string;
  shares: string;
  purchasePrice: string;
  currentPrice: string;
  quoteCurrency?: string;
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

export interface TransactionDocument {
  _id?: string;
  portfolioId: string;
  ticker: string;
  exchangeSuffix?: string;
  sharesSold: string;
  purchasePrice: string;
  salePrice: string;
  saleDate?: string;
  createdAt: Date;
}

export interface DividendPaymentDocument {
  _id?: string;
  portfolioId: string;
  ticker: string;
  exchangeSuffix?: string;
  payoutDate: string;
  amount: string;
  createdAt: Date;
}

export interface ExchangeRateDocument {
  _id: string;
  baseCurrency: string;
  rates: Record<string, string>;
  updatedAt: Date;
}

export interface QuoteCacheDocument {
  _id: string;
  symbol: string;
  price: string;
  currency?: string;
  dividendYield?: string;
  updatedAt: Date;
}
