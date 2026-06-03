import React from 'react';
import { Award, Lock, Check } from 'lucide-react';

export default function Achievements({ tasks }) {
  const todayStr = new Date().toISOString().split('T')[0];
  
  const completedCount = tasks.filter(t => t.completed).length;
  const overdueCount = tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length;

  // Calculate streak count
  const getStreakCount = () => {
    const completedDates = [
      ...new Set(
        tasks
          .filter(t => t.completed && t.updatedAt)
          .map(t => t.updatedAt.split('T')[0])
      )
    ].sort((a, b) => new Date(b) - new Date(a));

    if (completedDates.length === 0) return 0;

    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const latestDate = completedDates[0];
    if (latestDate !== todayStr && latestDate !== yesterdayStr) return 0;

    let streak = 1;
    let currentDate = new Date(latestDate);

    for (let i = 1; i < completedDates.length; i++) {
      const prevDate = new Date(currentDate);
      prevDate.setDate(currentDate.getDate() - 1);
      const prevDateStr = prevDate.toISOString().split('T')[0];

      if (completedDates[i] === prevDateStr) {
        streak++;
        currentDate = prevDate;
      } else {
        break;
      }
    }
    return streak;
  };

  const streak = getStreakCount();

  const badges = [
    {
      id: 'first-complete',
      name: 'First Milestone',
      desc: 'Complete your first task',
      unlocked: completedCount >= 1
    },
    {
      id: 'five-complete',
      name: 'Productivity Pro',
      desc: 'Complete 5 or more tasks',
      unlocked: completedCount >= 5
    },
    {
      id: 'streak-badge',
      name: 'Streak Master',
      desc: '3 consecutive productive days',
      unlocked: streak >= 3
    },
    {
      id: 'zero-overdue',
      name: 'Deadline Slayer',
      desc: 'Zero overdue tasks',
      unlocked: tasks.length > 0 && overdueCount === 0
    }
  ];

  return (
    <div className="dashboard-widget achievements-widget" id="achievements-widget">
      <h4 className="widget-title">
        <Award size={14} style={{ color: 'var(--primary)' }} />
        Achievements
      </h4>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        {badges.map(badge => (
          <div 
            key={badge.id}
            style={{
              padding: '0.75rem',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${badge.unlocked ? 'var(--border)' : 'var(--border)'}`,
              backgroundColor: badge.unlocked ? 'var(--primary-subtle)' : 'var(--bg-element)',
              opacity: badge.unlocked ? 1 : 0.6,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              position: 'relative',
              transition: 'all var(--transition-normal)'
            }}
            title={badge.unlocked ? 'Unlocked!' : 'Locked'}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ 
                fontSize: '0.75rem', 
                fontWeight: 750, 
                color: badge.unlocked ? 'var(--primary)' : 'var(--text-secondary)'
              }}>
                {badge.name}
              </span>
              {badge.unlocked ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '14px', height: '14px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: '#fff' }}>
                  <Check size={9} strokeWidth={3} />
                </div>
              ) : (
                <Lock size={11} style={{ color: 'var(--text-tertiary)' }} />
              )}
            </div>
            <span style={{ fontSize: '0.625rem', color: 'var(--text-secondary)', lineHeight: 1.2 }}>
              {badge.desc}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
