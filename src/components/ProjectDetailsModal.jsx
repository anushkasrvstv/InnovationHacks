import React, { useEffect, useRef } from 'react';
import { X, GitBranch, Calendar, PlayCircle, Shield, CheckCircle, Flame, Clock } from 'lucide-react';

export default function ProjectDetailsModal({ project, onClose, tasks }) {
  const panelRef = useRef(null);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  // Filter tasks for this project
  const projectTasks = tasks.filter(task => task.projectId === project.id);

  // Help calculate status colors
  const getStatusDetails = (status) => {
    switch (status) {
      case 'done':
        return { label: 'Done', color: 'text-status-done bg-status-done/10 border-status-done/20' };
      case 'in-progress':
        return { label: 'In Progress', color: 'text-status-progress bg-status-progress/10 border-status-progress/20' };
      case 'review':
        return { label: 'In Review', color: 'text-status-review bg-status-review/10 border-status-review/20' };
      case 'blocked':
        return { label: 'Blocked', color: 'text-status-blocked bg-status-blocked/10 border-status-blocked/20' };
      default:
        return { label: 'Unknown', color: 'text-textdim bg-bgactive border-borderdim' };
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'text-status-blocked';
      case 'high': return 'text-status-review';
      case 'medium': return 'text-status-progress';
      default: return 'text-textdim';
    }
  };

  const statusInfo = getStatusDetails(project.status);

  return (
    <div className="fixed inset-0 z-50 flex justify-end select-none">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-bgbase/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Detail Slide-over Panel */}
      <div 
        ref={panelRef}
        className="relative w-full max-w-md bg-bgpanel border-l border-borderdim h-full flex flex-col shadow-2xl transition-transform duration-300 transform translate-x-0"
        role="dialog"
        aria-modal="true"
        aria-label={`Project details for ${project.name}`}
      >
        {/* Editor Tab Style Header */}
        <div className="h-12 border-b border-borderdim px-4 flex items-center justify-between bg-bgsurface">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <GitBranch size={12} className="text-accent" />
            <span className="text-textsecondary">{project.name}</span>
            <span className="text-textdim">/</span>
            <span className="text-textdim font-bold">manifest.json</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-bgactive/60 rounded text-textsecondary hover:text-textprimary transition-all"
            aria-label="Close project panel"
          >
            <X size={14} />
          </button>
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Title & Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-mono text-xl font-bold tracking-tight text-textprimary truncate">
                {project.name}
              </h2>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono border uppercase tracking-wider font-bold shrink-0 ${statusInfo.color}`}>
                {statusInfo.label}
              </span>
            </div>
            <p className="text-xs text-textsecondary leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Repo metadata */}
          <div className="bg-bgbase border border-borderdim rounded p-3 font-mono text-[11px] space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-textdim">Active Branch:</span>
              <span className="text-status-progress font-bold flex items-center gap-1">
                <GitBranch size={10} /> {project.branch}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-textdim">Source Changes:</span>
              <span className="text-status-done font-bold">{project.activity}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-textdim">Delivery Target:</span>
              <span className="text-textprimary font-bold flex items-center gap-1">
                <Calendar size={10} className="text-accent" /> {project.dueDate}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-[10px] text-textsecondary">
              <span>Sprint Progress</span>
              <span className="font-bold text-textprimary">{project.progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-bgbase border border-borderdim rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent transition-all duration-500 rounded-full"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          {/* Tech Stack tags */}
          <div className="space-y-2">
            <h3 className="font-mono text-[10px] text-textdim uppercase font-bold tracking-wider">Tech Stack</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span 
                  key={tech} 
                  className="px-2 py-0.5 bg-bgactive border border-borderbright rounded font-mono text-[10px] text-textsecondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Task Log (Associated tasks) */}
          <div className="space-y-3">
            <h3 className="font-mono text-[10px] text-textdim uppercase font-bold tracking-wider">Related Task Logs</h3>
            <div className="space-y-1.5">
              {projectTasks.length === 0 ? (
                <div className="text-center py-4 border border-dashed border-borderdim rounded font-mono text-[10px] text-textdim">
                  No active tasks associated.
                </div>
              ) : (
                projectTasks.map((task) => (
                  <div 
                    key={task.id} 
                    className="flex items-start justify-between gap-3 p-2 bg-bgactive/40 border border-borderdim rounded hover:border-borderbright transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[10px]">
                        <span className="text-accent font-bold">[{task.id}]</span>
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          task.status === 'done' ? 'bg-status-done' : 
                          task.status === 'in-progress' ? 'bg-status-progress' : 
                          task.status === 'review' ? 'bg-status-review' : 'bg-status-blocked'
                        }`} />
                        <span className="text-textdim uppercase text-[9px]">{task.status}</span>
                      </div>
                      <p className="text-[11px] text-textprimary leading-normal truncate" title={task.title}>
                        {task.title}
                      </p>
                    </div>
                    
                    <div className="text-right shrink-0 flex flex-col items-end">
                      <span className={`font-mono text-[9px] font-bold uppercase ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className="text-[9px] text-textdim font-mono block mt-1">
                        @{task.assignee}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-borderdim bg-bgsurface flex justify-end gap-2 shrink-0">
          <button 
            onClick={onClose}
            className="px-3 py-1.5 border border-borderbright hover:border-accent hover:bg-bgactive font-mono text-xs text-textsecondary hover:text-textprimary rounded transition-colors"
          >
            [Close Panel]
          </button>
        </div>
      </div>
    </div>
  );
}
