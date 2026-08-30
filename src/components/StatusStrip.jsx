import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, Activity, GitPullRequest, CircleDot } from 'lucide-react';

function CountUp({ end, decimals = 0, suffix = "" }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 800;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const ease = progress * (2 - progress);
      setValue(start + ease * (end - start));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setValue(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end]);

  return <span>{value.toFixed(decimals)}{suffix}</span>;
}

export default function StatusStrip({ stats = {} }) {
  return (
    <div className="bg-bgpanel border border-borderdim rounded divide-y lg:divide-y-0 lg:divide-x divide-borderdim grid grid-cols-1 lg:grid-cols-4 font-mono select-none overflow-hidden">
      
      {/* COLUMN 1 & 2: Double-Wide Focus Session Telemetry (Asymmetric Card) */}
      <div className="lg:col-span-2 p-4 flex flex-col justify-between min-h-24 bg-bgactive/10 hover:bg-bgactive/20 transition-colors">
        
        {/* Header line */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-textdim uppercase tracking-wider font-bold flex items-center gap-1.5">
            <Clock size={11} className="text-accent animate-pulse" />
            <span>focus telemetry --active</span>
          </span>
          <span className="text-[9px] text-status-progress px-1.5 py-0.2 bg-status-progress/10 border border-status-progress/20 rounded font-semibold flex items-center gap-1">
            <CircleDot size={9} className="animate-pulse" />
            session_alive
          </span>
        </div>

        {/* Telemetry data grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mt-3 items-end">
          {/* Main Focus Number */}
          <div className="col-span-4 space-y-0.5">
            <div className="text-2xl font-bold text-textprimary tracking-tight">
              <CountUp end={stats.focusHours || 4.2} decimals={1} suffix="h" />
            </div>
            <div className="text-[9px] text-textdim uppercase">hours focused today</div>
          </div>

          {/* Inline Focus Goal Progress & Active Task */}
          <div className="col-span-8 space-y-2">
            {/* Active task description */}
            <div className="text-[10px] text-textsecondary truncate leading-none">
              {stats.activeTaskId ? (
                <>
                  &gt; active: <span className="text-accent font-semibold">{stats.activeTaskId}</span> ({stats.activeTaskTitle})
                </>
              ) : stats.focusTargetTaskId ? (
                <>
                  &gt; target: <span className="text-accent font-semibold">{stats.focusTargetTaskId}</span> ({stats.focusTargetTaskTitle})
                </>
              ) : (
                <span>&gt; no active focus task</span>
              )}
            </div>

            {/* Diff progress bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9px] text-textdim">
                <span>Daily target: 6.0h</span>
                <span className="font-bold text-textsecondary">{Math.min(Math.round(((stats.focusHours || 4.2) / 6.0) * 100), 100)}% target</span>
              </div>
              <div className="w-full h-1 bg-bgbase border border-borderdim rounded-full overflow-hidden flex">
                <div className="h-full bg-accent rounded-full" style={{ width: `${Math.min(Math.round(((stats.focusHours || 4.2) / 6.0) * 100), 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* COLUMN 3: Active Tasks Card */}
      <div className="p-4 flex flex-col justify-between h-24 hover:bg-bgactive/20 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-textdim uppercase tracking-wider font-bold flex items-center gap-1.5">
            <GitPullRequest size={11} className="text-textdim" />
            <span>active tasks</span>
          </span>
          <div className="flex items-center gap-0.5 text-[9px] font-bold text-status-progress">
            <span>active sprint</span>
          </div>
        </div>

        <div className="mt-2 space-y-1">
          <div className="text-2xl font-bold text-textprimary tracking-tight">
            <CountUp end={stats.activeTasks || 0} decimals={0} />
          </div>
          <div className="text-[9px] text-textdim truncate">
            {stats.completedTasksCount || 0} tasks completed
          </div>
        </div>
      </div>

      {/* COLUMN 4: Sprint Velocity Card */}
      <div className="p-4 flex flex-col justify-between h-24 hover:bg-bgactive/20 transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-textdim uppercase tracking-wider font-bold flex items-center gap-1.5">
            <Activity size={11} className="text-textdim" />
            <span>sprint velocity</span>
          </span>
          <div className="flex items-center gap-0.5 text-[9px] font-bold text-status-done">
            <TrendingUp size={10} />
            <span>trending up</span>
          </div>
        </div>

        <div className="mt-2 space-y-1">
          <div className="text-2xl font-bold text-textprimary tracking-tight">
            <CountUp end={stats.velocity || 18.4} decimals={1} suffix=" pts" />
          </div>
          <div className="text-[9px] text-textdim truncate">
            running average (pts/day)
          </div>
        </div>
      </div>

    </div>
  );
}
