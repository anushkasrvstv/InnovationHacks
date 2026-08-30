import React, { useState, useMemo, useRef } from 'react';

export default function Heatmap({ heatmapData }) {
  const data = heatmapData || [];
  const [hoveredCell, setHoveredCell] = useState(null);
  const containerRef = useRef(null);

  // Group days into weeks (chunks of 7)
  const weeks = useMemo(() => {
    const result = [];
    for (let i = 0; i < data.length; i += 7) {
      result.push(data.slice(i, i + 7));
    }
    return result;
  }, [data]);

  // Color mapping based on contribution count using accent variables
  const getCellColorClass = (count) => {
    if (count === 0) return 'bg-bgactive/50 border border-borderdim/30';
    if (count <= 2) return 'bg-accent/20 border border-accent/10';
    if (count <= 5) return 'bg-accent/40 border border-accent/20';
    if (count <= 8) return 'bg-accent/70 border border-accent/35';
    return 'bg-accent border border-accent/50';
  };

  // Month labels mapping
  const monthLabels = useMemo(() => {
    const labels = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Scan through the columns (weeks) and place month labels when month changes
    weeks.forEach((week, colIdx) => {
      if (week && week[0]) {
        const dateObj = new Date(week[0].date);
        const monthName = months[dateObj.getMonth()];
        const prevWeek = weeks[colIdx - 1];
        
        if (!prevWeek) {
          labels.push({ text: monthName, index: colIdx });
        } else {
          const prevDate = new Date(prevWeek[0].date);
          if (prevDate.getMonth() !== dateObj.getMonth()) {
            labels.push({ text: monthName, index: colIdx });
          }
        }
      }
    });
    
    // Filter duplicates and space labels
    return labels;
  }, [weeks]);

  const handleMouseEnter = (cell, e) => {
    const rect = e.target.getBoundingClientRect();
    const parentRect = containerRef.current.getBoundingClientRect();
    setHoveredCell({
      ...cell,
      x: rect.left - parentRect.left + rect.width / 2,
      y: rect.top - parentRect.top - 36
    });
  };

  return (
    <div className="bg-bgpanel border border-borderdim rounded p-4 flex flex-col select-none relative" ref={containerRef}>
      
      {/* Tab Panel Header */}
      <div className="flex items-center justify-between border-b border-borderdim pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-mono text-xs text-textsecondary lowercase">contribution_calendar.log</span>
          <span className="font-mono text-[10px] text-textdim hidden sm:inline">- push heat index (past year)</span>
        </div>
      </div>

      {/* Grid container with custom horizontal scroll on mobile */}
      <div className="w-full overflow-x-auto pb-2 relative">
        <div className="min-w-[650px] flex flex-col">
          
          {/* Months Headers Row */}
          <div className="flex pl-8 mb-1 font-mono text-[8px] text-textdim relative h-4">
            {monthLabels.map((lbl, idx) => (
              <span 
                key={idx} 
                className="absolute" 
                style={{ left: `${lbl.index * 11.5 + 32}px` }}
              >
                {lbl.text}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            
            {/* Days indicator column */}
            <div className="flex flex-col justify-between font-mono text-[8px] text-textdim h-[75px] w-6 shrink-0 text-right pr-1 pt-0.5 leading-none">
              <span>Mon</span>
              <span className="invisible">Tue</span>
              <span>Wed</span>
              <span className="invisible">Thu</span>
              <span>Fri</span>
              <span className="invisible">Sat</span>
              <span className="invisible">Sun</span>
            </div>

            {/* Heatmap Grid */}
            <div className="flex gap-[2.5px] h-[77px]">
              {weeks.map((week, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-[2.5px]">
                  {week.map((day, dayIdx) => (
                    <button
                      key={dayIdx}
                      onMouseEnter={(e) => handleMouseEnter(day, e)}
                      onMouseLeave={() => setHoveredCell(null)}
                      aria-label={`${day.count} contributions on ${day.date}`}
                      className={`w-[9px] h-[9px] rounded-sm transition-all focus:ring-1 focus:ring-accent ${getCellColorClass(day.count)}`}
                    />
                  ))}
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Heatmap Legend */}
      <div className="flex items-center justify-end gap-2 mt-3 font-mono text-[9px] text-textdim">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-sm bg-bgactive/50 border border-borderdim/30" />
          <div className="w-2.5 h-2.5 rounded-sm bg-accent/20 border border-accent/10" />
          <div className="w-2.5 h-2.5 rounded-sm bg-accent/40 border border-accent/20" />
          <div className="w-2.5 h-2.5 rounded-sm bg-accent/70 border border-accent/35" />
          <div className="w-2.5 h-2.5 rounded-sm bg-accent border border-accent/50" />
        </div>
        <span>More</span>
      </div>

      {/* Hover Tooltip Overlay */}
      {hoveredCell && (
        <div 
          className="absolute bg-bgbase border border-borderbright px-2.5 py-1 rounded font-mono text-[9px] text-textprimary shadow-xl pointer-events-none z-20 transition-all duration-75 whitespace-nowrap -translate-x-1/2"
          style={{ 
            left: `${hoveredCell.x}px`, 
            top: `${hoveredCell.y}px`
          }}
        >
          <span className="font-bold text-accent">{hoveredCell.count} commits</span> on {hoveredCell.date}
        </div>
      )}

    </div>
  );
}
