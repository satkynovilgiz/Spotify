import { cn } from "@/lib/utils";

export function StatsCard({ icon: Icon, label, value, iconColor }) {
  return (
    <div className="rounded-lg border border-base-border bg-base-elevated p-4">
      <div className="flex items-center gap-3">
        <div className={cn("flex size-10 items-center justify-center rounded-lg bg-white/10", iconColor)}>
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-xs text-text-subdued">{label}</p>
          <p className="text-xl font-bold text-white">{value}</p>
        </div>
      </div>
    </div>
  );
}
