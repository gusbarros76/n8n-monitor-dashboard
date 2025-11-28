'use client';

import { useEffect, useState } from 'react';
import DashboardHeader from '@/components/DashboardHeader';
import WorkflowList from '@/components/WorkflowList';
import ExecutionHistory from '@/components/ExecutionHistory';
import AlertsPanel from '@/components/AlertsPanel';
import StatusChart from '@/components/StatusChart';
import {
  getWorkflows,
  getExecutions,
  getAlerts,
  getExecutionStats,
  Workflow,
  Execution,
  Alert,
  ExecutionStats,
  subscribeToExecutions,
  subscribeToAlerts,
  subscribeToWorkflows,
} from '@/lib/supabase';

export default function Dashboard() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [executions, setExecutions] = useState<Execution[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [stats, setStats] = useState<ExecutionStats>({
    success: 0,
    error: 0,
    running: 0,
    waiting: 0,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchAllData = async () => {
    setIsRefreshing(true);
    console.log('Fetching dashboard data...');
    try {
      const [workflowsData, executionsData, alertsData, statsData] = await Promise.all([
        getWorkflows(),
        getExecutions(150),
        getAlerts(false),
        getExecutionStats(24),
      ]);

      console.log('Data fetched:', {
        workflows: workflowsData.length,
        executions: executionsData.length,
        alerts: alertsData.length,
        stats: statsData,
      });

      setWorkflows(workflowsData);
      setExecutions(executionsData);
      setAlerts(alertsData);
      setStats(statsData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    // Initial data fetch
    fetchAllData();

    // Set up auto-refresh every 30 seconds
    const refreshInterval = setInterval(fetchAllData, 30000);

    // Set up real-time subscriptions
    const executionsSubscription = subscribeToExecutions((payload) => {
      console.log('Execution update:', payload);
      fetchAllData();
    });

    const alertsSubscription = subscribeToAlerts((payload) => {
      console.log('Alert update:', payload);
      fetchAllData();
    });

    const workflowsSubscription = subscribeToWorkflows((payload) => {
      console.log('Workflow update:', payload);
      fetchAllData();
    });

    // Cleanup
    return () => {
      clearInterval(refreshInterval);
      executionsSubscription.unsubscribe();
      alertsSubscription.unsubscribe();
      workflowsSubscription.unsubscribe();
    };
  }, []);

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <DashboardHeader
          onRefresh={fetchAllData}
          isRefreshing={isRefreshing}
          lastUpdated={lastUpdated}
        />

        {/* Alerts Section - Prominently displayed at top */}
        <AlertsPanel alerts={alerts} onAcknowledge={handleAcknowledgeAlert} />

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Workflows */}
          <div className="lg:col-span-1">
            <WorkflowList workflows={workflows} />
          </div>

          {/* Right Column - Charts and Stats */}
          <div className="lg:col-span-2 space-y-6">
            <StatusChart stats={stats} />
            <ExecutionHistory executions={executions} />
          </div>
        </div>
      </div>
    </div>
  );
}
