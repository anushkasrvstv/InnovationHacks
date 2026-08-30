import React, { useState, useEffect, useRef } from 'react';
import { Bell, Search, Terminal, ChevronDown, CheckCircle, Database, GitBranch, X } from 'lucide-react';
import { mockNotifications } from '../data/mockData';

export default function Header({ 
  activeTab, 
  setActiveTab,
  searchQuery, 
  setSearchQuery, 
  demoState, 
  setDemoState,
  notifications,
  setNotifications,
  setSelectedProjectId
}) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isStateOpen, setIsStateOpen] = useState(false);
  const [notifTab, setNotifTab] = useState('all'); // all or unread

  const searchInputRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const stateRef = useRef(null);

  // Unread count
  const unreadCount = notifications.filter(n => !n.read).length;

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Focus search on '/' if not typing in an input
      if (e.key === '/' && document.activeElement !== searchInputRef.current && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      
      // Blur search / Close dropdowns on 'Escape'
      if (e.key === 'Escape') {
        searchInputRef.current?.blur();
        setIsNotifOpen(false);
        setIsProfileOpen(false);
        setIsStateOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Outside click handler
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
      if (stateRef.current && !stateRef.current.contains(e.target)) {
        setIsStateOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleNotifDismiss = (id, e) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleNotifClick = (notif) => {
    // Mark as read
    setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n));
    
    // Route to project detail
    if (notif.text.includes("PR") || notif.text.includes("auth-service")) {
      setActiveTab('projects');
      setSelectedProjectId('auth-service');
    } else if (notif.text.includes("Infrastructure") || notif.text.includes("pipeline")) {
      setActiveTab('projects');
      setSelectedProjectId('infra-deploy');
    } else {
      setActiveTab('projects');
      setSelectedProjectId('pulse-core');
    }
    setIsNotifOpen(false);
  };

  const filteredNotifs = notifications.filter(n => {
    if (notifTab === 'unread') return !n.read;
    return true;
  });

  return (
    <header className="h-12 bg-bgsurface border-b border-borderdim px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 select-none">
      
      {/* Monospace Path Breadcrumbs */}
      <div className="flex items-center gap-1.5 font-mono text-[11px] text-textsecondary truncate">
        <span className="text-textdim font-semibold">pulse.dev</span>
        <span className="text-textdim">/</span>
        <span className="text-textsecondary">{activeTab}</span>
      </div>

      {/* Action Area */}
      <div className="flex items-center gap-4">
        
        {/* Shortcut-Aware Search */}
        <div className="relative hidden sm:block">
          <span className="absolute inset-y-0 left-2.5 flex items-center pointer-events-none text-textdim">
            <Search size={12} />
          </span>
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or tasks..."
            aria-label="Search dashboard content"
            className="w-48 md:w-60 bg-bgbase text-textprimary border border-borderdim rounded px-8 py-1 text-xs font-mono focus:border-accent transition-colors"
          />
          <kbd className="absolute right-2 top-1.5 px-1.5 py-0.2 bg-bgactive border border-borderbright rounded font-mono text-[9px] text-textdim pointer-events-none select-none">
            /
          </kbd>
        </div>

        {/* Active Branch Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-1 bg-bgactive border border-borderbright rounded font-mono text-[9px] text-textsecondary select-none">
          <GitBranch size={11} className="text-status-progress" />
          <span className="text-textdim uppercase text-[8px] font-semibold">branch:</span>
          <span className="text-textprimary font-bold">feature/indexing</span>
        </div>

        {/* Workspace Source Selector */}
        <div className="relative flex items-center gap-1.5" ref={stateRef}>
          <span className="font-mono text-[9px] text-textdim uppercase tracking-wider hidden md:inline">source:</span>
          <button
            onClick={() => setIsStateOpen(!isStateOpen)}
            aria-expanded={isStateOpen}
            aria-haspopup="listbox"
            aria-label="Select data source index"
            className="flex items-center gap-1.5 px-2 py-1 bg-bgactive border border-borderbright hover:border-accent rounded text-[10px] font-mono text-textsecondary transition-all animate-none"
          >
            <Database size={11} className="text-accent" />
            <span className="text-[9px] font-semibold text-textprimary">
              {demoState === 'normal' ? '[local_repo]' :
               demoState === 'loading' ? '[indexing_db]' :
               demoState === 'empty' ? '[empty_git_ref]' : '[daemon_offline]'}
            </span>
            <ChevronDown size={10} className="text-textdim" />
          </button>
          
          {isStateOpen && (
            <div className="absolute right-0 mt-1.5 w-48 bg-bgpanel border border-borderbright rounded shadow-lg z-50 py-1 font-mono text-[11px] top-full">
              <div className="px-2.5 py-1 text-[9px] text-textdim uppercase border-b border-borderdim font-bold">Workspace Index Source</div>
              {[
                { id: 'normal', label: '[local_repo]' },
                { id: 'loading', label: '[indexing_db]' },
                { id: 'empty', label: '[empty_git_ref]' },
                { id: 'error', label: '[daemon_offline]' }
              ].map((state) => (
                <button
                  key={state.id}
                  onClick={() => {
                    setDemoState(state.id);
                    setIsStateOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 transition-colors ${
                    demoState === state.id 
                      ? 'text-accent bg-bgactive/50 font-bold' 
                      : 'text-textsecondary hover:text-textprimary hover:bg-bgactive/20'
                  }`}
                >
                  &gt; {state.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            aria-expanded={isNotifOpen}
            aria-haspopup="true"
            aria-label={`Notifications, ${unreadCount} unread`}
            className="relative p-1.5 hover:bg-bgactive/50 rounded text-textsecondary hover:text-textprimary transition-all"
          >
            <Bell size={14} />
            {unreadCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-accent text-accent-foreground font-mono text-[8px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-1.5 w-72 bg-bgpanel border border-borderbright rounded shadow-lg z-50 py-1">
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-borderdim bg-bgsurface">
                <span className="font-mono text-[10px] text-textdim uppercase font-bold">Alert Inbox</span>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllRead}
                    className="font-mono text-[9px] text-accent hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* All / Unread filter tabs */}
              <div className="flex border-b border-borderdim bg-bgsurface font-mono text-[9px] select-none">
                <button
                  onClick={() => setNotifTab('all')}
                  className={`flex-1 text-center py-1.5 font-bold transition-all ${
                    notifTab === 'all' 
                      ? 'text-accent border-b border-accent bg-bgactive/10' 
                      : 'text-textdim hover:text-textsecondary'
                  }`}
                >
                  All ({notifications.length})
                </button>
                <button
                  onClick={() => setNotifTab('unread')}
                  className={`flex-1 text-center py-1.5 font-bold transition-all ${
                    notifTab === 'unread' 
                      ? 'text-accent border-b border-accent bg-bgactive/10' 
                      : 'text-textdim hover:text-textsecondary'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
              </div>

              <ul className="max-h-60 overflow-y-auto divide-y divide-borderdim">
                {filteredNotifs.length === 0 ? (
                  <li className="px-4 py-4 font-mono text-[10px] text-textdim text-center">No alerts in category.</li>
                ) : (
                  filteredNotifs.map((notif) => (
                    <li 
                      key={notif.id} 
                      onClick={() => handleNotifClick(notif)}
                      className={`p-3 font-mono text-[10px] transition-colors cursor-pointer flex justify-between gap-2 items-start group ${
                        notif.read ? 'bg-transparent text-textsecondary hover:bg-bgactive/10' : 'bg-bgactive/20 text-textprimary hover:bg-bgactive/30'
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${notif.read ? 'bg-textdim' : 'bg-accent'}`} />
                        <div className="space-y-0.5 min-w-0">
                          <p className="leading-relaxed">{notif.text}</p>
                          <span className="text-[9px] text-textdim block">{notif.timestamp}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => handleNotifDismiss(notif.id, e)}
                        className="p-1 hover:bg-bgactive/65 rounded text-textdim hover:text-textprimary opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Dismiss alert"
                      >
                        <X size={10} />
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            aria-expanded={isProfileOpen}
            aria-haspopup="true"
            aria-label="User profile settings"
            className="flex items-center gap-1.5 p-1 hover:bg-bgactive/50 rounded transition-all"
          >
            <div className="w-5 h-5 rounded bg-accent text-accent-foreground font-mono text-[10px] font-bold flex items-center justify-center">
              A
            </div>
            <ChevronDown size={10} className="text-textsecondary" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-1.5 w-44 bg-bgpanel border border-borderbright rounded shadow-lg z-50 py-1 font-mono text-[11px]">
              <div className="px-3 py-1.5 border-b border-borderdim">
                <p className="text-[10px] text-textprimary font-bold">alice@pulse.dev</p>
                <p className="text-[9px] text-textdim font-mono">Lead Frontend Dev</p>
              </div>
              <button 
                onClick={() => { setIsProfileOpen(false); alert('Git checkout configured.'); }}
                className="w-full text-left px-3 py-1.5 text-textsecondary hover:text-textprimary hover:bg-bgactive/20"
              >
                Profile settings
              </button>
              <button 
                onClick={() => { setIsProfileOpen(false); alert('SSH keys re-indexed.'); }}
                className="w-full text-left px-3 py-1.5 text-textsecondary hover:text-textprimary hover:bg-bgactive/20 border-b border-borderdim"
              >
                Active SSH keys
              </button>
              <button 
                onClick={() => { setIsProfileOpen(false); alert('Logging out of workspace.'); }}
                className="w-full text-left px-3 py-1.5 text-red-400 hover:text-red-300 hover:bg-bgactive/20"
              >
                Disconnect session
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
