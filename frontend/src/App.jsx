const API_URL = "https://studio-graphene-task-manager.onrender.com";
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import TaskList from './components/TaskList.jsx';
import TaskForm from './components/TaskForm.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import ToastContainer from './components/Toast.jsx';
import OverdueBanner from './components/OverdueBanner.jsx';
import DoughnutChart from './components/DoughnutChart.jsx';
import ProductivityScore from './components/ProductivityScore.jsx';
import ProgressTracker from './components/ProgressTracker.jsx';
import UpcomingDeadlines from './components/UpcomingDeadlines.jsx';
import ActivityFeed from './components/ActivityFeed.jsx';
import Footer from './components/Footer.jsx';
import Stats from './components/Stats.jsx';
import TopPerformer from './components/TopPerformer.jsx';
import ProductivityStreak from './components/ProductivityStreak.jsx';
import QuickActions from './components/QuickActions.jsx';
import Achievements from './components/Achievements.jsx';
import { AlertCircle } from 'lucide-react';

const TaskSkeleton = () => (
  <div
    className="task-card"
    style={{
      minHeight: '140px',
      background: 'linear-gradient(90deg, #f8f9fa 25%, #eef2f5 50%, #f8f9fa 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite linear',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    }}
  >
    <div style={{ height: '16px', width: '50%', backgroundColor: 'var(--border)', borderRadius: '4px' }}></div>
    <div style={{ height: '12px', width: '80%', backgroundColor: 'var(--border)', borderRadius: '4px', marginTop: '0.25rem' }}></div>
    <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', width: '100%', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
      <div style={{ height: '20px', width: '60px', backgroundColor: 'var(--border)', borderRadius: '4px' }}></div>
      <div style={{ height: '20px', width: '80px', backgroundColor: 'var(--border)', borderRadius: '4px' }}></div>
    </div>
  </div>
);

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Loading and error states for API requests
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  // Banner dismissible state
  const [isDeadlineBannerDismissed, setIsDeadlineBannerDismissed] = useState(false);

  // Activities log feed from localStorage
  const [activities, setActivities] = useState(() => {
    try {
      // Clear existing localStorage activity history once to purge all old test/demo entries
      const clearedFlag = localStorage.getItem('taskflow_activity_purged_v1');
      if (!clearedFlag) {
        localStorage.removeItem('taskflow_activity_feed');
        localStorage.setItem('taskflow_activity_purged_v1', 'true');
        return [];
      }

      const saved = localStorage.getItem('taskflow_activity_feed');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Exclude any remaining test/demo entries containing "water" (case-insensitive)
        const cleaned = parsed.filter(act => {
          if (!act || !act.text) return false;
          return !act.text.toLowerCase().includes('water');
        });
        localStorage.setItem('taskflow_activity_feed', JSON.stringify(cleaned));
        return cleaned;
      }
      return [];
    } catch (e) {
      return [];
    }
  });

  const hasCheckedDeadlines = useRef(false);

  // Fetch tasks on initial render
  useEffect(() => {
    fetchTasks();
  }, []);

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        document.activeElement.tagName === 'INPUT' ||
        document.activeElement.tagName === 'TEXTAREA'
      ) {
        if (e.key === 'Escape') {
          setIsFormOpen(false);
          setEditingTask(null);
          setDeletingTaskId(null);
        }
        return;
      }

      if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        openCreateForm();
      } else if (e.key === '/') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-input');
        if (searchInput) searchInput.focus();
      } else if (e.key === 'Escape') {
        setIsFormOpen(false);
        setEditingTask(null);
        setDeletingTaskId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Check deadlines once tasks are loaded
  useEffect(() => {
    if (tasks.length > 0 && !hasCheckedDeadlines.current) {
      hasCheckedDeadlines.current = true;

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = today.toISOString().split('T')[0];

      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const threeDaysOut = new Date(today);
      threeDaysOut.setDate(today.getDate() + 3);
      const threeDaysOutStr = threeDaysOut.toISOString().split('T')[0];

      tasks.forEach(task => {
        if (!task.completed && task.dueDate) {
          const due = task.dueDate;
          if (due === todayStr) {
            addToast(`Due Today: "${task.title}"`, 'error');
          } else if (due === tomorrowStr) {
            addToast(`⏰ Reminder: "${task.title}" is due tomorrow.`, 'info');
          } else if (due > tomorrowStr && due <= threeDaysOutStr) {
            addToast(`Upcoming Deadline: "${task.title}"`, 'info');
          }
        }
      });
    }
  }, [tasks]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const logActivity = (text, type) => {
    const newAct = {
      id: Date.now() + Math.random().toString(36).substring(2, 9),
      text,
      type,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };
    setActivities(prev => {
      const updated = [newAct, ...prev].slice(0, 10);
      localStorage.setItem('taskflow_activity_feed', JSON.stringify(updated));
      return updated;
    });
  };

  const fetchTasks = async () => {
    setIsLoading(true);
    setApiError(null);
    try {
      const res = await fetch(`${API_URL}/api/tasks`);
      if (!res.ok) throw new Error('Failed to fetch tasks from server');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setApiError(err.message || 'Unable to connect to the backend server.');
      addToast('Error loading tasks.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateOrUpdateTask = async (formData) => {
    try {
      if (editingTask) {
        // Edit mode (PUT)
        const res = await fetch(`${API_URL}/api/tasks/${editingTask.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || 'Failed to update task');
        }
        const updated = await res.json();
        setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
        addToast('Task Updated', 'info');
        logActivity(`Task updated: "${updated.title}"`, 'updated');
      } else {
        // Create mode (POST)
        const res = await fetch(`${API_URL}/api/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || 'Failed to create task');
        }
        const created = await res.json();
        setTasks(prev => [created, ...prev]);
        addToast('Task Added', 'success');
        logActivity(`Task created: "${created.title}"`, 'created');
      }
      setIsFormOpen(false);
      setEditingTask(null);
    } catch (err) {
      console.error(err);
      addToast(err.message || 'Error saving task.', 'error');
    }
  };

  const handleToggleCompleted = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/tasks/${id}/toggle`, {
        method: 'PATCH'
      });
      if (!res.ok) throw new Error('Failed to toggle task completion');
      const updated = await res.json();
      setTasks(prev => prev.map(t => t.id === id ? updated : t));

      const statusMsg = updated.completed ? '🎉 Great Job! Task completed successfully.' : 'Task Restored';
      addToast(statusMsg, updated.completed ? 'completed' : 'restored');
      logActivity(`Task ${updated.completed ? 'completed' : 'reopened'}: "${updated.title}"`, updated.completed ? 'completed' : 'updated');
    } catch (err) {
      console.error(err);
      addToast('Error updating status.', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingTaskId) return;
    try {
      const taskToDelete = tasks.find(t => t.id === deletingTaskId);
      const titleToDelete = taskToDelete ? taskToDelete.title : 'Task';

      const res = await fetch(`${API_URL}/api/tasks/${deletingTaskId}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete task');
      setTasks(prev => prev.filter(t => t.id !== deletingTaskId));
      addToast('Task Deleted', 'delete');
      logActivity(`Task deleted: "${titleToDelete}"`, 'deleted');
    } catch (err) {
      console.error(err);
      addToast('Error deleting task.', 'error');
    } finally {
      setDeletingTaskId(null);
    }
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const openCreateForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  // Filter and search tasks logic
  const todayStr = new Date().toISOString().split('T')[0];
  const filteredTasks = tasks.filter(task => {
    // 1. Search filter
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    // 2. Tab/Action filter
    if (filter === 'active') {
      return !task.completed;
    }
    if (filter === 'completed') {
      return task.completed;
    }
    if (filter === 'overdue') {
      return !task.completed && task.dueDate && task.dueDate < todayStr;
    }
    if (filter === 'high-priority') {
      return task.priority === 'High';
    }
    if (filter === 'due-today') {
      return task.dueDate === todayStr;
    }
    return true; // 'all'
  });

  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = totalCount - completedCount;
  const overdueCount = tasks.filter(task => !task.completed && task.dueDate && task.dueDate < todayStr).length;
  const completionRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // 24–48 Hours urgent alert calculations
  const getNearestUpcomingTask = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = today.toISOString().split('T')[0];

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    const urgentTasks = tasks.filter(t => !t.completed && (t.dueDate === todayStr || t.dueDate === tomorrowStr));
    if (urgentTasks.length === 0) return null;

    return urgentTasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  };

  const nearestUpcomingTask = getNearestUpcomingTask();

  return (
    <div className="app-container">
      <Header
        onAddTaskClick={openCreateForm}
        activeCount={activeCount}
        overdueCount={overdueCount}
        completionRate={completionRate}
      />

      {/* Dynamic Alerts Banner Group */}
      {((nearestUpcomingTask && !isDeadlineBannerDismissed) || overdueCount > 0) && (
        <div className="banners-container" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {nearestUpcomingTask && !isDeadlineBannerDismissed && (
            <div
              className="upcoming-banner animate-fade-in-down"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.875rem 1.25rem',
                backgroundColor: 'var(--warning-subtle)',
                border: '1px solid hsla(38, 92%, 48%, 0.15)',
                borderLeft: '4px solid var(--warning)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--warning)',
                fontSize: '0.875rem',
                fontWeight: 650,
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>⚠️</span>
                <span>
                  Upcoming Deadline: Task <strong>"{nearestUpcomingTask.title}"</strong> is due {nearestUpcomingTask.dueDate === todayStr ? 'Today' : 'Tomorrow'}!
                </span>
              </div>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--warning)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  fontWeight: 700
                }}
                onClick={() => setIsDeadlineBannerDismissed(true)}
                aria-label="Dismiss banner"
              >
                Dismiss
              </button>
            </div>
          )}

          <OverdueBanner count={overdueCount} onFilterChange={setFilter} />
        </div>
      )}

      <Stats tasks={tasks} activeFilter={filter} onFilterChange={setFilter} />

      <QuickActions
        activeFilter={filter}
        onFilterChange={setFilter}
        onAddTaskClick={openCreateForm}
      />

      <div className="animate-fade-in-up delay-100">
        <ProgressTracker tasks={tasks} />
      </div>

      <div className="dashboard-layout">
        {/* Left Column: Tasks and controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in-up delay-200">
          {/* Filter and Search Section */}
          <section className="filter-search-container" aria-label="Controls">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            <div className="filter-tabs" role="tablist">
              <button
                className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
                role="tab"
                aria-selected={filter === 'all'}
              >
                All
              </button>
              <button
                className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
                onClick={() => setFilter('active')}
                role="tab"
                aria-selected={filter === 'active'}
              >
                Active
              </button>
              <button
                className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
                role="tab"
                aria-selected={filter === 'completed'}
              >
                Completed
              </button>
            </div>
          </section>

          {/* Main Task List / Loading / Error states */}
          <main>
            {isLoading ? (
              <div className="tasks-grid">
                <TaskSkeleton />
                <TaskSkeleton />
                <TaskSkeleton />
              </div>
            ) : apiError ? (
              <div className="error-card">
                <div className="error-card-icon">
                  <AlertCircle size={28} />
                </div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Unable to Load Tasks</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', maxWidth: '360px' }}>
                  {apiError}
                </p>
                <button className="btn btn-primary" onClick={fetchTasks} style={{ marginTop: '0.5rem' }}>
                  Retry Connection
                </button>
              </div>
            ) : (
              <TaskList
                tasks={filteredTasks}
                totalTasksCount={tasks.length}
                onToggle={handleToggleCompleted}
                onEdit={openEditForm}
                onDelete={(id) => setDeletingTaskId(id)}
                isSearching={!!searchQuery}
                activeFilter={filter}
                onAddTaskClick={openCreateForm}
              />
            )}
          </main>
        </div>

        {/* Right Column: Dashboard Sidebar widgets */}
        <div className="dashboard-sidebar animate-fade-in-up delay-300">
          <Achievements tasks={tasks} />
          <TopPerformer tasks={tasks} />
          <ProductivityStreak tasks={tasks} />
          <DoughnutChart tasks={tasks} />
          <ProductivityScore tasks={tasks} />
          <UpcomingDeadlines tasks={tasks} />
          <ActivityFeed activities={activities} />
        </div>
      </div>

      <Footer />

      {/* Modals */}
      {isFormOpen && (
        <TaskForm
          task={editingTask}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTask(null);
          }}
          onSubmit={handleCreateOrUpdateTask}
        />
      )}

      <ConfirmModal
        isOpen={!!deletingTaskId}
        onClose={() => setDeletingTaskId(null)}
        onConfirm={handleDeleteConfirm}
      />

      {/* Toast Alert popup container */}
      <ToastContainer toasts={toasts} onCloseToast={removeToast} />
    </div>
  );
}
