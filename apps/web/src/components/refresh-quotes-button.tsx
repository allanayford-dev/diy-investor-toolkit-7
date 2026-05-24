"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

export function RefreshQuotesButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleRefresh() {
    setLoading(true);
    setMessage("");
    try {
      const result = (await api.refreshQuotes()) as {
        refreshed: { stocks: number; crypto: number };
      };
      setMessage(
        `Updated ${result.refreshed.stocks} stocks, ${result.refreshed.crypto} crypto`
      );
      router.refresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Refresh failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        type="button"
        variant="outline"
        onClick={handleRefresh}
        disabled={loading}
        data-testid="refresh-quotes"
      >
        {loading ? "Refreshing…" : "Refresh quotes"}
      </Button>
      {message && (
        <p className="max-w-xs text-right text-xs text-muted-foreground">
          {message}
        </p>
      )}
    </div>
  );
}
