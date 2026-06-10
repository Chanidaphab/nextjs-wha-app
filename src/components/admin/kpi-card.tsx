import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type KpiCardProps = {
  title: string;
  value: string | number;
  loading: boolean;
  icon: React.ReactNode;
};

export function KpiCard({ title, value, loading, icon }: KpiCardProps) {
  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-6 w-6 rounded-full" />
        </div>
        <Skeleton className="h-8 w-32" />
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground font-medium">{title}</span>
        <div className="p-2 bg-secondary rounded-lg">{icon}</div>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </Card>
  );
}
