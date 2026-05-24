import { Nav } from "@/components/nav";
import { SoldPositionForm } from "@/components/sold-position-form";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function SoldPositionsPage() {
  const transactions = (await api.getTransactions()) as Array<{
    id: string;
    ticker: string;
    sharesSold: string;
    purchasePrice: string;
    salePrice: string;
    realizedGain: string;
  }>;

  return (
    <div className="space-y-6">
      <Nav pathname="/sold" />
      <SoldPositionForm />
      <Card>
        <CardTitle>Sold positions</CardTitle>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="pb-2">Ticker</th>
              <th className="pb-2">Shares</th>
              <th className="pb-2">Buy</th>
              <th className="pb-2">Sell</th>
              <th className="pb-2">Realized gain</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="border-t border-border">
                <td className="py-2 font-medium">{t.ticker}</td>
                <td className="py-2">{t.sharesSold}</td>
                <td className="py-2 tabular-nums">{t.purchasePrice}</td>
                <td className="py-2 tabular-nums">{t.salePrice}</td>
                <td className="py-2 tabular-nums">{t.realizedGain}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
