import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, RefreshCw, FileCode } from 'lucide-react';

export default function Settings() {
  const [config, setConfig] = useState({
    username: 'alice',
    workspaceRoot: import.meta.env.VITE_WORKSPACE_ROOT || '/workspace/pulse-dev',
    syncInterval: 15,
    enableWebhooks: true,
    accentTheme: 'dusty-clay',
    telemetry: false,
    editorBindings: 'default'
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = (key) => {
    setConfig(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (key, val) => {
    setConfig(prev => ({ ...prev, [key]: val }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Workspace configuration updated successfully.');
    }, 800);
  };

  return (
    <div className="space-y-6 select-none font-mono text-xs max-w-xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderdim pb-4">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-textprimary uppercase tracking-wider flex items-center gap-2">
            <SettingsIcon size={14} className="text-accent animate-spin-slow" />
            <span>Workspace Settings</span>
          </h2>
          <p className="text-[10px] text-textdim lowercase">configure local daemon parameters and environmental flags</p>
        </div>
      </div>

      {/* Editor Panel Form */}
      <div className="bg-bgpanel border border-borderdim rounded overflow-hidden">
        
        {/* Editor tab line */}
        <div className="h-9 bg-bgsurface border-b border-borderdim px-4 flex items-center gap-2 text-[10px] text-textsecondary">
          <FileCode size={11} className="text-accent" />
          <span>.pulsedev.json</span>
        </div>

        {/* Config Form Fields */}
        <div className="p-5 space-y-4">
          
          {/* Username */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-borderdim/40 pb-3">
            <div className="space-y-0.5">
              <span className="text-textprimary font-bold">"developer_handle"</span>
              <span className="text-[10px] text-textdim block">Active developer namespace handle.</span>
            </div>
            <input 
              type="text"
              value={config.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              className="bg-bgbase text-accent border border-borderdim focus:border-accent rounded px-2.5 py-1 w-full sm:w-48 text-right font-mono"
            />
          </div>

          {/* Workspace Root */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-borderdim/40 pb-3">
            <div className="space-y-0.5">
              <span className="text-textprimary font-bold">"workspace_root"</span>
              <span className="text-[10px] text-textdim block">Absolute path mapped to git index.</span>
            </div>
            <input 
              type="text"
              value={config.workspaceRoot}
              onChange={(e) => handleInputChange('workspaceRoot', e.target.value)}
              className="bg-bgbase text-accent border border-borderdim focus:border-accent rounded px-2.5 py-1 w-full sm:w-64 text-right font-mono truncate"
            />
          </div>

          {/* Sync Interval */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-borderdim/40 pb-3">
            <div className="space-y-0.5">
              <span className="text-textprimary font-bold">"sync_interval_seconds"</span>
              <span className="text-[10px] text-textdim block">Frequency of telemetry webhook pings.</span>
            </div>
            <select
              value={config.syncInterval}
              onChange={(e) => handleInputChange('syncInterval', parseInt(e.target.value))}
              className="bg-bgbase text-accent border border-borderdim focus:border-accent rounded px-2.5 py-1 font-mono cursor-pointer"
            >
              <option value="5">5 (Fast)</option>
              <option value="15">15 (Default)</option>
              <option value="30">30 (Eco)</option>
              <option value="60">60 (Slow)</option>
            </select>
          </div>

          {/* Webhooks (Toggle) */}
          <div className="flex items-center justify-between gap-3 border-b border-borderdim/40 pb-3">
            <div className="space-y-0.5">
              <span className="text-textprimary font-bold">"enable_git_stream"</span>
              <span className="text-[10px] text-textdim block">Listen for branch pushes and log activities.</span>
            </div>
            <button
              onClick={() => handleToggle('enableWebhooks')}
              className={`px-3 py-1 border rounded text-[10px] font-bold transition-all ${
                config.enableWebhooks 
                  ? 'border-status-done text-status-done bg-status-done/5'
                  : 'border-borderdim text-textdim bg-bgbase'
              }`}
            >
              {config.enableWebhooks ? '[TRUE]' : '[FALSE]'}
            </button>
          </div>

          {/* Telemetry (Toggle) */}
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-textprimary font-bold">"telemetry_reporting"</span>
              <span className="text-[10px] text-textdim block">Anonymously submit CPU timings to pulse core.</span>
            </div>
            <button
              onClick={() => handleToggle('telemetry')}
              className={`px-3 py-1 border rounded text-[10px] font-bold transition-all ${
                config.telemetry 
                  ? 'border-status-done text-status-done bg-status-done/5'
                  : 'border-borderdim text-textdim bg-bgbase'
              }`}
            >
              {config.telemetry ? '[TRUE]' : '[FALSE]'}
            </button>
          </div>

        </div>

        {/* Footer actions */}
        <div className="bg-bgsurface border-t border-borderdim p-4 flex justify-between items-center">
          <span className="text-[9px] text-textdim">* unsaved changes are highlighted in file stream</span>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-accent-foreground font-bold hover:bg-accent/90 rounded text-xs transition-colors shrink-0 disabled:opacity-50"
          >
            {isSaving ? <RefreshCw size={12} className="animate-spin" /> : <Save size={12} />}
            <span>[Save Manifest]</span>
          </button>
        </div>

      </div>

      {/* JSON representation preview */}
      <div className="space-y-2">
        <span className="text-[9px] uppercase tracking-wider text-textdim font-bold block">Live configuration stream</span>
        <pre className="bg-bgbase border border-borderdim rounded p-4 font-mono text-[10px] text-textsecondary leading-relaxed overflow-x-auto select-text">
          {`{
  "developer_handle": "${config.username}",
  "workspace_root": "${config.workspaceRoot}",
  "sync_interval_seconds": ${config.syncInterval},
  "enable_git_stream": ${config.enableWebhooks},
  "color_theme_accent": "${config.accentTheme}",
  "telemetry_reporting": ${config.telemetry},
  "editor_keybindings": "${config.editorBindings}"
}`}
        </pre>
      </div>

    </div>
  );
}
