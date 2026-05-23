import { CryptoEntryForm } from "@/components/crypto-entry-form";
import { Nav } from "@/components/nav";
import { Card, CardTitle } from "@/components/ui/card";

export default function CryptoPage() {
  return (
    <div className="space-y-6">
      <Nav pathname="/crypto" />
      <CryptoEntryForm />
      <Card>
        <CardTitle>Crypto positions</CardTitle>
        <p className="mt-2 text-sm text-muted-foreground">
          Add BTC or ETH to update allocation on the investment dashboard.
        </p>
      </Card>
    </div>
  );
}
