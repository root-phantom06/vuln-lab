const express = require("express");
const db = require("../database");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// [VULN] A03:2021 - XSS Stored
// Raison : Stockage du contenu sans échappement ni sanitisation
// Impact : Permet le stockage et l'exécution de scripts malveillants lors de l'affichage
// Correction : Échapper ou nettoyer le contenu avant stockage ou affichage

// POST /api/comments
// Sauvegarde le commentaire tel quel en base, sans échappement HTML/JS
router.post("/", authMiddleware, (req, res) => {
  const { content } = req.body;
  const user_id = req.user.id;

  if (!content || typeof content !== "string") {
    return res.status(400).json({ error: "Contenu du commentaire requis" });
  }

  try {
    db.prepare("INSERT INTO comments (user_id, content) VALUES (?, ?)").run(
      user_id,
      content,
    );

    res.status(201).json({ message: "Commentaire publié" });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Erreur lors de la publication", details: err.message });
  }
});

// GET /api/comments
// Retourne tous les commentaires, contenu brut non sanitisé
router.get("/", (req, res) => {
  try {
    const comments = db.prepare("SELECT * FROM comments").all();
    res.json(comments);
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Erreur lors de la récupération des commentaires",
        details: err.message,
      });
  }
});

module.exports = router;
