const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

// Chargement des variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware JSON parser
app.use(express.json());

// CORS configuration (accepte localhost:3000 et localhost)
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost'],
  credentials: true
}));

// [VULN] A05:2021 - Security Misconfiguration
// Raison : Headers de sécurité absents (helmet non utilisé)
// Impact : Exposition aux attaques via headers HTTP
// Correction : Ajouter helmet ou des headers de sécurité personnalisés

// Logging des requêtes HTTP
app.use(morgan('dev'));

// Import de la base de données (initialisation)
require('./database');

// Routes principales
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/users', require('./routes/users'));
app.use('/api/comments', require('./routes/comments'));

// Healthcheck pour Docker
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// Gestion globale des erreurs
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(err.status || 500).json({
    error: err.message || 'Erreur serveur',
    details: err.details || null
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`OWASP Vuln-Lab backend démarré sur le port ${PORT}`);
});
