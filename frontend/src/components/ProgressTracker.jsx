import React from 'react';

export default function ProgressTracker({ tasks }) {
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const completionRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span className="progress-label">Overall Progress</span>
        <span className="progress-stats-text">
          {completedCount} of {totalCount} task{totalCount === 1 ? '' : 's'} completed
        </span>
      </div>
      
      <div className="progress-body" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.25rem' }}>
        <div className="progress-bar-bg" style={{ flex: 1 }}>
          <div 
            className="progress-bar-fill" 
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
        <span className="progress-pct" style={{ minWidth: '2.5rem', textAlign: 'right' }}>
          {completionRate}%
        </span>
      </div>
    </div>
  );
}
