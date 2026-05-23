import { Card, CardTitle } from "@/components/ui/card";

interface KpiCardProps {
  label: string;
  value: string;
  subtext?: string;
}

export function KpiCard({ label, value, subtext }: KpiCardProps) {
  return (
    <Card>
      <p className="text-sm text-muted-foreground">{label}</p>
      <CardTitle className="mt-1 text-2xl tabular-nums">{value}</CardTitle>
      {subtext && (
        <p className="mt-1 text-xs text-muted-foreground">{subtext}</p>
      )}
    </Card>
  );
}
