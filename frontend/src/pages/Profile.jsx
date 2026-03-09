OWASP/frontend/src/pages/Profile.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api/client';
import VulnBanner from '../components/VulnBanner';

// [VULN] A01:2021 - Broken Access Control (IDOR)
// Raison : Accès à n'importe quel profil utilisateur via l'ID dans l'URL, sans vérification côté frontend
// Impact : Permet à tout utilisateur authentifié de consulter le profil (incluant le mot de passe) de n'importe quel autre utilisateur
// Correction : Vérifier que l'utilisateur accède à son propre profil ou que le rôle est admin

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfile = async () => {
      setError('');
      setProfile(null);
      try {
        const res = await axios.get(`/api/users/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
      } catch (err) {
        setError(
          err.response?.data?.error ||
          'Erreur lors de la récupération du profil'
        );
      }
    };
    fetchProfile();
  }, [id, token]);

  const quickNav = [1, 2, 3];

  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <VulnBanner
        owaspId="A01:2021"
        vulnName="IDOR (Broken Access Control)"
        description="Vous pouvez consulter le profil de n'importe quel utilisateur en changeant l'ID dans l'URL. Tous les champs, y compris le mot de passe, sont visibles."
      />
      <h2>Profil utilisateur</h2>
      <div style={{ marginBottom: 16 }}>
        <strong>Navigation rapide :</strong>{' '}
        {quickNav.map(uid => (
          <button
            key={uid}
            style={{
              marginRight: 8,
              padding: '4px 12px',
              background: uid === Number(id) ? '#e74c3c' : '#eee',
              color: uid === Number(id) ? '#fff' : '#333',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer'
            }}
            onClick={() => navigate(`/profile/${uid}`)}
          >
            ID {uid}
          </button>
        ))}
      </div>
      {error && (
        <div style={{ color: 'red', marginTop: 16 }}>
          {error}
        </div>
      )}
      {profile && (
        <div style={{
          border: '1px solid #ddd',
          borderRadius: 8,
          padding: 24,
          marginTop: 16,
          background: '#fafafa'
        }}>
          <div><strong>ID :</strong> {profile.id}</div>
          <div><strong>Nom d'utilisateur :</strong> {profile.username}</div>
          <div><strong>Mot de passe :</strong> <span style={{ color: '#e74c3c' }}>{profile.password}</span></div>
          <div><strong>Rôle :</strong> {profile.role}</div>
          <div><strong>Email :</strong> {profile.email}</div>
          <div><strong>Date de création :</strong> {new Date(profile.created_at).toLocaleString()}</div>
        </div>
      )}
    </div>
  );
};

export default Profile;
