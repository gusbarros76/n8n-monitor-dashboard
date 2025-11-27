'use client';

import { Alert } from '@/lib/supabase';
import { AlertTriangle } from 'lucide-react';
import AlertCard from './AlertCard';

interface AlertsPanelProps {
  alerts: Alert[];
  onAcknowledge?: (id: string) => void;
}

export default function AlertsPanel({ alerts, onAcknowledge }: AlertsPanelProps) {
  const unacknowledgedAlerts = alerts.filter((alert) => !alert.acknowledged);

  if (unacknowledgedAlerts.length === 0) {
    return (
      <div className="bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-dark-border p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-status-success" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
            Active Alerts
          </h2>
          <span className="ml-auto bg-status-success/20 text-status-success px-2 py-1 rounded-full text-xs font-medium">
            No alerts
          </span>
        </div>
        <p className="text-sm text-gray-600 dark:text-dark-muted text-center py-8">
          All systems operational. No active alerts at this time.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-dark-border p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-status-error" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
          Active Alerts
        </h2>
        <span className="ml-auto bg-status-error/20 text-status-error px-2 py-1 rounded-full text-xs font-medium">
          {unacknowledgedAlerts.length} active
        </span>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-hide">
        {unacknowledgedAlerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} onAcknowledge={onAcknowledge} />
        ))}
      </div>
    </div>
  );
}
