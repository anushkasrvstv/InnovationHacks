import React from 'react';
import { AlertCircle, RotateCcw, FolderOpen, Terminal } from 'lucide-react';
import StatusStrip from '../components/StatusStrip';
import ActivityChart from '../components/ActivityChart';
import Heatmap from '../components/Heatmap';
import LiveLog from '../components/LiveLog';

export default function Dashboard({ 
  demoState, 
  setDemoState, 
  activeTab, 
  setActiveTab,
  focusHoursToday,
  logs,
  setLogs,
  focusSession,
  startFocusSession,
  stopFocusSession,
  tasks,
  projects,
  commits,
  heatmapData,
  chartData,
  focusTargetTaskId,
  setFocusTargetTaskId
}) {
  
  // Render loading skeleton state
  if (demoState === 'loading') {
    return (
      <div className="space-y-6 animate-pulse select-none">
        {/* Status Strip Skeleton */}
        <div className="bg-bgpanel border border-borderdim rounded grid grid-cols-1 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-borderdim h-auto lg:h-24">
          <div className="lg:col-span-2 p-4 flex flex-col justify-between skeleton-pulse min-h-24">
            <div className="h-3 w-28 bg-bgactive rounded" />
            <div className="h-6 w-20 bg-bgactive rounded mt-2" />
          </div>
          <div className="p-4 flex flex-col justify-between skeleton-pulse">
            <div className="h-3 w-20 bg-bgactive rounded" />
            <div className="h-6 w-14 bg-bgactive rounded mt-2" />
          </div>
          <div className="p-4 flex flex-col justify-between skeleton-pulse">
            <div className="h-3 w-24 bg-bgactive rounded" />
            <div className="h-6 w-14 bg-bgactive rounded mt-2" />
          </div>
        </div>

        {/* Main Split Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (Chart & Heatmap) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Chart Skeleton */}
            <div className="bg-bgpanel border border-borderdim rounded p-4 h-[320px] flex flex-col justify-between skeleton-pulse">
              <div className="h-4 w-40 bg-bgactive rounded" />
              <div className="flex-1 bg-bgactive/40 rounded mt-4" />
            </div>
            {/* Heatmap Skeleton */}
            <div className="bg-bgpanel border border-borderdim rounded p-4 h-[160px] flex flex-col justify-between skeleton-pulse">
              <div className="h-4 w-32 bg-bgactive rounded" />
              <div className="flex-1 bg-bgactive/40 rounded mt-4" />
            </div>
          </div>

          {/* Right Column (Terminal Stream Skeleton) */}
          <div className="space-y-6">
            <div className="bg-bgpanel border border-borderdim rounded p-4 h-[280px] flex flex-col justify-between skeleton-pulse">
              <div className="h-4 w-28 bg-bgactive rounded" />
              <div className="flex-1 bg-bgactive/40 rounded mt-4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render empty state
  if (demoState === 'empty') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[450px] border border-dashed border-borderbright rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <FolderOpen size={36} className="text-accent mb-4" />
        <h3 className="text-sm font-bold text-textprimary mb-1 uppercase tracking-wider">Workspace empty</h3>
        <p className="text-xs text-textsecondary max-w-sm mb-6 leading-relaxed">
          No metrics or session data detected in current directory branch. Git repository metadata has not been indexed.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setDemoState('normal')}
            className="px-4 py-2 bg-accent text-accent-foreground font-bold hover:bg-accent/90 rounded text-xs transition-colors"
          >
            [Initialize Repository]
          </button>
          <button
            onClick={() => setDemoState('normal')}
            className="px-4 py-2 border border-borderbright hover:border-accent text-textsecondary hover:text-textprimary rounded text-xs transition-colors"
          >
            [Reset Filters]
          </button>
        </div>
      </div>
    );
  }

  // Render error state
  if (demoState === 'error') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[450px] border border-status-blocked/30 rounded-lg p-8 text-center bg-bgpanel font-mono select-none">
        <AlertCircle size={36} className="text-status-blocked mb-4" />
        <h3 className="text-sm font-bold text-status-blocked mb-1 uppercase tracking-wider">Connection Lost</h3>
        <p className="text-xs text-textsecondary max-w-md mb-6 leading-relaxed">
          Failed to establish socket connection with local pulse-cli daemon. Check that the service daemon is listening on port 5912 or verify SSL configurations.
        </p>
        <button
          onClick={() => setDemoState('normal')}
          className="flex items-center gap-2 px-4 py-2 bg-bgactive border border-borderbright hover:border-accent text-textprimary rounded text-xs transition-colors"
        >
          <RotateCcw size={12} />
          <span>[Retry Connection]</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 select-none">
      
      {/* 4 Connected Metrics Bar */}
      <StatusStrip stats={{ 
        focusHours: focusHoursToday,
        activeTasks: tasks.filter(t => t.status !== 'done').length,
        completedTasksCount: tasks.filter(t => t.status === 'done').length,
        velocity: (tasks.filter(t => t.status === 'done').length * 5) + 3.4,
        activeTaskId: focusSession.active ? focusSession.taskId : null,
        activeTaskTitle: focusSession.active ? tasks.find(t => t.id === focusSession.taskId)?.title : null,
        focusTargetTaskId: focusTargetTaskId,
        focusTargetTaskTitle: tasks.find(t => t.id === focusTargetTaskId)?.title || ''
      }} />

      {/* Main Workspace Layout (Asymmetric, Single Focal Point) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Analytical Insights (Primary Focal Point: ActivityChart) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Focal Point: Commits vs Tasks */}
          <ActivityChart chartData={chartData} />

          {/* Historical Heatmap */}
          <Heatmap heatmapData={heatmapData} />

        </div>

        {/* Right Side: Operational Shell Controls & Stream Logs */}
        <div className="space-y-6">
          
          {/* streaming CLI log */}
          <LiveLog 
            logs={logs}
            setLogs={setLogs}
            focusSession={focusSession}
            startFocusSession={startFocusSession}
            stopFocusSession={stopFocusSession}
            projects={projects}
            tasks={tasks}
            setFocusTargetTaskId={setFocusTargetTaskId}
          />

          {/* Productivity Shortcut panel */}
          <div className="bg-bgpanel border border-borderdim rounded p-4 font-mono text-[11px] space-y-3.5">
            <div className="flex items-center gap-2 border-b border-borderdim pb-2.5">
              <Terminal size={12} className="text-accent" />
              <span className="text-xs lowercase text-textsecondary font-bold">pulse_shortcuts.md</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-textdim">&gt; focus search</span>
                <span className="px-1.5 py-0.2 bg-bgbase border border-borderbright text-[10px] rounded text-textsecondary">/</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-textdim">&gt; dismiss panels</span>
                <span className="px-1.5 py-0.2 bg-bgbase border border-borderbright text-[10px] rounded text-textsecondary">ESC</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-textdim">&gt; toggle project detail</span>
                <span className="px-1.5 py-0.2 bg-bgbase border border-borderbright text-[10px] rounded text-textsecondary">Click Row</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-textdim">&gt; toggle dashboard state</span>
                <span className="px-1.5 py-0.2 bg-bgbase border border-borderbright text-[10px] rounded text-textsecondary">database-toggle</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
