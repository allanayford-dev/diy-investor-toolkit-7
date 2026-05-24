import { Nav } from "@/components/nav";
import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DailyCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string }>;
}) {
  const params = await searchParams;
  const year = params.year ?? String(new Date().getFullYear());
  const data = (await api.getDailyCalendar(year)) as {
    baseCurrency: string;
    byDate: Record<string, string>;
    highestDay: { date: string; amount: string };
    yearTotal: string;
  };

  const dates = Object.keys(data.byDate).sort();

  return (
    <div className="space-y-6">
      <Nav pathname="/calendar/daily" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardTitle>Year total</CardTitle>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {data.baseCurrency} {data.yearTotal}
          </p>
        </Card>
        <Card className="sm:col-span-2">
          <CardTitle>Highest payout day</CardTitle>
          <p className="mt-2 text-sm">
            {data.highestDay.date || "—"} — {data.baseCurrency}{" "}
            {data.highestDay.amount}
          </p>
        </Card>
      </div>
      <Card>
        <CardTitle>Daily dividend calendar {year}</CardTitle>
        <ul className="mt-4 max-h-96 space-y-1 overflow-y-auto text-sm">
          {dates.map((d) => (
            <li key={d} className="flex justify-between border-b border-border py-1">
              <span>{d}</span>
              <span className="tabular-nums">
                {data.baseCurrency} {data.byDate[d]}
              </span>
            </li>
          ))}
          {dates.length === 0 && (
            <li className="text-muted-foreground">
              Add dividend payments on the Calendar page.
            </li>
          )}
        </ul>
      </Card>
    </div>
  );
}
