"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

export function StockEntryForm() {
  const router = useRouter();
  const [ticker, setTicker] = useState("");
  const [suffix, setSuffix] = useState("");
  const [shares, setShares] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [cash, setCash] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.createPosition({
        ticker,
        exchangeSuffix: suffix || undefined,
        shares,
        purchasePrice,
        currentPrice: purchasePrice,
      });
      router.refresh();
      setTicker("");
      setSuffix("");
      setShares("");
      setPurchasePrice("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add position");
    } finally {
      setLoading(false);
    }
  }

  async function handleCashUpdate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.updateCash(cash);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update cash");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardTitle>Add stock position</CardTitle>
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <Input
            data-testid="stock-ticker"
            placeholder="Ticker (e.g. ELHA)"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            required
          />
          <Input
            data-testid="stock-suffix"
            placeholder="Exchange suffix (e.g. .AT)"
            value={suffix}
            onChange={(e) => setSuffix(e.target.value)}
          />
          <Input
            data-testid="stock-shares"
            placeholder="Shares"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            required
          />
          <Input
            data-testid="stock-price"
            placeholder="Purchase price"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(e.target.value)}
            required
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" data-testid="stock-submit" disabled={loading}>
            {loading ? "Saving…" : "Add position"}
          </Button>
        </form>
      </Card>
      <Card>
        <CardTitle>Cash position</CardTitle>
        <form onSubmit={handleCashUpdate} className="mt-4 flex gap-2">
          <Input
            placeholder="Cash balance (e.g. 7000)"
            value={cash}
            onChange={(e) => setCash(e.target.value)}
          />
          <Button type="submit" variant="outline" disabled={loading}>
            Update
          </Button>
        </form>
      </Card>
    </div>
  );
}
