import React from 'react';

export default function DoughnutChart({ tasks }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const overdueCount = tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length;
  const activeCount = totalCount - completedCount - overdueCount; // active but not overdue

  const completionRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // SVG circle math
  const radius = 38;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius; // ~238.76

  // Fractions
  const completedPct = totalCount === 0 ? 0 : completedCount / totalCount;
  const activePct = totalCount === 0 ? 0 : activeCount / totalCount;
  const overduePct = totalCount === 0 ? 0 : overdueCount / totalCount;

  // Stroke Dash arrays & offsets
  const completedDash = completedPct * circumference;
  const activeDash = activePct * circumference;
  const overdueDash = overduePct * circumference;

  // Stack offsets
  const completedOffset = circumference;
  const activeOffset = circumference - completedDash;
  const overdueOffset = circumference - completedDash - activeDash;

  return (
    <div className="dashboard-widget">
      <h4 className="widget-title">Task Allocation</h4>
      
      {totalCount === 0 ? (
        <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600 }}>
          No data available
        </div>
      ) : (
        <div className="chart-widget-content">
          <div className="chart-svg-container">
            <svg width="120" height="120" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="transparent"
                stroke="var(--bg-element)"
                strokeWidth={strokeWidth}
              />
              {/* Completed tasks segment */}
              {completedDash > 0 && (
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="transparent"
                  stroke="var(--success)"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${completedDash} ${circumference}`}
                  strokeDashoffset={completedOffset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
              )}
              {/* Active tasks segment */}
              {activeDash > 0 && (
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="transparent"
                  stroke="var(--primary)"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${activeDash} ${circumference}`}
                  strokeDashoffset={activeOffset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
              )}
              {/* Overdue tasks segment */}
              {overdueDash > 0 && (
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="transparent"
                  stroke="var(--danger)"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${overdueDash} ${circumference}`}
                  strokeDashoffset={overdueOffset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
              )}
            </svg>
            
            <div className="chart-center-text">
              <span className="chart-center-val">{completionRate}%</span>
              <span className="chart-center-lbl">Done</span>
            </div>
          </div>

          <div className="chart-legend">
            <div className="chart-legend-item">
              <span className="chart-legend-dot completed"></span>
              <span>Completed ({completedCount})</span>
            </div>
            <div className="chart-legend-item">
              <span className="chart-legend-dot active"></span>
              <span>Active ({activeCount})</span>
            </div>
            <div className="chart-legend-item">
              <span className="chart-legend-dot overdue"></span>
              <span>Overdue ({overdueCount})</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
