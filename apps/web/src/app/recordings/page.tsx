import { MonthlyRecordingForm } from "@/components/monthly-recording-form";
import { Nav } from "@/components/nav";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function RecordingsPage() {
  const recordings = (await api.getRecordings()) as Array<{
    month: string;
    dividendPayments: string;
    portfolioValue: string;
    projectedAnnualIncome: string;
  }>;

  return (
    <div className="space-y-6">
      <Nav pathname="/recordings" />
      <MonthlyRecordingForm />
      <Card>
        <CardTitle>Monthly recordings</CardTitle>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th>Month</th>
              <th>Dividends</th>
              <th>Portfolio value</th>
              <th>Projected annual</th>
            </tr>
          </thead>
          <tbody>
            {recordings.map((r) => (
              <tr key={r.month} className="border-t border-border">
                <td className="py-2">{r.month}</td>
                <td className="tabular-nums">${r.dividendPayments}</td>
                <td className="tabular-nums">${r.portfolioValue}</td>
                <td className="tabular-nums">${r.projectedAnnualIncome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
