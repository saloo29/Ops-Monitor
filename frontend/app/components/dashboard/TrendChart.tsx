'use client'
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from 'recharts';
import { DashboardTrendPoint } from '@/app/types/types';

const formatDay = (day: string) =>
  new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

const TrendChart = ({ data }: { data: DashboardTrendPoint[] }) => (
  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-card p-6">
    <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-5">
      Opened vs Resolved (7d)
    </h3>

    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="day" tickFormatter={formatDay} fontSize={11} />
          <YAxis allowDecimals={false} fontSize={11} />
          <Tooltip labelFormatter={(label) => 
            typeof label === 'string' ? formatDay(label) : ''
          } />
          <Legend />
          <Line type="monotone" dataKey="opened" stroke="#ef4444" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default TrendChart;