import React, { useState, useEffect, useRef } from 'react';
import { Search, Terminal, ArrowRight, CornerDownLeft, X } from 'lucide-react';

export default function CommandPalette({ 
  isOpen, 
  onClose, 
  setActiveTab, 
  setSelectedProjectId, 
  focusSession,
  startFocusSession,
  stopFocusSession,
  setDemoState,
  projects
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Handle global Escape key to close palette
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // List of all command options
  const commands = [
    // Navigation
    { id: 'nav-dashboard', category: 'Navigation', label: 'Go to Dashboard', shortcut: 'G + D', action: () => { setActiveTab('dashboard'); onClose(); } },
    { id: 'nav-projects', category: 'Navigation', label: 'Go to Projects Explorer', shortcut: 'G + P', action: () => { setActiveTab('projects'); onClose(); } },
    { id: 'nav-tasks', category: 'Navigation', label: 'Go to Task Logs', shortcut: 'G + T', action: () => { setActiveTab('tasks'); onClose(); } },
    { id: 'nav-team', category: 'Navigation', label: 'Go to Team Session', shortcut: 'G + M', action: () => { setActiveTab('team'); onClose(); } },
    { id: 'nav-settings', category: 'Navigation', label: 'Go to Settings File', shortcut: 'G + S', action: () => { setActiveTab('settings'); onClose(); } },
    
    // Focus Session
    ...(!focusSession.active ? [
      { id: 'focus-start-core', category: 'Focus Mode', label: 'focus start --task pulse-core', shortcut: 'F + S', action: () => { startFocusSession('pulse-core'); onClose(); } },
      { id: 'focus-start-query', category: 'Focus Mode', label: 'focus start --task query-engine', shortcut: 'F + Q', action: () => { startFocusSession('query-engine'); onClose(); } }
    ] : [
      { id: 'focus-stop', category: 'Focus Mode', label: 'focus stop --completed', shortcut: 'F + X', action: () => { stopFocusSession(); onClose(); } }
    ]),

    // Data Source Switchers (Demo switchers mapped as real features)
    { id: 'src-local', category: 'Index Source', label: 'source select [local_repo]', shortcut: 'S + L', action: () => { setDemoState('normal'); onClose(); } },
    { id: 'src-indexing', category: 'Index Source', label: 'source select [indexing_db]', shortcut: 'S + I', action: () => { setDemoState('loading'); onClose(); } },
    { id: 'src-empty', category: 'Index Source', label: 'source select [empty_git_ref]', shortcut: 'S + E', action: () => { setDemoState('empty'); onClose(); } },
    { id: 'src-offline', category: 'Index Source', label: 'source select [daemon_offline]', shortcut: 'S + O', action: () => { setDemoState('error'); onClose(); } },

    // Projects deep dive
    ...projects.map(proj => ({
      id: `project-${proj.id}`,
      category: 'Workspace Projects',
      label: `open project: ${proj.name}`,
      shortcut: '↵ open',
      action: () => {
        setActiveTab('projects');
        setSelectedProjectId(proj.id);
        onClose();
      }
    }))
  ];

  // Filter commands by fuzzy queries
  const filtered = commands.filter(cmd => 
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  // Manage keyboard inputs in input bar
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action();
      }
    }
  };

  // Scroll active item into view
  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;
    const activeEl = listEl.children[selectedIndex];
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 select-none">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-bgbase/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Palette Container */}
      <div 
        className="relative w-full max-w-lg bg-bgpanel border border-borderbright rounded shadow-2xl overflow-hidden flex flex-col font-mono text-xs max-h-[360px]"
        role="combobox"
        aria-expanded="true"
        aria-haspopup="listbox"
        aria-label="Workspace shell command palette"
      >
        {/* Input Bar */}
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-borderdim bg-bgsurface shrink-0">
          <Search size={14} className="text-accent" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or repository target..."
            className="flex-1 bg-transparent text-textprimary border-none outline-none placeholder:text-textdim text-xs py-0.5"
            aria-autocomplete="list"
          />
          <button 
            onClick={onClose}
            className="p-0.5 hover:bg-bgactive rounded text-textdim hover:text-textprimary transition-colors"
            aria-label="Close command palette"
          >
            <X size={12} />
          </button>
        </div>

        {/* Action List */}
        <div 
          ref={listRef}
          className="flex-1 overflow-y-auto divide-y divide-borderdim/30 py-1"
          role="listbox"
        >
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-textdim">
              No matching commands or projects located.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  id={cmd.id}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => cmd.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3.5 py-2 transition-colors text-left border-l-2 ${
                    isSelected 
                      ? 'bg-bgactive border-accent text-textprimary' 
                      : 'border-transparent text-textsecondary hover:bg-bgactive/20'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Terminal size={12} className={isSelected ? 'text-accent' : 'text-textdim'} />
                    <div className="truncate">
                      <span className="text-[10px] text-textdim uppercase tracking-wider mr-2 font-bold shrink-0">{cmd.category}</span>
                      <span className="font-medium">{cmd.label}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-1.5 py-0.2 bg-bgbase border border-borderdim text-[9px] rounded text-textdim font-semibold uppercase">
                      {cmd.shortcut}
                    </span>
                    {isSelected && (
                      <CornerDownLeft size={10} className="text-accent" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-3 py-1.5 border-t border-borderdim bg-bgsurface shrink-0 flex justify-between text-[9px] text-textdim font-bold uppercase tracking-wider select-none">
          <span>↑↓ to navigate</span>
          <span>↵ to execute</span>
          <span>esc to exit</span>
        </div>

      </div>
    </div>
  );
}
