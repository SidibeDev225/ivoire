import React, { useState, useEffect, useCallback } from 'react';
import {
  getUtilisateurs,
  getStats,
  creerUtilisateur,
  modifierUtilisateur,
  supprimerUtilisateur,
  toggleUtilisateur,
} from '../services/api';
import Header from './Header';
import StatsCards from './StatsCards';
import UserForm from './UserForm';
import UserTable from './UserTable';
import Toast from './Toast';
import './Home.css';

export default function Home() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loadingData, setLoadingData] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const fetchUtilisateurs = useCallback(async () => {
    try {
      const res = await getUtilisateurs();
      setUtilisateurs(res.data);
    } catch (err) {
      showToast('Erreur lors du chargement des utilisateurs', 'error');
    } finally {
      setLoadingData(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await getStats();
      setStats(res.data);
    } catch (err) {
      console.error('Erreur stats:', err);
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    fetchUtilisateurs();
    fetchStats();
  }, [fetchUtilisateurs, fetchStats]);

  const refreshAll = () => {
    fetchUtilisateurs();
    fetchStats();
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editingUser) {
        await modifierUtilisateur(editingUser.id, data);
        showToast('Utilisateur modifié avec succès');
        setEditingUser(null);
      } else {
        await creerUtilisateur(data);
        showToast('Utilisateur créé avec succès');
      }
      refreshAll();
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Une erreur s'est produite";
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await supprimerUtilisateur(id);
      showToast('Utilisateur supprimé avec succès');
      refreshAll();
    } catch (err) {
      showToast('Erreur lors de la suppression', 'error');
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleUtilisateur(id);
      showToast('Statut modifié avec succès');
      refreshAll();
    } catch (err) {
      showToast('Erreur lors du changement de statut', 'error');
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  return (
    <div className="app-layout">
      <Header />

      {/* Background decorations */}
      <div className="bg-decoration">
        <div className="bg-decoration__orb bg-decoration__orb--1" />
        <div className="bg-decoration__orb bg-decoration__orb--2" />
        <div className="bg-decoration__orb bg-decoration__orb--3" />
      </div>

      <main className="main-content" id="main-content">
        <div className="container">
          {/* Stats Section */}
          <StatsCards stats={stats} loading={loadingStats} />

          {/* Form Section */}
          <div className="content-grid">
            <div className="content-grid__form">
              <UserForm
                onSubmit={handleSubmit}
                initialData={editingUser}
                onCancel={handleCancelEdit}
                loading={submitting}
              />
            </div>

            {/* Quick Info */}
            <div className="content-grid__info">
              <div className="info-card" id="info-api">
                <div className="info-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <h3 className="info-card__title">API REST</h3>
                <p className="info-card__text">
                  Backend Node.js connecté sur le port 8000 avec Express & MySQL
                </p>
              </div>

              <div className="info-card" id="info-crud">
                <div className="info-card__icon info-card__icon--secondary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="12" y1="8" x2="12" y2="16" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                  </svg>
                </div>
                <h3 className="info-card__title">CRUD Complet</h3>
                <p className="info-card__text">
                  Créer, Lire, Modifier, Supprimer et activer/désactiver les utilisateurs
                </p>
              </div>

              <div className="info-card" id="info-realtime">
                <div className="info-card__icon info-card__icon--warning">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3 className="info-card__title">Temps Réel</h3>
                <p className="info-card__text">
                  Statistiques et tableau mis à jour instantanément après chaque action
                </p>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <UserTable
            utilisateurs={utilisateurs}
            loading={loadingData}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggle={handleToggle}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer" id="app-footer">
        <div className="container">
          <p className="app-footer__text">
            <span className="app-footer__brand">Ivoire</span> — React + Node.js + MySQL
          </p>
        </div>
      </footer>

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}