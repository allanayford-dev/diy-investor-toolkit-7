"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

export function CryptoEntryForm() {
  const router = useRouter();
  const [assetCode, setAssetCode] = useState("BTC");
  const [amount, setAmount] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createCrypto({
        assetCode,
        amount,
        purchasePrice,
        currentPrice: purchasePrice,
      });
      router.refresh();
      router.push("/");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardTitle>Add crypto</CardTitle>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <Input
          placeholder="Asset (BTC, ETH)"
          value={assetCode}
          onChange={(e) => setAssetCode(e.target.value.toUpperCase())}
        />
        <Input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <Input
          placeholder="Purchase price"
          value={purchasePrice}
          onChange={(e) => setPurchasePrice(e.target.value)}
          required
        />
        <Button type="submit" disabled={loading}>
          Add crypto
        </Button>
      </form>
    </Card>
  );
}
