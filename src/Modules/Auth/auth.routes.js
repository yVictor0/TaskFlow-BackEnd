const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const usuariosController = require('../Usuarios/usuarios.controller');

router.post('/login', authController.login);
router.post('/register', usuariosController.adicionarNovoUsuario);

module.exports = router;