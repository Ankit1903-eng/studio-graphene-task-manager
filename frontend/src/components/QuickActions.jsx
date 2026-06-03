import React from 'react';
import { Plus, Zap, Calendar, Check } from 'lucide-react';

export default function QuickActions({ activeFilter, onFilterChange, onAddTaskClick }) {
  const actions = [
    { id: 'high-priority', label: 'High Priority', icon: <Zap size={13} />, isFilter: true },
    { id: 'due-today', label: 'Due Today', icon: <Calendar size={13} />, isFilter: true },
    { id: 'completed', label: 'Completed', icon: <Check size={13} />, isFilter: true }
  ];

  return (
    <div className="quick-actions-bar" id="quick-actions-panel">
      <button 
        className="quick-action-btn btn-add"
        onClick={onAddTaskClick}
        title="Add new task"
      >
        <Plus size={13} />
        <span>New Task</span>
      </button>

      {actions.map(action => {
        const isActive = activeFilter === action.id;
        return (
          <button
            key={action.id}
            className={`quick-action-btn ${isActive ? 'active' : ''}`}
            onClick={() => onFilterChange(isActive ? 'all' : action.id)}
            aria-pressed={isActive}
          >
            {action.icon}
            <span>{action.label}</span>
          </button>
        );
      })}
    </div>
  );
}
