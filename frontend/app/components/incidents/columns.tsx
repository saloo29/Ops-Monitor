import { Incident } from "@/app/types/types";
import { ColumnDef } from "@tanstack/react-table";
import SeverityBadge from "../shared/SeverityBadge";
import StatusBadge from "../shared/StatusBagde";
import { formatDate } from "@/lib/formatDate"

export const incidentColumns : ColumnDef<Incident>[] = [
  {
    accessorKey: "title",
    header: "INCIDENT NAME",
    cell: ({ row }) => (
      <div className="flex flex-col px-4 py-2 gap-1">
        <span className="font-bold text-base text-slate-900 dark:text-slate-200 ">
          {row.original.title}
        </span>
        <span className="font-semibold text-slate-900 dark:text-slate-200 ">
          {row.original.incidentCode}
        </span>
      </div>
    )
  },
  {
    accessorKey: "priority",
    header: "PRIORITY",
    cell: ({ row }) => <SeverityBadge level={row.original.priority} />,
    sortingFn: (rowA, rowB) => {
      const order = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      return order[rowA.original.priority] - order[rowB.original.priority];
    }
  },
  {
    accessorKey: "teamName",
    header: "TEAM",
    cell: ({ row }) => (
      <span className="font-semibold text-base text-slate-900 dark:text-slate-200">
        {row.original.team?.name ?? "Unassigned"}
      </span>
    )
  },
  {
    accessorKey: "status",
    header: "STATUS",
    cell: ({ row }) => <StatusBadge status={row.original.status} />
  },
  {
    accessorKey: "createdAt",
    header: "CREATED ON",
    cell: ({ row }) => ( 
      <span className="font-semibold text-base text-slate-900 dark:text-slate-200">
        {formatDate(row.original.createdAt)}
      </span>
      
    )
  },
];


export const collapsedIncidentColumns: ColumnDef<Incident>[] = [
  {
    accessorKey: "title",
    header: "INCIDENT",
    cell: ({ row }) => (
      <div className="flex flex-col px-4 py-2 ml-2 gap-0.5">
        <span className="font-bold text-base truncate text-slate-900 dark:text-slate-200 mb-2 line-clamp-1">
          {row.original.title}
        </span>
        <span className="font-semibold text-xs text-slate-900 dark:text-slate-200 ">
          {row.original.incidentCode}
        </span>
      </div>
    )
  },
  {
    accessorKey: "createdAt",
    header: "CREATED ON",
    cell: ({ row }) => (
      <span className="font-semibold text-slate-900 dark:text-slate-200 p-2 mr-4 whitespace-nowrap">
        {formatDate(row.original.createdAt)}
      </span>
    )
  }
]

export const mobileIncidentColumns: ColumnDef<Incident>[] = [
  {
    accessorKey: "title",
    header: "INCIDENT",
    cell: ({ row }) => (
      <div className="flex flex-col gap-1.5 px-3 py-2">
        <span className="font-bold text-sm text-slate-900 dark:text-slate-200 line-clamp-2">
          {row.original.title}
        </span>
        <div className="flex items-center gap-2">
          <SeverityBadge level={row.original.priority} />
          <span className="text-xs text-muted-foreground">
            {row.original.incidentCode}
          </span>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "STATUS",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  }
]