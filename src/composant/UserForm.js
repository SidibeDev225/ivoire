import React, { useState, useEffect } from 'react';
import './UserForm.css';

export default function UserForm({ onSubmit, initialData, onCancel, loading }) {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    age: '',
    actif: true,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditing = !!initialData;

  useEffect(() => {
    if (initialData) {
      setFormData({
        nom: initialData.nom || '',
        prenom: initialData.prenom || '',
        email: initialData.email || '',
        age: initialData.age || '',
        actif: initialData.actif !== undefined ? Boolean(initialData.actif) : true,
      });
    }
  }, [initialData]);

  const validate = (data) => {
    const errs = {};
    if (!data.nom.trim()) errs.nom = 'Le nom est requis';
    if (!data.prenom.trim()) errs.prenom = 'Le prénom est requis';
    if (!data.email.trim()) {
      errs.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errs.email = "Format d'email invalide";
    }
    if (data.age && (isNaN(data.age) || data.age < 1 || data.age > 150)) {
      errs.age = 'Âge invalide (1-150)';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newData = {
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    };
    setFormData(newData);

    if (touched[name]) {
      const errs = validate(newData);
      setErrors((prev) => ({ ...prev, [name]: errs[name] || null }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errs = validate(formData);
    setErrors((prev) => ({ ...prev, [name]: errs[name] || null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(formData);
    setErrors(errs);
    setTouched({ nom: true, prenom: true, email: true, age: true });

    if (Object.keys(errs).length === 0) {
      const payload = {
        ...formData,
        age: formData.age ? parseInt(formData.age, 10) : null,
      };
      onSubmit(payload);
    }
  };

  const handleReset = () => {
    setFormData({ nom: '', prenom: '', email: '', age: '', actif: true });
    setErrors({});
    setTouched({});
  };

  return (
    <form className="user-form" onSubmit={handleSubmit} id="user-form" noValidate>
      <div className="user-form__header">
        <h2 className="user-form__title">
          {isEditing ? (
            <>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Modifier l'utilisateur
            </>
          ) : (
            <>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              Nouvel utilisateur
            </>
          )}
        </h2>
      </div>

      <div className="user-form__grid">
        <div className={`form-group ${errors.nom && touched.nom ? 'form-group--error' : ''}`}>
          <label className="form-label" htmlFor="input-nom">Nom</label>
          <input
            type="text"
            id="input-nom"
            name="nom"
            className="form-input"
            placeholder="Entrez le nom..."
            value={formData.nom}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="family-name"
          />
          {errors.nom && touched.nom && (
            <span className="form-error">{errors.nom}</span>
          )}
        </div>

        <div className={`form-group ${errors.prenom && touched.prenom ? 'form-group--error' : ''}`}>
          <label className="form-label" htmlFor="input-prenom">Prénom</label>
          <input
            type="text"
            id="input-prenom"
            name="prenom"
            className="form-input"
            placeholder="Entrez le prénom..."
            value={formData.prenom}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="given-name"
          />
          {errors.prenom && touched.prenom && (
            <span className="form-error">{errors.prenom}</span>
          )}
        </div>

        <div className={`form-group form-group--full ${errors.email && touched.email ? 'form-group--error' : ''}`}>
          <label className="form-label" htmlFor="input-email">Email</label>
          <input
            type="email"
            id="input-email"
            name="email"
            className="form-input"
            placeholder="exemple@email.com"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
          />
          {errors.email && touched.email && (
            <span className="form-error">{errors.email}</span>
          )}
        </div>

        <div className={`form-group ${errors.age && touched.age ? 'form-group--error' : ''}`}>
          <label className="form-label" htmlFor="input-age">Âge</label>
          <input
            type="number"
            id="input-age"
            name="age"
            className="form-input"
            placeholder="25"
            min="1"
            max="150"
            value={formData.age}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.age && touched.age && (
            <span className="form-error">{errors.age}</span>
          )}
        </div>

        {isEditing && (
          <div className="form-group">
            <label className="form-label">Statut</label>
            <label className="toggle" htmlFor="input-actif">
              <input
                type="checkbox"
                id="input-actif"
                name="actif"
                checked={formData.actif}
                onChange={handleChange}
              />
              <span className="toggle__slider" />
              <span className="toggle__label">
                {formData.actif ? 'Actif' : 'Inactif'}
              </span>
            </label>
          </div>
        )}
      </div>

      <div className="user-form__actions">
        {isEditing && (
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onCancel}
            id="btn-cancel-edit"
          >
            Annuler
          </button>
        )}
        <button
          type="button"
          className="btn btn--outline"
          onClick={handleReset}
          id="btn-reset-form"
        >
          Réinitialiser
        </button>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={loading}
          id="btn-submit-form"
        >
          {loading ? (
            <span className="btn__loader" />
          ) : isEditing ? (
            'Enregistrer'
          ) : (
            'Ajouter'
          )}
        </button>
      </div>
    </form>
  );
}
