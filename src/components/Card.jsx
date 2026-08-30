/**
 * Card.jsx — Shared card visual system for Pulse.dev
 *
 * Exports:
 *   Card        — base container shell (border, radius, shadow, bg, hover)
 *   Badge       — unified status/priority badge with variant-based colors
 *   Avatar      — single assignee avatar chip
 *   ProjectCard — full project card built on Card + Badge + Avatar
 *   TaskCard    — full task card built on Card + Badge + Avatar
 */

import React from 'react';
import { GitBranch, Calendar, CheckCircle2, Circle, HelpCircle, AlertCircle, Hash, User } from 'lucide-react';

// ─── Base Card Shell ──────────────────────────────────────────────────────────

export function Card({ children, className = '', onClick, selected = false, cardRef }) {
  const base =
    'relative bg-bgpanel border rounded-md transition-all duration-150 font-mono overflow-hidden';
  const border = selected
    ? 'border-accent shadow-[0_0_0_1px_hsl(var(--accent)/0.5)] bg-accent/5'
    : 'border-borderdim hover:border-borderbright hover:shadow-[0_2px_12px_hsl(220_13%_4%/0.5)]';
  const cursor = onClick ? 'cursor-pointer' : '';

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      className={`${base} ${border} ${cursor} ${className}`}
    >
      {selected && (
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent rounded-l-md" />
      )}
      {children}
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────

const BADGE_VARIANTS = {
  // Status
  done:          'text-status-done border-status-done/25 bg-status-done/10',
  'in-progress': 'text-status-progress border-status-progress/25 bg-status-progress/10',
  review:        'text-status-review border-status-review/25 bg-status-review/10',
  blocked:       'text-status-blocked border-status-blocked/25 bg-status-blocked/10',
  // Priority
  critical:      'text-status-blocked border-status-blocked/25 bg-status-blocked/10',
  high:          'text-status-review border-status-review/25 bg-status-review/10',
  medium:        'text-status-progress border-status-progress/25 bg-status-progress/10',
  low:           'text-textdim border-borderdim bg-bgactive/40',
};

export function Badge({ variant, label, className = '' }) {
  const colors = BADGE_VARIANTS[variant] ?? 'text-textdim border-borderdim bg-bgactive/40';
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 border text-[9px] font-bold rounded uppercase tracking-wider whitespace-nowrap ${colors} ${className}`}
    >
      {label ?? variant}
    </span>
  );
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

const AVATAR_COLORS = {
  Alice:   'bg-[#c87a53] text-bgbase',
  Bob:     'bg-emerald-600 text-textprimary',
  Charlie: 'bg-blue-600 text-textprimary',
  Dave:    'bg-purple-600 text-textprimary',
};

export function Avatar({ name, size = 'sm' }) {
  const color = AVATAR_COLORS[name] ?? 'bg-bgactive text-textsecondary';
  const dim = size === 'sm' ? 'h-5 w-5 text-[9px]' : 'h-6 w-6 text-[10px]';
  return (
    <div
      className={`inline-flex items-center justify-center rounded ring-1 ring-bgpanel font-bold shrink-0 ${color} ${dim}`}
      title={name}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}

// ─── Status Icon (Tasks) ──────────────────────────────────────────────────────

function StatusIcon({ status }) {
  switch (status) {
    case 'done':        return <CheckCircle2 size={13} className="text-status-done" />;
    case 'in-progress': return <Circle size={13} className="text-status-progress animate-pulse" />;
    case 'review':      return <HelpCircle size={13} className="text-status-review" />;
    case 'blocked':     return <AlertCircle size={13} className="text-status-blocked" />;
    default:            return <Circle size={13} className="text-textdim" />;
  }
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressBar({ value }) {
  return (
    <div className="w-full h-1.5 bg-bgbase border border-borderdim rounded-sm overflow-hidden flex">
      <div
        className="h-full bg-status-done transition-all duration-300 rounded-sm"
        style={{ width: `${value}%` }}
      />
      <div
        className="h-full bg-bgactive/40"
        style={{ width: `${100 - value}%` }}
      />
    </div>
  );
}

// ─── ProjectCard ──────────────────────────────────────────────────────────────

export function ProjectCard({ project, onClick }) {
  return (
    <Card onClick={onClick} className="p-0 group">
      {/* Card Header */}
      <div className="px-4 pt-4 pb-3 border-b border-borderdim space-y-2">
        <div className="flex items-start justify-between gap-2">
          {/* Repo name */}
          <span className="text-sm font-bold text-textprimary group-hover:text-accent transition-colors leading-tight truncate">
            {project.name}
          </span>
          <Badge variant={project.status} />
        </div>

        {/* Branch */}
        <div className="flex items-center gap-1 text-[10px] text-textdim">
          <GitBranch size={10} className="shrink-0" />
          <span className="truncate">{project.branch}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="px-4 py-3 space-y-3">
        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-textsecondary">
            <span className="truncate">{project.activity}</span>
            <span className="font-bold text-textprimary ml-2 shrink-0">{project.progress}%</span>
          </div>
          <ProgressBar value={project.progress} />
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-1.5 py-0.5 bg-bgbase border border-borderdim text-[9px] rounded text-textsecondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-4 pb-3 flex items-center justify-between">
        {/* Assignee avatars */}
        <div className="flex -space-x-1.5">
          {project.avatars.map((name) => (
            <Avatar key={name} name={name} size="sm" />
          ))}
        </div>

        {/* Target date */}
        <div className="flex items-center gap-1 text-[10px] text-textdim">
          <Calendar size={10} className="shrink-0" />
          <span>{project.dueDate}</span>
        </div>
      </div>
    </Card>
  );
}

// ─── TaskCard ─────────────────────────────────────────────────────────────────

export function TaskCard({ task, selected, onClick, onStatusClick, cardRef }) {
  return (
    <Card onClick={onClick} selected={selected} cardRef={cardRef} className="p-0 group">
      {/* Card Header */}
      <div className="px-4 pt-3 pb-2.5 border-b border-borderdim flex items-center justify-between gap-3">
        {/* Commit ID + Status icon */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={(e) => { e.stopPropagation(); onStatusClick?.(); }}
            className="p-1 hover:bg-bgactive rounded transition-colors shrink-0"
            title={`Cycle status (current: ${task.status})`}
            aria-label={`Cycle status for task ${task.id}`}
          >
            <StatusIcon status={task.status} />
          </button>
          <div className="flex items-center gap-0.5 text-[11px] font-bold text-accent min-w-0">
            <Hash size={10} className="text-textdim shrink-0" />
            <span className="truncate group-hover:underline select-all">{task.id}</span>
          </div>
        </div>

        {/* Project tag */}
        <span className="text-[9px] px-1.5 py-0.5 bg-bgbase border border-borderdim rounded text-textsecondary shrink-0 truncate max-w-[7rem]">
          {task.projectId}
        </span>
      </div>

      {/* Task description */}
      <div className="px-4 py-3">
        <p
          className="text-[11px] text-textprimary leading-relaxed line-clamp-2"
          title={task.title}
        >
          {task.title}
        </p>
      </div>

      {/* Card Footer */}
      <div className="px-4 pb-3 flex items-center justify-between gap-2">
        <Badge variant={task.priority} />

        {/* Assignee */}
        <div className="flex items-center gap-1.5 text-[10px] text-textsecondary">
          <Avatar name={task.assignee} size="sm" />
          <span className="truncate">@{task.assignee}</span>
        </div>
      </div>
    </Card>
  );
}
