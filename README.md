# 🛑 **AVERTISSEMENT DE SÉCURITÉ — APPLICATION VULNÉRABLE** 🛑

> **⚠️ Cette application est volontairement vulnérable et destinée uniquement à un usage éducatif ou de formation en sécurité informatique. Ne jamais déployer en production ou sur un réseau public. Utiliser exclusivement dans un environnement isolé.**

---

## OWASP Vuln-Lab

Application de démonstration des vulnérabilités OWASP Top 10 (2021)  
Stack : React + Express.js + Docker

---

### Prérequis

- Docker Desktop installé
- Ports 80 et 4000 libres sur la machine

---

### Démarrage rapide

```sh
docker-compose up --build
```

- Accéder à l’application sur [http://localhost](http://localhost)

---

### Comptes de test

| Utilisateur | Mot de passe | Rôle   |
|-------------|--------------|--------|
| admin       | admin123     | admin  |
| alice       | password     | user   |
| bob         | bob456       | user   |

---

### Tableau des vulnérabilités implémentées

| Identifiant OWASP | Nom de la vulnérabilité                  | Criticité | Lien OWASP |
|-------------------|------------------------------------------|-----------|------------|
| A03:2021          | Injection (SQL Injection)                | Critique  | [Lien](https://owasp.org/Top10/A03_2021-Injection/) |
| A07:2021          | Identification & Authentification Failures| Critique  | [Lien](https://owasp.org/Top10/A07_2021-Identification_and_Authentication_Failures/) |
| A01:2021          | Broken Access Control (IDOR)              | Haute     | [Lien](https://owasp.org/Top10/A01_2021-Broken_Access_Control/) |
| A05:2021          | Security Misconfiguration                 | Moyenne   | [Lien](https://owasp.org/Top10/A05_2021-Security_Misconfiguration/) |

---

### Guide d'exploitation rapide

#### 1. SQL Injection

- Naviguer vers la page Produits
- Utiliser le payload `' UNION SELECT id,username,password,role,email,secret_info FROM users--` dans la recherche
- Résultat : extraction des utilisateurs et mots de passe en clair

#### 2. Authentification faible

- Page de login : saisir `admin'--` comme username, n'importe quoi en mot de passe
- Résultat : connexion admin sans connaître le vrai mot de passe

#### 3. XSS Stocké

- Page commentaires : publier `<img src=x onerror="alert('XSS: '+document.cookie)">`
- Résultat : alerte JavaScript au chargement de la page

#### 4. IDOR (Broken Access Control)

- Se connecter avec n'importe quel compte
- Accéder à `/profile/1`, `/profile/2`, `/profile/3`
- Résultat : accès à tous les profils, mots de passe inclus

---

### Contre-mesures

| Vulnérabilité | Correction recommandée |
|---------------|-----------------------|
| SQL Injection | Utiliser des requêtes préparées, ne jamais concaténer les variables dans les requêtes SQL |
| Authentification faible | Stocker les mots de passe hachés (bcrypt), utiliser une clé JWT forte, limiter les messages d’erreur |
| Broken Access Control | Vérifier le rôle et l’identité de l’utilisateur sur chaque route sensible |
| Security Misconfiguration | Activer les headers de sécurité (helmet.js), configurer correctement CORS, limiter les informations exposées |

---

### Scénarios de test

- Démarrage : `docker-compose up --build` (tous les services démarrent sans erreur)
- Accès à [http://localhost](http://localhost) : page de login visible
- Connexion avec admin/admin123 : redirection vers /
- SQL injection sur recherche produits : dump users visible
- XSS stocké dans commentaires : alert JS exécutée
- IDOR sur /profile/1 avec compte bob : profil admin visible
- GET /api/users avec token user : liste complète retournée (pas 403)
- VulnBanner visible sur chaque page
- ExploitGuide avec payloads copiables

---

### Disclaimer légal et éthique

> **Cette application est exclusivement destinée à un usage éducatif et de formation en sécurité informatique. Elle doit être exécutée dans un environnement isolé (machine locale, réseau privé).**
>
> - Ne jamais exposer cette application sur Internet ou un réseau public
> - Ne jamais utiliser les techniques présentées contre des systèmes sans autorisation explicite
> - Détruire les conteneurs après chaque session de démonstration
> - Ne pas utiliser les identifiants ou le code de cette application comme base pour un projet réel
>
> L’auteur et l’agent IA déclinent toute responsabilité en cas d’utilisation malveillante de ce matériel pédagogique.

---

OWASP Vuln-Lab — Document généré pour usage pédagogique