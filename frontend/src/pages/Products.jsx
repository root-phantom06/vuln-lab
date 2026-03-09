OWASP/frontend/src/pages/Products.jsx
import React, { useState } from 'react';
import axios from '../api/client';
import VulnBanner from '../components/VulnBanner';
import ExploitGuide from '../components/ExploitGuide';

// [VULN] A03:2021 - SQL Injection
// Raison : Recherche produits via paramètre non filtré, backend vulnérable
// Impact : Permet l'extraction de toute la base de données via injection SQL
// Correction : Utiliser des requêtes préparées côté backend

const SQLI_PAYLOADS = [
  {
    payload: `' OR '1'='1`,
    description: "Retourne tous les produits (bypass du filtre WHERE)",
    impact: "Permet de voir tous les produits sans restriction"
  },
  {
    payload: `' OR 1=1--`,
    description: "Bypass du filtre WHERE avec commentaire SQL",
    impact: "Permet de voir tous les produits, ignore le reste de la requête"
  },
  {
    payload: `' UNION SELECT id,username,password,role,email,secret_info FROM users--`,
    description: "Exfiltration des données utilisateurs",
    impact: "Affiche la liste des utilisateurs avec leurs mots de passe en clair"
  }
];

const Products = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`/api/products/search?q=${encodeURIComponent(query)}`);
      setResults(res.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Erreur lors de la recherche des produits'
      );
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: '40px auto' }}>
      <VulnBanner
        owaspId="A03:2021"
        vulnName="SQL Injection"
        description="La recherche de produits est vulnérable à l'injection SQL. Vous pouvez extraire toute la base via des payloads malveillants."
      />
      <h2>Recherche de produits</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: 24 }}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Nom du produit ou payload SQLi"
          style={{ width: 300, marginRight: 8 }}
        />
        <button type="submit" disabled={loading}>
          Rechercher
        </button>
      </form>
      <ExploitGuide
        title="Payloads d'exploitation SQL Injection"
        payloads={SQLI_PAYLOADS}
      />
      {error && (
        <div style={{ color: 'red', marginTop: 16 }}>
          {error}
        </div>
      )}
      <table style={{ width: '100%', marginTop: 24, borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Description</th>
            <th>Prix</th>
            <th>Catégorie</th>
            <th>Secret Info</th>
          </tr>
        </thead>
        <tbody>
          {results.length === 0 && !loading && (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', color: '#888' }}>
                Aucun résultat
              </td>
            </tr>
          )}
          {results.map(prod => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.name || prod.username}</td>
              <td>{prod.description || prod.password}</td>
              <td>{prod.price || prod.role}</td>
              <td>{prod.category || prod.email}</td>
              <td>{prod.secret_info}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {loading && (
        <div style={{ marginTop: 16 }}>Chargement...</div>
      )}
    </div>
  );
};

export default Products;
