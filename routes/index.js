
import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { query } from '../config/db.js';

const router = Router();

// Middleware de validation pour la création/modification
const validateUser = [
  body('nom').trim().isLength({ min: 2 }).withMessage('Nom : minimum 2 caractères'),
  body('prenom').trim().isLength({ min: 2 }).withMessage('Prénom : minimum 2 caractères'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorMsg = errors.array().map(e => e.msg).join(', ');
      // On renvoie la page d'accueil avec le message d'erreur
      return res.status(400).render('pages/home', {
        title: 'Erreur de validation',
        users: [],
        error: errorMsg
      });
    }
    next();
  }
];

// GET / – Accueil + liste des utilisateurs
router.get('/', async (req, res) => {
  try {
    const { rows } = await query(
      'SELECT id, nom, prenom, email FROM utilisateurs ORDER BY id DESC LIMIT 10'
    );
    res.render('pages/home', { title: 'Accueil', users: rows, error: null });
  } catch (err) {
    console.error(err);
    res.status(500).render('pages/home', {
      title: 'Erreur',
      users: [],
      error: 'Erreur serveur lors du chargement des utilisateurs'
    });
  }
});

// GET /about – Page à propos (pour le lien du header)
router.get('/about', (req, res) => {
  res.render('pages/home', {
    title: 'À propos',
    users: [],
    error: 'Ceci est une page À propos (exemple)'
  });
});

// POST /users – Création d’un utilisateur
router.post('/users', validateUser, async (req, res) => {
  const { nom, prenom, email } = req.body;
  try {
    await query(
      'INSERT INTO utilisateurs (nom, prenom, email) VALUES ($1, $2, $3)',
      [nom, prenom, email]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    // Gestion de l'unicité de l'email
    if (err.code === '23505') { // violation unique PostgreSQL
      return res.status(400).render('pages/home', {
        title: 'Erreur',
        users: [],
        error: 'Cet email existe déjà'
      });
    }
    res.status(500).render('pages/home', {
      title: 'Erreur',
      users: [],
      error: 'Échec de la création'
    });
  }
});

// POST /users/:id/edit – Mise à jour
router.post('/users/:id/edit', validateUser, async (req, res) => {
  const { id } = req.params;
  const { nom, prenom, email } = req.body;
  try {
    await query(
      'UPDATE utilisateurs SET nom=$1, prenom=$2, email=$3 WHERE id=$4',
      [nom, prenom, email, id]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur de mise à jour');
  }
});

// POST /users/:id/delete – Suppression
router.post('/users/:id/delete', async (req, res) => {
  const { id } = req.params;
  try {
    await query('DELETE FROM utilisateurs WHERE id=$1', [id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur de suppression');
  }
});

export default router;