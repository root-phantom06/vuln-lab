OWASP/frontend/src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/client';

// [VULN] A07:2021 - Identification & Auth Failures
// Raison : Stockage du JWT dans localStorage (mauvaise pratique), messages d'erreur verbeux
// Impact : Amplifie les risques XSS, facilite l'énumération des comptes
// Correction : Stocker le JWT dans un cookie httpOnly, limiter les messages d'erreur

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [mode, setMode] = useState('login'); // 'login' ou 'register'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await axios.post(endpoint, form);
      if (mode === 'login') {
        // Stockage du JWT dans localStorage (vulnérable)
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/');
      } else {
        setMode('login');
        setError('Inscription réussie ! Vous pouvez vous connecter.');
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Erreur lors de la connexion ou de l\'inscription'
      );
    }
  };

  return (
    <div className="login-page" style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2>{mode === 'login' ? 'Connexion' : 'Inscription'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom d'utilisateur</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            required
          />
        </div>
        <div>
          <label>Mot de passe</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />
        </div>
        {mode === 'register' && (
          <div>
            <label>Email (optionnel)</label>
            <input
              type="email"
              name="email"
              value={form.email || ''}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>
        )}
        <button type="submit" style={{ marginTop: 16 }}>
          {mode === 'login' ? 'Se connecter' : 'S\'inscrire'}
        </button>
      </form>
      <div style={{ marginTop: 16 }}>
        {mode === 'login' ? (
          <span>
            Pas de compte ?{' '}
            <button onClick={() => { setMode('register'); setError(''); }}>
              S'inscrire
            </button>
          </span>
        ) : (
          <span>
            Déjà inscrit ?{' '}
            <button onClick={() => { setMode('login'); setError(''); }}>
              Se connecter
            </button>
          </span>
        )}
      </div>
      {error && (
        <div style={{ color: 'red', marginTop: 16 }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default Login;
