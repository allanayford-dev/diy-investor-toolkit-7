"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

export function MonthlyRecordingForm() {
  const router = useRouter();
  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );
  const [dividendPayments, setDividendPayments] = useState("");
  const [portfolioValue, setPortfolioValue] = useState("");
  const [projectedAnnualIncome, setProjectedAnnualIncome] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await api.createRecording({
      month,
      dividendPayments,
      portfolioValue,
      projectedAnnualIncome,
    });
    router.refresh();
  }

  return (
    <Card>
      <CardTitle>Dividend portfolio recording</CardTitle>
      <p className="mt-1 text-sm text-muted-foreground">
        Monthly log (~2–3 min) — replaces spreadsheet recording tab.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <Input
          placeholder="YYYY-MM"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          required
        />
        <Input
          placeholder="Dividend payments"
          value={dividendPayments}
          onChange={(e) => setDividendPayments(e.target.value)}
          required
        />
        <Input
          placeholder="Portfolio value"
          value={portfolioValue}
          onChange={(e) => setPortfolioValue(e.target.value)}
          required
        />
        <Input
          placeholder="Projected annual income"
          value={projectedAnnualIncome}
          onChange={(e) => setProjectedAnnualIncome(e.target.value)}
          required
        />
        <Button type="submit" className="sm:col-span-2">
          Save recording
        </Button>
      </form>
    </Card>
  );
}
