import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ====== UTILISATEURS ======

export const getUtilisateurs = () => api.get('/utilisateurs');

export const getUtilisateur = (id) => api.get(`/utilisateurs/${id}`);

export const creerUtilisateur = (data) => api.post('/utilisateurs', data);

export const modifierUtilisateur = (id, data) => api.put(`/utilisateurs/${id}`, data);

export const supprimerUtilisateur = (id) => api.delete(`/utilisateurs/${id}`);

export const toggleUtilisateur = (id) => api.patch(`/utilisateurs/${id}/toggle`);

// ====== STATISTIQUES ======

export const getStats = () => api.get('/stats');

export default api;
