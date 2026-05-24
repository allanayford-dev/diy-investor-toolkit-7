"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

export function DividendPaymentForm() {
  const router = useRouter();
  const [ticker, setTicker] = useState("");
  const [suffix, setSuffix] = useState("");
  const [payoutDate, setPayoutDate] = useState("");
  const [amount, setAmount] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await api.createDividendPayment({
      ticker,
      exchangeSuffix: suffix || undefined,
      payoutDate,
      amount,
    });
    router.refresh();
  }

  return (
    <Card>
      <CardTitle>Log dividend payment</CardTitle>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <Input
          placeholder="Ticker"
          value={ticker}
          onChange={(e) => setTicker(e.target.value.toUpperCase())}
          required
        />
        <Input
          placeholder="Suffix (.AT)"
          value={suffix}
          onChange={(e) => setSuffix(e.target.value)}
        />
        <Input
          placeholder="YYYY-MM-DD"
          value={payoutDate}
          onChange={(e) => setPayoutDate(e.target.value)}
          required
        />
        <Input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <Button type="submit" className="sm:col-span-2">
          Add payment
        </Button>
      </form>
    </Card>
  );
}
