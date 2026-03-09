const express = require("express");
const jwt = require("jsonwebtoken");
const db = require("../database");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "secret123";

// [VULN] A07:2021 - Identification & Auth Failures
// Raison : Stockage des mots de passe en clair et clé JWT faible
// Impact : Authentification facilement contournable, enumeration possible
// Correction : Utiliser bcrypt pour les mots de passe et une clé JWT forte

// [VULN] A03:2021 - SQL Injection (login)
// Raison : Requête SQL construite par concaténation de chaînes
// Impact : Permet l'injection SQL pour bypasser l'authentification
// Correction : Utiliser des requêtes préparées

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username et password requis" });
  }

  // Construction vulnérable de la requête SQL
  const query = `SELECT * FROM users WHERE username = '${username}'`;
  const user = db.prepare(query).get();

  if (!user) {
    // Message d'erreur verbeux (enumeration)
    return res.status(401).json({ error: "Nom d'utilisateur incorrect" });
  }

  if (user.password !== password) {
    // Message d'erreur verbeux (enumeration)
    return res.status(401).json({ error: "Mot de passe incorrect" });
  }

  // Génération du JWT avec clé faible
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: "24h" },
  );

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
  });
});

// POST /api/auth/register
router.post("/register", (req, res) => {
  const { username, password, email } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username et password requis" });
  }

  // Stockage du mot de passe en clair, pas de validation de complexité
  try {
    const stmt = db.prepare(
      "INSERT INTO users (username, password, role, email) VALUES (?, ?, ?, ?)",
    );
    stmt.run(username, password, "user", email || null);

    res.status(201).json({ message: "Utilisateur créé", username });
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({ error: "Username déjà utilisé" });
    }
    res
      .status(500)
      .json({
        error: "Erreur lors de la création du compte",
        details: err.message,
      });
  }
});

module.exports = router;
