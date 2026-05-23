import { AllocationChart } from "@/components/allocation-chart";
import { KpiCard } from "@/components/kpi-card";
import { Nav } from "@/components/nav";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function InvestmentDashboardPage() {
  const data = (await api.getInvestmentDashboard()) as {
    portfolioValue: string;
    portfolioCost: string;
    dollarGain: string;
    percentGain: string;
    cashBalance: string;
    holdingsCount: number;
    allocation: {
      stocksPercent: string;
      cryptoPercent: string;
      cashPercent: string;
    };
    allocationByPosition: Array<{
      label: string;
      percent: string;
    }>;
  };

  return (
    <div className="space-y-6">
      <Nav pathname="/" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Portfolio value" value={`$${data.portfolioValue}`} />
        <KpiCard label="Portfolio cost" value={`$${data.portfolioCost}`} />
        <KpiCard
          label="Dollar gain"
          value={`$${data.dollarGain}`}
          subtext={`${data.percentGain}%`}
        />
        <KpiCard label="Cash position" value={`$${data.cashBalance}`} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle>Allocation (Stocks / Crypto / Cash)</CardTitle>
          <div className="mt-4">
            <AllocationChart {...data.allocation} />
          </div>
        </Card>
        <Card>
          <CardTitle>Allocation by position</CardTitle>
          <ul className="mt-4 space-y-2">
            {data.allocationByPosition.map((item) => (
              <li
                key={item.label}
                className="flex justify-between text-sm"
              >
                <span>{item.label}</span>
                <span className="tabular-nums">{item.percent}%</span>
              </li>
            ))}
            {data.allocationByPosition.length === 0 && (
              <li className="text-muted-foreground">No positions yet</li>
            )}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Holdings: {data.holdingsCount}
          </p>
        </Card>
      </div>
    </div>
  );
}
