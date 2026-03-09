const express = require("express");
const db = require("../database");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// [VULN] A01:2021 - Broken Access Control (IDOR)
// Raison : Route protégée par JWT mais sans vérifier que l'utilisateur accède à son propre profil
// Impact : N'importe quel utilisateur authentifié peut consulter le profil de n'importe quel autre utilisateur
// Correction : Vérifier que req.user.id === req.params.id ou que le rôle est admin

// GET /api/users/:id
router.get("/:id", authMiddleware, (req, res) => {
  const id = req.params.id;
  try {
    // Retourne toutes les colonnes, incluant le mot de passe en clair
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.json(user);
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Erreur lors de la récupération du profil",
        details: err.message,
      });
  }
});

// [VULN] A01:2021 - Broken Access Control (admin mal protégé)
// Raison : Vérifie uniquement la présence du token JWT, pas le rôle admin
// Impact : Tout utilisateur authentifié peut accéder à la liste complète des utilisateurs
// Correction : Vérifier req.user.role === 'admin'

// GET /api/users
router.get("/", authMiddleware, (req, res) => {
  try {
    const users = db.prepare("SELECT * FROM users").all();
    res.json(users);
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Erreur lors de la récupération des utilisateurs",
        details: err.message,
      });
  }
});

module.exports = router;
