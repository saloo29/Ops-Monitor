export const AuthShell = ({ title, subtitle, children }: {
  title: string; subtitle: string; children: React.ReactNode;
}) => (
  <div className="min-h-screen flex items-center justify-center px-4">
    <div className="w-full max-w-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-card p-8 shadow-sm">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-sm text-muted-foreground mt-1 mb-6">{subtitle}</p>
      {children}
    </div>
  </div>
);

export const inputClass =
  'w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm ' +
  'focus:outline-none focus:ring-2 focus:ring-indigo-500';