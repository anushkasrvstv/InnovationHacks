import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FolderGit2, 
  ListTodo, 
  Users, 
  Settings as SettingsIcon, 
  ChevronDown, 
  ChevronRight,
  GitBranch,
  GitCommit
} from 'lucide-react';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  projects, 
  tasks,
  commits,
  onSelectProject,
  selectedTaskId,
  setSelectedTaskId,
  focusTargetTaskId,
  setFocusTargetTaskId 
}) {
  const [projectsExpanded, setProjectsExpanded] = useState(true);
  const [expandedRepos, setExpandedRepos] = useState({
    'pulse-core': true // default expand the main project
  });

  const toggleRepoExpand = (repoId, e) => {
    e.stopPropagation();
    setExpandedRepos(prev => ({
      ...prev,
      [repoId]: !prev[repoId]
    }));
  };

  // Status-colored dot helper
  const getStatusColor = (status) => {
    switch (status) {
      case 'done': return 'bg-status-done';
      case 'in-progress': return 'bg-status-progress';
      case 'review': return 'bg-status-review';
      case 'blocked': return 'bg-status-blocked';
      default: return 'bg-textdim';
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'tasks', label: 'Tasks', icon: ListTodo },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  // Fetch tasks for a project
  const getTasksForProject = (projId) => {
    return tasks.filter(t => t.projectId === projId);
  };

  const getCommitsForProject = (projId) => {
    return commits.filter(c => c.projectId === projId);
  };

  const handleTaskClick = (taskId) => {
    if (setSelectedTaskId) {
      setSelectedTaskId(taskId);
    }
    if (setFocusTargetTaskId) {
      setFocusTargetTaskId(taskId);
    }
    setActiveTab('tasks');
  };

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside className="hidden md:flex flex-col w-64 md:w-56 lg:w-64 bg-bgpanel border-r border-borderdim h-screen sticky top-0 overflow-y-auto select-none shrink-0">
        {/* Brand Header */}
        <div className="flex items-center gap-2 px-6 py-4 border-b border-borderdim">
          <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono font-bold tracking-tight text-lg text-textprimary">
            Pulse<span className="text-accent">.dev</span>
          </span>
        </div>

        {/* Workspace Labels / Header */}
        <div className="px-4 py-3">
          <span className="font-mono text-[10px] text-textdim uppercase tracking-wider">Workspace Shell</span>
        </div>

        {/* Primary Nav Links */}
        <nav className="flex-1 px-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id !== 'tasks') {
                    if (setSelectedTaskId) setSelectedTaskId(null);
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded transition-colors duration-150 relative ${
                  isActive 
                    ? 'bg-bgactive text-textprimary border-l-2 border-accent' 
                    : 'text-textsecondary hover:bg-bgactive/50 hover:text-textprimary'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-accent' : 'text-textsecondary'} />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Collapsible Projects Tree branch (Mimicking file system) */}
          <div className="pt-4 mt-4 border-t border-borderdim">
            <button
              onClick={() => setProjectsExpanded(!projectsExpanded)}
              aria-expanded={projectsExpanded}
              className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-textsecondary hover:text-textprimary hover:bg-bgactive/20 rounded transition-colors"
            >
              <div className="flex items-center gap-2">
                <FolderGit2 size={14} className="text-textdim" />
                <span className="uppercase text-[10px] tracking-wider font-bold">Projects Tree</span>
              </div>
              {projectsExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            </button>

            {projectsExpanded && (
              <>
                <ul className="pl-3 pr-2 py-1 space-y-1">
                  {projects.map((project) => {
                    const isRepoExpanded = expandedRepos[project.id];
                    const projectTasks = getTasksForProject(project.id);
                    
                    return (
                      <li key={project.id} className="space-y-0.5">
                        
                        {/* Project title row with collapse chevron */}
                        <div className="flex items-center justify-between text-[11px] font-mono rounded hover:bg-bgactive text-textsecondary hover:text-textprimary text-left transition-colors">
                          <button
                            onClick={(e) => toggleRepoExpand(project.id, e)}
                            className="p-1 text-textdim hover:text-textprimary"
                            aria-expanded={isRepoExpanded}
                            aria-label={`Toggle tasks list for ${project.name}`}
                          >
                            {isRepoExpanded ? <ChevronDown size={10} /> : <ChevronRight size={10} />}
                          </button>
                          
                           <button
                            onClick={() => {
                              // Expand the project
                              setExpandedRepos(prev => ({
                                ...prev,
                                [project.id]: !prev[project.id]
                              }));
                              // Set as active project
                              if (onSelectProject) onSelectProject(project.id);
                            }}
                            className="flex-1 flex items-center justify-between px-1.5 py-1 min-w-0"
                            aria-label={`Open repository details for ${project.name}`}
                          >
                            <div className="flex items-center gap-1.5 min-w-0">
                              <GitBranch size={11} className="text-textdim shrink-0" />
                              <span className="truncate">{project.name}</span>
                            </div>
                            <span 
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${getStatusColor(project.status)}`}
                              title={`status: ${project.status}`}
                              aria-label={`status: ${project.status}`}
                            />
                          </button>
                        </div>
                        
                        {/* Nested tasks list */}
                        {isRepoExpanded && (
                          <ul className="pl-5 pr-1 py-0.5 space-y-0.5 border-l border-borderdim/50 ml-3">
                            {projectTasks.map(task => (
                              <li key={task.id}>
                                <button
                                  onClick={() => handleTaskClick(task.id)}
                                  className={`w-full flex items-center gap-1.5 px-2 py-1 text-[10px] font-mono rounded hover:bg-bgactive/40 text-left transition-colors truncate ${
                                    focusTargetTaskId === task.id ? 'text-accent font-bold' : 'text-textsecondary hover:text-accent'
                                  }`}
                                  aria-label={`Jump to task details for ${task.id}`}
                                >
                                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                    task.status === 'done' ? 'bg-status-done' :
                                    task.status === 'in-progress' ? 'bg-status-progress' :
                                    task.status === 'review' ? 'bg-status-review' : 'bg-status-blocked'
                                  }`} />
                                  <span className="text-accent shrink-0">[{task.id}]</span>
                                  <span className="truncate">{task.title}</span>
                                </button>
                              </li>
                            ))}
                            {/* Nested commits list */}
                            {getCommitsForProject(project.id).map(commit => (
                              <li key={commit.id} className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-mono text-textdim truncate select-none">
                                <GitCommit size={10} className="text-textdim shrink-0" />
                                <span className="text-textdim shrink-0">[{commit.id}]</span>
                                <span className="truncate">{commit.title}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                      </li>
                    );
                  })}
                </ul>
                
                {/* Accessible Status Key Legend */}
                <div className="mx-3 mt-3 px-2.5 py-1.5 bg-bgbase/45 border border-borderdim rounded font-mono text-[9px] text-textdim space-y-1">
                  <div className="uppercase tracking-wider font-bold text-[8px] border-b border-borderdim/30 pb-0.5 mb-1 text-textsecondary">Branch Status Key</div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-done shrink-0" />
                    <span>done (deployed)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-progress shrink-0" />
                    <span>in-progress</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-review shrink-0" />
                    <span>review (pr open)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-blocked shrink-0" />
                    <span>blocked (issue)</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Footer info panel */}
        <div className="p-4 border-t border-borderdim font-mono text-[10px] text-textdim space-y-1">
          <div>$ pulse-cli v1.4.2</div>
          <div>env: production</div>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-14 bg-bgpanel border-t border-borderdim flex justify-around items-center z-40 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (item.id !== 'tasks') {
                  if (setSelectedTaskId) setSelectedTaskId(null);
                }
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1.5 text-[10px] font-mono transition-colors ${
                isActive ? 'text-accent' : 'text-textsecondary hover:text-textprimary'
              }`}
            >
              <Icon size={16} className="mb-0.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
