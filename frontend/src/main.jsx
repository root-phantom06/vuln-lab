OWASP/frontend/src/main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Point d'entrée React pour OWASP Vuln-Lab
const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
