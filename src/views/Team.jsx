import React from 'react';
import { Users, Shield, Terminal, ArrowUpRight, AlertCircle, RotateCcw } from 'lucide-react';
import { mockTeam } from '../data/mockData';

// ─── Skeleton member card ──────────────────────────────────────────────────
function TeamMemberSkeleton() {
  return (
    <div className="bg-bgpanel border border-borderdim rounded p-5 flex gap-5 animate-pulse">
      {/* Left: ring + avatar */}
      <div className="flex flex-col items-center gap-3 shrink-0">
        <div className="w-16 h-16 rounded-full bg-bgactive skeleton-pulse" />
        <div className="h-3 w-10 bg-bgactive rounded skeleton-pulse" />
      </div>
      {/* Right: details */}
      <div className="flex-1 space-y-4">
        <div className="space-y-1.5">
          <div className="h-4 w-28 bg-bgactive rounded skeleton-pulse" />
          <div className="h-3 w-36 bg-bgactive rounded skeleton-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-2 p-2.5 border border-borderdim rounded bg-bgbase/40">
          <div className="space-y-1">
            <div className="h-2.5 w-16 bg-bgactive rounded skeleton-pulse" />
            <div className="h-4 w-12 bg-bgactive rounded skeleton-pulse" />
          </div>
          <div className="space-y-1">
            <div className="h-2.5 w-10 bg-bgactive rounded skeleton-pulse" />
            <div className="h-4 w-14 bg-bgactive rounded skeleton-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Team({ demoState = 'normal' }) {
  const getAvatarInitials = (name) => name.slice(0, 2).toUpperCase();

  const getRingColor = (velocity) => {
    if (velocity >= 90) return 'stroke-status-done';
    if (velocity >= 75) return 'stroke-status-progress';
    return 'stroke-status-review';
  };

  // ── Loading state ──────────────────────────────────────────────────────────
  if (demoState === 'loading') {
    return (
      <div className="space-y-6 select-none font-mono text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderdim pb-4">
          <div className="h-5 w-40 bg-bgactive rounded skeleton-pulse animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => <TeamMemberSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  // ── Error state ────────────────────────────────────────────────────────────
  if (demoState === 'error') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[420px] border border-status-blocked/30 rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <AlertCircle size={36} className="text-status-blocked mb-4" />
        <h3 className="text-sm font-bold text-status-blocked mb-1 uppercase tracking-wider">Team Roster Unavailable</h3>
        <p className="text-xs text-textsecondary max-w-md mb-6 leading-relaxed">
          Unable to load team session data. The daemon may be offline or you lack permissions.
        </p>
        <div className="flex items-center gap-2 px-4 py-2 bg-bgactive border border-borderbright text-textprimary rounded text-xs transition-colors">
          <RotateCcw size={12} />
          <span>[Retry Connection]</span>
        </div>
      </div>
    );
  }

  // ── Empty state ────────────────────────────────────────────────────────────
  if (demoState === 'empty' || mockTeam.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[420px] border border-dashed border-borderbright rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <Users size={36} className="text-accent mb-4" />
        <h3 className="text-sm font-bold text-textprimary mb-1 uppercase tracking-wider">No team members</h3>
        <p className="text-xs text-textsecondary max-w-sm mb-6 leading-relaxed">
          No active developer sessions found in the workspace. Invite teammates or switch to a populated workspace index.
        </p>
        <div className="font-mono text-[10px] text-textdim border border-borderdim rounded px-3 py-2 bg-bgbase">
          $ pulse team --invite developer@example.com
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 select-none font-mono text-xs">
      
      {/* Team header banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderdim pb-4">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-textprimary uppercase tracking-wider flex items-center gap-2">
            <Users size={14} className="text-accent" />
            <span>Developer Roster</span>
          </h2>
          <p className="text-[10px] text-textdim lowercase">active shell sessions and task velocity index</p>
        </div>
        <div className="font-mono text-[10px] text-textdim uppercase tracking-wider">
          <span className="text-textprimary font-bold">{mockTeam.length}</span> active members
        </div>
      </div>

      {/* Grid of Team Members */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockTeam.map((member) => {
          const radius = 24;
          const stroke = 3;
          const normalizedRadius = radius - stroke * 2;
          const circumference = normalizedRadius * 2 * Math.PI;
          const strokeDashoffset = circumference - (member.velocity / 100) * circumference;

          return (
            <div 
              key={member.name}
              className="bg-bgpanel border border-borderdim hover:border-borderbright rounded p-5 flex gap-5 transition-colors duration-150 relative overflow-hidden"
            >
              
              {/* Left Column: Progress Ring & Avatar */}
              <div className="flex flex-col items-center gap-3 shrink-0">
                <div className="relative flex items-center justify-center w-16 h-16">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      className="stroke-bgactive"
                      fill="transparent"
                      strokeWidth={stroke}
                      r={normalizedRadius}
                      cx={radius + stroke}
                      cy={radius + stroke}
                    />
                    <circle
                      className={`transition-all duration-500 ease-out ${getRingColor(member.velocity)}`}
                      fill="transparent"
                      strokeWidth={stroke}
                      strokeDasharray={circumference + ' ' + circumference}
                      style={{ strokeDashoffset }}
                      r={normalizedRadius}
                      cx={radius + stroke}
                      cy={radius + stroke}
                    />
                  </svg>
                  <span className={`absolute font-bold text-sm w-9 h-9 rounded flex items-center justify-center ${member.avatarColor} text-bgbase`}>
                    {getAvatarInitials(member.name)}
                  </span>
                </div>
                
                <div className="text-center">
                  <span className="text-[10px] text-textprimary font-bold">{member.velocity}%</span>
                  <span className="text-[8px] text-textdim block uppercase font-semibold">velocity</span>
                </div>
              </div>

              {/* Right Column: Profile details */}
              <div className="flex-1 min-w-0 space-y-4">
                
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-textprimary">@{member.name}</h3>
                    <span className="text-[9px] px-1.5 py-0.2 bg-bgbase border border-borderdim text-textdim rounded uppercase">
                      {member.role}
                    </span>
                  </div>
                  <div className="text-[10px] text-accent flex items-center gap-1">
                    <Terminal size={10} />
                    <span className="truncate">{member.activity}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 bg-bgbase/40 border border-borderdim p-2.5 rounded text-[10px]">
                  <div className="space-y-0.5">
                    <span className="text-textdim uppercase text-[8px] block">completed</span>
                    <span className="text-status-done font-bold text-xs">{member.completedTasks} tasks</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-textdim uppercase text-[8px] block">active</span>
                    <span className="text-status-progress font-bold text-xs">{member.activeTasks} running</span>
                  </div>
                </div>

                <div className="text-[9px] text-textdim flex items-center justify-between">
                  <span>Checkout token: SHA-256</span>
                  <a href="#logs" className="text-accent hover:underline flex items-center gap-0.5">
                    <span>logs</span>
                    <ArrowUpRight size={10} />
                  </a>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
