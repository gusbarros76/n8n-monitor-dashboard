'use client';

import { ExecutionStats } from '@/lib/supabase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

interface StatusChartProps {
  stats: ExecutionStats;
}

export default function StatusChart({ stats }: StatusChartProps) {
  const data = [
    {
      name: 'Success',
      count: stats.success,
      fill: '#10b981',
    },
    {
      name: 'Error',
      count: stats.error,
      fill: '#ef4444',
    },
    {
      name: 'Running',
      count: stats.running,
      fill: '#8b5cf6',
    },
    {
      name: 'Waiting',
      count: stats.waiting,
      fill: '#6b7280',
    },
  ];

  const total = stats.success + stats.error + stats.running + stats.waiting;

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-dark-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Activity className="w-5 h-5 text-primary-blue" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
          Execution Status (Last 24h)
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900">
          <div className="text-2xl font-bold text-status-success">{stats.success}</div>
          <div className="text-xs text-gray-600 dark:text-dark-muted mt-1">Success</div>
        </div>
        <div className="text-center p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-900">
          <div className="text-2xl font-bold text-status-error">{stats.error}</div>
          <div className="text-xs text-gray-600 dark:text-dark-muted mt-1">Error</div>
        </div>
        <div className="text-center p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-900">
          <div className="text-2xl font-bold text-status-running">{stats.running}</div>
          <div className="text-xs text-gray-600 dark:text-dark-muted mt-1">Running</div>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-950/20 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-status-inactive">{stats.waiting}</div>
          <div className="text-xs text-gray-600 dark:text-dark-muted mt-1">Waiting</div>
        </div>
      </div>

      {total > 0 ? (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
            <XAxis
              dataKey="name"
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#e2e8f0',
              }}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="text-center py-12 text-gray-500 dark:text-dark-muted">
          No execution data available
        </div>
      )}
    </div>
  );
}
