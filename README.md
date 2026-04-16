# 📦 TP 3 : Express.js + Pool Query (PostgreSQL) + EJS

Cours : Développement web full-stack avec JavaScript

## 📌 Description

Ce projet est une application web simple développée avec **Node.js**, **Express**, **PostgreSQL** et **EJS**.
Elle permet de gérer une liste d’utilisateurs (CRUD).

---

## 🚀 Technologies utilisées

* Node.js
* Express.js
* PostgreSQL
* EJS
* dotenv
* nodemon

---

## 📁 Structure du projet

```
mon-projet-express/
├── config/
│   └── db.js
├── public/
│   ├── css/style.css
│   └── js/main.js
├── routes/
│   └── index.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   └── pages/
│       └── home.ejs
├── .env
├── app.js
└── package.json
```

---

## ⚙️ Installation

###  Installer les dépendances

```
npm install
```

---

## 🛠️ Configuration

### 1️⃣ Créer le fichier `.env`

```env
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=ma_base
PORT=3000
```

---

### 2️⃣ Créer la base de données

```sql
CREATE DATABASE ma_base;
```

---

### 3️⃣ Créer la table

```sql
CREATE TABLE utilisateurs (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100),
  prenom VARCHAR(100),
  email VARCHAR(150)
);
```

---

### 4️⃣ Ajouter des données (optionnel)

```sql
INSERT INTO utilisateurs (nom, prenom, email)
VALUES 
('Ali', 'Ahmed', 'ali@gmail.com'),
('Sara', 'Laila', 'sara@gmail.com');
```

---

## ▶️ Lancement de l’application

### Mode développement

```bash
npm run dev
```

### Mode normal

```bash
npm start
```

---

## 🌐 Accès

Ouvrir dans le navigateur :

```
http://localhost:3000
```

---

## 📋 Fonctionnalités

* ✅ Ajouter un utilisateur
* ✅ Afficher les utilisateurs
* ✅ Modifier un utilisateur
* ✅ Supprimer un utilisateur

---

## ⚠️ Gestion des erreurs

* Vérifier que PostgreSQL est lancé
* Vérifier que la base `ma_base` existe
* Vérifier les variables dans `.env`

---

## 📚 Bonnes pratiques

* Utilisation de requêtes SQL paramétrées (sécurité)
* Séparation des routes et de la configuration
* Utilisation des variables d’environnement

---

## Resultat



https://github.com/user-attachments/assets/8c8d221c-e0e8-4255-b4b9-243c0bd74af6


