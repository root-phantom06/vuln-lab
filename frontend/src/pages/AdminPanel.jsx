OWASP/frontend/src/pages/AdminPanel.jsx
import React, { useEffect, useState } from 'react';
import axios from '../api/client';
import VulnBanner from '../components/VulnBanner';

// [VULN] A01:2021 - Broken Access Control (admin mal protégé)
// Raison : Accès à la liste complète des utilisateurs sans vérification du rôle côté frontend
// Impact : Tout utilisateur authentifié peut accéder au panel admin et voir tous les comptes
// Correction : Vérifier le rôle admin côté frontend et backend

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('/api/users', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(res.data);
      } catch (err) {
        setError(
          err.response?.data?.error ||
          'Erreur lors de la récupération des utilisateurs'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [token]);

  return (
    <div style={{ maxWidth: 800, margin: '40px auto' }}>
      <VulnBanner
        owaspId="A01:2021"
        vulnName="Broken Access Control"
        description="Le panel admin est accessible à tout utilisateur authentifié, sans vérification du rôle. Tous les comptes sont visibles, y compris les mots de passe."
      />
      <h2>Panel Admin — Liste des utilisateurs</h2>
      {error && (
        <div style={{ color: 'red', marginTop: 16 }}>
          {error}
        </div>
      )}
      <table style={{ width: '100%', marginTop: 24, borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom d'utilisateur</th>
            <th>Mot de passe</th>
            <th>Rôle</th>
            <th>Email</th>
            <th>Date de création</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && !loading && (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', color: '#888' }}>
                Aucun utilisateur
              </td>
            </tr>
          )}
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td style={{ color: '#e74c3c' }}>{user.password}</td>
              <td>{user.role}</td>
              <td>{user.email}</td>
              <td>{new Date(user.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {loading && (
        <div style={{ marginTop: 16 }}>Chargement...</div>
      )}
    </div>
  );
};

export default AdminPanel;
