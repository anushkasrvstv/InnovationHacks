import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SessionLine from './components/SessionLine';
import ProjectDetailsModal from './components/ProjectDetailsModal';
import CommandPalette from './components/CommandPalette';

// Views
import Dashboard from './views/Dashboard';
import Projects from './views/Projects';
import Tasks from './views/Tasks';
import Team from './views/Team';
import Settings from './views/Settings';

// Mock Data
import { mockProjects, mockLiveStream, mockNotifications, mockTasks, mockChartData, getHeatmapData } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [demoState, setDemoState] = useState('normal'); // normal, loading, empty, error
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  // Unified State (Single Source of Truth)
  const [tasks, setTasks] = useState(mockTasks);
  const [sessionCompletions, setSessionCompletions] = useState(0);
  const [focusTargetTaskId, setFocusTargetTaskId] = useState(mockTasks.filter(t => t.status !== 'done')[0]?.id || 'b1a7d6e');
  const [commits, setCommits] = useState([
    { id: "f8e3c1d", title: "Refactor sidebar layout to use CSS grid instead of flexbox for better terminal alignment", projectId: "pulse-core" },
    { id: "c4a2e6b", title: "Export JetBrains Mono font-weights as CSS variables for secondary panels", projectId: "design-system" },
    { id: "8f7e6d5", title: "Setup automated ESLint checking workflow with Github Actions pre-commit script", projectId: "pulse-core" }
  ]);

  // Derived Projects List
  const derivedProjects = useMemo(() => {
    return mockProjects.map(project => {
      const projectTasks = tasks.filter(t => t.projectId === project.id);
      if (projectTasks.length === 0) return project;

      const completedCount = projectTasks.filter(t => t.status === 'done').length;
      const progress = Math.round((completedCount / projectTasks.length) * 100);

      // Determine project status from task statuses (blocked > review > in-progress > done)
      let status = 'done';
      if (projectTasks.some(t => t.status === 'blocked')) {
        status = 'blocked';
      } else if (projectTasks.some(t => t.status === 'review')) {
        status = 'review';
      } else if (projectTasks.some(t => t.status === 'in-progress')) {
        status = 'in-progress';
      }

      return {
        ...project,
        progress,
        status
      };
    });
  }, [tasks]);

  // Derived Heatmap and Chart Data
  const heatmapData = useMemo(() => {
    const baseData = getHeatmapData();
    return baseData.map(day => {
      // Localized August 29, 2026 matches today
      if (day.date === '2026-08-29') {
        return { ...day, count: day.count + sessionCompletions };
      }
      return day;
    });
  }, [sessionCompletions]);

  const chartData = useMemo(() => {
    const weekly = mockChartData.weekly.map(day => {
      if (day.name === 'Sat') { // Today is Saturday
        return {
          ...day,
          commits: day.commits + sessionCompletions,
          tasks: day.tasks + sessionCompletions
        };
      }
      return day;
    });
    const monthly = mockChartData.monthly.map(wk => {
      if (wk.name === 'Wk 4') { // Today is in Wk 4
        return {
          ...wk,
          commits: wk.commits + sessionCompletions,
          tasks: wk.tasks + sessionCompletions
        };
      }
      return wk;
    });
    return { weekly, monthly };
  }, [sessionCompletions]);

  // Shared state values for updates
  const [logs, setLogs] = useState(mockLiveStream);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [focusHoursToday, setFocusHoursToday] = useState(4.2);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Stateful Focus Session
  const [focusSession, setFocusSession] = useState({
    active: false,
    isPaused: false,
    taskId: '',
    elapsed: 0
  });

  // Ticking Timer Effect
  useEffect(() => {
    let interval = null;
    if (focusSession.active && !focusSession.isPaused) {
      interval = setInterval(() => {
        setFocusSession(prev => ({
          ...prev,
          elapsed: prev.elapsed + 1
        }));
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [focusSession.active, focusSession.isPaused]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Time formatter helpers
  const getNowTime = () => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  const formatElapsed = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  };

  // Shared logger method
  const addLog = (content) => {
    setLogs(prev => [...prev, { time: getNowTime(), content }]);
  };

  // Complete a task and trigger dynamic metrics update
  const completeTask = (taskId) => {
    setTasks(prevTasks => {
      const task = prevTasks.find(t => t.id === taskId);
      if (!task || task.status === 'done') return prevTasks;

      const nextTasks = prevTasks.map(t => t.id === taskId ? { ...t, status: 'done' } : t);

      // Append commit to list if not already present
      setCommits(prevCommits => {
        if (prevCommits.some(c => c.id === taskId)) return prevCommits;
        return [...prevCommits, {
          id: task.id,
          title: task.title,
          projectId: task.projectId
        }];
      });

      // Write matching git commits / merges to terminal
      const time = getNowTime();
      setLogs(prevLogs => [
        ...prevLogs,
        { time, content: `✓ tasks: status set to [DONE] for task ${task.id}` },
        { time, content: `$ git commit -m "completed task ${task.id}: ${task.title}"` },
        { time, content: `✓ ${task.projectId}: PR merged` }
      ]);

      // Increment session completion count for heatmap/activity chart
      setSessionCompletions(prev => prev + 1);

      return nextTasks;
    });
  };

  // Cycle task status manually from Tasks view
  const toggleTaskStatus = (taskId) => {
    setTasks(prevTasks => {
      const task = prevTasks.find(t => t.id === taskId);
      if (!task) return prevTasks;

      const nextStatusMap = {
        'done': 'in-progress',
        'in-progress': 'review',
        'review': 'blocked',
        'blocked': 'done'
      };
      const nextStatus = nextStatusMap[task.status] || 'done';

      if (nextStatus === 'done') {
        // Complete the task (with all git and metrics side-effects)
        setTimeout(() => {
          completeTask(taskId);
        }, 0);
        return prevTasks;
      } else {
        const time = getNowTime();
        setLogs(prevLogs => [
          ...prevLogs,
          { time, content: `✓ tasks: status set to [${nextStatus.toUpperCase()}] for task ${task.id}` }
        ]);
        return prevTasks.map(t => t.id === taskId ? { ...t, status: nextStatus } : t);
      }
    });
  };

  // Focus action handlers
  const startFocusSession = (taskId) => {
    setFocusSession({
      active: true,
      isPaused: false,
      taskId: taskId,
      elapsed: 0
    });
    addLog(`$ focus start --task ${taskId}`);
  };

  const pauseFocusSession = () => {
    setFocusSession(prev => {
      if (!prev.active) return prev;
      addLog(`focus pause (${formatElapsed(prev.elapsed)} elapsed)`);
      return { ...prev, isPaused: true };
    });
  };

  const resumeFocusSession = () => {
    setFocusSession(prev => {
      if (!prev.active || !prev.isPaused) return prev;
      addLog(`$ focus resume`);
      return { ...prev, isPaused: false };
    });
  };

  const stopFocusSession = () => {
    setFocusSession(prev => {
      if (!prev.active) return prev;
      const taskId = prev.taskId;
      const elapsed = prev.elapsed;
      const hoursEarned = elapsed / 3600;
      setFocusHoursToday(h => h + hoursEarned);
      addLog(`$ focus stop --completed (${formatElapsed(elapsed)} elapsed)`);

      // Automatically mark task as done and commit it
      setTimeout(() => {
        completeTask(taskId);
      }, 0);

      return {
        active: false,
        isPaused: false,
        taskId: '',
        elapsed: 0
      };
    });
  };

  // Retrieve active project for modal overlay
  const selectedProject = derivedProjects.find(p => p.id === selectedProjectId);

  // Render correct view based on activeTab
  const renderViewContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            demoState={demoState} 
            setDemoState={setDemoState} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            focusHoursToday={focusHoursToday}
            logs={logs}
            setLogs={setLogs}
            addLog={addLog}
            focusSession={focusSession}
            startFocusSession={startFocusSession}
            stopFocusSession={stopFocusSession}
            tasks={tasks}
            projects={derivedProjects}
            commits={commits}
            heatmapData={heatmapData}
            chartData={chartData}
            focusTargetTaskId={focusTargetTaskId}
          />
        );
      case 'projects':
        return (
          <Projects 
            searchQuery={searchQuery} 
            onSelectProject={(id) => setSelectedProjectId(id)}
            projects={derivedProjects}
            demoState={demoState}
          />
        );
      case 'tasks':
        return (
          <Tasks 
            searchQuery={searchQuery}
            selectedTaskId={selectedTaskId}
            setSelectedTaskId={setSelectedTaskId}
            tasks={tasks}
            toggleTaskStatus={toggleTaskStatus}
            setFocusTargetTaskId={setFocusTargetTaskId}
            demoState={demoState}
          />
        );
      case 'team':
        return <Team demoState={demoState} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard demoState={demoState} setDemoState={setDemoState} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-bgbase text-textprimary">
      
      {/* Workspace Sidebar Navigation (Desktop tree-view / Mobile bottom-tabs) */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        projects={derivedProjects}
        tasks={tasks}
        commits={commits}
        onSelectProject={(id) => setSelectedProjectId(id)}
        selectedTaskId={selectedTaskId}
        setSelectedTaskId={setSelectedTaskId}
        focusTargetTaskId={focusTargetTaskId}
        setFocusTargetTaskId={setFocusTargetTaskId}
      />

      {/* Main Workspace Frame */}
      <main className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0 h-screen overflow-y-auto">
        
        {/* Terminal Header */}
        <Header 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          demoState={demoState}
          setDemoState={setDemoState}
          notifications={notifications}
          setNotifications={setNotifications}
          setSelectedProjectId={setSelectedProjectId}
        />

        {/* Live Command Line Prompt Banner */}
        <SessionLine 
          focusSession={focusSession}
          startFocusSession={startFocusSession}
          pauseFocusSession={pauseFocusSession}
          resumeFocusSession={resumeFocusSession}
          stopFocusSession={stopFocusSession}
          formatElapsed={formatElapsed}
          tasks={tasks}
          focusTargetTaskId={focusTargetTaskId}
          setFocusTargetTaskId={setFocusTargetTaskId}
        />

        {/* Dynamic Inner Panel Viewport */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
          {renderViewContent()}
        </div>

      </main>

      {/* Slide-over details editor modal (VS Code style diff editor pane) */}
      {selectedProjectId && (
        <ProjectDetailsModal 
          project={selectedProject} 
          onClose={() => setSelectedProjectId(null)} 
          tasks={tasks}
        />
      )}

      {/* Fuzzy search Command Palette Modal */}
      <CommandPalette 
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        setActiveTab={setActiveTab}
        setSelectedProjectId={setSelectedProjectId}
        focusSession={focusSession}
        startFocusSession={startFocusSession}
        stopFocusSession={stopFocusSession}
        setDemoState={setDemoState}
        projects={derivedProjects}
      />

    </div>
  );
}

