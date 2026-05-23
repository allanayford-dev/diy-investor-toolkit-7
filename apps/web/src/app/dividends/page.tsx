import { KpiCard } from "@/components/kpi-card";
import { Nav } from "@/components/nav";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DividendDashboardPage() {
  const data = (await api.getDividendDashboard()) as {
    expectedYearlyIncome: string;
    portfolioDividendYield: string;
    dividendYieldOnCost: string;
    projectedAnnualIncome: string;
    historicalMonthly: Array<{ month: string; amount: string }>;
  };

  return (
    <div className="space-y-6">
      <Nav pathname="/dividends" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Expected yearly income"
          value={`$${data.expectedYearlyIncome}`}
        />
        <KpiCard
          label="Portfolio dividend yield"
          value={`${data.portfolioDividendYield}%`}
        />
        <KpiCard
          label="Yield on cost"
          value={`${data.dividendYieldOnCost}%`}
        />
        <KpiCard
          label="Projected annual income"
          value={`$${data.projectedAnnualIncome}`}
        />
      </div>
      <Card>
        <CardTitle>Historical monthly dividend income</CardTitle>
        <ul className="mt-4 space-y-2">
          {data.historicalMonthly.map((row) => (
            <li key={row.month} className="flex justify-between text-sm">
              <span>{row.month}</span>
              <span className="tabular-nums">${row.amount}</span>
            </li>
          ))}
          {data.historicalMonthly.length === 0 && (
            <li className="text-muted-foreground">
              Add monthly recordings to populate this chart.
            </li>
          )}
        </ul>
      </Card>
    </div>
  );
}
