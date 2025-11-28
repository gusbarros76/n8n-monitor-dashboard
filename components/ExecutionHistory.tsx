'use client';

import { Execution } from '@/lib/supabase';
import { Clock, CheckCircle2, XCircle, Loader2, Pause } from 'lucide-react';
import { useEffect, useState } from 'react';
import clsx from 'clsx';

interface ExecutionHistoryProps {
  executions: Execution[];
}

export default function ExecutionHistory({ executions }: ExecutionHistoryProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  const getStatusIcon = (status: Execution['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-status-success" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-status-error" />;
      case 'running':
        return <Loader2 className="w-4 h-4 text-status-running animate-spin" />;
      case 'waiting':
        return <Pause className="w-4 h-4 text-status-inactive" />;
    }
  };

  const getStatusColor = (status: Execution['status']) => {
    switch (status) {
      case 'success':
        return 'bg-status-success/20 text-status-success';
      case 'error':
        return 'bg-status-error/20 text-status-error';
      case 'running':
        return 'bg-status-running/20 text-status-running';
      case 'waiting':
        return 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  const getModeIcon = (mode?: Execution['mode']) => {
    if (!mode) return '⚙️';
    switch (mode) {
      case 'manual':
        return '👤';
      case 'trigger':
        return '⚡';
      case 'webhook':
        return '🔗';
      default:
        return '⚙️';
    }
  };

  const formatRelativeTime = (timestamp: string) => {
    const now = new Date().getTime();
    const past = new Date(timestamp).getTime();
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-dark-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-5 h-5 text-primary-blue" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
          Recent Executions
        </h2>
        <span className="ml-auto text-xs text-gray-500 dark:text-dark-muted">
          Last {executions.length} executions
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-dark-border">
              <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-dark-text">
                Workflow
              </th>
              <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-dark-text">
                Status
              </th>
              <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-dark-text">
                Execution ID
              </th>
              <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-dark-text">
                Finished
              </th>
              <th className="text-left py-3 px-2 font-medium text-gray-700 dark:text-dark-text">
                Time
              </th>
            </tr>
          </thead>
          <tbody>
            {executions.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-gray-500 dark:text-dark-muted">
                  No executions found
                </td>
              </tr>
            ) : (
              executions.map((execution) => (
                <tr
                  key={execution.id}
                  className="border-b border-gray-100 dark:border-dark-border/50 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-3 px-2">
                    <div className="font-medium text-gray-900 dark:text-dark-text">
                      {execution.workflow_name || 'Unknown Workflow'}
                    </div>
                    {execution.error_message && (
                      <div className="text-xs text-status-error mt-1 truncate max-w-xs">
                        {execution.error_message}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(execution.status)}
                      <span
                        className={clsx(
                          'text-xs font-medium px-2 py-1 rounded-full',
                          getStatusColor(execution.status)
                        )}
                      >
                        {execution.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-xs font-mono text-gray-600 dark:text-dark-muted">
                      {execution.execution_id.substring(0, 8)}...
                    </span>
                  </td>
                  <td className="py-3 px-2 text-gray-700 dark:text-dark-muted">
                    {isMounted ? new Date(execution.finished_at).toLocaleString() : '-'}
                  </td>
                  <td className="py-3 px-2 text-gray-700 dark:text-dark-muted">
                    {isMounted ? formatRelativeTime(execution.finished_at) : '-'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
