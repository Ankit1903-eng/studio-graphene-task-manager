import React from 'react';
import { Calendar } from 'lucide-react';

export default function UpcomingDeadlines({ tasks }) {
  const todayStr = new Date().toISOString().split('T')[0];
  
  // Filter active tasks with a due date today or in the future, sorted closest first
  const upcoming = tasks
    .filter(t => !t.completed && t.dueDate && t.dueDate >= todayStr)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);

  const getFriendlyDueString = (dateStr) => {
    const today = new Date(todayStr);
    const due = new Date(dateStr);
    const diffTime = due - today;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `In ${diffDays} Days`;
  };

  return (
    <div className="dashboard-widget">
      <h4 className="widget-title">Upcoming Deadlines</h4>
      
      {upcoming.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600 }}>
          No upcoming deadlines
        </div>
      ) : (
        <div className="deadlines-list">
          {upcoming.map(task => {
            const friendlyDue = getFriendlyDueString(task.dueDate);
            let statusClass = 'future';
            if (friendlyDue === 'Today') statusClass = 'urgent';
            else if (friendlyDue === 'Tomorrow') statusClass = 'upcoming';
            
            return (
              <div 
                key={task.id} 
                className={`deadline-item ${statusClass}`}
                title={`Due ${friendlyDue}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden', flex: 1, minWidth: 0 }}>
                  <Calendar size={14} style={{ 
                    color: statusClass === 'urgent' ? 'var(--danger)' : 
                           statusClass === 'upcoming' ? 'var(--warning)' : 
                           'var(--success)', 
                    flexShrink: 0 
                  }} />
                  <span className="deadline-title" style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{task.title}</span>
                </div>
                <span className="deadline-time">{friendlyDue}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

