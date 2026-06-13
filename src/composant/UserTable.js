import React, { useState } from 'react';
import './UserTable.css';

export default function UserTable({
  utilisateurs,
  loading,
  onEdit,
  onDelete,
  onToggle,
  searchTerm,
  onSearchChange,
}) {
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('desc');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filtered = utilisateurs.filter((u) => {
    const term = searchTerm.toLowerCase();
    return (
      u.nom.toLowerCase().includes(term) ||
      u.prenom.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();
    if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
    if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const handleDeleteClick = (id) => {
    if (deleteConfirm === id) {
      onDelete(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const SortIcon = ({ field }) => (
    <span className={`sort-icon ${sortField === field ? 'sort-icon--active' : ''}`}>
      {sortField === field && sortDirection === 'asc' ? '↑' : '↓'}
    </span>
  );

  if (loading) {
    return (
      <div className="table-container">
        <div className="table-skeleton">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="table-skeleton__row">
              <div className="skeleton" style={{ width: '30%', height: '16px' }} />
              <div className="skeleton" style={{ width: '50%', height: '16px' }} />
              <div className="skeleton" style={{ width: '20%', height: '16px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="table-section" id="table-section">
      {/* Search & Filters */}
      <div className="table-toolbar">
        <div className="search-box" id="search-box">
          <svg className="search-box__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-box__input"
            placeholder="Rechercher par nom, prénom ou email..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            id="search-input"
          />
          {searchTerm && (
            <button
              className="search-box__clear"
              onClick={() => onSearchChange('')}
              aria-label="Effacer la recherche"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
        <div className="table-toolbar__info">
          <span className="badge badge--primary">
            {filtered.length} résultat{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="data-table" id="users-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('id')} className="sortable">
                ID <SortIcon field="id" />
              </th>
              <th onClick={() => handleSort('nom')} className="sortable">
                Nom <SortIcon field="nom" />
              </th>
              <th onClick={() => handleSort('prenom')} className="sortable">
                Prénom <SortIcon field="prenom" />
              </th>
              <th onClick={() => handleSort('email')} className="sortable">
                Email <SortIcon field="email" />
              </th>
              <th onClick={() => handleSort('age')} className="sortable">
                Âge <SortIcon field="age" />
              </th>
              <th>Inscription</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="stagger-children">
            {sorted.length === 0 ? (
              <tr>
                <td colSpan="8" className="table-empty">
                  <div className="table-empty__content">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="8" y1="15" x2="16" y2="15" />
                      <line x1="9" y1="9" x2="9.01" y2="9" />
                      <line x1="15" y1="9" x2="15.01" y2="9" />
                    </svg>
                    <p>
                      {searchTerm
                        ? 'Aucun résultat trouvé pour cette recherche'
                        : 'Aucun utilisateur enregistré'}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              sorted.map((user) => (
                <tr key={user.id} className="table-row">
                  <td>
                    <span className="id-badge">#{user.id}</span>
                  </td>
                  <td className="cell-name">{user.nom}</td>
                  <td className="cell-name">{user.prenom}</td>
                  <td>
                    <span className="cell-email">{user.email}</span>
                  </td>
                  <td>
                    <span className="cell-age">{user.age ?? '—'}</span>
                  </td>
                  <td>
                    <span className="cell-date">{formatDate(user.date_inscription)}</span>
                  </td>
                  <td>
                    <button
                      className={`status-badge ${user.actif ? 'status-badge--active' : 'status-badge--inactive'}`}
                      onClick={() => onToggle(user.id)}
                      title={user.actif ? 'Cliquer pour désactiver' : 'Cliquer pour activer'}
                      id={`toggle-status-${user.id}`}
                    >
                      <span className="status-badge__dot" />
                      {user.actif ? 'Actif' : 'Inactif'}
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn--icon btn--outline"
                        onClick={() => onEdit(user)}
                        title="Modifier"
                        id={`btn-edit-${user.id}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button
                        className={`btn btn--icon ${deleteConfirm === user.id ? 'btn--danger' : 'btn--outline btn--outline-danger'}`}
                        onClick={() => handleDeleteClick(user.id)}
                        title={deleteConfirm === user.id ? 'Confirmer la suppression' : 'Supprimer'}
                        id={`btn-delete-${user.id}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          {deleteConfirm === user.id ? (
                            <>
                              <polyline points="20 6 9 17 4 12" />
                            </>
                          ) : (
                            <>
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </>
                          )}
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
