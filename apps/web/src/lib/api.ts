function getApiBase(): string {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (typeof window !== "undefined") {
    return "/api/v1";
  }
  return process.env.API_URL
    ? `${process.env.API_URL}/api/v1`
    : "http://127.0.0.1:4000/api/v1";
}

async function fetchApi<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${getApiBase()}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? `API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getInvestmentDashboard: () => fetchApi("/dashboard/investment"),
  getDividendDashboard: () => fetchApi("/dashboard/dividend"),
  getPositions: () => fetchApi("/positions"),
  createPosition: (body: unknown) =>
    fetchApi("/positions", { method: "POST", body: JSON.stringify(body) }),
  updatePosition: (id: string, body: unknown) =>
    fetchApi(`/positions/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),
  createCrypto: (body: unknown) =>
    fetchApi("/crypto", { method: "POST", body: JSON.stringify(body) }),
  updateCash: (cashBalance: string) =>
    fetchApi("/portfolio/cash", {
      method: "PATCH",
      body: JSON.stringify({ cashBalance }),
    }),
  getCurrencySettings: () => fetchApi("/settings/currency"),
  updateCurrency: (baseCurrency: string) =>
    fetchApi("/settings/currency", {
      method: "PATCH",
      body: JSON.stringify({ baseCurrency }),
    }),
  refreshQuotes: () =>
    fetchApi("/quotes/refresh", { method: "POST", body: "{}" }),
  getTransactions: () => fetchApi("/transactions"),
  createTransaction: (body: unknown) =>
    fetchApi("/transactions", { method: "POST", body: JSON.stringify(body) }),
  getRecordings: () => fetchApi("/dividends/recordings"),
  createRecording: (body: unknown) =>
    fetchApi("/dividends/recordings", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  createDividendPayment: (body: unknown) =>
    fetchApi("/dividends/payments", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  getMonthlyCalendar: (year: string, month?: string) =>
    fetchApi(
      `/dividends/calendar?year=${year}${month ? `&month=${month}` : ""}`
    ),
  getDailyCalendar: (year: string) =>
    fetchApi(`/dividends/calendar/daily?year=${year}`),
};
