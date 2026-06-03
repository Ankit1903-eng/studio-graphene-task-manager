import React from 'react';
import { ListTodo, CheckCircle2, Clock, Layers } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber.jsx';

export default function Stats({ tasks, activeFilter, onFilterChange }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const totalCount = tasks.length;
  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;
  const overdueCount = tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length;

  const cards = [
    {
      id: 'all',
      label: 'Total Tasks',
      count: totalCount,
      icon: <Layers size={22} />,
      iconClass: 'total',
      elementId: 'stat-total'
    },
    {
      id: 'active',
      label: 'Active Tasks',
      count: activeCount,
      icon: <ListTodo size={22} />,
      iconClass: 'active',
      elementId: 'stat-active'
    },
    {
      id: 'completed',
      label: 'Completed Tasks',
      count: completedCount,
      icon: <CheckCircle2 size={22} />,
      iconClass: 'completed',
      elementId: 'stat-completed'
    },
    {
      id: 'overdue',
      label: 'Overdue Tasks',
      count: overdueCount,
      icon: <Clock size={22} />,
      iconClass: 'overdue',
      elementId: 'stat-overdue'
    }
  ];

  return (
    <section className="stats-grid" aria-label="Dashboard Statistics">
      {cards.map(card => {
        const isClickable = !!onFilterChange;
        const isActive = activeFilter === card.id;
        const cardClasses = `stat-card ${isClickable ? 'clickable' : ''} ${isActive ? 'active' : ''}`;

        return (
          <div 
            key={card.id}
            className={cardClasses} 
            id={card.elementId}
            onClick={() => isClickable && onFilterChange(card.id)}
            role={isClickable ? 'button' : undefined}
            tabIndex={isClickable ? 0 : undefined}
            onKeyDown={(e) => {
              if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onFilterChange(card.id);
              }
            }}
          >
            <div className={`stat-icon ${card.iconClass}`} aria-hidden="true">
              {card.icon}
            </div>
            <div className="stat-info">
              <span className="stat-label">{card.label}</span>
              <span className="stat-value">
                <AnimatedNumber value={card.count} />
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}

