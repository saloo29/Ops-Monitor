"use client"

import PageWrapper from '../components/layout/PageWrapper'
import { useDashboardStats, useDashboardTrends } from '../hooks/useDashboardStats'
import { formatTTR } from '@/lib/formatTTR';
import { StatsCard } from '../components/dashboard/StatsCard'
import { SeverityDistribution } from '../components/dashboard/SeverityDistribution'
import TrendChart from '../components/dashboard/TrendChart';
import InvestigatingCard from '../components/dashboard/InvestigatingCard';
import { useIncident } from '../hooks/useIncident';
import Link from 'next/link';
import TeamIncidentItem from '../components/teams/TeamIncidentItem';
import { useState } from 'react';

const Dashboard = () => {
  const { data, error, isLoading} = useDashboardStats();

  const { data: trends } = useDashboardTrends(7)

  const { data: recent } = useIncident(1, 5);

  const [expandedIncidentId, setExpandedIncidentId] = useState<string | null>(null);

  if(isLoading) return <div>Loading...</div>

  if(error || !data) return <div>Failed to load stats...</div>

  const stats = data.data;
  
  console.log("here is stats", stats)
  return (
    <PageWrapper
      title='Systems Health'
      description='Real-time infrastructure and service operational overview.'
    >
      <div className='flex flex-col gap-8'>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
         <StatsCard label="Active Incidents" value={stats.active.value}
            hint={`${stats.active.olderThan7Days} older than 7 days`} hintClass="text-red-500" />
          <StatsCard label="Critical Severity" value={stats.critical.value}
            hint={`${stats.critical.unassigned} unassigned`} hintClass="text-red-500" />
          <StatsCard label="Avg TTR (30d)" value={formatTTR(stats.avgTTRMinutes)}
            hint="Mean time to resolve" />
          <StatsCard label="Resolved (24h)" value={stats.resolvedLast24h}
            hint="Incidents resolved today" hintClass="text-green-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          <div className="lg:col-span-2">
            {trends && <TrendChart data={trends.data} />}
          </div>

          <div className="flex flex-col gap-4">
            <SeverityDistribution bySeverity={stats.bySeverity} />
            <InvestigatingCard count={stats.investigating} />
          </div>

        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Top Priority Incidents</h2>
            <span className="text-xs font-semibold text-muted-foreground">Latest 5</span>
          </div>

          <div className="flex flex-col gap-3">
            {recent?.data.map(incident => (
              <TeamIncidentItem
                key={incident.incidentId}
                incident={incident}
                isExpanded = {expandedIncidentId === incident.incidentId}
                onToggle={() => 
                  setExpandedIncidentId(prev => 
                    prev === incident.incidentId ? null : incident.incidentId
                  )
                }
              />
            ))}
          </div>

          <Link
            href="/incidents"
            className="mt-4 block rounded-lg border border-dashed border-slate-300 dark:border-slate-700
              py-3 text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View all incidents →
          </Link>
        </section>
      </div>
    </PageWrapper>
  )
}

export default Dashboard;