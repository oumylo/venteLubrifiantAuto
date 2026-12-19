# GaydelFlux – Gestion de la distribution de lubrifiants

GaydelFlux est une application web de gestion pour un distributeur de lubrifiants et d'accessoires. Elle suit le parcours des produits : les commandes des clients, les arrivées des fournisseurs à l'entrepôt, les stocks de l'entrepôt et des stations, les livraisons et les bons de livraison.

## Fonctionnalités

**Authentification**
- Inscription des clients (nom, prénom, e-mail, mot de passe)
- Connexion par e-mail, matricule ou identifiant
- Création des comptes du personnel par l'administrateur uniquement
- Pages protégées : il faut être connecté pour y accéder

**Côté client**
- Passer une commande de plusieurs produits, avec calcul automatique du total
- Suivre ses commandes et confirmer la réception d'une commande livrée
- Consulter ses bons de livraison

**Côté personnel**
- Suivi des commandes et des réceptions fournisseur à l'entrepôt
- Stocks des lubrifiants et des accessoires, à l'entrepôt et dans chaque station
- Gestion des stations et des utilisateurs
- Livraisons à effectuer et livraisons effectuées pour les chauffeurs

## Rôles

| Rôle | Pages accessibles |
| --- | --- |
| Administrateur | Tableau de bord, commandes, réceptions, commande fournisseur, stations, stocks, utilisateurs, création de comptes du personnel |
| Gérant de stock | Tableau de bord, commandes, réceptions, commande fournisseur, stations, stocks |
| Gérant de station | Tableau de bord, commandes, réceptions, commande, stocks, mouvements et transferts |
| Chauffeur | Tableau de bord, livraisons, livraisons effectuées |
| Client | Tableau de bord, ma commande, réceptions, bons de livraison |

## Technologies

| Partie | Technologies |
| --- | --- |
| Front-end | HTML, CSS, JavaScript (modules ES, sans framework) |
| Back-end | Node.js, json-server (routes personnalisées dans `server.js`) |
| Données | Fichier `db.json` |

## Structure du projet

```
GAYDELFLUX_jsonserver/
├── server.js          → serveur : routes de connexion, inscription, commandes, réceptions
├── db.json            → données (utilisateurs, produits, commandes)
└── public/
    ├── index.html     → page unique de l'application
    ├── router.js      → navigation entre les pages et protection des pages
    ├── pages/         → contenu de chaque page
    ├── controllers/   → logique des formulaires (connexion, commande, réception…)
    ├── components/    → barre de navigation, menu latéral, pied de page
    ├── styles/        → fichiers CSS
    └── images/        → logo et images des produits
```

## API

| Méthode | Route | Rôle |
| --- | --- | --- |
| POST | `/api/login` | Connexion |
| POST | `/api/register/client` | Inscription d'un client |
| POST | `/api/register/staff` | Création d'un compte du personnel |
| POST | `/api/commandes` | Passer une commande |
| PATCH | `/api/commandes/:id/reception` | Confirmer la réception d'une commande livrée |
| GET | `/api/produits`, `/api/commandes` | Lecture des produits et des commandes |

Les produits et les commandes sont en lecture seule en dehors de ces routes. La liste des utilisateurs n'est pas accessible depuis l'API, et les mots de passe ne sont jamais renvoyés.

## Installation en local

Prérequis : Node.js.

```bash
git clone https://github.com/oumylo/OumyGaydelFlux.git
cd OumyGaydelFlux
npm install
npm start
```

L'application est disponible sur `http://localhost:3000`.

## Compte de démonstration

| Rôle | Identifiant | Mot de passe |
| --- | --- | --- |
| Administrateur | `admin` | `1234` |

Un compte client peut être créé depuis la page d'inscription.

## Autrice

**Oumy LO** – [github.com/oumylo](https://github.com/oumylo)# GAYDELFLUX1
# venteLubrifiantAuto
# GAYDELFLUX
