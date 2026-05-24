import { config } from "../config.js";

export class RapidApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = "RapidApiError";
  }
}

export async function rapidApiGet<T>(
  host: string,
  path: string,
  query?: Record<string, string>
): Promise<T> {
  if (!config.rapidApiKey) {
    throw new RapidApiError(
      "RAPIDAPI_KEY is not set. Subscribe to a market data API on RapidAPI and add your key to .env"
    );
  }

  const url = new URL(`https://${host}${path}`);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      url.searchParams.set(k, v);
    }
  }

  const res = await fetch(url.toString(), {
    headers: {
      "X-RapidAPI-Key": config.rapidApiKey,
      "X-RapidAPI-Host": host,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new RapidApiError(
      `RapidAPI ${host}${path} failed (${res.status}): ${text.slice(0, 200)}`,
      res.status
    );
  }

  return res.json() as Promise<T>;
}
