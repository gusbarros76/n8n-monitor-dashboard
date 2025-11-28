import { createClient } from '@supabase/supabase-js';

// Types for N8N monitoring data
export interface Workflow {
  id: string;
  name: string;
  active: boolean;
  tags?: string[];
  created_at: string;
  updated_at: string;
}

export interface Execution {
  id: string;
  workflow_id: string;
  execution_id: string;
  workflow_name?: string;
  status: 'success' | 'error' | 'running' | 'waiting';
  finished_at: string;
  created_at: string;
  mode?: 'manual' | 'trigger' | 'webhook';
  error_message?: string;
}

export interface Alert {
  id: string;
  workflow_id: string;
  workflow_name: string;
  execution_id: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  error_details?: string;
  acknowledged: boolean;
  created_at: string;
}

export interface ExecutionStats {
  success: number;
  error: number;
  running: number;
  waiting: number;
}

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Fetch all workflows
export async function getWorkflows(): Promise<Workflow[]> {
  try {
    const { data, error } = await supabase
      .from('workflows')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error fetching workflows:', error);
      throw error;
    }

    console.log(`Fetched ${data?.length || 0} workflows from Supabase`);
    return data || [];
  } catch (error) {
    console.error('Error fetching workflows:', error);
    return [];
  }
}

// Fetch recent executions
export async function getExecutions(limit: number = 150): Promise<Execution[]> {
  try {
    const { data, error } = await supabase
      .from('executions')
      .select(`
        *,
        workflows (
          name
        )
      `)
      .order('finished_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching executions:', error);
      throw error;
    }

    // Transform the data to flatten the workflow name
    const executions = data?.map((execution: any) => ({
      ...execution,
      workflow_name: execution.workflows?.name || 'Unknown Workflow',
      workflows: undefined, // Remove the nested object
    })) || [];

    console.log(`Fetched ${executions.length} executions from Supabase`);
    if (executions.length > 0) {
      console.log('Sample execution:', executions[0]);
    }

    return executions;
  } catch (error) {
    console.error('Error fetching executions:', error);
    return [];
  }
}

// Fetch alerts
export async function getAlerts(acknowledged: boolean = false): Promise<Alert[]> {
  try {
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .eq('acknowledged', acknowledged)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching alerts:', error);
      throw error;
    }

    console.log(`Fetched ${data?.length || 0} alerts from Supabase (acknowledged: ${acknowledged})`);
    return data || [];
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return [];
  }
}

// Acknowledge an alert
export async function acknowledgeAlert(alertId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('alerts')
      .update({ acknowledged: true })
      .eq('id', alertId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error acknowledging alert:', error);
    return false;
  }
}

// Get execution statistics
export async function getExecutionStats(hours: number = 24): Promise<ExecutionStats> {
  try {
    const cutoffDate = new Date();
    cutoffDate.setHours(cutoffDate.getHours() - hours);

    const { data, error } = await supabase
      .from('executions')
      .select('status')
      .gte('finished_at', cutoffDate.toISOString());

    if (error) {
      console.error('Error fetching execution stats:', error);
      throw error;
    }

    const stats: ExecutionStats = {
      success: 0,
      error: 0,
      running: 0,
      waiting: 0,
    };

    data?.forEach((execution) => {
      if (execution.status in stats) {
        stats[execution.status as keyof ExecutionStats]++;
      }
    });

    console.log(`Calculated execution stats for last ${hours} hours:`, stats);
    console.log(`Total executions counted: ${data?.length || 0}`);
    return stats;
  } catch (error) {
    console.error('Error fetching execution stats:', error);
    return { success: 0, error: 0, running: 0, waiting: 0 };
  }
}

// Subscribe to real-time updates for executions
export function subscribeToExecutions(callback: (payload: any) => void) {
  return supabase
    .channel('executions')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'executions' },
      callback
    )
    .subscribe();
}

// Subscribe to real-time updates for alerts
export function subscribeToAlerts(callback: (payload: any) => void) {
  return supabase
    .channel('alerts')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'alerts' },
      callback
    )
    .subscribe();
}

// Subscribe to real-time updates for workflows
export function subscribeToWorkflows(callback: (payload: any) => void) {
  return supabase
    .channel('workflows')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'workflows' },
      callback
    )
    .subscribe();
}
