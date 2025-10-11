const express = require('express');
const router = express.Router();
const { verifyToken } = require('../controllers/authController');
const userController = require('../controllers/userController');

// Rutas protegidas
router.get('/perfil', verifyToken, userController.getPerfil);

module.exports = router;
