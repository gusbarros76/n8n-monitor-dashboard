'use client';

import { Workflow } from '@/lib/supabase';
import { Workflow as WorkflowIcon, Circle, Tag } from 'lucide-react';
import clsx from 'clsx';

interface WorkflowListProps {
  workflows: Workflow[];
}

export default function WorkflowList({ workflows }: WorkflowListProps) {
  const activeWorkflows = workflows.filter((w) => w.active);
  const inactiveWorkflows = workflows.filter((w) => !w.active);

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg border border-gray-200 dark:border-dark-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <WorkflowIcon className="w-5 h-5 text-primary-blue" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
            Workflows
          </h2>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="bg-status-success/20 text-status-success px-2 py-1 rounded-full font-medium">
            {activeWorkflows.length} active
          </span>
          <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full font-medium">
            {inactiveWorkflows.length} inactive
          </span>
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-hide">
        {workflows.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-dark-muted">
            No workflows found
          </div>
        ) : (
          workflows.map((workflow) => (
            <div
              key={workflow.id}
              className={clsx(
                'p-4 rounded-lg border transition-colors hover:bg-gray-50 dark:hover:bg-slate-700',
                workflow.active
                  ? 'border-status-success/30 bg-green-50/50 dark:bg-green-950/10'
                  : 'border-gray-200 dark:border-dark-border bg-gray-50/50 dark:bg-dark-bg/50'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Circle
                      className={clsx(
                        'w-3 h-3 flex-shrink-0',
                        workflow.active
                          ? 'fill-status-success text-status-success'
                          : 'fill-status-inactive text-status-inactive'
                      )}
                    />
                    <h3 className="font-medium text-gray-900 dark:text-dark-text truncate">
                      {workflow.name}
                    </h3>
                  </div>
                  {workflow.tags && workflow.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {workflow.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 text-xs bg-primary-blue/10 text-primary-blue px-2 py-0.5 rounded-full"
                        >
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-gray-500 dark:text-dark-muted mt-2">
                    Updated {new Date(workflow.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={clsx(
                    'text-xs font-medium px-2 py-1 rounded-full flex-shrink-0',
                    workflow.active
                      ? 'bg-status-success/20 text-status-success'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  )}
                >
                  {workflow.active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
