export const StatsCard = ({ label, value, hint, hintClass = 'text-muted-foreground' }: {
  label: string;
  value: React.ReactNode;
  hint: string;
  hintClass?: string;
}) => (
  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-card p-6 flex flex-col gap-1">
    <span className="text-sm text-muted-foreground">{label}</span>
    <span className="text-3xl font-bold tabular-nums">{value}</span>
    <span className={`text-xs font-semibold ${hintClass}`}>{hint}</span>
  </div>
);