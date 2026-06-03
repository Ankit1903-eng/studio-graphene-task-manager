import React from 'react';
import { Flame } from 'lucide-react';

export default function ProductivityStreak({ tasks }) {
  const getStreakCount = () => {
    // Extract unique dates of completed tasks based on updatedAt
    const completedDates = [
      ...new Set(
        tasks
          .filter(t => t.completed && t.updatedAt)
          .map(t => t.updatedAt.split('T')[0])
      )
    ].sort((a, b) => new Date(b) - new Date(a)); // Newest first

    if (completedDates.length === 0) return 0;

    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const latestDate = completedDates[0];
    // Streak is only active if the latest completion is today or yesterday
    if (latestDate !== todayStr && latestDate !== yesterdayStr) {
      return 0;
    }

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
        break; // Streak broken
      }
    }

    return streak;
  };

  const streak = getStreakCount();

  const getMotivationalMessage = (days) => {
    if (days === 0) return 'Complete a task today to start your streak!';
    if (days < 3) return 'You are on a roll! Keep up the momentum.';
    if (days < 7) return 'Fantastic! You are staying highly focused this week.';
    return 'Unstoppable! Recruiter-level dedication.';
  };

  return (
    <div className="dashboard-widget streak-card" id="productivity-streak-widget">
      <h4 className="widget-title">
        <Flame size={14} style={{ color: '#ea580c' }} />
        <span>Productivity Streak</span>
      </h4>
      <div className="streak-days">
        {streak}
        <span>Day{streak === 1 ? '' : 's'}</span>
      </div>
      <p className="streak-msg">{getMotivationalMessage(streak)}</p>
    </div>
  );
}
