import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="app-header" id="app-header">
      <div className="app-header__inner">
        <div className="app-header__brand">
          <div className="app-header__logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#logoGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6c5ce7" />
                  <stop offset="100%" stopColor="#a29bfe" />
                </linearGradient>
              </defs>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="app-header__text">
            <h1 className="app-header__title">Ivoire</h1>
            <span className="app-header__subtitle">Gestion des Utilisateurs</span>
          </div>
        </div>

        <div className="app-header__status">
          <div className="status-indicator" id="server-status">
            <span className="status-indicator__dot status-indicator__dot--online" />
            <span className="status-indicator__text">Serveur connecté</span>
          </div>
        </div>
      </div>
    </header>
  );
}
