import { Nav } from "@/components/nav";
import { StockEntryForm } from "@/components/stock-entry-form";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function PositionsPage() {
  const positions = (await api.getPositions()) as Array<{
    id: string;
    ticker: string;
    marketValue: string;
    cost: string;
    dollarGain: string;
  }>;

  return (
    <div className="space-y-6">
      <Nav pathname="/positions" />
      <div className="grid gap-6 lg:grid-cols-2">
        <StockEntryForm />
        <Card>
          <CardTitle>Current positions</CardTitle>
          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground">
                <th className="pb-2">Ticker</th>
                <th className="pb-2">Cost</th>
                <th className="pb-2">Value</th>
                <th className="pb-2">Gain</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="py-2 font-medium">{p.ticker}</td>
                  <td className="py-2 tabular-nums">${p.cost}</td>
                  <td className="py-2 tabular-nums">${p.marketValue}</td>
                  <td className="py-2 tabular-nums">${p.dollarGain}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
