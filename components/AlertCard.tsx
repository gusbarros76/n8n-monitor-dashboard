'use client';

import { Alert, acknowledgeAlert } from '@/lib/supabase';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

interface AlertCardProps {
  alert: Alert;
  onAcknowledge?: (id: string) => void;
}

export default function AlertCard({ alert, onAcknowledge }: AlertCardProps) {
  const [isAcknowledging, setIsAcknowledging] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleAcknowledge = async () => {
    setIsAcknowledging(true);
    const success = await acknowledgeAlert(alert.id);
    if (success && onAcknowledge) {
      onAcknowledge(alert.id);
    }
    setIsAcknowledging(false);
  };

  const getSeverityIcon = () => {
    switch (alert.severity) {
      case 'error':
        return <AlertCircle className="w-5 h-5 text-status-error" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-status-warning" />;
      case 'info':
        return <Info className="w-5 h-5 text-primary-blue" />;
    }
  };

  const getSeverityStyles = () => {
    switch (alert.severity) {
      case 'error':
        return 'border-status-error bg-red-50 dark:bg-red-950/20';
      case 'warning':
        return 'border-status-warning bg-yellow-50 dark:bg-yellow-950/20';
      case 'info':
        return 'border-primary-blue bg-blue-50 dark:bg-blue-950/20';
    }
  };

  return (
    <div
      className={clsx(
        'p-4 rounded-lg border-l-4 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border',
        getSeverityStyles()
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{getSeverityIcon()}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 dark:text-dark-text">
                {alert.workflow_name}
              </h4>
              <p className="text-sm text-gray-700 dark:text-dark-muted mt-1">
                {alert.message}
              </p>
              {alert.error_details && (
                <pre className="mt-2 text-xs bg-gray-100 dark:bg-dark-bg p-2 rounded overflow-x-auto text-gray-800 dark:text-dark-text">
                  {alert.error_details}
                </pre>
              )}
              {isMounted && (
                <p className="text-xs text-gray-500 dark:text-dark-muted mt-2">
                  {new Date(alert.created_at).toLocaleString()}
                </p>
              )}
            </div>
            {!alert.acknowledged && (
              <button
                onClick={handleAcknowledge}
                disabled={isAcknowledging}
                className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-white bg-primary-blue hover:bg-primary-blueHover rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle className="w-4 h-4" />
                {isAcknowledging ? 'Acknowledging...' : 'Acknowledge'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
