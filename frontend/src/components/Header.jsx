import React from 'react';
import { CheckSquare, CalendarDays } from 'lucide-react';

export default function Header({ onAddTaskClick, activeCount = 0, overdueCount = 0, completionRate = 0 }) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formattedDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  const getMotivationalInsight = () => {
    if (activeCount === 0 && completionRate > 0) {
      return "🎉 Amazing! You've cleared all your tasks for this week.";
    }
    if (completionRate >= 70) {
      return `📈 Your productivity increased by 15% this week. Keep going!`;
    }
    return `💡 You completed tasks recently. Only ${activeCount} task${activeCount === 1 ? '' : 's'} left to reach your goal.`;
  };

  return (
    <header className="app-header animate-fade-in-down">
      <div className="header-top">
        <div className="logo-section">
          <div className="logo-container">
            <CheckSquare className="logo-icon" strokeWidth={2.5} />
          </div>
          <h1>TaskFlow</h1>
          <span className="branding-badge">Workspace</span>
        </div>
        
        <div className="header-actions">
          <button 
            className="btn btn-primary"
            onClick={onAddTaskClick}
            aria-label="Add Task"
            id="add-task-btn"
          >
            <span>Add Task</span>
          </button>
          <div className="avatar-circle" title="Ankit Rawat">AR</div>
        </div>
      </div>
      
      <div className="header-bottom">
        <div className="welcome-section">
          <h2>👋 {getGreeting()}, Guest</h2>
          <p className="welcome-subtitle">
            Let's make today productive.
          </p>
          <div className="welcome-badge">
            {getMotivationalInsight()}
          </div>
          <div className="header-stats-row">
            <span className="header-stats-item">
              <span className="header-stats-dot primary"></span>
              {activeCount} Active Task{activeCount === 1 ? '' : 's'}
            </span>
            <span className="header-stats-item">
              <span className="header-stats-dot danger"></span>
              {overdueCount} Overdue Task{overdueCount === 1 ? '' : 's'}
            </span>
            <span className="header-stats-item">
              <span className="header-stats-dot success"></span>
              {completionRate}% Completion Rate
            </span>
          </div>
        </div>
        <div className="date-display">
          <CalendarDays size={14} className="date-icon" />
          <span>{formattedDate}</span>
        </div>
      </div>
    </header>
  );
}



