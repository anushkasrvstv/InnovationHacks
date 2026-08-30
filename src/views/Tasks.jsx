import React, { useState, useMemo } from 'react';
import { ArrowUpDown, ListTodo, AlertCircle, RotateCcw } from 'lucide-react';
import { TaskCard } from '../components/Card';

// ─── Skeleton card for loading state ────────────────────────────────────────
function TaskCardSkeleton() {
  return (
    <div className="bg-bgpanel border border-borderdim rounded-md overflow-hidden animate-pulse">
      <div className="px-4 pt-3 pb-2.5 border-b border-borderdim flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded bg-bgactive skeleton-pulse" />
          <div className="h-3 w-16 bg-bgactive rounded skeleton-pulse" />
        </div>
        <div className="h-4 w-20 bg-bgactive rounded skeleton-pulse" />
      </div>
      <div className="px-4 py-3 space-y-1.5">
        <div className="h-3 w-full bg-bgactive rounded skeleton-pulse" />
        <div className="h-3 w-4/5 bg-bgactive rounded skeleton-pulse" />
      </div>
      <div className="px-4 pb-3 flex justify-between">
        <div className="h-4 w-14 bg-bgactive rounded skeleton-pulse" />
        <div className="h-4 w-20 bg-bgactive rounded skeleton-pulse" />
      </div>
    </div>
  );
}

export default function Tasks({
  searchQuery = '',
  selectedTaskId,
  setSelectedTaskId,
  tasks,
  toggleTaskStatus,
  setFocusTargetTaskId,
  demoState = 'normal',
}) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState('desc');

  const cardRefs = React.useRef({});

  // Auto-scroll selected card into view
  React.useEffect(() => {
    if (selectedTaskId) {
      const el = cardRefs.current[selectedTaskId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedTaskId]);

  // Filter
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        task.title.toLowerCase().includes(q) ||
        task.id.toLowerCase().includes(q) ||
        task.projectId.toLowerCase().includes(q) ||
        task.assignee.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'all' || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchQuery, statusFilter]);

  // Sort
  const sortedTasks = useMemo(() => {
    const priorityWeights = { critical: 4, high: 3, medium: 2, low: 1 };

    return [...filteredTasks].sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'id')       cmp = a.id.localeCompare(b.id);
      else if (sortBy === 'priority') cmp = (priorityWeights[a.priority] || 0) - (priorityWeights[b.priority] || 0);
      else if (sortBy === 'date')     cmp = a.dueDate.localeCompare(b.dueDate);
      else if (sortBy === 'project')  cmp = a.projectId.localeCompare(b.projectId);
      return sortOrder === 'asc' ? cmp : -cmp;
    });
  }, [filteredTasks, sortBy, sortOrder]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const filterChips = [
    { id: 'all',         label: 'all_tasks'    },
    { id: 'done',        label: '✓ done'        },
    { id: 'in-progress', label: '⚡ in-progress' },
    { id: 'review',      label: '⚑ review'      },
    { id: 'blocked',     label: '🛇 blocked'     },
  ];

  const sortButtons = [
    { field: 'id',       label: 'ID'       },
    { field: 'priority', label: 'Priority' },
    { field: 'project',  label: 'Project'  },
    { field: 'date',     label: 'Date'     },
  ];

  // ── Loading state ──────────────────────────────────────────────────────────
  if (demoState === 'loading') {
    return (
      <div className="space-y-5 select-none font-mono text-xs">
        <div className="flex flex-col gap-3 border-b border-borderdim pb-4">
          <div className="flex flex-wrap gap-2">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="h-7 w-20 bg-bgactive rounded skeleton-pulse animate-pulse" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[1,2,3,4,5,6].map(i => <TaskCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  // ── Error state ────────────────────────────────────────────────────────────
  if (demoState === 'error') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[420px] border border-status-blocked/30 rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <AlertCircle size={36} className="text-status-blocked mb-4" />
        <h3 className="text-sm font-bold text-status-blocked mb-1 uppercase tracking-wider">Task Index Unavailable</h3>
        <p className="text-xs text-textsecondary max-w-md mb-6 leading-relaxed">
          Cannot retrieve task log entries. The pulse-cli daemon is offline or the workspace index is corrupted.
        </p>
        <div className="flex items-center gap-2 px-4 py-2 bg-bgactive border border-borderbright text-textprimary rounded text-xs transition-colors">
          <RotateCcw size={12} />
          <span>[Retry Connection]</span>
        </div>
      </div>
    );
  }

  // ── Empty workspace state ──────────────────────────────────────────────────
  if (demoState === 'empty' || (demoState === 'normal' && tasks.length === 0)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[420px] border border-dashed border-borderbright rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <ListTodo size={36} className="text-accent mb-4" />
        <h3 className="text-sm font-bold text-textprimary mb-1 uppercase tracking-wider">No tasks in index</h3>
        <p className="text-xs text-textsecondary max-w-sm mb-6 leading-relaxed">
          No task entries found in the current workspace manifest. Create tasks in your project or switch to an active workspace.
        </p>
        <div className="font-mono text-[10px] text-textdim border border-borderdim rounded px-3 py-2 bg-bgbase">
          $ pulse tasks --create "My first task"
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 select-none font-mono text-xs">

      {/* Filter chips, sort controls & counter */}
      <div className="flex flex-col gap-3 border-b border-borderdim pb-4">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

          {/* Status filter chips */}
          <div className="flex flex-wrap gap-2">
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                onClick={() => setStatusFilter(chip.id)}
                className={`px-2.5 py-1 border rounded text-[10px] uppercase tracking-wider font-semibold transition-colors duration-150 ${
                  statusFilter === chip.id
                    ? 'border-accent bg-accent/10 text-accent font-bold'
                    : 'border-borderdim hover:border-borderbright text-textsecondary hover:text-textprimary bg-bgpanel'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Counter */}
          <div className="text-[10px] text-textdim uppercase tracking-wider shrink-0">
            Query returned:{' '}
            <span className="text-textprimary font-bold">{sortedTasks.length}</span> task entries
          </div>

        </div>

        {/* Sort controls */}
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-textdim uppercase tracking-wider shrink-0">Sort by:</span>
          {sortButtons.map(({ field, label }) => (
            <button
              key={field}
              onClick={() => handleSort(field)}
              className={`flex items-center gap-1 px-2 py-0.5 border rounded text-[9px] uppercase tracking-wider transition-colors ${
                sortBy === field
                  ? 'border-accent bg-accent/10 text-accent font-bold'
                  : 'border-borderdim text-textdim hover:text-textprimary hover:border-borderbright bg-bgpanel'
              }`}
            >
              {label}
              <ArrowUpDown size={8} />
              {sortBy === field && (
                <span className="text-[8px]">{sortOrder === 'asc' ? '↑' : '↓'}</span>
              )}
            </button>
          ))}
        </div>

      </div>

      {/* Empty state */}
      {sortedTasks.length === 0 ? (
        <div className="bg-bgpanel border border-dashed border-borderdim rounded-md p-10 text-center text-textdim">
          <ListTodo size={24} className="text-textdim mx-auto mb-3 opacity-50" />
          <p>[No task records matched active workspace query]</p>
          <button
            onClick={() => setStatusFilter('all')}
            className="mt-3 text-accent hover:underline text-[10px] font-mono"
          >
            Clear filters
          </button>
        </div>
      ) : (
        /* Responsive card grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sortedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              selected={selectedTaskId === task.id}
              cardRef={(el) => (cardRefs.current[task.id] = el)}
              onClick={() => {
                if (setSelectedTaskId) setSelectedTaskId(task.id);
                if (setFocusTargetTaskId) setFocusTargetTaskId(task.id);
              }}
              onStatusClick={() => {
                if (toggleTaskStatus) toggleTaskStatus(task.id);
              }}
            />
          ))}
        </div>
      )}

      {/* Helper legend */}
      <div className="p-3 bg-bgpanel border border-borderdim rounded-md text-textdim text-[10px] space-y-1.5 leading-relaxed">
        <p className="font-bold text-textsecondary uppercase tracking-wider text-[9px] border-b border-borderdim pb-1 mb-1.5">
          interactive console guides
        </p>
        <p>&gt; Click the status icon on any card to cycle its state (Done → In Progress → Review → Blocked → Done).</p>
        <p>&gt; Use the sort buttons above to order cards by ID, Priority, Project, or Target date.</p>
      </div>

    </div>
  );
}
