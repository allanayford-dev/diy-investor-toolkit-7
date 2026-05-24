"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

export function SoldPositionForm() {
  const router = useRouter();
  const [ticker, setTicker] = useState("");
  const [sharesSold, setSharesSold] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [salePrice, setSalePrice] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await api.createTransaction({
      ticker,
      sharesSold,
      purchasePrice,
      salePrice,
    });
    router.refresh();
    setTicker("");
    setSharesSold("");
    setPurchasePrice("");
    setSalePrice("");
  }

  return (
    <Card>
      <CardTitle>Record sold position</CardTitle>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <Input
          placeholder="Ticker"
          value={ticker}
          onChange={(e) => setTicker(e.target.value.toUpperCase())}
          required
        />
        <Input
          placeholder="Shares sold"
          value={sharesSold}
          onChange={(e) => setSharesSold(e.target.value)}
          required
        />
        <Input
          placeholder="Purchase price"
          value={purchasePrice}
          onChange={(e) => setPurchasePrice(e.target.value)}
          required
        />
        <Input
          placeholder="Sale price"
          value={salePrice}
          onChange={(e) => setSalePrice(e.target.value)}
          required
        />
        <Button type="submit" className="sm:col-span-2">
          Save sale
        </Button>
      </form>
    </Card>
  );
}
