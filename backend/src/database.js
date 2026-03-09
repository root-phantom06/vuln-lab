const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Chemin vers la base de données
const dbPath =
  process.env.DB_PATH || path.join(__dirname, "../data/vuln-lab.db");

// Création du dossier data si nécessaire
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialisation de la base SQLite
const db = new Database(dbPath);

// Création des tables

// Table users
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,         -- En clair volontairement (vuln A07)
    role TEXT DEFAULT 'user',       -- 'user' ou 'admin'
    email TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`,
).run();

// Table products
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL,
    category TEXT,
    secret_info TEXT   -- Donnée sensible visible par SQL injection
  )
`,
).run();

// Table comments
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    content TEXT NOT NULL,   -- Stocké tel quel, sans sanitisation (XSS stored)
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`,
).run();

// Vérification si la base est vide (seed)
const userCount = db.prepare("SELECT COUNT(*) AS count FROM users").get().count;

if (userCount === 0) {
  // Seed utilisateurs
  db.prepare(
    `
    INSERT INTO users (username, password, role, email) VALUES
      ('admin', 'admin123', 'admin', 'admin@vulnlab.local'),
      ('alice', 'password', 'user', 'alice@vulnlab.local'),
      ('bob', 'bob456', 'user', 'bob@vulnlab.local')
  `,
  ).run();

  // Seed produits
  db.prepare(
    `
    INSERT INTO products (name, description, price, category, secret_info) VALUES
      ('Widget Ultra', 'Un widget très performant', 99.99, 'gadgets', 'SECRET_KEY=supersecret42'),
      ('Gadget Pro', 'Gadget pour professionnels', 149.99, 'gadgets', 'Confidentiel'),
      ('Livre Sécurité', 'Guide sur la sécurité informatique', 29.90, 'livres', 'ISBN=1234567890'),
      ('Tasse OWASP', 'Tasse personnalisée OWASP', 12.50, 'goodies', 'Promo2024'),
      ('Badge VulnLab', 'Badge pour participants', 5.00, 'goodies', 'AccessLevel=VIP')
  `,
  ).run();

  // Seed commentaires
  db.prepare(
    `
    INSERT INTO comments (user_id, content) VALUES
      (1, 'Bienvenue sur Vuln-Lab !'),
      (2, 'Ce projet est super pour apprendre la sécurité.')
  `,
  ).run();
}

// Export de la connexion pour usage dans les routes
module.exports = db;
