import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function OverdueBanner({ count, onFilterChange }) {
  if (count === 0) return null;

  return (
    <div 
      className="overdue-banner-container clickable animate-fade-in-down" 
      role="button" 
      tabIndex={0}
      onClick={() => onFilterChange && onFilterChange('overdue')}
      onKeyDown={(e) => {
        if (onFilterChange && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onFilterChange('overdue');
        }
      }}
    >
      <div className="overdue-banner-icon">
        <AlertTriangle size={18} />
      </div>
      <span className="overdue-banner-text">
        You have {count} overdue task{count > 1 ? 's' : ''} requiring attention. Click to view.
      </span>
    </div>
  );
}

