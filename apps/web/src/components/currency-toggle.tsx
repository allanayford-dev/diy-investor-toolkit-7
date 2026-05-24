"use client";

import { SUPPORTED_CURRENCIES } from "@diy/contracts";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function CurrencyToggle() {
  const router = useRouter();
  const [base, setBase] = useState("USD");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void api.getCurrencySettings().then((s) => {
      const settings = s as { baseCurrency: string };
      setBase(settings.baseCurrency);
    });
  }, []);

  async function onChange(code: string) {
    setLoading(true);
    try {
      await api.updateCurrency(code);
      setBase(code);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">Currency</span>
      <select
        value={base}
        disabled={loading}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-md border border-border bg-background px-2"
        data-testid="currency-select"
      >
        {SUPPORTED_CURRENCIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </label>
  );
}
