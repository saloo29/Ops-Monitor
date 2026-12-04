import Link from 'next/link';

const InvestigatingCard = ({ count }: { count: number }) => (
  <div className="rounded-lg bg-indigo-600 text-white p-6 flex flex-col gap-3">
    <p className="text-xs font-mono font-semibold uppercase tracking-widest opacity-80">
      Under investigation
    </p>
    <p className="text-4xl font-bold tabular-nums">{count}</p>
    <p className="text-xs opacity-80">
      Incidents currently being actively investigated by responder teams.
    </p>
    <Link
      href="/incidents"
      className="mt-2 rounded-md bg-white/15 hover:bg-white/25 transition-colors
        py-2 text-center text-xs font-bold uppercase tracking-wide"
    >
      Jump to triage
    </Link>
  </div>
);

export default InvestigatingCard;