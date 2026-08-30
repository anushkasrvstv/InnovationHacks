import React, { useState, useMemo } from 'react';
import { FolderOpen, AlertCircle, RotateCcw } from 'lucide-react';
import { ProjectCard } from '../components/Card';

// ─── Skeleton card for loading state ────────────────────────────────────────
function ProjectCardSkeleton() {
  return (
    <div className="bg-bgpanel border border-borderdim rounded-md p-0 overflow-hidden animate-pulse">
      {/* header */}
      <div className="px-4 pt-4 pb-3 border-b border-borderdim space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="h-4 w-32 bg-bgactive rounded skeleton-pulse" />
          <div className="h-4 w-16 bg-bgactive rounded skeleton-pulse" />
        </div>
        <div className="h-3 w-24 bg-bgactive rounded skeleton-pulse" />
      </div>
      {/* body */}
      <div className="px-4 py-3 space-y-3">
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <div className="h-3 w-28 bg-bgactive rounded skeleton-pulse" />
            <div className="h-3 w-8 bg-bgactive rounded skeleton-pulse" />
          </div>
          <div className="h-1.5 w-full bg-bgactive rounded skeleton-pulse" />
        </div>
        <div className="flex gap-1">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-4 w-12 bg-bgactive rounded skeleton-pulse" />
          ))}
        </div>
      </div>
      {/* footer */}
      <div className="px-4 pb-3 flex justify-between">
        <div className="flex -space-x-1.5">
          <div className="h-5 w-5 rounded bg-bgactive skeleton-pulse" />
          <div className="h-5 w-5 rounded bg-bgactive skeleton-pulse" />
        </div>
        <div className="h-3 w-20 bg-bgactive rounded skeleton-pulse" />
      </div>
    </div>
  );
}

export default function Projects({ searchQuery = '', onSelectProject, projects, demoState = 'normal' }) {
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter projects based on search string and selected status chip
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.stack.some((tech) => tech.toLowerCase().includes(q)) ||
        project.branch.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'all' || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [projects, searchQuery, statusFilter]);

  const filterChips = [
    { id: 'all',         label: 'all_repos'    },
    { id: 'done',        label: '✓ done'        },
    { id: 'in-progress', label: '⚡ in-progress' },
    { id: 'review',      label: '⚑ review'      },
    { id: 'blocked',     label: '🛇 blocked'     },
  ];

  // ── Loading state ────────────────────────────────────────────────────────
  if (demoState === 'loading') {
    return (
      <div className="space-y-5 select-none">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderdim pb-4">
          <div className="flex flex-wrap gap-2">
            {filterChips.map((chip) => (
              <div key={chip.id} className="h-7 w-20 bg-bgactive rounded skeleton-pulse animate-pulse" />
            ))}
          </div>
          <div className="h-3 w-40 bg-bgactive rounded skeleton-pulse animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5].map(i => <ProjectCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  // ── Error state ──────────────────────────────────────────────────────────
  if (demoState === 'error') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[420px] border border-status-blocked/30 rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <AlertCircle size={36} className="text-status-blocked mb-4" />
        <h3 className="text-sm font-bold text-status-blocked mb-1 uppercase tracking-wider">Index Unavailable</h3>
        <p className="text-xs text-textsecondary max-w-md mb-6 leading-relaxed">
          Cannot retrieve project repository index. The pulse-cli daemon is offline or unreachable.
        </p>
        <div className="flex items-center gap-2 px-4 py-2 bg-bgactive border border-borderbright hover:border-accent text-textprimary rounded text-xs font-mono transition-colors">
          <RotateCcw size={12} />
          <span>[Retry Connection]</span>
        </div>
      </div>
    );
  }

  // ── Empty workspace state ────────────────────────────────────────────────
  if (demoState === 'empty' || (demoState === 'normal' && projects.length === 0)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[420px] border border-dashed border-borderbright rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <FolderOpen size={36} className="text-accent mb-4" />
        <h3 className="text-sm font-bold text-textprimary mb-1 uppercase tracking-wider">No repositories indexed</h3>
        <p className="text-xs text-textsecondary max-w-sm mb-6 leading-relaxed">
          No project repositories found in the current workspace. Initialize a git repository or switch to a populated workspace index.
        </p>
        <div className="font-mono text-[10px] text-textdim border border-borderdim rounded px-3 py-2 bg-bgbase">
          $ pulse init --workspace ./my-project
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 select-none">

      {/* Filter chips & counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderdim pb-4">

        <div className="flex flex-wrap gap-2">
          {filterChips.map((chip) => (
            <button
              key={chip.id}
              onClick={() => setStatusFilter(chip.id)}
              className={`px-2.5 py-1 border rounded text-[10px] font-mono transition-colors duration-150 uppercase tracking-wider font-semibold ${
                statusFilter === chip.id
                  ? 'border-accent bg-accent/10 text-accent font-bold'
                  : 'border-borderdim hover:border-borderbright text-textsecondary hover:text-textprimary bg-bgpanel'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="font-mono text-[10px] text-textdim uppercase tracking-wider">
          Query returned:{' '}
          <span className="text-textprimary font-bold">{filteredProjects.length}</span> project records
        </div>

      </div>

      {/* Empty filter result state */}
      {filteredProjects.length === 0 ? (
        <div className="bg-bgpanel border border-dashed border-borderdim rounded-md p-10 text-center font-mono text-xs text-textdim">
          <FolderOpen size={24} className="text-textdim mx-auto mb-3 opacity-50" />
          <p>[No project files matched active filter queries]</p>
          <button
            onClick={() => setStatusFilter('all')}
            className="mt-3 text-accent hover:underline text-[10px]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        /* Responsive card grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => onSelectProject(project.id)}
            />
          ))}
        </div>
      )}

    </div>
  );
}
