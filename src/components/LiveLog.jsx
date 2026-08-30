import React, { useState, useEffect, useRef } from 'react';

export default function LiveLog({ 
  logs, 
  setLogs, 
  focusSession, 
  startFocusSession, 
  stopFocusSession,
  projects,
  tasks,
  setFocusTargetTaskId
}) {
  const [input, setInput] = useState('');
  const logEndRef = useRef(null);
  const terminalInputRef = useRef(null);

  // Time stamp helper
  const getNowTime = () => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  // Scroll to bottom immediately on initial mount
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'auto' });
  }, []);

  // Auto scroll to bottom only when new log lines are actively appended
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Click container to focus input
  const handleContainerClick = () => {
    terminalInputRef.current?.focus();
  };

  // Process command outputs
  const handleCommandSubmit = (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    const time = getNowTime();
    
    // 1. Append user's command line to stdout
    const userLog = { time, content: `$ ${trimmedInput}` };
    const nextLogs = [...logs, userLog];

    // 2. Parse command name and arguments
    const parts = trimmedInput.split(' ');
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    let responses = [];

    switch (cmd) {
      case 'help':
        responses = [
          { time, content: "pulse shell utility v1.4.2" },
          { time, content: "available commands:" },
          { time, content: "  ls                     - list workspace repository trees" },
          { time, content: "  whoami                 - print active session developer info" },
          { time, content: "  status                 - check daemon telemetry & metrics status" },
          { time, content: "  focus start <task_id>  - start active timer on task hash" },
          { time, content: "  focus stop             - stop focus timer and log elapsed hours" },
          { time, content: "  clear                  - flush log outputs history buffer" }
        ];
        break;

      case 'clear':
        setLogs([]);
        setInput('');
        return;

      case 'whoami':
        responses = [
          { time, content: "user: alice@pulse.dev" },
          { time, content: "role: Lead Frontend Architect" },
          { time, content: "ssh key fingerprint: SHA256:4d8f...39a" }
        ];
        break;

      case 'status':
        responses = [
          { time, content: `session: ${focusSession.active ? 'active' : 'inactive'}` },
          { time, content: `active task: ${focusSession.active ? focusSession.taskId : 'none'}` },
          { time, content: "sync index rate: 15s" },
          { time, content: "daemon state: connected (listening on 127.0.0.1:5912)" }
        ];
        break;

      case 'ls':
        responses = [
          { time, content: "indexed workspace projects:" },
          ...projects.map(p => ({
            time,
            content: `  - ${p.name} [branch: ${p.branch}] (${p.status})`
          }))
        ];
        break;

      case 'focus':
        const subcmd = parts[1]?.toLowerCase();
        if (subcmd === 'start') {
          const taskId = parts[2];
          if (!taskId) {
            responses = [{ time, content: "focus: missing task target. usage: focus start <task_id>" }];
          } else {
            const taskExists = tasks.some(t => t.id === taskId);
            if (taskExists) {
              startFocusSession(taskId);
              if (setFocusTargetTaskId) setFocusTargetTaskId(taskId);
              setInput('');
              return; // startFocusSession will append its own log in App.jsx
            } else {
              responses = [{ time, content: `focus: task target [${taskId}] not found in manifest index` }];
            }
          }
        } else if (subcmd === 'stop') {
          if (focusSession.active) {
            stopFocusSession();
            setInput('');
            return; // stopFocusSession will append its own log in App.jsx
          } else {
            responses = [{ time, content: "focus: no active session running" }];
          }
        } else {
          responses = [{ time, content: "focus: invalid syntax. usage: focus start <task_id> | focus stop" }];
        }
        break;

      default:
        responses = [{ time, content: `pulse: command not found: ${cmd}` }];
    }

    setLogs([...nextLogs, ...responses]);
    setInput('');
  };

  return (
    <div 
      onClick={handleContainerClick}
      className="bg-bgbase border border-borderdim rounded p-4 flex flex-col h-[360px] font-mono text-[11px] text-textsecondary select-none cursor-text"
    >
      
      {/* Editor Tab Chrome */}
      <div className="flex items-center justify-between border-b border-borderdim pb-3 mb-3 shrink-0 select-none">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-status-progress animate-pulse" />
          <span className="text-xs lowercase text-textsecondary">pulse_stream.sh</span>
        </div>
        <span className="text-[9px] text-textdim uppercase font-bold">Interactive console stdout</span>
      </div>

      {/* Terminal Output Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        {logs.map((log, idx) => {
          const isCommand = log.content.startsWith('$');
          const isSuccess = log.content.startsWith('✓');
          const isWarning = log.content.includes('☕') || log.content.includes('[STREAM]');
          
          let textClass = 'text-textsecondary';
          if (isCommand) textClass = 'text-accent font-bold';
          else if (isSuccess) textClass = 'text-status-done';
          else if (isWarning) textClass = 'text-status-review';

          return (
            <div key={idx} className="flex items-start gap-3.5 leading-relaxed">
              <span className="text-textdim text-[10px] select-none shrink-0">{log.time}</span>
              <span className={`break-all ${textClass}`}>
                {log.content}
              </span>
            </div>
          );
        })}
        
        {/* Blinking Cursor Prompt Line with Input */}
        <div className="flex items-center gap-2 leading-relaxed pt-0.5 select-text">
          <span className="text-textdim text-[10px] select-none shrink-0">
            {getNowTime()}
          </span>
          <span className="text-accent font-bold shrink-0">$</span>
          <div className="flex-1 flex items-center min-w-0 relative">
            <input
              ref={terminalInputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleCommandSubmit}
              className="w-full bg-transparent border-none outline-none text-textprimary font-mono text-[11px] p-0 select-text"
              aria-label="Terminal command line prompt"
              placeholder="type 'help' to check commands..."
            />
            {input === '' && (
              <span className="absolute left-0 w-1.5 h-3.5 bg-accent cursor-blink select-none pointer-events-none" />
            )}
          </div>
        </div>
        <div ref={logEndRef} />
      </div>

    </div>
  );
}
