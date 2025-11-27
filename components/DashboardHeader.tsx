'use client';

import { LayoutDashboard, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

interface DashboardHeaderProps {
  onRefresh?: () => void;
  isRefreshing?: boolean;
  lastUpdated?: Date;
}

export default function DashboardHeader({
  onRefresh,
  isRefreshing = false,
  lastUpdated,
}: DashboardHeaderProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-dark-border p-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-blue/10 rounded-lg">
            <LayoutDashboard className="w-6 h-6 text-primary-blue" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-dark-text">
              N8N Monitor Dashboard
            </h1>
            <p className="text-sm text-gray-600 dark:text-dark-muted mt-1">
              Real-time workflow monitoring and execution tracking
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lastUpdated && isMounted && (
            <span className="text-sm text-gray-600 dark:text-dark-muted">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 bg-primary-blue hover:bg-primary-blueHover text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Refresh data"
          >
            <RefreshCw
              className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`}
            />
            <span className="hidden sm:inline">
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
