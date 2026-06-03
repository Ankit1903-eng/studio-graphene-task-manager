import React from 'react';
import TaskItem from './TaskItem.jsx';
import EmptyState from './EmptyState.jsx';

export default function TaskList({ tasks, totalTasksCount, onToggle, onEdit, onDelete, isSearching, activeFilter, onAddTaskClick }) {
  if (tasks.length === 0) {
    return (
      <EmptyState 
        isSearching={isSearching} 
        activeFilter={activeFilter} 
        totalTasksCount={totalTasksCount} 
        onAddTaskClick={onAddTaskClick}
      />
    );
  }

  return (
    <section className="tasks-section" aria-label="Tasks List">
      <div className="tasks-grid">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}

