import React from 'react';

export default function EmptyState({ isSearching, activeFilter, totalTasksCount, onAddTaskClick }) {
  if (totalTasksCount === 0) {
    return (
      <div className="empty-state" id="empty-state-initial">
        <div className="css-illustration" aria-hidden="true">
          <div className="ill-doc">
            <div className="ill-line l1"></div>
            <div className="ill-line l2"></div>
            <div className="ill-line l3"></div>
          </div>
          <div className="ill-check">
            <div className="ill-check-mark"></div>
          </div>
        </div>
        <h3>📋 No Tasks Yet</h3>
        <p>Create your first task and start organizing your work.</p>
        {onAddTaskClick && (
          <button className="btn btn-primary" onClick={onAddTaskClick} style={{ marginTop: '0.5rem' }}>
            Create a Task
          </button>
        )}
      </div>
    );
  }

  if (isSearching) {
    return (
      <div className="empty-state" id="empty-state-search">
        <div className="css-illustration" aria-hidden="true">
          <div className="ill-search-ring">
            <div className="ill-search-handle"></div>
          </div>
        </div>
        <h3>🔍 No Matching Tasks</h3>
        <p>Try a different search term.</p>
      </div>
    );
  }

  let filterMessage = 'Enjoy your day! Add a task to get started.';
  if (activeFilter === 'active') {
    filterMessage = "You don't have any active tasks right now. Great job!";
  } else if (activeFilter === 'completed') {
    filterMessage = "You haven't completed any tasks yet. Tick off some items to see them here!";
  }

  return (
    <div className="empty-state" id="empty-state-filtered">
      <div className="css-illustration" aria-hidden="true">
        <div className="ill-doc" style={{ opacity: 0.5 }}>
          <div className="ill-line l1"></div>
          <div className="ill-line l2"></div>
        </div>
        <div className="ill-badge-filter"></div>
      </div>
      <h3>No tasks in this filter</h3>
      <p>{filterMessage}</p>
    </div>
  );
}
