import { DividendPaymentForm } from "@/components/dividend-payment-form";
import { Nav } from "@/components/nav";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string }>;
}) {
  const params = await searchParams;
  const year = params.year ?? String(new Date().getFullYear());
  const data = (await api.getMonthlyCalendar(year)) as {
    baseCurrency: string;
    tickers: Array<{
      label: string;
      months: Record<string, string>;
      total: string;
    }>;
    monthlyTotals: Record<string, string>;
  };

  const monthLabels = Object.keys(data.monthlyTotals).sort();

  return (
    <div className="space-y-6">
      <Nav pathname="/calendar" />
      <DividendPaymentForm />
      <Card>
        <CardTitle>
          Dividend calendar {year} ({data.baseCurrency})
        </CardTitle>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-muted-foreground">
                <th className="pb-2">Position</th>
                {monthLabels.map((m) => (
                  <th key={m} className="pb-2">
                    {m}
                  </th>
                ))}
                <th className="pb-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {data.tickers.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="py-2 font-medium">{row.label}</td>
                  {monthLabels.map((m) => (
                    <td key={m} className="py-2 tabular-nums">
                      {row.months[m] !== "0.00" ? row.months[m] : "—"}
                    </td>
                  ))}
                  <td className="py-2 tabular-nums font-medium">{row.total}</td>
                </tr>
              ))}
              <tr className="border-t border-border font-medium">
                <td className="py-2">Monthly total</td>
                {monthLabels.map((m) => (
                  <td key={m} className="py-2 tabular-nums">
                    {data.monthlyTotals[m]}
                  </td>
                ))}
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
