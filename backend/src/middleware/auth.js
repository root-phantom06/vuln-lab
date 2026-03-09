const jwt = require("jsonwebtoken");

// [VULN] A07:2021 - Identification & Auth Failures
// Raison : Utilisation d'une clé JWT faible et absence de vérification de complexité
// Impact : JWT facilement forgeable, accès non sécurisé
// Correction : Utiliser une clé forte et vérifier la complexité du token

const JWT_SECRET = process.env.JWT_SECRET || "secret123";

module.exports = function (req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Token manquant ou mal formé",
      details: "Le header Authorization doit être de la forme Bearer <token>",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Décodage du JWT avec la clé faible
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({
      error: "Token invalide",
      details: err.message,
    });
  }
};
