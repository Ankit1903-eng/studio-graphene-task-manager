import React from 'react';

export default function ProductivityScore({ tasks }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const overdueCount = tasks.filter(t => !t.completed && t.dueDate && t.dueDate < todayStr).length;

  const createdToday = tasks.filter(t => t.createdAt && t.createdAt.split('T')[0] === todayStr).length;
  const completedToday = tasks.filter(t => t.completed && t.updatedAt && t.updatedAt.split('T')[0] === todayStr).length;
  const pendingTasks = tasks.filter(t => !t.completed).length;

  // Scoring Logic: completion rate penalized by overdue count
  let score = 100;
  if (totalCount > 0) {
    const baseCompletion = (completedCount / totalCount) * 100;
    const penalty = overdueCount * 10;
    score = Math.max(0, Math.round(baseCompletion - penalty));
  }

  const getCategory = (val) => {
    if (val >= 90) return { label: 'Excellent', class: 'excellent', desc: 'Fantastic! You are hitting deadlines and staying highly productive.' };
    if (val >= 70) return { label: 'Good', class: 'good', desc: 'Great job! Keep completing active tasks to raise your score.' };
    if (val >= 50) return { label: 'Average', class: 'average', desc: 'Steady progress. Resolve any overdue tasks to boost efficiency.' };
    return { label: 'Needs Attention', class: 'needs-attention', desc: 'Warning: High volume of overdue or pending tasks. Focus on catching up today!' };
  };

  const category = getCategory(score);

  return (
    <div className="dashboard-widget">
      <h4 className="widget-title">Productivity Status</h4>
      
      <div className="score-flex">
        <div className="score-display">
          <span className="score-value">
            {score}<span> / 100</span>
          </span>
        </div>
        <span className={`score-status-badge ${category.class}`}>
          {category.label}
        </span>
      </div>
      <p className="score-desc">{category.desc}</p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr 1fr', 
        gap: '0.5rem', 
        marginTop: '1.25rem', 
        borderTop: '1px solid var(--border)', 
        paddingTop: '1rem', 
        textAlign: 'center' 
      }}>
        <div>
          <div style={{ fontSize: '0.625rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }}>Created</div>
          <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.25rem' }}>{totalCount}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.625rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }}>Completed</div>
          <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--success)', marginTop: '0.25rem' }}>{completedCount}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.625rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }}>Pending</div>
          <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--primary)', marginTop: '0.25rem' }}>{pendingTasks}</div>
        </div>
      </div>
    </div>
  );
}

