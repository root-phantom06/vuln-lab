const express = require("express");
const db = require("../database");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// [VULN] A03:2021 - SQL Injection
// Raison : Concatenation directe sans prepared statement
// Impact : Permet l'extraction de toute la base de donnees
// Correction : Utiliser db.prepare('SELECT ... WHERE name LIKE ?').all('%'+q+'%')

// GET /api/products/search?q=<terme>
// Route vulnérable à l'injection SQL
router.get("/search", (req, res) => {
  const q = req.query.q || "";
  const query = `SELECT * FROM products WHERE name LIKE '%${q}%'`;
  try {
    const results = db.prepare(query).all();
    res.json(results);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Erreur lors de la recherche", details: err.message });
  }
});

// GET /api/products
// Route protégée par JWT
router.get("/", authMiddleware, (req, res) => {
  try {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products);
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Erreur lors de la récupération des produits",
        details: err.message,
      });
  }
});

// GET /api/products/:id
// Route non protégée (accessible sans token)
router.get("/:id", (req, res) => {
  const id = req.params.id;
  try {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
    if (!product) {
      return res.status(404).json({ error: "Produit non trouvé" });
    }
    res.json(product);
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Erreur lors de la récupération du produit",
        details: err.message,
      });
  }
});

module.exports = router;
