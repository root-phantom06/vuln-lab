OWASP/frontend/src/api/client.js
import axios from 'axios';

// Création d'une instance Axios pour l'API
const api = axios.create({
  baseURL: process.env.VITE_API_URL || 'http://localhost:4000',
});

// Ajout automatique du token JWT dans le header Authorization si présent
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
