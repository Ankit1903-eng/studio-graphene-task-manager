import React from 'react';
import { Pencil, Trash2, Calendar, AlertTriangle } from 'lucide-react';

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const isOverdue = !task.completed && task.dueDate && task.dueDate < todayStr;

  const getHealth = () => {
    if (task.completed) return { color: '#22c55e', label: 'Healthy' };
    if (!task.dueDate) return { color: '#22c55e', label: 'Healthy' };
    
    const due = new Date(task.dueDate);
    const today = new Date(todayStr);
    const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { color: '#ef4444', label: 'Overdue' };
    if (diffDays <= 1) return { color: '#f59e0b', label: 'Approaching' };
    return { color: '#22c55e', label: 'Healthy' };
  };

  const health = getHealth();

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <article 
      className={`task-card ${isOverdue ? 'overdue' : ''} ${task.completed ? 'completed' : ''} priority-${(task.priority || 'Medium').toLowerCase()}`} 
      id={`task-card-${task.id}`}
    >
      <div className="task-header">
        <label className="checkbox-container" aria-label="Toggle Complete">
          <input
            type="checkbox"
            className="checkbox-input"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <div className="custom-checkbox">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </label>
        
        <div className="task-title-desc">
          <h3 className={`task-title ${task.completed ? 'completed' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span 
              className="health-indicator-dot animate-pulse" 
              style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                backgroundColor: health.color, 
                display: 'inline-block',
                boxShadow: `0 0 6px ${health.color}`,
                flexShrink: 0
              }} 
              title={`Task Health: ${health.label}`}
            />
            {task.title}
          </h3>
          <p className="task-desc">{task.description || ''}</p>
        </div>
      </div>


      <div className="task-meta">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {/* Priority Badge */}
          <span className={`badge priority-badge ${(task.priority || 'Medium').toLowerCase()}`}>
            {task.priority || 'Medium'}
          </span>

          {/* Completed Status Badge */}
          {task.completed && (
            <span className="badge completed-badge">
              Completed
            </span>
          )}

          {/* Due Date */}
          {task.dueDate && (
            <div className="task-date-badge" title={isOverdue ? 'This task is overdue' : 'Due date'}>
              {isOverdue ? <AlertTriangle size={13} /> : <Calendar size={13} />}
              <span>
                {isOverdue ? `Overdue: ` : ''}{formatDate(task.dueDate)}
              </span>
            </div>
          )}
        </div>

        <div className="task-actions">
          <button
            className="icon-btn"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            title="Edit task"
          >
            <Pencil size={16} />
          </button>
          <button
            className="icon-btn icon-btn-danger"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
