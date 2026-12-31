import type { LucideIcon } from "lucide-react";
import { Card } from "../ui/Card";

export function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: LucideIcon;
  value: number;
  label: string;
}) {
  return (
    <Card className="!p-4">
      <Icon size={20} className="text-accent" aria-hidden />
      <p className="mt-2 text-3xl font-extrabold">{value}</p>
      <p className="text-sm text-muted">{label}</p>
    </Card>
  );
}
