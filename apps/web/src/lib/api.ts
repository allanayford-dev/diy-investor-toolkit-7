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
  getRecordings: () => fetchApi("/dividends/recordings"),
  createRecording: (body: unknown) =>
    fetchApi("/dividends/recordings", {
      method: "POST",
      body: JSON.stringify(body),
    }),
};
