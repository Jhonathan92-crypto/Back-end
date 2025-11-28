const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

// Rotas de usuários
router.post('/registrar', usuariosController.registrarUsuario);
router.post('/login', usuariosController.loginUsuario);
router.get('/getUsuarioPorId/:id', usuariosController.getUsuarioPorId);
router.get('/selecionarTodosOsUsuarios', usuariosController.selecionarTodosOsUsuarios)

module.exports = router;