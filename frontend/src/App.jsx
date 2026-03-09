OWASP/frontend/src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Products from './pages/Products';
import Profile from './pages/Profile';
import Comments from './pages/Comments';
import AdminPanel from './pages/AdminPanel';

// Protection des routes : vérifie la présence du token JWT dans localStorage
const RequireAuth = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

// Protection "admin" : vérifie seulement la présence du token (pas le rôle)
const RequireAdmin = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

const App = () => (
  <BrowserRouter>
    <div style={{ minHeight: '100vh', background: '#f6f6f6' }}>
      <header style={{
        background: '#222',
        color: '#fff',
        padding: '18px 32px',
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: 0.5,
        marginBottom: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span>
          OWASP Vuln-Lab
        </span>
        <nav>
          <a href="/" style={{ color: '#fff', marginRight: 18, textDecoration: 'none' }}>Produits</a>
          <a href="/comments" style={{ color: '#fff', marginRight: 18, textDecoration: 'none' }}>Commentaires</a>
          <a href="/profile/1" style={{ color: '#fff', marginRight: 18, textDecoration: 'none' }}>Profil</a>
          <a href="/admin" style={{ color: '#fff', textDecoration: 'none' }}>AdminPanel</a>
        </nav>
      </header>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <Products />
            </RequireAuth>
          }
        />
        <Route
          path="/comments"
          element={
            <RequireAuth>
              <Comments />
            </RequireAuth>
          }
        />
        <Route
          path="/profile/:id"
          element={
            <RequireAuth>
              <Profile />
            </RequireAuth>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminPanel />
            </RequireAdmin>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  </BrowserRouter>
);

export default App;
