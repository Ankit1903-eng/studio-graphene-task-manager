import React from 'react';
import { Trophy } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber.jsx';

export default function TopPerformer({ tasks }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const overdueCount = tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length;

  let score = 100;
  if (totalCount > 0) {
    const baseCompletion = (completedCount / totalCount) * 100;
    const penalty = overdueCount * 10;
    score = Math.max(0, Math.round(baseCompletion - penalty));
  }

  const completionPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const getRankBadge = (val) => {
    if (val >= 90) return { label: 'Elite', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.1)' };
    if (val >= 70) return { label: 'Pro', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.1)' };
    if (val >= 50) return { label: 'Rookie', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.1)' };
    return { label: 'Novice', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)' };
  };

  const rank = getRankBadge(score);

  return (
    <div className="dashboard-widget performer-card" id="top-performer-widget">
      <h4 className="widget-title">
        <Trophy size={14} className="text-yellow-500" style={{ color: '#eab308' }} />
        <span>Top Performer</span>
      </h4>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.25rem' }}>
        <div style={{
          width: '2.5rem',
          height: '2.5rem',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: '0.9375rem',
          boxShadow: 'var(--shadow-sm)',
          border: '2px solid var(--border)',
          flexShrink: 0
        }}>
          GU
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="performer-user" style={{ fontSize: '0.9375rem', margin: 0 }}>Guest User</span>
            <span style={{
              fontSize: '0.625rem',
              fontWeight: 800,
              color: rank.color,
              backgroundColor: rank.bgColor,
              padding: '0.15rem 0.4rem',
              borderRadius: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.03em'
            }}>
              {rank.label}
            </span>
          </div>
          
          <div className="performer-score-lbl" style={{ fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
            <div>
              Productivity: <span style={{ fontWeight: 800, color: 'var(--primary)' }}><AnimatedNumber value={score} /></span>/100
            </div>
            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.6875rem' }}>
              Completion Rate: <span style={{ fontWeight: 700 }}>{completionPercent}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

