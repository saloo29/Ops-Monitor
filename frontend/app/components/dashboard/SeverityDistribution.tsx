import { DashboardStats } from "@/app/types/types";

const SEVERITIES = [
  { key: 'CRITICAL', color: 'bg-red-500' },
  { key: 'HIGH',     color: 'bg-orange-500' },
  { key: 'MEDIUM',   color: 'bg-yellow-500' },
  { key: 'LOW',      color: 'bg-blue-500' },
] as const;

type SeverityDistributionProps = {
  bySeverity:  DashboardStats["bySeverity"];
}

export const SeverityDistribution = ({
  bySeverity
}: SeverityDistributionProps) => {

  const total = Object.values(bySeverity).reduce((sum, c) => sum + c, 0);

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-card p-6">
      <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-5">
        Severity Distribution
      </h3>

      <div className="flex flex-col gap-4">
        {SEVERITIES.map(({ key, color }) => {
          const count = bySeverity[key];
          const percentage = total === 0 ? 0 : (count / total) * 100;

          return (
            <div key={key} className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-mono font-semibold uppercase text-muted-foreground">
                  {key}
                </span>
                <span className="font-bold tabular-nums">
                  {count} {count === 1 ? 'Issue' : 'Issues'}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}