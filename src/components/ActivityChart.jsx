import React, { useState } from 'react';
import { 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ComposedChart,
  Brush
} from 'recharts';
import { GitCommit, CheckSquare } from 'lucide-react';

export default function ActivityChart({ chartData }) {
  const [period, setPeriod] = useState('weekly'); // weekly or monthly
  const [visibleSeries, setVisibleSeries] = useState({
    commits: true,
    tasks: true
  });
  
  const [clickedPoint, setClickedPoint] = useState(null);

  const selectedChartData = chartData ? chartData[period] : [];

  const handleLegendClick = (seriesName) => {
    setVisibleSeries(prev => {
      const next = { ...prev, [seriesName]: !prev[seriesName] };
      if (!next.commits && !next.tasks) return prev;
      return next;
    });
  };

  // Connected log events matching data points
  const dayActions = {
    'Mon': '✓ pulse-core: Initial configs and sidebar scaffolding compiled successfully',
    'Tue': '✓ design-system: Released v2.1 theme color maps and focus variables',
    'Wed': '✓ query-engine: Added ast tokenizer and database file indexing rules',
    'Thu': '✓ auth-service: PR #182 merged by Bob (hotfix/session-expiry)',
    'Fri': '✓ pulse-core: Setup automated GitHub Actions build workflow',
    'Sat': '✓ query-engine: Completed local sqlite WASM speed benchmark index testing',
    'Sun': '✓ infra-deploy: ALB ingress routing and helm configuration updates',
    'Wk 1': '✓ core: setup initial scaffolding, eslint rules and configs',
    'Wk 2': '✓ design-system & core: completed explorer branches and shell menu',
    'Wk 3': '✓ query-engine: compiled WASM tokenizer search index cache',
    'Wk 4': '✓ auth-service: rotated session keys and finalized security middleware'
  };

  const handleChartClick = (state) => {
    if (state && state.activePayload && state.activePayload.length) {
      const pointData = state.activePayload[0].payload;
      setClickedPoint({
        name: pointData.name,
        commits: pointData.commits,
        tasks: pointData.tasks,
        action: dayActions[pointData.name] || '✓ system: uploaded daemon telemetry metrics'
      });
    }
  };

  // Custom tooltips matching the IDE theme
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bgpanel border border-borderbright p-3 rounded font-mono text-[11px] shadow-xl space-y-1.5">
          <p className="text-textprimary border-b border-borderdim pb-1 font-bold">{period === 'weekly' ? `Day: ${label}` : label}</p>
          {payload.map((entry) => (
            <div key={entry.name} className="flex items-center gap-4 justify-between">
              <span className="flex items-center gap-1.5" style={{ color: entry.color }}>
                {entry.name === 'commits' ? <GitCommit size={10} /> : <CheckSquare size={10} />}
                <span>{entry.name}</span>
              </span>
              <span className="font-bold text-textprimary">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-bgpanel border border-borderdim rounded p-4 flex flex-col h-[360px] select-none">
      
      {/* Editor Tab Style Panel Header */}
      <div className="flex items-center justify-between border-b border-borderdim pb-3 mb-4 shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-xs text-textsecondary lowercase">activity_index.json</span>
          <span className="font-mono text-[10px] text-textdim hidden sm:inline">- commits vs tasks completed</span>
        </div>
        
        {/* Weekly/Monthly Period Toggle */}
        <div className="flex items-center bg-bgbase border border-borderdim rounded p-0.5 font-mono text-[10px]">
          <button
            onClick={() => {
              setPeriod('weekly');
              setClickedPoint(null);
            }}
            className={`px-2 py-0.5 rounded transition-all ${
              period === 'weekly' 
                ? 'bg-bgactive text-accent font-bold' 
                : 'text-textsecondary hover:text-textprimary'
            }`}
          >
            [Weekly]
          </button>
          <button
            onClick={() => {
              setPeriod('monthly');
              setClickedPoint(null);
            }}
            className={`px-2 py-0.5 rounded transition-all ${
              period === 'monthly' 
                ? 'bg-bgactive text-accent font-bold' 
                : 'text-textsecondary hover:text-textprimary'
            }`}
          >
            [Monthly]
          </button>
        </div>
      </div>

      {/* Interactive Legend and Metric Overview */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-[10px] text-textsecondary px-2 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleLegendClick('commits')}
            className={`flex items-center gap-1.5 px-2 py-0.5 border rounded transition-colors ${
              visibleSeries.commits 
                ? 'border-accent/40 bg-accent/5 text-textprimary' 
                : 'border-transparent text-textdim line-through hover:text-textsecondary'
            }`}
          >
            <span className="w-2 h-2 rounded bg-accent shrink-0" />
            <span>commits</span>
          </button>
          <button 
            onClick={() => handleLegendClick('tasks')}
            className={`flex items-center gap-1.5 px-2 py-0.5 border rounded transition-colors ${
              visibleSeries.tasks 
                ? 'border-status-progress/40 bg-status-progress/5 text-textprimary' 
                : 'border-transparent text-textdim line-through hover:text-textsecondary'
            }`}
          >
            <span className="w-2 h-2 rounded bg-status-progress shrink-0" />
            <span>tasks completed</span>
          </button>
        </div>
        <div className="text-textdim text-[9px] hidden sm:block">
          *Click series to isolate / Click point for details
        </div>
      </div>

      {/* Recharts Container */}
      <div className="flex-1 min-h-0 w-full font-mono text-[9px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={selectedChartData}
            onClick={handleChartClick}
            margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--status-progress))" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="hsl(var(--status-progress))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border-dim))" vertical={false} />
            
            <XAxis 
              dataKey="name" 
              stroke="hsl(var(--text-dim))" 
              tickLine={false}
              axisLine={{ stroke: 'hsl(var(--border-dim))' }}
            />
            
            <YAxis 
              stroke="hsl(var(--text-dim))" 
              tickLine={false}
              axisLine={{ stroke: 'hsl(var(--border-dim))' }}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--bg-active))', opacity: 0.2 }} />
            
            {visibleSeries.commits && (
              <Area 
                name="commits"
                type="monotone" 
                dataKey="commits" 
                stroke="hsl(var(--accent))" 
                fillOpacity={1} 
                fill="url(#colorCommits)" 
                strokeWidth={2}
              />
            )}
            
            {visibleSeries.tasks && (
              <Area 
                name="tasks completed"
                type="monotone" 
                dataKey="tasks" 
                stroke="hsl(var(--status-progress))" 
                fillOpacity={1} 
                fill="url(#colorTasks)" 
                strokeWidth={1.5}
                strokeDasharray="4 2"
              />
            )}

            {/* Range Scrubber Zoom Slider */}
            <Brush 
              dataKey="name" 
              height={16} 
              stroke="hsl(var(--border-bright))" 
              fill="hsl(var(--bg-base))"
              tickFormatter={() => ""}
            />

          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Click Details Monospace Banner */}
      {clickedPoint && (
        <div className="mt-2.5 px-3 py-1.5 bg-bgbase/40 border border-borderdim rounded font-mono text-[10px] text-textsecondary flex justify-between gap-4 items-center shrink-0">
          <div className="truncate">
            <span className="text-accent font-bold">[{clickedPoint.name}]</span>
            <span className="text-textdim ml-1.5">commits:</span> <span className="text-textprimary font-semibold">{clickedPoint.commits}</span>
            <span className="text-textdim ml-2">tasks:</span> <span className="text-textprimary font-semibold">{clickedPoint.tasks}</span>
            <span className="text-textdim mx-2">|</span>
            <span className="text-status-done font-medium">{clickedPoint.action}</span>
          </div>
          <button 
            onClick={() => setClickedPoint(null)} 
            className="text-textdim hover:text-textprimary hover:underline font-bold text-[9px] shrink-0"
            aria-label="Dismiss details"
          >
            [CLOSE]
          </button>
        </div>
      )}

    </div>
  );
}
