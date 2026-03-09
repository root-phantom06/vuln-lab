OWASP/frontend/src/components/VulnBanner.jsx
import React from 'react';

// Icône d'avertissement SVG
const WarningIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ marginRight: 8, verticalAlign: 'middle' }}
  >
    <circle cx="12" cy="12" r="12" fill="#e74c3c" />
    <path
      d="M12 7v5"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="16" r="1.5" fill="#fff" />
  </svg>
);

/**
 * VulnBanner
 * Composant réutilisable affichant un bandeau d'avertissement de vulnérabilité.
 * Props :
 *  - owaspId : identifiant OWASP (ex: "A03:2021")
 *  - vulnName : nom de la vulnérabilité
 *  - description : message de description
 */
const VulnBanner = ({ owaspId, vulnName, description }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(90deg, #e74c3c 0%, #f39c12 100%)',
      color: '#fff',
      padding: '12px 20px',
      borderRadius: 8,
      marginBottom: 24,
      boxShadow: '0 2px 8px rgba(231,76,60,0.15)',
      fontWeight: 500,
      fontSize: 16,
      letterSpacing: 0.2,
    }}
  >
    <WarningIcon size={28} />
    <div>
      <span style={{ fontWeight: 700, marginRight: 8 }}>
        {owaspId} — {vulnName}
      </span>
      <span style={{ display: 'block', marginTop: 2 }}>
        {description}
      </span>
    </div>
  </div>
);

export default VulnBanner;
