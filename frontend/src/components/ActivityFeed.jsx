import React from 'react';
import { Check, Pencil, Trash2, Plus, RefreshCw } from 'lucide-react';

export default function ActivityFeed({ activities = [] }) {
  const getIcon = (type) => {
    const size = 13;
    switch (type) {
      case 'created':
        return <Plus size={size} />;
      case 'updated':
        return <Pencil size={size} />;
      case 'completed':
        return <Check size={size} />;
      case 'restored':
        return <RefreshCw size={size} />;
      case 'deleted':
        return <Trash2 size={size} />;
      default:
        return <Plus size={size} />;
    }
  };

  const formatRelativeTime = (act) => {
    if (!act.timestamp) return act.time || 'just now';
    
    const diffMs = Date.now() - act.timestamp;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins} min${diffMins === 1 ? '' : 's'} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
    return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  };

  const getSummary = () => {
    const lastCompleted = activities.find(act => act.type === 'completed');
    const lastCreated = activities.find(act => act.type === 'created');

    const formatActTime = (act) => {
      if (!act.timestamp) return 'some time ago';
      const diffMs = Date.now() - act.timestamp;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);
      
      if (diffMins < 1) return 'just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      return 'today';
    };

    const parts = [];
    if (lastCompleted) {
      parts.push(`Last completed: ${formatActTime(lastCompleted)}`);
    }
    if (lastCreated) {
      parts.push(`Last created: ${formatActTime(lastCreated)}`);
    }

    if (parts.length === 0) return null;
    return parts.join(' • ');
  };

  return (
    <div className="dashboard-widget">
      <h4 className="widget-title">Recent Activity</h4>
      
      {activities.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600 }}>
          No recent activity
        </div>
      ) : (
        <>
          <div className="activity-timeline">
            {activities.slice(0, 4).map(act => (
              <div key={act.id} className="activity-item">
                <div className={`activity-icon ${act.type}`}>
                  {getIcon(act.type)}
                </div>
                <div className="activity-info">
                  <span className="activity-text">{act.text}</span>
                  <span className="activity-time">{formatRelativeTime(act)}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ 
            marginTop: '1rem', 
            borderTop: '1px solid var(--border)', 
            paddingTop: '0.75rem', 
            fontSize: '0.725rem', 
            color: 'var(--text-secondary)', 
            fontWeight: 650, 
            textAlign: 'center' 
          }}>
            {getSummary()}
          </div>
        </>
      )}
    </div>
  );
}


