import { Incident } from '@/app/types/types';
import SeverityBadge from '../shared/SeverityBadge';
import StatusBagde from '../shared/StatusBagde';
import IncidentCard from '../incidents/IncidentCard';
import { formatDate } from '@/lib/formatDate';

interface Props {
  incident: Incident;
  isExpanded: boolean;
  onToggle: () => void;
}

const TeamIncidentItem = ({ incident, isExpanded, onToggle }: Props) => {
  if (isExpanded) {
    return (
      <div className="overflow-hidden rounded-xl">
        <IncidentCard incident={incident} />
        <button
          type="button"
          onClick={onToggle}
          className="w-full border border-t-0 border-border rounded-b-xl
            bg-muted/30 px-5 py-3 text-right text-sm font-semibold
            text-primary hover:bg-muted/60 transition-colors"
        >
          Collapse ↑
        </button>
      </div>
    );
  }

  return (
    <article
      onClick={onToggle}
      className="group overflow-hidden rounded-xl border border-border
        bg-card cursor-pointer transition-all duration-200
        hover:border-primary/50 hover:shadow-md"
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">

          {/* Incident information */}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <SeverityBadge level={incident.priority} />

              <span className="text-xs font-mono text-muted-foreground">
                {incident.incidentCode}
              </span>

              <span className="text-xs text-muted-foreground">
                • {formatDate(incident.createdAt)}
              </span>
            </div>

            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {incident.title}
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {incident.description}
            </p>
          </div>

          {/* Status and assignment */}
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <StatusBagde status={incident.status} variant="pill" />

            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Assignment
            </span>

            <span className="text-sm font-medium text-primary">
              {incident.team?.name ?? 'No team'}
            </span>

            <span className="text-xs text-muted-foreground">
              {incident.assignee?.username ?? 'Unassigned'}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border
        bg-muted/30 px-5 py-3">
        <span className="text-xs font-semibold uppercase tracking-wider
          text-muted-foreground">
          Reported: {formatDate(incident.createdAt)}
        </span>

        <span className="text-sm font-semibold text-primary
          group-hover:translate-x-1 transition-transform">
          Details →
        </span>
      </div>
    </article>
  );
};

export default TeamIncidentItem;