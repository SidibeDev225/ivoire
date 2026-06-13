import React from 'react';
import './StatsCards.css';

export default function StatsCards({ stats, loading }) {
  const cards = [
    {
      id: 'stat-total',
      label: 'Total Utilisateurs',
      value: stats?.total ?? 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      gradient: 'var(--gradient-primary)',
      glowColor: 'var(--accent-primary-glow)',
    },
    {
      id: 'stat-actifs',
      label: 'Actifs',
      value: stats?.actifs ?? 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
      gradient: 'var(--gradient-secondary)',
      glowColor: 'var(--accent-secondary-glow)',
    },
    {
      id: 'stat-inactifs',
      label: 'Inactifs',
      value: stats?.inactifs ?? 0,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
        </svg>
      ),
      gradient: 'var(--gradient-danger)',
      glowColor: 'var(--accent-danger-glow)',
    },
    {
      id: 'stat-age',
      label: 'Âge Moyen',
      value: stats?.age_moyen ?? '—',
      suffix: ' ans',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      gradient: 'linear-gradient(135deg, #feca57, #ff9f43)',
      glowColor: 'rgba(254, 202, 87, 0.2)',
    },
  ];

  if (loading) {
    return (
      <div className="stats-grid stagger-children">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="stat-card stat-card--skeleton">
            <div className="skeleton skeleton--circle" />
            <div className="skeleton skeleton--text" />
            <div className="skeleton skeleton--number" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="stats-grid stagger-children" id="stats-section">
      {cards.map((card) => (
        <div
          key={card.id}
          className="stat-card"
          id={card.id}
          style={{ '--card-glow': card.glowColor }}
        >
          <div className="stat-card__icon" style={{ background: card.gradient }}>
            {card.icon}
          </div>
          <span className="stat-card__label">{card.label}</span>
          <span className="stat-card__value">
            {card.value}
            {card.suffix && card.value !== '—' && (
              <span className="stat-card__suffix">{card.suffix}</span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
