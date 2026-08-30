import React from 'react';
import { AlertCircle, CircleDot } from 'lucide-react';

export default function SessionLine({ 
  focusSession, 
  startFocusSession, 
  pauseFocusSession, 
  resumeFocusSession, 
  stopFocusSession,
  formatElapsed,
  tasks,
  focusTargetTaskId,
  setFocusTargetTaskId
}) {
  // Find in-progress/incomplete tasks that the user can focus on
  const eligibleTasks = tasks.filter(t => t.status !== 'done');

  return (
    <div className="bg-bgbase border-b border-borderdim px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono select-none">
      
      {/* Session Left status prompt */}
      <div className="flex items-center gap-2 text-textsecondary truncate">
        <span className="text-accent shrink-0">alice@pulse.dev:~$</span>
        <span className="text-textprimary shrink-0">pulse focus --timer</span>
        <span className="text-textdim mx-1">|</span>
        
        {focusSession.active ? (
          <div className="flex items-center gap-2 text-textsecondary text-[11px] truncate">
            <span className="text-status-progress font-bold animate-pulse flex items-center gap-1">
              <CircleDot size={10} className="text-status-progress shrink-0" />
              FOCUSING
            </span>
            <span className="text-textprimary font-bold">
              [{formatElapsed(focusSession.elapsed)}]
            </span>
            <span className="text-textdim hidden sm:inline">&gt; task:</span>
            <span className="text-accent font-semibold truncate">
              --task {focusSession.taskId}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-textdim text-[11px]">
            <AlertCircle size={10} className="text-textdim shrink-0" />
            <span>no focus session active. select a target to spin up timer.</span>
          </div>
        )}
      </div>
      
      {/* Session Controls */}
      <div className="flex items-center gap-3 shrink-0 text-[11px]">
        {focusSession.active ? (
          <div className="flex items-center gap-2">
            {focusSession.isPaused ? (
              <button 
                onClick={resumeFocusSession}
                className="px-2 py-0.5 border border-status-progress/40 bg-status-progress/5 hover:bg-status-progress/10 text-status-progress rounded text-[10px] transition-colors"
                aria-label="Resume focus session"
              >
                [Resume]
              </button>
            ) : (
              <button 
                onClick={pauseFocusSession}
                className="px-2 py-0.5 border border-status-review/40 bg-status-review/5 hover:bg-status-review/10 text-status-review rounded text-[10px] transition-colors"
                aria-label="Pause focus session"
              >
                [Pause]
              </button>
            )}
            <button 
              onClick={stopFocusSession}
              className="px-2 py-0.5 border border-status-blocked/45 bg-status-blocked/5 hover:bg-status-blocked/10 text-status-blocked rounded text-[10px] transition-colors font-bold"
              aria-label="Stop focus session"
            >
              [Stop & Save]
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            {/* Task selector drop-down styled as IDE input */}
            <span className="text-textdim text-[10px]">task:</span>
            <select
              value={focusTargetTaskId}
              onChange={(e) => setFocusTargetTaskId(e.target.value)}
              className="bg-bgactive border border-borderdim text-textsecondary hover:text-textprimary text-[10px] rounded px-1.5 py-0.5 font-mono cursor-pointer outline-none focus:border-accent"
              aria-label="Select task to focus"
            >
              {eligibleTasks.map(task => (
                <option key={task.id} value={task.id}>
                  {task.id} ({task.projectId})
                </option>
              ))}
            </select>
            
            <button 
              onClick={() => startFocusSession(focusTargetTaskId)}
              className="px-2 py-0.5 border border-status-done/40 bg-status-done/5 hover:bg-status-done/10 text-status-done hover:text-status-done rounded text-[10px] font-bold transition-all"
              aria-label="Start focus session"
            >
              [Start Focus]
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
